import * as StellarSdk from "@stellar/stellar-sdk";
import { CONTRACT_ID, NETWORK_PASSPHRASE, SOROBAN_RPC_URL } from "../constants";
import { signWithFreighter } from "./freighter";

const server = new StellarSdk.rpc.Server(SOROBAN_RPC_URL);

export interface NFTData {
  token_id: number;
  owner: string;
  name: string;
  description: string;
  metadata_uri: string;
  mint_time: number;
}

export interface PlatformStats {
  total_minted: number;
  total_owners: number;
}

function buildContractCall(
  method: string,
  args: StellarSdk.xdr.ScVal[],
): StellarSdk.xdr.Operation {
  const contract = new StellarSdk.Contract(CONTRACT_ID);
  return contract.call(method, ...args);
}

async function buildAndSimulate(
  callerAddress: string,
  operation: StellarSdk.xdr.Operation,
): Promise<StellarSdk.Transaction> {
  const account = await server.getAccount(callerAddress);
  
  let txBuilder = new StellarSdk.TransactionBuilder(account, {
    fee: "100000",
    networkPassphrase: NETWORK_PASSPHRASE,
  });

  txBuilder.addOperation(operation);
  txBuilder.setTimeout(30);
  
  const tx = txBuilder.build();
  const simulated = await server.simulateTransaction(tx);
  
  if (StellarSdk.rpc.Api.isSimulationError(simulated)) {
    throw new Error(`Simulation failed: ${simulated.error}`);
  }
  
  const assembled = StellarSdk.rpc.assembleTransaction(tx, simulated).build();
  return assembled;
}

export async function mintNFT(
  ownerAddress: string,
  name: string,
  description: string,
  metadataUri: string,
): Promise<{ tokenId: number; txHash: string }> {
  const operation = buildContractCall("mint_nft", [
    new StellarSdk.Address(ownerAddress).toScVal(),
    StellarSdk.nativeToScVal(name, { type: "string" }),
    StellarSdk.nativeToScVal(description, { type: "string" }),
    StellarSdk.nativeToScVal(metadataUri, { type: "string" }),
  ]);

  const tx = await buildAndSimulate(ownerAddress, operation);
  const signedXdr = await signWithFreighter(tx.toXDR());
  const signedTx = StellarSdk.TransactionBuilder.fromXDR(
    signedXdr,
    NETWORK_PASSPHRASE,
  );

  const response = await server.sendTransaction(signedTx);
  
  if (response.status === "ERROR") {
    throw new Error("Transaction submission failed");
  }

  // Poll for result
  let result = await server.getTransaction(response.hash);
  while (result.status === "NOT_FOUND") {
    await new Promise((r) => setTimeout(r, 1000));
    result = await server.getTransaction(response.hash);
  }

  if (result.status === "SUCCESS" && result.returnValue) {
    const tokenId = Number(result.returnValue.value());
    return { tokenId, txHash: response.hash };
  }

  throw new Error("Transaction failed");
}

export async function getNFT(tokenId: number): Promise<NFTData | null> {
  try {
    const contract = new StellarSdk.Contract(CONTRACT_ID);
    const operation = contract.call(
      "get_nft",
      StellarSdk.nativeToScVal(tokenId, { type: "u64" }),
    );

    // Create a dummy account for read-only calls
    const account = new StellarSdk.Account(
      "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF",
      "0",
    );

    const tx = new StellarSdk.TransactionBuilder(account, {
      fee: "100000",
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(operation)
      .setTimeout(30)
      .build();

    const simulated = await server.simulateTransaction(tx);

    if (StellarSdk.rpc.Api.isSimulationError(simulated)) {
      return null;
    }

    if (StellarSdk.rpc.Api.isSimulationSuccess(simulated) && simulated.result) {
      const returnVal = simulated.result.retval;
      return parseNFTFromScVal(returnVal);
    }

    return null;
  } catch (err) {
    console.error("Failed to get NFT:", err);
    return null;
  }
}

export async function getPlatformStats(): Promise<PlatformStats> {
  try {
    const contract = new StellarSdk.Contract(CONTRACT_ID);
    const operation = contract.call("get_platform_stats");

    const account = new StellarSdk.Account(
      "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF",
      "0",
    );

    const tx = new StellarSdk.TransactionBuilder(account, {
      fee: "100000",
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(operation)
      .setTimeout(30)
      .build();

    const simulated = await server.simulateTransaction(tx);

    if (StellarSdk.rpc.Api.isSimulationSuccess(simulated) && simulated.result) {
      const returnVal = simulated.result.retval;
      return parseStatsFromScVal(returnVal);
    }

    return { total_minted: 0, total_owners: 0 };
  } catch (err) {
    console.error("Failed to get platform stats:", err);
    return { total_minted: 0, total_owners: 0 };
  }
}

export async function transferNFT(
  ownerAddress: string,
  tokenId: number,
  newOwnerAddress: string,
): Promise<string> {
  const operation = buildContractCall("transfer_nft", [
    StellarSdk.nativeToScVal(tokenId, { type: "u64" }),
    new StellarSdk.Address(newOwnerAddress).toScVal(),
  ]);

  const tx = await buildAndSimulate(ownerAddress, operation);
  const signedXdr = await signWithFreighter(tx.toXDR());
  const signedTx = StellarSdk.TransactionBuilder.fromXDR(
    signedXdr,
    NETWORK_PASSPHRASE,
  );

  const response = await server.sendTransaction(signedTx);
  
  if (response.status === "ERROR") {
    throw new Error("Transaction submission failed");
  }

  let result = await server.getTransaction(response.hash);
  while (result.status === "NOT_FOUND") {
    await new Promise((r) => setTimeout(r, 1000));
    result = await server.getTransaction(response.hash);
  }

  if (result.status === "SUCCESS") {
    return response.hash;
  }

  throw new Error("Transfer failed");
}

function parseNFTFromScVal(val: StellarSdk.xdr.ScVal): NFTData {
  const map = val.map();
  if (!map) throw new Error("Not a map");

  const nft: Partial<NFTData> = {};
  for (const entry of map) {
    const key = entry.key().sym().toString();
    switch (key) {
      case "token_id":
        nft.token_id = Number(entry.val().u64());
        break;
      case "owner":
        nft.owner = StellarSdk.Address.fromScVal(entry.val()).toString();
        break;
      case "name":
        nft.name = entry.val().str().toString();
        break;
      case "description":
        nft.description = entry.val().str().toString();
        break;
      case "metadata_uri":
        nft.metadata_uri = entry.val().str().toString();
        break;
      case "mint_time":
        nft.mint_time = Number(entry.val().u64());
        break;
    }
  }
  return nft as NFTData;
}

function parseStatsFromScVal(val: StellarSdk.xdr.ScVal): PlatformStats {
  const map = val.map();
  if (!map) return { total_minted: 0, total_owners: 0 };

  const stats: PlatformStats = { total_minted: 0, total_owners: 0 };
  for (const entry of map) {
    const key = entry.key().sym().toString();
    if (key === "total_minted") stats.total_minted = Number(entry.val().u64());
    if (key === "total_owners") stats.total_owners = Number(entry.val().u64());
  }
  return stats;
}
