"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface JargonSimplifierProps {
  apiKey: string;
}

export function JargonSimplifier({ apiKey }: JargonSimplifierProps) {
  const [text, setText] = useState("");
  const [simplifiedText, setSimplifiedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimplify = async () => {
    if (!text.trim()) {
      setError("Please enter some text to simplify.");
      return;
    }

    if (!apiKey) {
      setError("Please enter your Google API Key first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSimplifiedText(null);

    try {
      const response = await fetch('/api/simplify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, apiKey }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to simplify text');
      }
      
      setSimplifiedText(data.result);
      setIsLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during simplification.");
      setIsLoading(false);
    }
  };

  // Format the result to remove markdown and apply proper styling
  const formatResult = (text: string) => {
    if (!text) return text;
    
    // Split by paragraphs and remove markdown symbols
    const paragraphs = text.split('\n\n').map(p => p.replace(/\*/g, '').trim()).filter(p => p.length > 0);
    
    return (
      <div className="space-y-4">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold mb-2">Jargon Simplifier</h2>
        <p className="text-muted-foreground mb-6">
          Paste confusing technical text to get a simple explanation.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste technical text here..."
          className="large-textarea w-full bg-background border border-border rounded-lg"
        />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSimplify}
          disabled={isLoading || !text.trim()}
          className={`large-button w-full ${
            isLoading || !text.trim()
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {isLoading ? "Translating to human-speak... 🤔" : "Explain Simply"}
        </motion.button>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg"
        >
          {error}
        </motion.div>
      )}

      {simplifiedText && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-lg p-6"
        >
          <div className="result-text">
            {formatResult(simplifiedText)}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}