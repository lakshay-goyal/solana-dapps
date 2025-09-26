import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

function ShowUsersBalance() {
  const [render, setRender] = useState(false);
  const [userBalance, setUserBalance] = useState(0);
  const wallet = useWallet();
  const { connection } = useConnection();

  async function showUserBalance() {
    if (wallet.publicKey) {
      setRender(false);
      const value = await connection.getBalance(wallet.publicKey);
      setUserBalance(value/LAMPORTS_PER_SOL);
      setRender(true);
    } else {
      alert("Connect with the Wallet");
    }
  }

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-xl m-4">
      <h2 className="text-2xl font-bold text-white mb-4">Your Balance</h2>
      <button
        onClick={showUserBalance}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-2"
      >
        Show SOL balance
      </button>
      {render && (
        <p className="text-white text-lg">Balance: {userBalance} SOL</p>
      )}
    </div>
  );
}

export default ShowUsersBalance;
