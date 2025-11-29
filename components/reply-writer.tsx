"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface ReplyWriterProps {
  apiKey: string;
}

export function ReplyWriter({ apiKey }: ReplyWriterProps) {
  const [recipient, setRecipient] = useState("");
  const [tone, setTone] = useState("Warm ❤️");
  const [topic, setTopic] = useState("");
  const [draft, setDraft] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!recipient.trim() || !topic.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!apiKey) {
      setError("Please enter your Google API Key first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setDraft(null);

    try {
      const response = await fetch('/api/reply-writer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ recipient, tone, topic, apiKey }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate reply');
      }
      
      setDraft(data.result);
      setIsLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during generation.");
      setIsLoading(false);
    }
  };

  // Format the result to remove markdown and apply proper styling
  const formatResult = (text: string) => {
    if (!text) return text;
    
    // Split by "Option" sections and remove markdown symbols
    const options = text.split('\n\nOption ');
    
    return (
      <div className="space-y-6">
        {options.map((option, index) => {
          // Clean up the option text
          const cleanOption = index === 0 ? option : `Option ${option}`;
          const lines = cleanOption.split('\n').map(line => line.replace(/\*/g, '').trim()).filter(line => line.length > 0);
          
          // Extract the option title (first line)
          const title = lines[0].replace(':', '');
          const content = lines.slice(1);
          
          return (
            <div key={index} className="border border-border rounded-lg p-4 bg-white/5">
              <h3 className="font-bold text-lg mb-2 text-primary">
                {title}
              </h3>
              <div className="space-y-2">
                {content.map((line, lineIndex) => (
                  <p key={lineIndex} className="text-muted-foreground">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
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
        <h2 className="text-2xl font-semibold mb-2">Reply Writer</h2>
        <p className="text-muted-foreground mb-6">
          Need help writing a message? We'll help you draft the perfect reply.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-lg">Who is this for?</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="e.g., Grandson"
              className="large-input w-full bg-background border border-border rounded-lg"
            />
          </div>
          <div>
            <label className="block mb-2 text-lg">Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="large-input w-full bg-background border border-border rounded-lg"
            >
              <option value="Warm ❤️">Warm</option>
              <option value="Formal 👔">Formal</option>
              <option value="Short ⚡">Short</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block mb-2 text-lg">What do you want to say?</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Thanks for the flowers."
            className="large-textarea w-full bg-background border border-border rounded-lg"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGenerate}
          disabled={isLoading || !recipient.trim() || !topic.trim()}
          className={`large-button w-full ${
            isLoading || !recipient.trim() || !topic.trim()
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {isLoading ? "Writing... 💌" : "Draft Message"}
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

      {draft && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-500/10 border border-blue-500/50 text-blue-200 p-6 rounded-lg"
        >
          <div className="result-text">
            {formatResult(draft)}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}