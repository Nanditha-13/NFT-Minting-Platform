import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import MintPage from "./pages/MintPage";
import GalleryPage from "./pages/GalleryPage";
import TransferPage from "./pages/TransferPage";

export default function App() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  return (
    <BrowserRouter>
      <Navbar walletAddress={walletAddress} setWalletAddress={setWalletAddress} />
      <Routes>
        <Route path="/" element={<Dashboard walletAddress={walletAddress} />} />
        <Route path="/mint" element={<MintPage walletAddress={walletAddress} />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/transfer" element={<TransferPage walletAddress={walletAddress} />} />
      </Routes>
      <footer className="footer">
        NFT Minting Platform · Built on{" "}
        <a href="https://stellar.org" target="_blank" rel="noopener noreferrer">
          Stellar
        </a>{" "}
        · Powered by{" "}
        <a href="https://soroban.stellar.org" target="_blank" rel="noopener noreferrer">
          Soroban
        </a>
      </footer>
    </BrowserRouter>
  );
}
