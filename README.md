# 🚀 NFT Minting Platform on Stellar Blockchain

![Stellar](https://img.shields.io/badge/Stellar-Soroban-blue)
![Rust](https://img.shields.io/badge/Built%20With-Rust-orange)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📌 Project Overview

The **NFT Minting Platform** is a decentralized application built on the **Stellar Soroban smart contract framework**. It allows users to mint, manage, and transfer NFTs with on-chain metadata storage.

This project ensures **low-cost, fast, and secure NFT creation**, leveraging Stellar’s efficient blockchain infrastructure.

---

## 🎯 Project Vision

* 🌍 Make NFT creation accessible to everyone
* 🔐 Ensure secure and immutable ownership
* ⚡ Provide low-cost blockchain transactions
* 🌱 Promote eco-friendly blockchain usage
* 🤝 Build a creator–collector ecosystem

---

## 🛠️ Tech Stack

| Technology      | Usage                      |
| --------------- | -------------------------- |
| Rust            | Smart Contract Development |
| Soroban SDK     | Blockchain Logic           |
| Stellar Network | Deployment                 |
| WASM            | Contract Execution         |

---

## ✨ Key Features

### 🖼️ NFT Minting

* One-click NFT creation
* Automatic token ID generation
* Ownership authentication

### 🧾 Metadata Storage

* Name & description stored on-chain
* Metadata URI support (IPFS, etc.)
* Immutable records

### 🔄 Ownership Transfer

* Secure transfers
* Owner-only authorization

### 📊 Platform Stats

* Total NFTs minted
* Growth tracking

### 🔍 Query System

* Fetch NFT details
* View platform statistics

---

## 📂 Project Structure

```
## Folder Structure

```text
NFT-minting-platform/
├── contracts/
│   └── hello-world/
│       ├── src/
│       │   ├── lib.rs
│       │   └── test.rs
│       ├── Cargo.toml
│       └── Makefile
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── NFTCard.tsx
│   │   │   └── WalletButton.tsx
│   │   ├── lib/
│   │   │   ├── freighter.ts
│   │   │   └── stellar.ts
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── GalleryPage.tsx
│   │   │   ├── MintPage.tsx
│   │   │   └── TransferPage.tsx
│   │   ├── App.tsx
│   │   ├── constants.ts
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── target/
├── Cargo.toml
├── Cargo.lock
└── README.md


---

## ⚙️ Installation & Setup

### 🔹 Prerequisites

* Rust & Cargo
* Soroban CLI
* Stellar testnet account

---

### 🔹 Clone Repository

```bash
git clone https://github.com/Nanditha-13/NFT-Minting-Platform.git
cd NFT-Minting-Platform
```

---

### 🔹 Build Contract

```bash
cargo build --target wasm32-unknown-unknown --release
```

---

### 🔹 Deploy Contract

```bash
soroban contract deploy \
--wasm target/wasm32-unknown-unknown/release/nft_minting.wasm \
--network testnet
```

---

## ▶️ Usage

### Mint NFT

```bash
soroban contract invoke \
--id <CONTRACT_ID> \
--network testnet \
-- mint_nft \
--owner <ADDRESS> \
--name "My NFT" \
--description "Digital Asset" \
--metadata_uri "ipfs://..."
```

### Get NFT Details

```bash
soroban contract invoke \
--id <CONTRACT_ID> \
--network testnet \
-- get_nft \
--token_id 1
```

---

## 📸 Contract Deployment

![Deployment Screenshot](https://github.com/Meghana-chowdary09/NFT-minting-platform/blob/main/image.png.png)

**Contract ID:**
`CDEGGICMNPPLCLZOD4Q5C6RBFJV47LE7PQXLDHQ5KZ5E5LY6S6T32Z3K`

---

## 🚧 Future Scope

### 🔹 Short Term

* Batch minting
* NFT burning
* Royalty system

### 🔹 Medium Term

* Marketplace integration
* Auctions
* NFT collections

### 🔹 Long Term

* DAO governance
* AI NFT generation
* Cross-chain support

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork the repo and submit a pull request.

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 💬 Support

For any queries:

* Open an issue
* Contact project maintainer

---
