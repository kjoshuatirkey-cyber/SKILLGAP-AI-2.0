import React, { useEffect, useState } from 'react';
import { ResourceReport } from '../types';
import { generateLearningResources } from '../services/geminiService';
import LoadingScreen from './LoadingScreen';
import { ExternalLink, BookOpen, Video, FileText, Github, Globe } from 'lucide-react';

interface ResourcesViewProps {
  goal: string;
}

export default function ResourcesView({ goal }: ResourcesViewProps) {
  const [state, setState] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [report, setReport] = useState<ResourceReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!goal) return;
    
    let isMounted = true;
    
    const fetchResources = async () => {
      setState('loading');
      setError(null);
      try {
        const result = await generateLearningResources(goal);
        if (isMounted) {
          setReport(result);
          setState('success');
        }
      } catch (err: any) {
        console.error(err);
        if (isMounted) {
          setError(err.message || 'Failed to fetch resources.');
          setState('error');
        }
      }
    };

    fetchResources();

    return () => {
      isMounted = false;
    };
  }, [goal]);

  if (!goal) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-in fade-in">
        <div className="w-16 h-16 border border-[#333] flex items-center justify-center bg-[#111]">
          <BookOpen className="w-8 h-8 text-[#555]" />
        </div>
        <h2 className="text-xl font-mono uppercase tracking-widest text-[#888]">No Goal Set</h2>
        <p className="text-[#555] max-w-md">
          Please generate a Learning Path first. We need your long-term goal to curate personalized learning resources.
        </p>
      </div>
    );
  }

  if (state === 'loading') {
    return <LoadingScreen />;
  }

  if (state === 'error') {
    return (
      <div className="border border-red-900/50 bg-red-950/20 p-6 animate-in fade-in">
        <h2 className="text-red-500 font-mono text-sm uppercase tracking-widest mb-2">System Error</h2>
        <p className="text-red-200">{error}</p>
        <button 
          onClick={() => setState('idle')} // This will re-trigger the effect if goal changes, but we can just force a reload
          className="mt-6 border border-red-900/50 px-4 py-2 font-mono text-xs uppercase tracking-wider text-red-400 hover:bg-red-900/30 transition-colors"
        >
          [ Retry ]
        </button>
      </div>
    );
  }

  if (state === 'success' && report) {
    const getIcon = (type: string) => {
      const t = type.toLowerCase();
      if (t.includes('video') || t.includes('youtube')) return <Video className="w-5 h-5" />;
      if (t.includes('paper') || t.includes('article') || t.includes('read')) return <FileText className="w-5 h-5" />;
      if (t.includes('github') || t.includes('repo')) return <Github className="w-5 h-5" />;
      if (t.includes('course')) return <BookOpen className="w-5 h-5" />;
      return <Globe className="w-5 h-5" />;
    };

    return (
      <div className="space-y-8 animate-in fade-in duration-700">
        <section className="pb-4 border-b border-[#333]">
          <h2 className="text-xl font-bold uppercase tracking-tight mb-2 flex items-center gap-4">
            <span className="text-[#555] font-mono text-sm">01.</span> Curated Resources
          </h2>
          <p className="text-[#888] text-sm">
            Based on your goal: <span className="text-[#ccc]">"{goal}"</span>
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {report.resources.map((resource, index) => (
            <a 
              key={index}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[#111] border border-[#333] p-6 hover:border-[#666] transition-all hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 text-[#888] group-hover:text-white transition-colors">
                  {getIcon(resource.type)}
                  <span className="font-mono text-xs uppercase tracking-widest">{resource.type}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#444] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:underline underline-offset-4">
                {resource.title}
              </h3>
              <p className="text-[#888] text-sm line-clamp-3">
                {resource.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
