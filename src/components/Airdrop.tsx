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
    <div>
      <input
        type="number"
        placeholder="Enter Airdrop SOL: "
        name="airdrop"
        ref={amountSOL}
      />
      {loading ? (
        <Loading />
      ) : (
        <button onClick={onAirdropHandler}>Aidrop</button>
      )}
    </div>
  );
}

export default Airdrop;
