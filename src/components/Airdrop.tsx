import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useRef, useState } from "react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import Loading from "./Loading";

function Airdrop() {
  const { connection } = useConnection();
  const wallet = useWallet();
  const amountSOL = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  async function onAirdropHandler() {
    setLoading(true);
    const value = amountSOL.current ? Number(amountSOL.current.value) : 0;
    if (!wallet.publicKey) {
      alert("Wallet not connected!");
      return;
    }
    await connection.requestAirdrop(wallet.publicKey, value * LAMPORTS_PER_SOL);
    alert(wallet.publicKey);
    setLoading(false);
  }

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-xl m-4">
      <h2 className="text-2xl font-bold text-white mb-4">Request Airdrop</h2>
      <input
        type="number"
        placeholder="Enter Airdrop SOL: "
        name="airdrop"
        ref={amountSOL}
        className="w-full p-2 mb-4 border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
      />
      {loading ? (
        <Loading />
      ) : (
        <button
          onClick={onAirdropHandler}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Airdrop
        </button>
      )}
    </div>
  );
}

export default Airdrop;
