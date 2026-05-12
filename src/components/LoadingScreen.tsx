import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [dots, setDots] = useState('');
  const [step, setStep] = useState(0);

  const steps = [
    "Initializing diagnostic protocol...",
    "Analyzing conceptual foundation...",
    "Evaluating practical execution...",
    "Identifying behavioral anti-patterns...",
    "Compiling brutal feedback...",
    "Generating fix plan..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2000);
    return () => clearInterval(stepInterval);
  }, [steps.length]);

  return (
    <div className="flex flex-col items-center justify-center py-32 animate-in fade-in duration-500">
      <div className="w-full max-w-md border border-[#333] bg-[#111] p-8 relative overflow-hidden">
        {/* Scanning line effect */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20 animate-[scan_2s_ease-in-out_infinite]" />
        
        <div className="font-mono text-sm uppercase tracking-widest text-[#888] mb-6 flex justify-between">
          <span>Status</span>
          <span className="text-white animate-pulse">Processing</span>
        </div>
        
        <div className="space-y-4 font-mono text-xs text-[#555]">
          {steps.map((s, i) => (
            <div 
              key={i} 
              className={`transition-opacity duration-300 ${i === step ? 'text-white' : i < step ? 'text-[#444]' : 'opacity-0'}`}
            >
              &gt; {s}{i === step ? dots : ''}
            </div>
          ))}
        </div>

        <div className="mt-8 h-1 w-full bg-[#222] overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-1000 ease-out"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
