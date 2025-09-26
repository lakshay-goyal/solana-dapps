import { useWallet } from "@solana/wallet-adapter-react";
import { useRef } from "react";
import bs58 from "bs58";
import { ed25519 } from "@noble/curves/ed25519";

function SigningMessage() {
  const message = useRef<HTMLInputElement>(null);
  const { publicKey, signMessage } = useWallet();

  async function signingMessageHandler() {
    if (!signMessage) {
      alert("Signing Message is not provide");
      return;
    }
    if (!publicKey) {
      alert("Public Key is not provide");
      return;
    }
    if (!message?.current?.value) {
      alert("Please enter a message");
      return;
    }
    const encodedMessage = new TextEncoder().encode(message.current.value);
    const signature = await signMessage(encodedMessage);
    if (!ed25519.verify(signature, encodedMessage, publicKey.toBytes()))
      throw new Error("Message signature invalid!");
    alert(`Message signature: ${bs58.encode(signature)}`);
  }
  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-xl m-4">
      <h2 className="text-2xl font-bold text-white mb-4">Sign a Message</h2>
      <input
        id="message"
        type="text"
        placeholder="Message"
        ref={message}
        className="w-full p-2 mb-4 border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
      />
      <button
        onClick={signingMessageHandler}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      >
        Sign Message
      </button>
    </div>
  );
}

export default SigningMessage;
