"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SetupPage() {
  const [apiKey, setApiKey] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem("geminiApiKey", apiKey);
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-col items-center mb-8"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <h1 className="text-4xl font-bold text-primary mb-2">GrandPal</h1>
          </motion.div>
          <p className="text-muted-foreground text-center text-xl">
            The smart companion for the Golden Generation!
          </p>
        </motion.div>
        
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div>
            <label htmlFor="api-key" className="block text-lg font-medium mb-2">
              Google Gemini API Key
            </label>
            <p className="text-muted-foreground text-sm mb-4">
              To protect your privacy, please enter your Google API Key below.
            </p>
            <motion.input
              id="api-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key"
              className="w-full large-input bg-background border border-border rounded-lg"
              required
              whileFocus={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
          </div>
          
          <motion.button
            type="submit"
            className="w-full large-button bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Get Started
          </motion.button>
        </motion.form>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="mt-8 p-4 bg-muted/10 rounded-lg border border-border"
        >
          <h3 className="font-medium text-muted-foreground mb-2">💡 How to get an API key</h3>
          <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
            <li>Go to <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google AI Studio</a></li>
            <li>Sign in with your Google account</li>
            <li>Click on &quot;Get API Key&quot;</li>
            <li>Copy your API key and paste it above</li>
          </ol>
        </motion.div>
      </motion.div>
    </div>
  );
}