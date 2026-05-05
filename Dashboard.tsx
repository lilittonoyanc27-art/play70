/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { LESSONS } from './lessons';
import { Lesson } from './types';
import { BookOpen, ChevronRight, Star } from 'lucide-react';

interface DashboardProps {
  onSelectLesson: (lesson: Lesson) => void;
}

export default function Dashboard({ onSelectLesson }: DashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
      {LESSONS.map((lesson, index) => (
        <motion.div
          key={lesson.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onSelectLesson(lesson)}
          className="glass-card p-6 cursor-pointer group hover:border-white/40 transition-all duration-300"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                  <BookOpen className="w-5 h-5 text-indigo-300" />
                </div>
                <h3 className="text-xl font-bold font-display text-white">{lesson.title}</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">{lesson.description}</p>
              
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${lesson.progress}%` }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                  />
                </div>
                <span className="text-xs font-mono text-indigo-300">{lesson.progress}%</span>
              </div>
            </div>
            <div className="ml-4 self-center opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all">
              <ChevronRight className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
      
      {/* Visual background decorations */}
      <div className="fixed bottom-0 left-0 w-64 h-64 bg-indigo-600/10 blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed top-20 right-0 w-96 h-96 bg-purple-600/10 blur-[120px] pointer-events-none -z-10"></div>
    </div>
  );
}
