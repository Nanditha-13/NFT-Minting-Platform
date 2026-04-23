import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPlatformStats } from "../lib/stellar";
import type { PlatformStats } from "../lib/stellar";
import { CONTRACT_ID } from "../constants";
import { truncateAddress } from "../lib/freighter";

interface DashboardProps {
  walletAddress: string | null;
}

export default function Dashboard({ walletAddress }: DashboardProps) {
  const [stats, setStats] = useState<PlatformStats>({ total_minted: 0, total_owners: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const s = await getPlatformStats();
        setStats(s);
      } catch (err) {
        console.error("Failed to load stats:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">
          ⚡ Powered by Stellar Soroban
        </div>
        <h1>
          Mint Your <span>Digital Assets</span><br />
          on Stellar
        </h1>
        <p>
          Create, manage, and transfer unique NFTs on the Stellar blockchain.
          Connect your Freighter wallet to get started.
        </p>
        <div className="hero-actions">
          <Link to="/mint" className="btn btn-primary">
            🎨 Mint NFT
          </Link>
          <Link to="/gallery" className="btn btn-secondary">
            🖼️ View Gallery
          </Link>
        </div>
      </section>

      {/* Stats */}
      <div className="page-container">
        <div className="stats-grid">
          <div className="stat-card" style={{ animationDelay: "0.1s" }}>
            <div className="stat-icon">🎨</div>
            <div className="stat-value">
              {loading ? "..." : stats.total_minted}
            </div>
            <div className="stat-label">NFTs Minted</div>
          </div>
          <div className="stat-card" style={{ animationDelay: "0.2s" }}>
            <div className="stat-icon">👥</div>
            <div className="stat-value">
              {loading ? "..." : stats.total_owners}
            </div>
            <div className="stat-label">Total Owners</div>
          </div>
          <div className="stat-card" style={{ animationDelay: "0.3s" }}>
            <div className="stat-icon">🔗</div>
            <div className="stat-value" style={{ fontSize: "16px", paddingTop: "8px" }}>
              {truncateAddress(CONTRACT_ID)}
            </div>
            <div className="stat-label">Contract ID</div>
          </div>
          <div className="stat-card" style={{ animationDelay: "0.4s" }}>
            <div className="stat-icon">🌐</div>
            <div className="stat-value" style={{ fontSize: "24px" }}>
              {walletAddress ? "✅" : "❌"}
            </div>
            <div className="stat-label">Wallet {walletAddress ? "Connected" : "Disconnected"}</div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="action-grid">
          <Link to="/mint" className="action-card">
            <div className="action-icon mint">🎨</div>
            <h3>Mint NFT</h3>
            <p>Create a new unique digital asset with custom metadata stored on the Stellar blockchain.</p>
          </Link>
          <Link to="/gallery" className="action-card">
            <div className="action-icon gallery">🖼️</div>
            <h3>View Gallery</h3>
            <p>Browse all minted NFTs on the platform. View details, metadata, and ownership info.</p>
          </Link>
          <Link to="/transfer" className="action-card">
            <div className="action-icon transfer">📤</div>
            <h3>Transfer NFT</h3>
            <p>Transfer ownership of your NFTs to another Stellar address securely via Freighter.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
