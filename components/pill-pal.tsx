"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface PillPalProps {
  apiKey: string;
}

export function PillPal({ apiKey }: PillPalProps) {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [medicineInfo, setMedicineInfo] = useState<string | null>(null);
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

  // Format the medicine info to remove markdown symbols and apply proper styling
  const formatMedicineInfo = (text: string) => {
    if (!text) return text;
    
    // Remove all hash symbols, asterisks, and other markdown symbols
    let cleanedText = text.replace(/[#*]/g, '').trim();
    
    return cleanedText;
  };

  const handleReadLabel = async () => {
    if (!image) {
      setError("Please select an image of a medicine label first.");
      return;
    }

    if (!apiKey) {
      setError("Please enter your Google API Key first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setMedicineInfo(null);

    try {
      // Convert image to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        try {
          const response = await fetch('/api/pill-pal', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              imageBase64: base64String,
              apiKey,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error || 'Failed to analyze medicine label');
          }

          // Fixed: API returns { result }, not { medicineInfo }
          setMedicineInfo(data.result);
          setIsLoading(false);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'An unexpected error occurred');
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(image);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-lg w-full max-w-2xl"
    >
      <h2 className="text-2xl font-bold text-foreground mb-6">Pill Pal</h2>
      
      <div className="mb-6">
        <label className="block text-foreground mb-2 font-medium">
          Upload Medicine Label Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full text-sm text-muted-foreground
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-primary file:text-primary-foreground
            hover:file:bg-primary-dark
            cursor-pointer"
        />
      </div>

      {imagePreview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <img 
            src={imagePreview} 
            alt="Medicine label preview" 
            className="w-full h-64 object-contain border border-border rounded-lg"
          />
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleReadLabel}
        disabled={isLoading || !image}
        className={`w-full large-button ${
          isLoading || !image 
            ? "bg-muted text-muted-foreground cursor-not-allowed" 
            : "bg-primary text-primary-foreground hover:bg-primary-dark"
        }`}
      >
        {isLoading ? "Reading Label..." : "Read Label"}
      </motion.button>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p className="text-red-700">{error}</p>
        </motion.div>
      )}

      {medicineInfo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-4 bg-secondary rounded-lg border border-border"
        >
          <h3 className="text-xl font-bold text-foreground mb-3">Medicine Information:</h3>
          <div className="text-foreground whitespace-pre-wrap">
            {formatMedicineInfo(medicineInfo)}
          </div>
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              <strong>Disclaimer:</strong> This information is generated by AI and is for reference only. 
              Please consult your doctor or pharmacist for medical advice.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}