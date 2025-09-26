import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { useRef } from "react";
import "../minecraft.css";

export default function SendTransactions() {
  const to = useRef<HTMLInputElement>(null);
  const amount = useRef<HTMLInputElement>(null);
  const wallet = useWallet();
  const { connection } = useConnection();

  async function sendTokens() {
    if (!wallet.publicKey) {
      alert("Wallet not connected");
      return;
    }
    if (!to.current?.value) {
      alert("Please enter a recipient address");
      return;
    }
    if (!amount.current?.value) {
      alert("Please enter an amount");
      return;
    }

    const transaction = new Transaction();
    const parsedAmount = parseFloat(amount.current.value);

    transaction.add(
      SystemProgram.transfer({
        fromPubkey: wallet.publicKey,
        toPubkey: new PublicKey(to.current.value),
        lamports: parsedAmount * LAMPORTS_PER_SOL,
      })
    );

    await wallet.sendTransaction(transaction, connection);
    alert(`Sent ${parsedAmount} SOL to ${to.current.value}`);
  }

  return (
    <div className="minecraft-panel">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 blocky-text">
        📦 Send SOL
      </h2>

      <div className="mb-4">
        <label htmlFor="to" className="block text-gray-300 text-sm mb-2 font-pixel">
          Recipient Address
        </label>
        <input
          id="to"
          type="text"
          placeholder="Enter address"
          ref={to}
          className="minecraft-input"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="amount" className="block text-gray-300 text-sm mb-2 font-pixel">
          Amount (SOL)
        </label>
        <input
          id="amount"
          type="number"
          placeholder="0"
          ref={amount}
          className="minecraft-input"
        />
      </div>

      <button
        onClick={sendTokens}
        className="minecraft-btn w-full mt-4"
      >
        Initiate Transfer
      </button>
    </div>
  );
}
