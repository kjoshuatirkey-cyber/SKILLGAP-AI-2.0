import React, { useState } from 'react';
import { LearningPathInput } from '../types';

interface LearningPathFormProps {
  onSubmit: (input: LearningPathInput) => void;
}

export default function LearningPathForm({ onSubmit }: LearningPathFormProps) {
  const [longTermGoal, setLongTermGoal] = useState('');
  const [currentYear, setCurrentYear] = useState('');
  const [timeline, setTimeline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!longTermGoal || !currentYear || !timeline) return;
    onSubmit({ longTermGoal, currentYear, timeline });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-500">
      
      <div className="space-y-2">
        <label htmlFor="longTermGoal" className="block text-sm font-mono uppercase tracking-widest text-[#888]">
          01. Long-Term Goal
        </label>
        <p className="text-[#555] text-sm mb-4">What is your ultimate tech career goal? Be as specific as possible.</p>
        <textarea
          id="longTermGoal"
          required
          value={longTermGoal}
          onChange={(e) => setLongTermGoal(e.target.value)}
          placeholder="e.g., Become a Senior Machine Learning Engineer at OpenAI within 5 years, specializing in LLM alignment."
          rows={4}
          className="w-full bg-[#111] border border-[#333] p-4 font-mono text-sm focus:outline-none focus:border-white transition-colors placeholder:text-[#444] resize-y"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label htmlFor="currentYear" className="block text-sm font-mono uppercase tracking-widest text-[#888]">
            02. Current Status
          </label>
          <select
            id="currentYear"
            required
            value={currentYear}
            onChange={(e) => setCurrentYear(e.target.value)}
            className="w-full bg-transparent border-b border-[#333] py-3 text-lg focus:outline-none focus:border-white transition-colors cursor-pointer"
          >
            <option value="" disabled className="bg-[#0a0a0a] text-[#444]">Select current status...</option>
            <option value="High School" className="bg-[#0a0a0a]">High School</option>
            <option value="College Freshman (Year 1)" className="bg-[#0a0a0a]">College Freshman (Year 1)</option>
            <option value="College Sophomore (Year 2)" className="bg-[#0a0a0a]">College Sophomore (Year 2)</option>
            <option value="College Junior (Year 3)" className="bg-[#0a0a0a]">College Junior (Year 3)</option>
            <option value="College Senior (Year 4)" className="bg-[#0a0a0a]">College Senior (Year 4)</option>
            <option value="Master's / PhD Student" className="bg-[#0a0a0a]">Master's / PhD Student</option>
            <option value="Recent Graduate" className="bg-[#0a0a0a]">Recent Graduate</option>
            <option value="Self-Taught / Bootcamp" className="bg-[#0a0a0a]">Self-Taught / Bootcamp</option>
            <option value="Working Professional (Switching Careers)" className="bg-[#0a0a0a]">Working Professional (Switching Careers)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="timeline" className="block text-sm font-mono uppercase tracking-widest text-[#888]">
            03. Target Timeline
          </label>
          <input
            id="timeline"
            type="text"
            required
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="e.g., 4 years, 6 months, 5 years"
            className="w-full bg-transparent border-b border-[#333] py-3 text-lg focus:outline-none focus:border-white transition-colors placeholder:text-[#444]"
          />
        </div>
      </div>

      <div className="pt-8">
        <button
          type="submit"
          className="w-full md:w-auto bg-white text-black px-8 py-4 font-mono uppercase tracking-widest text-sm font-bold hover:bg-[#ccc] transition-colors"
        >
          [ Generate Learning Path ]
        </button>
      </div>

    </form>
  );
}
