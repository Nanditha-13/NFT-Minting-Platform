import { useState, useEffect } from "react";
import { getNFT, getPlatformStats } from "../lib/stellar";
import type { NFTData } from "../lib/stellar";
import NFTCard from "../components/NFTCard";
import { Link } from "react-router-dom";

export default function GalleryPage() {
  const [nfts, setNfts] = useState<NFTData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stats = await getPlatformStats();
        const totalMinted = stats.total_minted;

        const nftList: NFTData[] = [];
        for (let i = 1; i <= totalMinted; i++) {
          const nft = await getNFT(i);
          if (nft && nft.token_id !== 0) {
            nftList.push(nft);
          }
        }
        setNfts(nftList);
      } catch (err) {
        console.error("Failed to load NFTs:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page">
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">NFT Gallery</h1>
          <p className="page-subtitle">
            Browse all NFTs minted on the platform. Each token is unique and stored on the Stellar blockchain.
          </p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner" style={{ width: 40, height: 40 }}></div>
            <p>Loading NFTs from the blockchain...</p>
          </div>
        ) : nfts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🖼️</div>
            <h3>No NFTs Found</h3>
            <p>Be the first to mint an NFT on this platform!</p>
            <Link to="/mint" className="btn btn-primary">
              🎨 Mint Your First NFT
            </Link>
          </div>
        ) : (
          <div className="nft-grid">
            {nfts.map((nft) => (
              <NFTCard key={nft.token_id} nft={nft} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
