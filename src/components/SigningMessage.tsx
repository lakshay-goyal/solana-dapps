import { useWallet } from "@solana/wallet-adapter-react";
import { useRef } from "react";
import bs58 from "bs58";
import { ed25519 } from "@noble/curves/ed25519";
import "../minecraft.css";

function SigningMessage() {
  const message = useRef<HTMLInputElement>(null);
  const { publicKey, signMessage } = useWallet();

  async function signingMessageHandler() {
    if (!signMessage) {
      alert("Signing not supported by this wallet");
      return;
    }
    if (!publicKey) {
      alert("Wallet not connected");
      return;
    }
    if (!message?.current?.value) {
      alert("Please enter a message");
      return;
    }

    const encodedMessage = new TextEncoder().encode(message.current.value);
    const signature = await signMessage(encodedMessage);

    if (!ed25519.verify(signature, encodedMessage, publicKey.toBytes())) {
      throw new Error("Message signature invalid!");
    }

    alert(`Message signature: ${bs58.encode(signature)}`);
  }

  return (
    <div className="minecraft-panel">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 blocky-text">
        📜 Sign Message
      </h2>

      <input
        id="message"
        type="text"
        placeholder="Enter your message"
        ref={message}
        className="minecraft-input mb-4"
      />

      <button
        onClick={signingMessageHandler}
        className="minecraft-btn w-full"
      >
        Sign Message
      </button>
    </div>
  );
}

export default SigningMessage;
