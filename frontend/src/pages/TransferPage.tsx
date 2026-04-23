import { useState } from "react";
import { transferNFT } from "../lib/stellar";

interface TransferPageProps {
  walletAddress: string | null;
}

export default function TransferPage({ walletAddress }: TransferPageProps) {
  const [tokenId, setTokenId] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [error, setError] = useState("");

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) return;

    setLoading(true);
    setError("");
    setTxHash("");

    try {
      const hash = await transferNFT(walletAddress, parseInt(tokenId), newOwner);
      setTxHash(hash);
      setTokenId("");
      setNewOwner("");
    } catch (err: any) {
      setError(err.message || "Transfer failed");
      console.error("Transfer error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!walletAddress) {
    return (
      <div className="page">
        <div className="page-container">
          <div className="connect-prompt">
            <div className="connect-prompt-icon">🔐</div>
            <h2>Connect Your Wallet</h2>
            <p>Please connect your Freighter wallet to transfer NFTs.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">Transfer NFT</h1>
          <p className="page-subtitle">
            Transfer ownership of your NFT to another Stellar address. The transaction will be signed via Freighter.
          </p>
        </div>

        <div className="form-card card">
          <form onSubmit={handleTransfer}>
            <div className="form-group">
              <label className="form-label">Token ID</label>
              <input
                className="form-input"
                type="number"
                placeholder="e.g., 1"
                value={tokenId}
                onChange={(e) => setTokenId(e.target.value)}
                required
                min="1"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Recipient Address</label>
              <input
                className="form-input"
                type="text"
                placeholder="G... (Stellar Public Key)"
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button
              className="btn btn-primary"
              type="submit"
              disabled={loading || !tokenId || !newOwner}
              style={{ width: "100%" }}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Transferring... (Sign in Freighter)
                </>
              ) : (
                <>📤 Transfer NFT</>
              )}
            </button>
          </form>

          {error && (
            <div style={{
              marginTop: "20px",
              padding: "16px",
              background: "rgba(255, 107, 157, 0.08)",
              border: "1px solid rgba(255, 107, 157, 0.2)",
              borderRadius: "12px",
              color: "#FF6B9D",
              fontSize: "14px",
            }}>
              ❌ {error}
            </div>
          )}

          {txHash && (
            <div className="success-box">
              <h4>✅ NFT Transferred Successfully!</h4>
              <p style={{ fontSize: "14px" }}>
                <strong style={{ color: "var(--text-secondary)" }}>TX: </strong>
                <a
                  href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {txHash}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
