import React, { useState, useRef } from 'react';
import { FortuneMethod, MethodType, UserInputData } from '../types';
import { TAROT_CARDS } from '../constants';

interface InputFormProps {
  method: FortuneMethod;
  onSubmit: (data: UserInputData) => void;
  onBack: () => void;
}

const InputForm: React.FC<InputFormProps> = ({ method, onSubmit, onBack }) => {
  const [formData, setFormData] = useState<UserInputData>({
    name: '',
    gender: 'ไม่ระบุ',
    selectedCards: []
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setFormData(prev => ({ ...prev, imageData: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  const drawTarotCards = () => {
    // Randomly select 3 unique cards
    const shuffled = [...TAROT_CARDS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);
    setFormData(prev => ({ ...prev, selectedCards: selected }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-900/80 backdrop-blur-md rounded-2xl p-8 border border-slate-800 shadow-2xl">
      <div className="flex items-center gap-4 mb-6 border-b border-slate-700 pb-4">
        <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="flex items-center gap-2 text-purple-400">
           {method.icon}
           <h2 className="text-2xl font-bold text-white font-kanit">{method.title}</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Common Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">ชื่อ-นามสกุล (หรือชื่อเล่น)</label>
            <input
              type="text"
              name="name"
              required
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">เพศ</label>
            <select
              name="gender"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
              onChange={handleInputChange}
            >
              <option value="ไม่ระบุ">ไม่ระบุ</option>
              <option value="ชาย">ชาย</option>
              <option value="หญิง">หญิง</option>
              <option value="LGBTQ+">LGBTQ+</option>
            </select>
          </div>
        </div>

        {/* Date/Time for Astrology & Numerology */}
        {(method.id === MethodType.THAI_ASTROLOGY || method.id === MethodType.WESTERN_ASTROLOGY || method.id === MethodType.NUMEROLOGY) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">วันเดือนปีเกิด</label>
              <input
                type="date"
                name="birthDate"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                onChange={handleInputChange}
              />
            </div>
            {method.id !== MethodType.NUMEROLOGY && (
                <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">เวลาเกิด (ถ้าทราบ)</label>
                <input
                    type="time"
                    name="birthTime"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                    onChange={handleInputChange}
                />
                </div>
            )}
          </div>
        )}

        {/* Place of Birth */}
        {(method.id === MethodType.THAI_ASTROLOGY || method.id === MethodType.WESTERN_ASTROLOGY) && (
          <div>
             <label className="block text-sm font-medium text-slate-300 mb-1">สถานที่เกิด (จังหวัด/ประเทศ)</label>
             <input
              type="text"
              name="birthPlace"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
              onChange={handleInputChange}
            />
          </div>
        )}

        {/* Numerology Specific */}
        {method.id === MethodType.NUMEROLOGY && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">เบอร์โทรศัพท์ที่ต้องการทำนาย</label>
            <input
              type="tel"
              name="phoneNumber"
              required
              placeholder="0812345678"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
              onChange={handleInputChange}
            />
          </div>
        )}

         {/* Dream Interpretation */}
         {method.id === MethodType.DREAM_INTERPRETATION && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">เล่าความฝันของคุณ</label>
            <textarea
              name="dreamContent"
              required
              rows={4}
              placeholder="ฉันฝันว่า..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
              onChange={handleInputChange}
            />
          </div>
        )}

        {/* Tarot Section */}
        {method.id === MethodType.TAROT && (
          <div className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">สิ่งที่คุณอยากรู้ (คำถาม)</label>
                <input
                type="text"
                name="question"
                placeholder="ความรักช่วงนี้จะเป็นอย่างไร?"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                onChange={handleInputChange}
                />
            </div>
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-700 text-center">
                {formData.selectedCards && formData.selectedCards.length > 0 ? (
                    <div className="space-y-2">
                        <p className="text-purple-400 font-semibold">ไพ่ที่คุณได้:</p>
                        <div className="flex justify-center gap-4 flex-wrap">
                            {formData.selectedCards.map((card, idx) => (
                                <div key={idx} className="bg-slate-800 px-4 py-6 rounded border border-slate-600 w-24 h-32 flex items-center justify-center text-center text-xs animate-float" style={{animationDelay: `${idx * 0.2}s`}}>
                                    {card}
                                </div>
                            ))}
                        </div>
                        <button type="button" onClick={drawTarotCards} className="text-xs text-slate-400 hover:text-white underline mt-2">เลือกใหม่</button>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={drawTarotCards}
                        className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-full font-medium transition-all shadow-[0_0_15px_rgba(147,51,234,0.5)]"
                    >
                        🔮 สับไพ่และเสี่ยงทาย
                    </button>
                )}
            </div>
          </div>
        )}

        {/* Image Upload for Palm/Face */}
        {method.requiresImage && (
          <div className="space-y-4">
            <div>
                 <label className="block text-sm font-medium text-slate-300 mb-1">คำถามเพิ่มเติม (ถ้ามี)</label>
                 <input
                    type="text"
                    name="question"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                    onChange={handleInputChange}
                />
            </div>
            <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="image-upload"
                required
              />
              <label htmlFor="image-upload" className="cursor-pointer block">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
                ) : (
                  <div className="space-y-2">
                    <div className="text-4xl">📸</div>
                    <p className="text-slate-300">คลิกเพื่ออัปโหลดรูปภาพ</p>
                    <p className="text-xs text-slate-500">
                        {method.id === MethodType.PALMISTRY ? "ถ่ายรูปลายมือให้ชัดเจน" : "ถ่ายรูปหน้าตรง แสงสว่างเพียงพอ"}
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={(method.id === MethodType.TAROT && (!formData.selectedCards || formData.selectedCards.length === 0))}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          เริ่มทำนายดวงชะตา
        </button>
      </form>
    </div>
  );
};

export default InputForm;
