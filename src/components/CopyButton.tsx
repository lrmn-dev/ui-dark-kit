import React, { useState } from "react";

interface CopyButtonProps {
  value: string;
  label?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ value, label = "Copy" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      style={{
        background: "var(--bg-surface, #161b22)",
        color: copied ? "#3fb950" : "var(--text-primary, #e6edf3)",
        border: "1px solid var(--border-subtle, #30363d)",
        borderRadius: "8px",
        padding: "6px 12px",
        fontSize: "13px",
        cursor: "pointer",
      }}
    >
      {copied ? "Copied" : label}
    </button>
  );
};
