"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-bold text-primary mb-2">GrandPal</h1>
        <p className="text-muted-foreground text-center text-xl mb-8">
          The smart companion for the Golden Generation!
        </p>
        <h2 className="text-3xl font-bold text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => router.push("/")}
          className="large-button bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
}