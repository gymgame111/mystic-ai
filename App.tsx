import React, { useState } from 'react';
import MethodSelector from './components/MethodSelector';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { FortuneMethod, UserInputData } from './types';
import { generateFortunePrediction } from './services/geminiService';

enum AppStep {
  SELECT_METHOD,
  INPUT_DATA,
  LOADING,
  RESULT
}

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.SELECT_METHOD);
  const [selectedMethod, setSelectedMethod] = useState<FortuneMethod | null>(null);
  const [prediction, setPrediction] = useState<string>("");

  const handleMethodSelect = (method: FortuneMethod) => {
    setSelectedMethod(method);
    setStep(AppStep.INPUT_DATA);
  };

  const handleFormSubmit = async (data: UserInputData) => {
    if (!selectedMethod) return;

    setStep(AppStep.LOADING);
    
    // Simulate a bit of "mystical processing time" if API is too fast, gives better UX
    const minTime = new Promise(resolve => setTimeout(resolve, 2000));
    
    try {
        const [result] = await Promise.all([
            generateFortunePrediction(selectedMethod.id, data),
            minTime
        ]);
        setPrediction(result);
        setStep(AppStep.RESULT);
    } catch (error) {
        console.error(error);
        setPrediction("เกิดข้อผิดพลาดในการเชื่อมต่อกับจักรวาล กรุณาลองใหม่ภายหลัง");
        setStep(AppStep.RESULT);
    }
  };

  const resetApp = () => {
    setStep(AppStep.SELECT_METHOD);
    setSelectedMethod(null);
    setPrediction("");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-100 flex flex-col font-sarabun">
      {/* Header */}
      <header className="py-6 px-4 border-b border-white/5 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={resetApp}>
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </div>
                <div>
                    <h1 className="text-xl font-bold font-kanit tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">MysticAI</h1>
                    <p className="text-xs text-slate-400">หมอดูครอบจักรวาล</p>
                </div>
            </div>
            {selectedMethod && step !== AppStep.SELECT_METHOD && (
                <div className="text-sm text-slate-400 hidden sm:block">
                    กำลังใช้งาน: <span className="text-purple-300">{selectedMethod.title}</span>
                </div>
            )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 relative">
        {step === AppStep.SELECT_METHOD && (
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto py-8">
                <h2 className="text-4xl md:text-5xl font-bold font-kanit mb-4 text-white">
                    ค้นหาคำตอบของชีวิต
                </h2>
                <p className="text-lg text-slate-400 font-light">
                    เลือกศาสตร์การพยากรณ์ที่คุณต้องการ ให้ AI ช่วยไขความลับแห่งจักรวาลเพื่อคุณ
                </p>
            </div>
            <MethodSelector onSelect={handleMethodSelect} />
          </div>
        )}

        {step === AppStep.INPUT_DATA && selectedMethod && (
          <InputForm 
            method={selectedMethod} 
            onSubmit={handleFormSubmit}
            onBack={() => setStep(AppStep.SELECT_METHOD)}
          />
        )}

        {step === AppStep.LOADING && (
          <div className="flex flex-col items-center justify-center h-[50vh] space-y-6">
             <div className="relative w-32 h-32">
                <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-transparent border-b-indigo-500 border-l-transparent animate-spin"></div>
                <div className="absolute inset-4 rounded-full bg-slate-900 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 animate-pulse"><path d="M2 12h20"/><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>
                </div>
             </div>
             <p className="text-xl font-kanit text-purple-300 animate-pulse">กำลังสื่อสารกับจักรวาล...</p>
             <p className="text-sm text-slate-500">MysticAI กำลังวิเคราะห์ข้อมูลของคุณ</p>
          </div>
        )}

        {step === AppStep.RESULT && (
          <ResultDisplay 
            prediction={prediction} 
            onReset={resetApp} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2024 MysticAI. ความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ</p>
      </footer>
    </div>
  );
};

export default App;
