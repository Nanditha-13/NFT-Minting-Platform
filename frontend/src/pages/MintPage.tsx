import { useState } from "react";
import { mintNFT } from "../lib/stellar";

interface MintPageProps {
  walletAddress: string | null;
}

export default function MintPage({ walletAddress }: MintPageProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [metadataUri, setMetadataUri] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ tokenId: number; txHash: string } | null>(null);
  const [error, setError] = useState("");

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await mintNFT(walletAddress, name, description, metadataUri);
      setResult(res);
      setName("");
      setDescription("");
      setMetadataUri("");
    } catch (err: any) {
      setError(err.message || "Minting failed. Please try again.");
      console.error("Mint error:", err);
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
            <p>
              Please connect your Freighter wallet to mint NFTs on the Stellar blockchain.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">Mint New NFT</h1>
          <p className="page-subtitle">
            Create a unique digital asset on the Stellar blockchain. Fill in the details below and sign the transaction with Freighter.
          </p>
        </div>

        <div className="form-card card">
          <form onSubmit={handleMint}>
            <div className="form-group">
              <label className="form-label">NFT Name</label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g., Cosmic Nebula #1"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                placeholder="Describe your NFT..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Metadata URI</label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g., ipfs://QmXx..."
                value={metadataUri}
                onChange={(e) => setMetadataUri(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button
              className="btn btn-primary"
              type="submit"
              disabled={loading || !name || !description || !metadataUri}
              style={{ width: "100%" }}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Minting... (Sign in Freighter)
                </>
              ) : (
                <>🎨 Mint NFT</>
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

          {result && (
            <div className="success-box">
              <h4>✅ NFT Minted Successfully!</h4>
              <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "8px" }}>
                <strong>Token ID:</strong> {result.tokenId}
              </p>
              <p style={{ fontSize: "14px" }}>
                <strong style={{ color: "var(--text-secondary)" }}>TX: </strong>
                <a
                  href={`https://stellar.expert/explorer/testnet/tx/${result.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {result.txHash}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
