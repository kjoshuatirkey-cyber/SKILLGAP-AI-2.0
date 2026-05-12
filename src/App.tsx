/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserInput, SkillGapReport, LearningPathInput, LearningPathReport } from './types';
import { generateSkillGapReport, generateLearningPath } from './services/geminiService';
import InputForm from './components/InputForm';
import LoadingScreen from './components/LoadingScreen';
import ReportView from './components/ReportView';
import LearningPathForm from './components/LearningPathForm';
import LearningPathView from './components/LearningPathView';
import ResourcesView from './components/ResourcesView';
import { Terminal, Battery, Wifi } from 'lucide-react';

export default function App() {
  const [activeApp, setActiveApp] = useState<'path' | 'resources' | 'diagnostic'>('path');
  const [currentTime, setCurrentTime] = useState<string>('');
  
  // Global User Goal (for resources)
  const [globalGoal, setGlobalGoal] = useState<string>('');

  // Diagnostic State
  const [diagnosticState, setDiagnosticState] = useState<'idle' | 'loading' | 'error' | 'report'>('idle');
  const [report, setReport] = useState<SkillGapReport | null>(null);
  const [diagnosticError, setDiagnosticError] = useState<string | null>(null);

  // Learning Path State
  const [pathState, setPathState] = useState<'idle' | 'loading' | 'error' | 'report'>('idle');
  const [pathReport, setPathReport] = useState<LearningPathReport | null>(null);
  const [pathError, setPathError] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDiagnosticSubmit = async (input: UserInput) => {
    setDiagnosticState('loading');
    setDiagnosticError(null);
    try {
      const result = await generateSkillGapReport(input);
      setReport(result);
      setDiagnosticState('report');
    } catch (err: any) {
      console.error(err);
      setDiagnosticError(err.message || 'An unexpected error occurred during analysis.');
      setDiagnosticState('error');
    }
  };

  const handlePathSubmit = async (input: LearningPathInput) => {
    setPathState('loading');
    setPathError(null);
    setGlobalGoal(input.longTermGoal);
    try {
      const result = await generateLearningPath(input);
      setPathReport(result);
      setPathState('report');
    } catch (err: any) {
      console.error(err);
      setPathError(err.message || 'An unexpected error occurred during path generation.');
      setPathState('error');
    }
  };

  const handleDiagnosticReset = () => {
    setDiagnosticState('idle');
    setReport(null);
    setDiagnosticError(null);
  };

  const handlePathReset = () => {
    setPathState('idle');
    setPathReport(null);
    setPathError(null);
    setGlobalGoal('');
  };

  const NavItem = ({ id, label }: { id: typeof activeApp, label: string }) => (
    <button
      onClick={() => setActiveApp(id)}
      className={`h-full flex items-center px-1 text-xs font-mono uppercase tracking-widest transition-colors border-b-2 ${
        activeApp === id 
          ? 'text-white border-white' 
          : 'text-[#666] border-transparent hover:text-[#aaa]'
      }`}
    >
      {label}
    </button>
  );

  const appOrder = ['path', 'resources', 'diagnostic'];
  const activeIndex = appOrder.indexOf(activeApp);

  return (
    <div className="flex flex-col h-screen bg-[#050505] text-[#e5e5e5] font-sans selection:bg-[#333] selection:text-white overflow-hidden">
      
      {/* Top Navigation Bar */}
      <header className="h-14 bg-[#0a0a0a] border-b border-[#222] flex items-center justify-between px-6 shrink-0 z-20">
        
        {/* Left: System Label */}
        <div className="flex items-center gap-3 text-white w-1/4">
          <Terminal className="w-5 h-5" />
          <h1 className="text-sm font-bold tracking-widest uppercase font-mono">SkillGap OS</h1>
        </div>

        {/* Center: Navigation Items */}
        <nav className="flex items-center justify-center gap-8 w-2/4 h-full">
          <NavItem id="path" label="Pathfinder" />
          <NavItem id="resources" label="Knowledge" />
          <NavItem id="diagnostic" label="Diagnostics" />
        </nav>

        {/* Right: System Info */}
        <div className="flex items-center justify-end gap-6 text-[#555] w-1/4">
          <Wifi className="w-4 h-4" />
          <Battery className="w-4 h-4" />
          <span className="font-mono text-xs">{currentTime}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        <motion.div 
          className="flex w-[300%] h-full"
          animate={{ x: `-${activeIndex * 33.333333}%` }}
          transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
        >
          
          {/* Pathfinder App */}
          <div className="w-1/3 h-full overflow-y-auto p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
              <div className="mb-10">
                <h2 className="text-3xl font-bold uppercase tracking-tight mb-2">Pathfinder</h2>
                <p className="text-[#888] font-mono text-sm">Design your ultimate career trajectory.</p>
              </div>

              {pathState === 'idle' && <LearningPathForm onSubmit={handlePathSubmit} />}
              {pathState === 'loading' && <LoadingScreen />}
              {pathState === 'error' && (
                <div className="border border-red-900/50 bg-red-950/20 p-6">
                  <h2 className="text-red-500 font-mono text-sm uppercase tracking-widest mb-2">System Error</h2>
                  <p className="text-red-200">{pathError}</p>
                  <button 
                    onClick={handlePathReset}
                    className="mt-6 border border-red-900/50 px-4 py-2 font-mono text-xs uppercase tracking-wider text-red-400 hover:bg-red-900/30 transition-colors"
                  >
                    [ Retry ]
                  </button>
                </div>
              )}
              {pathState === 'report' && pathReport && (
                <>
                  <div className="mb-8 flex justify-end">
                    <button 
                      onClick={handlePathReset}
                      className="text-xs font-mono uppercase tracking-wider text-[#888] hover:text-white transition-colors border border-[#333] px-3 py-1.5"
                    >
                      [ New Path ]
                    </button>
                  </div>
                  <LearningPathView report={pathReport} goal={globalGoal} />
                </>
              )}
            </div>
          </div>

          {/* Knowledge Base App */}
          <div className="w-1/3 h-full overflow-y-auto p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
              <div className="mb-10">
                <h2 className="text-3xl font-bold uppercase tracking-tight mb-2">Knowledge Base</h2>
                <p className="text-[#888] font-mono text-sm">Curated resources for your objective.</p>
              </div>
              <ResourcesView goal={globalGoal} />
            </div>
          </div>

          {/* Diagnostics App */}
          <div className="w-1/3 h-full overflow-y-auto p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
              <div className="mb-10">
                <h2 className="text-3xl font-bold uppercase tracking-tight mb-2">Diagnostics</h2>
                <p className="text-[#888] font-mono text-sm">Identify skill gaps and weaknesses.</p>
              </div>

              {diagnosticState === 'idle' && <InputForm onSubmit={handleDiagnosticSubmit} />}
              {diagnosticState === 'loading' && <LoadingScreen />}
              {diagnosticState === 'error' && (
                <div className="border border-red-900/50 bg-red-950/20 p-6">
                  <h2 className="text-red-500 font-mono text-sm uppercase tracking-widest mb-2">System Error</h2>
                  <p className="text-red-200">{diagnosticError}</p>
                  <button 
                    onClick={handleDiagnosticReset}
                    className="mt-6 border border-red-900/50 px-4 py-2 font-mono text-xs uppercase tracking-wider text-red-400 hover:bg-red-900/30 transition-colors"
                  >
                    [ Retry ]
                  </button>
                </div>
              )}
              {diagnosticState === 'report' && report && (
                <>
                  <div className="mb-8 flex justify-end">
                    <button 
                      onClick={handleDiagnosticReset}
                      className="text-xs font-mono uppercase tracking-wider text-[#888] hover:text-white transition-colors border border-[#333] px-3 py-1.5"
                    >
                      [ New Analysis ]
                    </button>
                  </div>
                  <ReportView report={report} />
                </>
              )}
            </div>
          </div>

        </motion.div>
      </main>
    </div>
  );
}
