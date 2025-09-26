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

    return <div>
        <input id="to" type="text" placeholder="To" ref={to} />
        <input id="amount" type="text" placeholder="Amount" ref={amount}/>
        <button onClick={sendTokens}>Send</button>
    </div>
}