import React from 'react';
import { MethodType, FortuneMethod } from './types';

// Icons as SVG components for better control
const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2"/><path d="M12 21v2"/><path d="M4.22 4.22l1.42 1.42"/><path d="M18.36 18.36l1.42 1.42"/><path d="M1 12h2"/><path d="M21 12h2"/><path d="M4.22 19.78l1.42-1.42"/><path d="M18.36 5.64l1.42-1.42"/></svg>
);
const HandIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>
);
const CardsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="14" height="20" rx="2" transform="rotate(-6 9 12)" /><rect x="8" y="2" width="14" height="20" rx="2" transform="rotate(6 15 12)" /></svg>
);
const FaceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
);
const HashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>
);
const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);

export const FORTUNE_METHODS: FortuneMethod[] = [
  {
    id: MethodType.THAI_ASTROLOGY,
    title: "โหราศาสตร์ไทย",
    description: "ทำนายดวงชะตาจากวันเดือนปีเกิดและเวลาตกฟากตามตำราไทยโบราณ",
    icon: <StarIcon />,
    requiresImage: false
  },
  {
    id: MethodType.WESTERN_ASTROLOGY,
    title: "โหราศาสตร์ตะวันตก",
    description: "วิเคราะห์พื้นดวงจากลัคนาและตำแหน่งดาวตามหลักสากล (Zodiac)",
    icon: <SunIcon />,
    requiresImage: false
  },
  {
    id: MethodType.TAROT,
    title: "ไพ่ยิปซี",
    description: "เปิดไพ่เพื่อหาคำตอบของชีวิต ปัญหาความรัก การงาน และการเงิน",
    icon: <CardsIcon />,
    requiresImage: false
  },
  {
    id: MethodType.PALMISTRY,
    title: "ดูดวงลายมือ",
    description: "วิเคราะห์เส้นลายมือ วาสนา ชีวิต และความรักจากรูปถ่ายมือของคุณ",
    icon: <HandIcon />,
    requiresImage: true
  },
  {
    id: MethodType.FACE_READING,
    title: "โหงวเฮ้ง",
    description: "วิเคราะห์ลักษณะใบหน้า เพื่อดูวาสนาและโอกาสในชีวิต",
    icon: <FaceIcon />,
    requiresImage: true
  },
  {
    id: MethodType.NUMEROLOGY,
    title: "เลขศาสตร์",
    description: "วิเคราะห์พลังตัวเลขจากเบอร์โทรศัพท์ หรือวันเกิด",
    icon: <HashIcon />,
    requiresImage: false
  },
  {
    id: MethodType.DREAM_INTERPRETATION,
    title: "ทำนายฝัน",
    description: "ตีความความหมายที่ซ่อนอยู่ในความฝันพร้อมเลขนำโชค",
    icon: <MoonIcon />,
    requiresImage: false
  }
];

export const TAROT_CARDS = [
  "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
  "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
  "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
  "The Devil", "The Tower", "The Star", "The Moon", "The Sun",
  "Judgement", "The World"
];
