# ⛏️ Solana DApps: Minecraft Edition

![Solana DApps Screenshot](public/image.png)

## Overview

This project is a decentralized application (DApp) built on the Solana blockchain, featuring a unique Minecraft-themed user interface. It serves as a comprehensive example of how to interact with the Solana network using React, TypeScript, and the Solana Wallet Adapter.

## Features

-   **Wallet Connection**: Seamlessly connect to your Solana wallet using the Wallet Adapter.
-   **Airdrop Request**: Request SOL airdrops on the Devnet to fund your testing.
-   **Balance Display**: View your connected wallet's current SOL balance.
-   **Message Signing**: Demonstrate how to sign messages with your Solana wallet.
-   **Transaction Sending**: Send SOL to other Solana addresses.

## Technologies Used

-   **React**: A JavaScript library for building user interfaces.
-   **TypeScript**: A superset of JavaScript that adds static typing.
-   **Vite**: A fast build tool that provides a lightning-fast development experience.
-   **Solana Web3.js**: JavaScript SDK for interacting with the Solana blockchain.
-   **Solana Wallet Adapter**: Provides a convenient way to connect various Solana wallets.
-   **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
-   **Custom Minecraft CSS**: Unique styles to give the DApp a distinct Minecraft look and feel.

## Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or Yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/lakshay-goyal/solana-dapps
    cd solana-dapps
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or yarn install
    ```

### Running the DApp

1.  **Start the development server:**

    ```bash
    npm run dev
    # or yarn dev
    ```

    The DApp will be accessible at `http://localhost:5173` (or another port if 5173 is in use).

2.  **Connect your Wallet**: Use a Solana wallet (e.g., Phantom, Solflare) compatible with the Solana Wallet Adapter. Ensure your wallet is set to the **Devnet**.

## Project Structure

```
├── public/
│   └── fevicon.png  (Your DApp's favicon)
├── src/
│   ├── components/       (Reusable React components)
│   │   ├── Airdrop.tsx
│   │   ├── Loading.tsx
│   │   ├── SendTransactions.tsx
│   │   ├── ShowUsersBalance.tsx
│   │   └── SigningMessage.tsx
│   ├── App.tsx           (Main application component)
│   ├── index.css         (Tailwind CSS import)
│   ├── main.tsx          (Entry point of the React application)
│   └── minecraft.css     (Custom Minecraft-themed styles)
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── README.md           (This file)
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue.

## License

This project is licensed under the MIT License.
