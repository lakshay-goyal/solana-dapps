import { useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { UnsafeBurnerWalletAdapter } from "@solana/wallet-adapter-wallets";
import {
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import Airdrop from './components/Airdrop'
import ShowUsersBalance from './components/ShowUsersBalance'
import SigningMessage from './components/SigningMessage';
import SendTransactions from "./components/SendTransactions";
import "./minecraft.css"; // custom styles

export default function App() {
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);
  const wallets = useMemo(() => [new UnsafeBurnerWalletAdapter()], [network]);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div className="min-h-screen minecraft-bg text-white flex flex-col items-center justify-center p-6 sm:p-8 font-pixel">
            <h1 className="text-3xl sm:text-5xl font-bold mb-10 text-center blocky-text animate-bounce-slow">
              🟩 Solana BlockCraft 🟪
            </h1>
            <div className="mb-10">
              <WalletMultiButton className="minecraft-btn" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 w-full max-w-6xl">
              <div className="minecraft-panel"><Airdrop/></div>
              <div className="minecraft-panel"><ShowUsersBalance/></div>
              <div className="minecraft-panel"><SigningMessage/></div>
              <div className="minecraft-panel"><SendTransactions/></div>
            </div>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
