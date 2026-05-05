/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Dashboard from './Dashboard';
import ExerciseView from './ExerciseView';
import { Lesson } from './types';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleComplete = (progress: number) => {
    // In a real app we would persist this
    console.log(`Lesson ${selectedLesson?.id} completed with ${progress}%`);
  };

  return (
    <div className="relative min-h-screen w-full text-white font-sans overflow-x-hidden">
      {/* Background with stars */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="stars-bg"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg ring-1 ring-white/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display tracking-tight text-white leading-none">
                Spanish Galaxy
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-indigo-300 font-mono mt-1">
                A0 Grammar Journey
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <span className="text-sm font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">Rules</span>
            <span className="text-sm font-medium text-gray-400 hover:text-white cursor-pointer transition-colors">Stats</span>
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <span className="text-xs font-bold text-white">JD</span>
            </div>
          </div>
        </header>

        <main>
          {!selectedLesson ? (
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-5xl font-bold font-display mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent italic">
                  Սովորիր Իսպաներեն
                </h2>
                <p className="text-blue-100/70 text-lg">
                  Ընտրիր քերականական մոլորակը և սկսիր քո ճանապարհորդությունը:
                </p>
              </div>
              <Dashboard onSelectLesson={setSelectedLesson} />
            </div>
          ) : (
            <ExerciseView 
              lesson={selectedLesson} 
              onBack={() => setSelectedLesson(null)} 
              onComplete={handleComplete}
            />
          )}
        </main>

        <footer className="mt-24 py-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-xs font-mono">
            &copy; 2024 SPANISH GALAXY GRAMMAR • LEVEL A0 • v1.0
          </p>
        </footer>
      </div>
    </div>
  );
}
