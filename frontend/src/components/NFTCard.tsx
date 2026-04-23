import type { NFTData } from "../lib/stellar";
import { truncateAddress } from "../lib/freighter";

interface NFTCardProps {
  nft: NFTData;
}

export default function NFTCard({ nft }: NFTCardProps) {
  const mintDate = new Date(nft.mint_time * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="nft-card">
      <div className="nft-card-image">
        💎
      </div>
      <div className="nft-card-body">
        <span className="nft-card-id">Token #{nft.token_id}</span>
        <h3 className="nft-card-name">{nft.name}</h3>
        <p className="nft-card-desc">{nft.description}</p>
        <div className="nft-card-meta">
          <div className="nft-meta-row">
            <span className="nft-meta-label">Owner</span>
            <span className="nft-meta-value" title={nft.owner}>
              {truncateAddress(nft.owner)}
            </span>
          </div>
          <div className="nft-meta-row">
            <span className="nft-meta-label">Minted</span>
            <span className="nft-meta-value">{mintDate}</span>
          </div>
          {nft.metadata_uri && (
            <div className="nft-meta-row">
              <span className="nft-meta-label">URI</span>
              <span className="nft-meta-value" title={nft.metadata_uri}>
                {nft.metadata_uri}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
