/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson, Exercise, ExerciseType } from './types';
import { ArrowLeft, CheckCircle2, ChevronRight, Info, AlertCircle, X, Heart } from 'lucide-react';
import WordPuzzle from './WordPuzzle';

interface ExerciseViewProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: (progress: number) => void;
}

export default function ExerciseView({ lesson, onBack, onComplete }: ExerciseViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [hearts, setHearts] = useState(5);
  
  const currentExercise = lesson.exercises[currentIndex];
  const isLast = currentIndex === lesson.exercises.length - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete(100);
      onBack();
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowResult(false);
    }
  };

  const checkAnswer = (answer: string) => {
    setSelectedOption(answer);
    if (answer === currentExercise.answer) {
      setIsCorrect(true);
      setShowResult(true);
    } else {
      setIsCorrect(false);
      setShowResult(true);
      setHearts(prev => Math.max(0, prev - 1));
    }
  };

  const renderExerciseContent = () => {
    switch (currentExercise.type) {
      case ExerciseType.THEORY:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-cyan-200">
              <Info className="w-6 h-6" />
              <h3 className="text-xl font-bold font-display">{currentExercise.question}</h3>
            </div>
            <div className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap bg-white p-6 rounded-3xl shadow-lg">
              {currentExercise.theoryText}
            </div>
            <button 
              onClick={handleNext}
              className="btn-primary w-full py-4 text-lg mt-8 bg-blue-600 shadow-xl"
            >
              Պարզ է (Comprendo)
            </button>
          </div>
        );

      case ExerciseType.MULTIPLE_CHOICE:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2 text-white">{currentExercise.question}</h3>
              <p className="text-blue-100/70">Ընտրեք ճիշտ տարբերակը</p>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {currentExercise.options?.map((option) => (
                <button
                  key={option}
                  disabled={showResult}
                  onClick={() => checkAnswer(option)}
                  className={`p-6 rounded-2xl border-2 text-xl font-medium transition-all duration-200 ${
                    selectedOption === option
                      ? isCorrect 
                        ? 'border-green-500 bg-green-500/20 text-white shadow-inner'
                        : 'border-red-500 bg-red-500/20 text-white shadow-inner'
                      : 'border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case ExerciseType.PUZZLE:
        return (
          <div className="bg-white/5 p-6 rounded-3xl backdrop-blur-md border border-white/10">
            <WordPuzzle 
              exercise={currentExercise} 
              onCorrect={() => {
                setIsCorrect(true);
                setShowResult(true);
              }} 
            />
          </div>
        );

      default:
        return <div>Unknown exercise type</div>;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10 pt-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
        >
          <X className="w-8 h-8" />
        </button>
        
        <div className="flex-1">
          <div className="h-4 bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex) / lesson.exercises.length) * 100}%` }}
              className="h-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-2xl border border-white/10">
           <Heart className="w-5 h-5 text-red-500 fill-red-500" />
           <span className="font-bold text-white text-lg leading-none">{hearts}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card p-8 md:p-12 relative overflow-hidden"
        >
          {renderExerciseContent()}
          
          {/* Feedback Overlay for MC/Puzzle */}
          {showResult && currentExercise.type !== ExerciseType.THEORY && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-12 p-6 rounded-2xl flex items-center justify-between ${
                isCorrect ? 'bg-green-500/20 border border-green-500/50' : 'bg-red-500/20 border border-red-500/50'
              }`}
            >
              <div className="flex items-center gap-3">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                    <div>
                      <h4 className="text-xl font-bold text-green-100">Ճիշտ է!</h4>
                      <p className="text-green-200/70 text-sm">Ապրե՛ս</p>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-8 h-8 text-red-400" />
                    <div>
                      <h4 className="text-xl font-bold text-red-100">Փորձիր նորից</h4>
                      <p className="text-red-200/70 text-sm">Սխալ տարբերակ</p>
                    </div>
                  </>
                )}
              </div>
              
              {isCorrect && (
                <button 
                  onClick={handleNext}
                  className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-colors flex items-center gap-2 shadow-lg"
                >
                  Շարունակել <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
