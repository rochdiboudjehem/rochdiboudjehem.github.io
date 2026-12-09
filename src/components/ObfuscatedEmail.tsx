import { useState } from "react";
import { revealGmail } from "../cvHelpers";

/**
 * Personal email, kept out of the static HTML: the address is decoded only after a click,
 * so crawlers and scrapers that read the prerendered page never see it.
 */
const ObfuscatedEmail: React.FC = () => {
  const [address, setAddress] = useState<string | null>(null);

  if (address) {
    return (
      <a href={`mailto:${address}`} title="Personal email">
        {address}
      </a>
    );
  }

  return (
    <button
      type="button"
      className="link-btn"
      onClick={() => setAddress(revealGmail())}
      title="Show personal email"
    >
      Personal email (click to show)
    </button>
  );
};

export default ObfuscatedEmail;
