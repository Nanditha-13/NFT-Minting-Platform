import { Link, useLocation } from "react-router-dom";
import WalletButton from "./WalletButton";

interface NavbarProps {
  walletAddress: string | null;
  setWalletAddress: (addr: string | null) => void;
}

export default function Navbar({ walletAddress, setWalletAddress }: NavbarProps) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "active" : "";

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="navbar-logo">N</div>
        <span className="navbar-title">NFT Mint</span>
      </Link>

      <div className="navbar-links">
        <Link to="/" className={isActive("/")}>Dashboard</Link>
        <Link to="/mint" className={isActive("/mint")}>Mint</Link>
        <Link to="/gallery" className={isActive("/gallery")}>Gallery</Link>
        <Link to="/transfer" className={isActive("/transfer")}>Transfer</Link>
      </div>

      <WalletButton walletAddress={walletAddress} setWalletAddress={setWalletAddress} />
    </nav>
  );
}
