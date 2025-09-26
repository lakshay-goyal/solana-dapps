import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";
import "../minecraft.css";

function ShowUsersBalance() {
  const [render, setRender] = useState(false);
  const [userBalance, setUserBalance] = useState(0);
  const wallet = useWallet();
  const { connection } = useConnection();

  async function showUserBalance() {
    if (wallet.publicKey) {
      setRender(false);
      const value = await connection.getBalance(wallet.publicKey);
      setUserBalance(value / LAMPORTS_PER_SOL);
      setRender(true);
    } else {
      alert("Connect with the Wallet");
    }
  }

  return (
    <div className="minecraft-panel">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 blocky-text">
        💰 Your Balance
      </h2>

      <button
        onClick={showUserBalance}
        className="minecraft-btn w-full mb-3"
      >
        Show SOL Balance
      </button>

      {render && (
        <p className="text-green-300 font-pixel text-sm sm:text-base">
          Balance: {userBalance} SOL
        </p>
      )}
    </div>
  );
}

export default ShowUsersBalance;
