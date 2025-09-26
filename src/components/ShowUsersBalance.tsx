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
    <div>
      <button onClick={showUserBalance}>Show SOL balance</button>
      {render && <p>{userBalance}</p>}
    </div>
  );
}

export default ShowUsersBalance;
