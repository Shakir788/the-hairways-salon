export const services = {
  grooming: [
    { name: "Hair Cut", price: "100" },
    { name: "Beard Trim / Shape", price: "80" },
    { name: "Hair Wash", price: "50" },
    { name: "Hair Styling", price: "50" },
    { name: "Threading (Eyebrow / Forehead)", price: "40 / 280" },
    { name: "Kids Hair Cut", price: "80" },
    { name: "Face Wax", price: "199" },
    { name: "Head Massage", price: "199" }
  ],
  advancedHair: [
    { name: "Keratin Treatment", price: "1999" },
    { name: "Smoothening Treatment", price: "1499" },
    { name: "Hair Botox", price: "2499" },
    { name: "KeraSmooth Treatment", price: "2799" }
  ],
  hairSpa: [
    { name: "Basic Hair Spa", price: "499" },
    { name: "Anti-Dandruff Hair Spa", price: "799" },
    { name: "Anti-Hair Fall Hair Spa", price: "799" },
    { name: "Frizz Control Treatment", price: "1299" }
  ],
  hairColor: [
    { name: "Grey Coverage (Regular)", price: "399" },
    { name: "Grey Coverage (L'Oréal)", price: "599" },
    { name: "Ammonia-Free Hair Color", price: "799" },
    { name: "Fashion Shades with Highlights", price: "1499" }
  ],
  facials: [
    { name: "Basic Facial", price: "399" },
    { name: "Gold Facial", price: "599" },
    { name: "Lotus Facial", price: "799" },
    { name: "Oxy Facial", price: "649" },
    { name: "Facial for Dry Skin", price: "949" },
    { name: "Facial for Oily Skin", price: "999" },
    { name: "Facial for Combination Skin", price: "1049" },
    { name: "Anti-Acne Facial", price: "1249" },
    { name: "Radiant Glow Facial", price: "1499" }
  ],
  cleanup: [
    { name: "Basic Clean-up", price: "299" },
    { name: "Lotus Clean-up", price: "499" },
    { name: "Clean-up for Dry Skin", price: "599" },
    { name: "Anti-Acne Clean-up", price: "649" },
    { name: "Face D-Tan", price: "399" }
  ],
  // YEH RAHA WO MISSING PART 
  combos: [
    { 
      name: "Entry Combo", 
      price: "299", 
      includes: ["Hair Cut", "Beard Trim", "Hair Wash", "Hair Styling", "Face Cleansing"] // [cite: 50-56]
    },
    { 
      name: "Value Combo", 
      price: "499", 
      includes: ["Hair Cut", "Beard Trim", "Hair Wash", "Hair Styling", "D-Tan"] // [cite: 64-69]
    },
    { 
      name: "Premium Grooming", 
      price: "799", 
      includes: ["Hair Cut", "Beard Trim", "Hair Wash", "Hair Styling", "Basic Hair Spa"] // [cite: 57-63]
    },
    { 
      name: "Luxury Combo", 
      price: "999", 
      includes: ["Hair Cut", "Beard Trim", "Hair Wash", "Hair Styling", "Basic Clean-Up", "D-Tan"] // [cite: 70-76]
    },
    { 
      name: "Complete Grooming Package", 
      price: "1999", 
      includes: ["Hair Cut", "Threading", "Beard Trim", "D-Tan", "Hair Wash", "Anti-Dandruff Hair Spa", "Hair Styling", "Lotus Facial"] // [cite: 77-87]
    }
  ]
};