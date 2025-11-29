"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ScamShield } from "@/components/scam-shield";
import { JargonSimplifier } from "@/components/jargon-simplifier";
import { ReplyWriter } from "@/components/reply-writer";
import { PillPal } from "@/components/pill-pal";
import { motion } from "framer-motion";

export default function Home() {
  const [activeFeature, setActiveFeature] = useState("");
  const [apiKey, setApiKey] = useState("");
  const router = useRouter();

  useEffect(() => {
    const storedApiKey = localStorage.getItem("geminiApiKey");
    if (storedApiKey) {
      setApiKey(storedApiKey);
    } else {
      router.push("/setup");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("geminiApiKey");
    router.push("/setup");
  };

  const renderFeature = () => {
    switch (activeFeature) {
      case "scam-shield":
        return <ScamShield apiKey={apiKey} />;
      case "simplifier":
        return <JargonSimplifier apiKey={apiKey} />;
      case "reply-writer":
        return <ReplyWriter apiKey={apiKey} />;
      case "pill-pal":
        return <PillPal apiKey={apiKey} />;
      default:
        return (
          <div className="space-y-16 py-12">
            {/* Hero Section */}
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">GrandPal</h1>
              <p className="text-2xl text-muted-foreground max-w-2xl mx-auto">
                The smart companion for the Golden Generation!
              </p>
            </motion.div>

            {/* Problem Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-center mb-8 text-foreground">The Problem (Why this matters)</h2>
              <p className="text-xl text-muted-foreground text-center mb-10">
                The digital world wasn't built for seniors.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-primary">Vulnerability</h3>
                  <p className="text-muted-foreground">
                    Elderly users are the #1 target for phishing scams, losing billions annually.
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-primary">Anxiety</h3>
                  <p className="text-muted-foreground">
                    Complex UI, confusing error messages, and aggressive "Call to Action" buttons make seniors afraid to use their own devices.
                  </p>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-primary">Dependency</h3>
                  <p className="text-muted-foreground">
                    They often have to wait for their children or grandchildren to visit just to ask, "Is this text message real?" or "How do I reply to this?"
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Solution Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-4xl mx-auto bg-primary/5 border border-primary/10 rounded-xl p-8"
            >
              <h2 className="text-3xl font-bold text-center mb-8 text-primary">The Solution (What it is)</h2>
              <p className="text-xl text-muted-foreground text-center mb-6">
                GrandPal is an empathetic AI Agent designed specifically for digital literacy and safety.
              </p>
              <p className="text-lg text-muted-foreground text-center mb-6">
                It acts as a "protective grandchild" that lives in their pocket.
              </p>
              <p className="text-lg text-muted-foreground text-center">
                Unlike generic assistants (like ChatGPT), GrandPal is prompted to be protective, hyper-simple, and visually clear. It uses Multimodal AI (Vision) to look at what the user sees and explain it in plain language.
              </p>
            </motion.div>

            {/* Features Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Our Features</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Scam Shield */}
                <motion.div 
                  className="flex items-start gap-6 bg-card border border-border rounded-xl p-6"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-shrink-0">
                    <div className="bg-primary/10 rounded-lg p-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Scam Shield</h3>
                    <p className="text-muted-foreground">
                      Upload screenshots of suspicious messages or websites to check if they're safe. 
                      Our AI analyzes the content and warns you about potential scams.
                    </p>
                  </div>
                </motion.div>
                
                {/* Jargon Simplifier */}
                <motion.div 
                  className="flex items-start gap-6 bg-card border border-border rounded-xl p-6"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-shrink-0">
                    <div className="bg-primary/10 rounded-lg p-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Jargon Simplifier</h3>
                    <p className="text-muted-foreground">
                      Paste confusing technical text to get simple explanations. 
                      We translate complex language into easy-to-understand terms.
                    </p>
                  </div>
                </motion.div>
                
                {/* Reply Writer */}
                <motion.div 
                  className="flex items-start gap-6 bg-card border border-border rounded-xl p-6"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-shrink-0">
                    <div className="bg-primary/10 rounded-lg p-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Reply Writer</h3>
                    <p className="text-muted-foreground">
                      Need help writing a message? We help you draft replies with customizable tones. 
                      Perfect for staying in touch with family and friends.
                    </p>
                  </div>
                </motion.div>
                
                {/* Pill Pal */}
                <motion.div 
                  className="flex items-start gap-6 bg-card border border-border rounded-xl p-6"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-shrink-0">
                    <div className="bg-primary/10 rounded-lg p-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">Pill Pal</h3>
                    <p className="text-muted-foreground">
                      Upload photos of medicine labels to get clear information about dosage and warnings. 
                      Never misread small print again.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        );
    }
  };

  if (!apiKey) {
    return null; // Wait for API key check
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navbar */}
      <motion.header 
        className="py-6 px-6 border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary">GrandPal</h1>
            <button 
              onClick={handleLogout}
              className="md:hidden text-sm text-muted-foreground hover:text-foreground"
            >
              Logout
            </button>
          </div>
          
          <nav className="flex flex-wrap gap-2 md:gap-4">
            <button
              onClick={() => setActiveFeature("scam-shield")}
              className={`large-button px-4 py-2 rounded-lg transition-all ${
                activeFeature === "scam-shield"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              Scam Shield
            </button>
            <button
              onClick={() => setActiveFeature("simplifier")}
              className={`large-button px-4 py-2 rounded-lg transition-all ${
                activeFeature === "simplifier"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              Simplifier
            </button>
            <button
              onClick={() => setActiveFeature("reply-writer")}
              className={`large-button px-4 py-2 rounded-lg transition-all ${
                activeFeature === "reply-writer"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              Reply Writer
            </button>
            <button
              onClick={() => setActiveFeature("pill-pal")}
              className={`large-button px-4 py-2 rounded-lg transition-all ${
                activeFeature === "pill-pal"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              Pill Pal
            </button>
          </nav>
          
          <button 
            onClick={handleLogout}
            className="hidden md:block text-sm text-muted-foreground hover:text-foreground"
          >
            Logout
          </button>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          key={activeFeature}
        >
          {renderFeature()}
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        className="py-6 px-6 border-t border-border mt-12 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <p className="text-muted-foreground text-sm italic">
          Built with Love for the Golden Generation and New Users.
        </p>
      </motion.footer>
    </div>
  );
}