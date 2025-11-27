import React from 'react';
import ReactMarkdown from 'react-markdown';

interface ResultDisplayProps {
  prediction: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ prediction, onReset }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
        <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-8 shadow-[0_0_50px_rgba(168,85,247,0.15)]">
            <div className="text-center mb-8">
                <div className="inline-block p-3 rounded-full bg-purple-500/20 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </div>
                <h2 className="text-3xl font-bold font-kanit text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300">
                    คำทำนายสำหรับคุณ
                </h2>
                <div className="h-1 w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mt-4"></div>
            </div>

            <div className="prose prose-invert prose-p:font-sarabun prose-headings:font-kanit prose-strong:text-purple-300 max-w-none">
                <ReactMarkdown>{prediction}</ReactMarkdown>
            </div>

            <div className="mt-12 pt-6 border-t border-slate-800 text-center">
                 <p className="text-slate-500 text-sm italic mb-6">
                    "ดวงชะตาเป็นเพียงเข็มทิศ การกระทำคือคนถือพวงมาลัย ขอให้ใช้ชีวิตอย่างมีสติ"
                </p>
                <button
                    onClick={onReset}
                    className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium transition-all border border-slate-600 hover:border-purple-500"
                >
                    ดูดวงใหม่อีกครั้ง
                </button>
            </div>
        </div>
    </div>
  );
};

export default ResultDisplay;
