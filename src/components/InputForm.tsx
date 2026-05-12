import React, { useState } from 'react';
import { UserInput } from '../types';

interface InputFormProps {
  onSubmit: (input: UserInput) => void;
}

export default function InputForm({ onSubmit }: InputFormProps) {
  const [goal, setGoal] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [domain, setDomain] = useState('');
  const [sample, setSample] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal || !experienceLevel || !domain) return;
    if (!sample && !githubUrl && !portfolioUrl && !resumeUrl) {
      alert("Please provide at least one form of sample work (text, GitHub, Portfolio, or Resume URL).");
      return;
    }
    onSubmit({ goal, experienceLevel, domain, sample, githubUrl, portfolioUrl, resumeUrl });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-500">
      
      <div className="space-y-2">
        <label htmlFor="goal" className="block text-sm font-mono uppercase tracking-widest text-[#888]">
          01. Goal
        </label>
        <input
          id="goal"
          type="text"
          required
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Get hired as a Senior Frontend Engineer at a FAANG company"
          className="w-full bg-transparent border-b border-[#333] py-3 text-lg focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label htmlFor="experienceLevel" className="block text-sm font-mono uppercase tracking-widest text-[#888]">
            02. Experience Level
          </label>
          <select
            id="experienceLevel"
            required
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="w-full bg-transparent border-b border-[#333] py-3 text-lg focus:outline-none focus:border-white transition-colors cursor-pointer"
          >
            <option value="" disabled className="bg-[#0a0a0a] text-[#444]">Select level...</option>
            <option value="Beginner (0-1 years)" className="bg-[#0a0a0a]">Beginner (0-1 years)</option>
            <option value="Junior (1-3 years)" className="bg-[#0a0a0a]">Junior (1-3 years)</option>
            <option value="Mid-Level (3-5 years)" className="bg-[#0a0a0a]">Mid-Level (3-5 years)</option>
            <option value="Senior (5+ years)" className="bg-[#0a0a0a]">Senior (5+ years)</option>
            <option value="Self-Taught / Bootcamp" className="bg-[#0a0a0a]">Self-Taught / Bootcamp</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="domain" className="block text-sm font-mono uppercase tracking-widest text-[#888]">
            03. Domain
          </label>
          <input
            id="domain"
            type="text"
            required
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="e.g., React, Node.js, Python, Data Science"
            className="w-full bg-transparent border-b border-[#333] py-3 text-lg focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
          />
        </div>
      </div>

      <div className="space-y-6 border border-[#333] p-6 bg-[#111]">
        <h3 className="text-sm font-mono uppercase tracking-widest text-[#888] mb-4">
          04. Sample Work & Links
        </h3>
        <p className="text-[#555] text-sm mb-6">Provide URLs to your work, and/or paste a code snippet or architectural decision below. At least one is required.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label htmlFor="githubUrl" className="block text-xs font-mono uppercase tracking-widest text-[#666]">
              GitHub URL
            </label>
            <input
              id="githubUrl"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username"
              className="w-full bg-transparent border-b border-[#333] py-2 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="portfolioUrl" className="block text-xs font-mono uppercase tracking-widest text-[#666]">
              Portfolio URL
            </label>
            <input
              id="portfolioUrl"
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="https://yourportfolio.com"
              className="w-full bg-transparent border-b border-[#333] py-2 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="resumeUrl" className="block text-xs font-mono uppercase tracking-widest text-[#666]">
              Resume URL
            </label>
            <input
              id="resumeUrl"
              type="url"
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              placeholder="https://link-to-resume.pdf"
              className="w-full bg-transparent border-b border-[#333] py-2 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
            />
          </div>
        </div>

        <div className="space-y-2 pt-4">
          <label htmlFor="sample" className="block text-xs font-mono uppercase tracking-widest text-[#666]">
            Direct Sample (Code / Context)
          </label>
          <textarea
            id="sample"
            value={sample}
            onChange={(e) => setSample(e.target.value)}
            placeholder="function calculateTotal(items) { ... }"
            rows={8}
            className="w-full bg-[#0a0a0a] border border-[#333] p-4 font-mono text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444] resize-y"
          />
        </div>
      </div>

      <div className="pt-8">
        <button
          type="submit"
          className="w-full md:w-auto bg-white text-black px-8 py-4 font-mono uppercase tracking-widest text-sm font-bold hover:bg-[#ccc] transition-colors"
        >
          [ Initiate Diagnostic ]
        </button>
      </div>

    </form>
  );
}
