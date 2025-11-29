"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface ScamShieldProps {
  apiKey: string;
}

export function ScamShield({ apiKey }: ScamShieldProps) {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please upload an image first.");
      return;
    }

    if (!apiKey) {
      setError("Please enter your Google API Key first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      // Convert image to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        try {
          const response = await fetch('/api/scam-shield', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ imageBase64: base64String, apiKey }),
          });
          
          const data = await response.json();
          
          if (!response.ok) {
            throw new Error(data.error || 'Failed to analyze image');
          }
          
          setAnalysisResult(data.result);
          setIsLoading(false);
        } catch (err) {
          setError(err instanceof Error ? err.message : "An error occurred during analysis.");
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(image);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during analysis.");
      setIsLoading(false);
    }
  };

  // Format the result to remove markdown and apply proper styling
  const formatResult = (text: string) => {
    if (!text) return text;
    
    // Split by sections
    const sections = text.split('\n\n');
    
    return (
      <div className="space-y-4">
        {sections.map((section, index) => {
          // Check for VERDICT line
          if (section.includes('VERDICT:')) {
            const verdictMatch = section.match(/VERDICT:\s*(.*)/);
            if (verdictMatch) {
              const verdict = verdictMatch[1].replace(/[^\w\s\d]/g, '').trim(); // Remove emojis
              let verdictClass = "";
              if (verdict.includes('DANGEROUS')) {
                verdictClass = "text-red-600 font-bold";
              } else if (verdict.includes('CAUTION')) {
                verdictClass = "text-yellow-600 font-bold";
              } else if (verdict.includes('SAFE')) {
                verdictClass = "text-green-600 font-bold";
              }
              return (
                <div key={index} className="border-b border-border pb-4">
                  <span className="text-lg">Verdict: </span>
                  <span className={`text-lg ${verdictClass}`}>{verdict}</span>
                </div>
              );
            }
          }
          
          // Check for EXPLANATION line
          if (section.includes('EXPLANATION:')) {
            const explanation = section.replace('EXPLANATION:', '').replace(/\*/g, '').trim();
            return (
              <div key={index} className="border-b border-border pb-4">
                <span className="text-lg font-bold">Explanation:</span>
                <p className="mt-2 text-muted-foreground">{explanation}</p>
              </div>
            );
          }
          
          // Check for ACTION line
          if (section.includes('ACTION:')) {
            const action = section.replace('ACTION:', '').replace(/\*/g, '').replace(/DO NOT/g, 'DO NOT').trim();
            return (
              <div key={index}>
                <span className="text-lg font-bold">What you should do:</span>
                <p className="mt-2 text-muted-foreground">{action}</p>
              </div>
            );
          }
          
          // For any other text, remove markdown symbols
          const cleanText = section.replace(/\*/g, '').trim();
          if (cleanText) {
            return (
              <p key={index} className="text-muted-foreground">
                {cleanText}
              </p>
            );
          }
          return null;
        }).filter(Boolean)}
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
        <h2 className="text-2xl font-semibold mb-2">Scam Shield</h2>
        <p className="text-muted-foreground mb-6">
          Upload a screenshot of a text, email, or website to check if it's safe.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="large-input w-full bg-background border border-border rounded-lg"
        />

        {imagePreview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-4"
          >
            <img 
              src={imagePreview} 
              alt="Uploaded screenshot" 
              className="max-w-full h-auto rounded-lg border border-border"
            />
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnalyze}
          disabled={isLoading || !image}
          className={`large-button w-full ${
            isLoading || !image
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {isLoading ? "Analyzing... 👓" : "Check Safety"}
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

      {analysisResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-lg p-6"
        >
          <div className="result-text">
            {formatResult(analysisResult)}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}