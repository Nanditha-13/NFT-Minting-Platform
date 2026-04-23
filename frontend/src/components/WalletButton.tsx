import { useState, useEffect } from "react";
import { connectFreighter, getFreighterAddress, truncateAddress, checkFreighterInstalled } from "../lib/freighter";

interface WalletButtonProps {
  walletAddress: string | null;
  setWalletAddress: (addr: string | null) => void;
}

export default function WalletButton({ walletAddress, setWalletAddress }: WalletButtonProps) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Try to auto-reconnect
    (async () => {
      const installed = await checkFreighterInstalled();
      if (installed) {
        const addr = await getFreighterAddress();
        if (addr) setWalletAddress(addr);
      }
    })();
  }, [setWalletAddress]);

  const handleConnect = async () => {
    setLoading(true);
    try {
      const addr = await connectFreighter();
      if (addr) {
        setWalletAddress(addr);
      }
    } finally {
      setLoading(false);
    }
  };

  if (walletAddress) {
    return (
      <button className="wallet-btn connected" title={walletAddress}>
        <span className="wallet-dot"></span>
        {truncateAddress(walletAddress)}
        <span className="wallet-network">Testnet</span>
      </button>
    );
  }

  return (
    <button className="wallet-btn" onClick={handleConnect} disabled={loading}>
      {loading ? (
        <>
          <span className="spinner"></span>
          Connecting...
        </>
      ) : (
        <>🔗 Connect Wallet</>
      )}
    </button>
  );
}
