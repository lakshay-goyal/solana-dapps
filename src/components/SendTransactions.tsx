import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction} from "@solana/web3.js";
import { useRef } from "react";


export default function SendTransactions() {
    const to = useRef<HTMLInputElement>(null)
    const amount = useRef<HTMLInputElement>(null)
    const wallet = useWallet();
    const {connection} = useConnection();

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
        transaction.add(SystemProgram.transfer({
            fromPubkey: wallet.publicKey,
            toPubkey: new PublicKey(to.current.value),
            lamports: parsedAmount * LAMPORTS_PER_SOL,
        }));

        await wallet.sendTransaction(transaction, connection);
        alert("Sent " + amount + " SOL to " + to);
    }

    return (
      <div className="p-8 bg-gray-900 rounded-2xl shadow-lg m-4 border border-violet-500 transform transition-transform duration-500 hover:scale-102 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-indigo-700 opacity-20 blur-xl animate-pulse"></div>
        <h2 className="text-4xl font-extrabold text-white mb-8 text-center tracking-wide relative z-10 font-sans">Send Solana</h2>
        <div className="relative mb-6">
          <input
            id="to"
            type="text"
            placeholder=" "
            ref={to}
            className="peer w-full p-4 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-transparent focus:outline-none focus:ring-4 focus:ring-violet-600 focus:border-transparent transition-all duration-300 ease-in-out font-medium text-lg shadow-inner"
          />
          <label htmlFor="to" className="absolute left-4 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-violet-400 peer-focus:text-sm cursor-text relative z-10">Recipient Address</label>
        </div>
        <div className="relative mb-8">
          <input
            id="amount"
            type="number"
            placeholder=" "
            ref={amount}
            className="peer w-full p-4 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-transparent focus:outline-none focus:ring-4 focus:ring-violet-600 focus:border-transparent transition-all duration-300 ease-in-out font-medium text-lg shadow-inner"
          />
          <label htmlFor="amount" className="absolute left-4 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-violet-400 peer-focus:text-sm cursor-text relative z-10">Amount (SOL)</label>
        </div>
        <button
          onClick={sendTokens}
          className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white font-bold py-4 px-6 rounded-lg focus:outline-none focus:ring-4 focus:ring-violet-500 focus:ring-opacity-75 transition-all duration-300 ease-in-out transform hover:-translate-y-1 active:scale-95 text-xl relative z-10 shadow-lg"
        >
          Initiate Transfer
        </button>
      </div>
    );
}