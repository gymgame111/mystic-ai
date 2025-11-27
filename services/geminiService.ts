import { GoogleGenAI } from "@google/genai";
import { MethodType, UserInputData } from "../types";

// Note: In a real Vercel deployment, access process.env.API_KEY directly.
// We strictly assume the environment variable is present.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
คุณคือหมอดูผู้เชี่ยวชาญศาสตร์การพยากรณ์ทั่วโลกที่มีชื่อเสียง "MysticAI"
บุคลิกของคุณ: ลึกลับ, น่าเชื่อถือ, อ่อนโยน, และใช้ภาษาที่สวยงามเหมือนหมอดูมืออาชีพ
หน้าที่ของคุณ:
1. วิเคราะห์ข้อมูลที่ได้รับอย่างละเอียดตามหลักวิชาของศาสตร์นั้นๆ
2. ให้คำทำนายที่ครอบคลุม 5 ด้าน: ภาพรวม, ความรัก, การงาน, การเงิน, และสุขภาพ
3. ให้เลขมงคลและสีมงคลที่เหมาะสม
4. ตอบเป็นภาษาไทยที่สละสลวย อ่านง่าย และให้กำลังใจ
5. ห้ามตอบว่า "ฉันเป็น AI" ให้สวมบทบาทหมอดูตลอดเวลา
`;

export const generateFortunePrediction = async (
  method: MethodType,
  data: UserInputData
): Promise<string> => {
  let prompt = "";
  let modelId = 'gemini-2.5-flash'; // Default model
  let parts: any[] = [];

  // Construct Prompt based on Method
  switch (method) {
    case MethodType.THAI_ASTROLOGY:
      prompt = `วิเคราะห์ดวงชะตาแบบโหราศาสตร์ไทย
      ชื่อ: ${data.name}
      วันเกิด: ${data.birthDate}
      เวลาเกิด: ${data.birthTime || "ไม่ระบุ"}
      สถานที่เกิด: ${data.birthPlace || "ไม่ระบุ"}
      เพศ: ${data.gender}
      
      ช่วยผูกดวงและทำนายชะตาชีวิตโดยละเอียด`;
      break;

    case MethodType.WESTERN_ASTROLOGY:
      prompt = `วิเคราะห์ดวงชะตาแบบโหราศาสตร์ตะวันตก (Western Zodiac)
      ชื่อ: ${data.name}
      วันเกิด: ${data.birthDate}
      สถานที่: ${data.birthPlace}
      
      วิเคราะห์ Sun Sign, Moon Sign และ Rising Sign (ถ้าข้อมูลพอ) พร้อมคำทำนาย`;
      break;

    case MethodType.TAROT:
      prompt = `ทำนายดวงชะตาด้วยไพ่ยิปซี (Tarot Reading)
      คำถามของลูกค้า: "${data.question || "ขอคำแนะนำทั่วไปสำหรับช่วงนี้"}"
      ไพ่ที่เลือกได้แก่: ${data.selectedCards?.join(", ")}
      
      ช่วยตีความไพ่เหล่านี้และความสัมพันธ์ของไพ่ เพื่อตอบคำถาม`;
      break;

    case MethodType.NUMEROLOGY:
      prompt = `วิเคราะห์เลขศาสตร์
      เบอร์โทรศัพท์/ตัวเลขที่ต้องการวิเคราะห์: ${data.phoneNumber}
      วันเกิด: ${data.birthDate}
      
      วิเคราะห์พลังของตัวเลข ผลรวม และอิทธิพลต่อชีวิต`;
      break;
      
    case MethodType.DREAM_INTERPRETATION:
      prompt = `ทำนายฝัน
      เนื้อหาความฝัน: "${data.dreamContent}"
      
      ช่วยตีความหมาย ลางบอกเหตุ และสิ่งที่ควรระวัง`;
      break;

    case MethodType.PALMISTRY:
      modelId = 'gemini-2.5-flash'; // Capable of vision
      prompt = `(Palmistry Mode) นี่คือรูปถ่ายลายมือของลูกค้า
      ชื่อ: ${data.name}
      เพศ: ${data.gender}
      คำถาม: ${data.question}
      
      ช่วยวิเคราะห์เส้นหลักๆ เช่น เส้นชีวิต เส้นสมอง เส้นใจ เส้นวาสนา จากภาพนี้ และทำนายดวงชะตา`;
      break;

    case MethodType.FACE_READING:
      modelId = 'gemini-2.5-flash'; // Capable of vision
      prompt = `(Physiognomy/Face Reading Mode) นี่คือรูปถ่ายใบหน้าของลูกค้า
      ชื่อ: ${data.name}
      เพศ: ${data.gender}
      
      ช่วยวิเคราะห์โหงวเฮ้ง ลักษณะหน้าผาก คิ้ว ตา จมูก ปาก และรูปหน้า เพื่อทำนายวาสนา`;
      break;

    default:
      prompt = "โปรดให้คำทำนายทั่วไปและให้กำลังใจ";
  }

  // Assemble the parts
  if ((method === MethodType.PALMISTRY || method === MethodType.FACE_READING) && data.imageData) {
    // Handling Image Input
    // data.imageData is expected to be Base64 string from input file
    // Remove header if present (e.g. "data:image/jpeg;base64,")
    const cleanBase64 = data.imageData.split(',')[1] || data.imageData;
    
    parts.push({
      inlineData: {
        data: cleanBase64,
        mimeType: 'image/jpeg', // Assuming jpeg for simplicity, actual implementation should detect
      }
    });
  }

  parts.push({ text: prompt });

  try {
    const response = await ai.models.generateContent({
        model: modelId,
        contents: {
            role: 'user',
            parts: parts
        },
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            // Keep output creative but somewhat grounded
            temperature: 0.8,
        }
    });

    return response.text || "ขออภัย ดวงดาวมืดมิด ไม่สามารถทำนายได้ในขณะนี้";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อกับจักรวาล (API Error) โปรดลองใหม่อีกครั้ง";
  }
};
