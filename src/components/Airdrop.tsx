import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useRef, useState } from "react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import Loading from "./Loading";
import "../minecraft.css"; // <-- important for shared styles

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
      setLoading(false);
      return;
    }
    await connection.requestAirdrop(wallet.publicKey, value * LAMPORTS_PER_SOL);
    alert(`Airdrop requested to: ${wallet.publicKey.toBase58()}`);
    setLoading(false);
  }

  return (
    <div className="minecraft-panel">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 blocky-text">
        💎 Request Airdrop
      </h2>
      <input
        type="number"
        placeholder="Enter SOL amount"
        name="airdrop"
        ref={amountSOL}
        className="minecraft-input"
      />
      {loading ? (
        <div className="mt-4"><Loading /></div>
      ) : (
        <button
          onClick={onAirdropHandler}
          className="minecraft-btn w-full mt-4"
        >
          Get SOL
        </button>
      )}
    </div>
  );
}

export default Airdrop;
