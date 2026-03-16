export const dict = {
  th: {
    brand: "Sum-Si-Sum-Ha",
    nav: {
      home: "หน้าแรก",
      wheel: "สุ่มวงล้อ",
      number: "สุ่มตัวเลข",
      drinkWheel: "วงล้อปาร์ตี้",
    },
    home: {
      badge: "สุ่มง่าย สวย สนุก",
      title: "สุ่มทุกอย่างได้ในแอปเดียว",
      subtitle:
        "ใช้สำหรับสุ่มชื่อคน สิ่งของ ตัวเลขจับฉลาก และวงล้อปาร์ตี้ ด้วย UI สวยลื่นและแอนิเมชันจัดเต็ม",
      ctaPrimary: "เริ่มสุ่มวงล้อ",
      ctaSecondary: "สุ่มตัวเลข",
      featuresTitle: "ฟีเจอร์หลัก",
      featureWheelTitle: "สุ่มวงล้อ",
      featureWheelDesc: "สุ่มชื่อคน หรือ สิ่งของ ด้วยวงล้อแอนิเมชัน",
      featureNumberTitle: "สุ่มตัวเลข",
      featureNumberDesc: "จับฉลากของขวัญปีใหม่ และสุ่มเลขแบบไม่ซ้ำ",
      featureDrinkTitle: "วงล้อปาร์ตี้",
      featureDrinkDesc: "สุ่มทิศทางสำหรับเกมปาร์ตี้แบบสนุก ๆ",
    },
    wheel: {
      title: "สุ่มวงล้อ",
      subtitle: "ใส่ชื่อคนหรือสิ่งของ แล้วหมุนวงล้อเพื่อหาผู้โชคดี",
      inputLabel: "รายชื่อ / สิ่งของ",
      inputPlaceholder: "เช่น\nตังค์\nปอนด์\nของขวัญ A",
      spin: "หมุนวงล้อ",
      reset: "รีเซ็ต",
      result: "ผลลัพธ์",
    },
    number: {
      title: "สุ่มตัวเลข",
      subtitle: "ใช้สุ่มเลขจับฉลากของขวัญ งานอีเวนต์ หรือเลือกผู้โชคดี",
      min: "เลขต่ำสุด",
      max: "เลขสูงสุด",
      draw: "สุ่มเลข",
      reset: "รีเซ็ต",
      result: "ผลลัพธ์",
      history: "ประวัติ",
      unique: "ไม่ซ้ำ",
      duplicat: "ซ้ำ",
    },
    drink: {
      title: "วงล้อปาร์ตี้",
      subtitle: "หมุนวงล้อเพื่อสุ่มทิศทางในเกมปาร์ตี้",
      spin: "หมุนวงล้อ",
      result: "ได้ทิศทาง",
    },
  },
  en: {
    brand: "Sum-Si-Sum-Ha",
    nav: {
      home: "Home",
      wheel: "Wheel Picker",
      number: "Number Draw",
      drinkWheel: "Party Wheel",
    },
    home: {
      badge: "Beautiful random app",
      title: "Randomize everything in one beautiful app",
      subtitle:
        "Pick names, items, lucky numbers, and party directions with smooth motion and a premium UI.",
      ctaPrimary: "Start Wheel Picker",
      ctaSecondary: "Try Number Draw",
      featuresTitle: "Core Features",
      featureWheelTitle: "Wheel Picker",
      featureWheelDesc: "Spin a stylish wheel for names and items",
      featureNumberTitle: "Number Draw",
      featureNumberDesc: "Perfect for New Year gift exchange and lucky draws",
      featureDrinkTitle: "Party Wheel",
      featureDrinkDesc: "Fun direction-based random wheel for party games",
    },
    wheel: {
      title: "Wheel Picker",
      subtitle: "Add names or items, then spin to find the winner",
      inputLabel: "Names / Items",
      inputPlaceholder: "Example\nTang\nPond\nGift A",
      spin: "Spin Wheel",
      reset: "Reset",
      result: "Result",
    },
    number: {
      title: "Number Draw",
      subtitle: "Use it for raffles, events, gift exchange, and lucky numbers",
      min: "Minimum",
      max: "Maximum",
      draw: "Draw Number",
      reset: "Reset",
      result: "Result",
      history: "History",
    },
    drink: {
      title: "Party Wheel",
      subtitle: "Spin a playful direction wheel for party games",
      spin: "Spin Wheel",
      result: "Direction",
    },
  },
} as const;

export type Locale = keyof typeof dict;

export function getDictionary(locale: string) {
  return dict[(locale as Locale) || "en"] ?? dict.en;
}
