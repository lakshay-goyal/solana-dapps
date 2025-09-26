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
    <div>
      <input id="message" type="text" placeholder="Message" ref={message} />
      <button onClick={signingMessageHandler}>Sign Message</button>
    </div>
  );
}

export default SigningMessage;
