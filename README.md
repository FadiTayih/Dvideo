# 🎬 DVideo

A **decentralized video sharing platform** built on Ethereum & IPFS (Pinata).  
Upload, store, and stream videos without a central server.

## ✨ Features

- 🔒 **Decentralised storage** – Videos are pinned on IPFS via Pinata, ensuring permanent availability.
- ⛓️ **Immutable metadata** – Titles, IPFS hashes, and author addresses stored on‑chain (Ethereum smart contract).
- 🦊 **MetaMask wallet** – Seamless Web3 login and transaction signing.
- 🎨 **Modern UI/UX** – Dark‑themed responsive React interface with video previews and upload status.
- 📡 **Pinata gateway** – Fast video streaming from a dedicated IPFS gateway.
- ✅ **Tested** – Comprehensive Truffle + Chai test suite covering all contract logic.

---

## 🧰 Technology Stack

| Layer                 | Technology                         |
| --------------------- | ---------------------------------- |
| Blockchain            | Ethereum (Solidity ^0.5.0)         |
| Smart Contract Dev    | Truffle Suite, Ganache             |
| Decentralised Storage | IPFS (Pinata API + Gateway)        |
| Frontend              | React 16.13.1, Bootstrap 4.5, CSS3 |
| Web3 Integration      | Web3.js 1.3.0                      |
| Wallet                | MetaMask                           |
| HTTP Client           | Axios                              |

## 🏗️ Architecture

User (MetaMask)
│
▼
React Frontend ───────► Pinata API (upload video → IPFS)
│ │
│ ▼
│ IPFS Gateway (stream video)
│
▼
Ethereum Smart Contract (DVideo.sol)
│
├── uploadVideo(hash, title)
└── videos(uint) → struct

## 📁 Project Structure

.
├── contracts/ # Solidity smart contracts
│ ├── DVideo.sol
│ └── Migrations.sol
├── migrations/ # Truffle migration scripts
├── src/ # React application
│ ├── abis/ # Compiled contract ABIs
│ ├── components/
│ │ ├── App.js
│ │ ├── Main.js
│ │ └── Navbar.js
│ ├── App.css
│ └── index.js
├── test/ # Smart contract tests
├── truffle-config.js
├── package.json
└── .env # Pinata API keys (not committed)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v16+ and **npm**
- **MetaMask** browser extension
- **Ganache** (local blockchain) or an Ethereum testnet
- **Pinata** account (free tier works) – get your API keys

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/DVideo.git
cd DVideo
npm install
```
