import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const increment = Math.random() * 15;
        const newProgress = Math.min(prev + increment, 100);
        
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 1000);
        }
        
        return newProgress;
      });
    }, 200);

    // Ensure loading completes after maximum 30 seconds
    const timeout = setTimeout(() => {
      clearInterval(interval);
      onComplete();
    }, 30000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-education-primary flex items-center justify-center z-50">
      <div className="text-center text-white">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-6"></div>
        <h1 className="text-4xl font-bold mb-2">AI Learning Platform</h1>
        <p className="text-xl mb-8">Initializing Educational Content...</p>
        <div className="bg-white bg-opacity-20 rounded-lg p-6">
          <p className="text-2xl font-semibold animate-pulse">BROUGHT TO YOU BY</p>
          <p className="text-3xl font-bold text-accent mt-2">ESHAN ALI</p>
        </div>
        <div className="mt-8">
          <div className="w-64 bg-white bg-opacity-20 rounded-full h-2 mx-auto">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm mt-2 opacity-80">Loading educational content...</p>
        </div>
      </div>
    </div>
  );
}
