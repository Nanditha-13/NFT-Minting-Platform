import {
  isConnected,
  isAllowed,
  setAllowed,
  getAddress,
  signTransaction,
} from "@stellar/freighter-api";
import { NETWORK } from "../constants";

export async function checkFreighterInstalled(): Promise<boolean> {
  try {
    const result = await isConnected();
    return result.isConnected;
  } catch {
    return false;
  }
}

export async function checkFreighterAllowed(): Promise<boolean> {
  try {
    const result = await isAllowed();
    return result.isAllowed;
  } catch {
    return false;
  }
}

export async function connectFreighter(): Promise<string | null> {
  try {
    const installed = await checkFreighterInstalled();
    if (!installed) {
      window.open("https://www.freighter.app/", "_blank");
      return null;
    }

    await setAllowed();
    const addressResult = await getAddress();
    
    if (addressResult.error) {
      console.error("Freighter error:", addressResult.error);
      return null;
    }
    
    return addressResult.address;
  } catch (err) {
    console.error("Failed to connect Freighter:", err);
    return null;
  }
}

export async function getFreighterAddress(): Promise<string | null> {
  try {
    const addressResult = await getAddress();
    if (addressResult.error) return null;
    return addressResult.address;
  } catch {
    return null;
  }
}

export async function signWithFreighter(xdr: string): Promise<string> {
  const result = await signTransaction(xdr, {
    networkPassphrase: "Test SDF Network ; September 2015",
    network: NETWORK,
  });
  
  if (result.error) {
    throw new Error(result.error);
  }
  
  return result.signedTxXdr;
}

export function truncateAddress(address: string): string {
  if (!address) return "";
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}
