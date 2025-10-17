// src/components/HeroDescription.jsx

import "@fontsource/cairo/400.css";

export default function HeroDescription() {
  return (
    <p
      dir="rtl"
      className="w-[863px] mx-auto mt-[40px] text-[21px] leading-[30px] text-[#777777] text-center"
      style={{
        fontFamily: '"Cairo", sans-serif',
        fontWeight: 400,
      }}
    >
      سابقون، شركة تقنية ناشئة بأيدي عربية قوية تنافس الشركات العالمية في
      تحويل أفكارك لحلول رقمية متكاملة، لدينا فريق يعرف كيف يدمج بين الخبرة
      العالية والرؤية الاستراتيجية مع استخدام أدوات الذكاء الاصطناعي بذكاء دون
      الاعتماد الكلي عليه لنضمن إنك دايماً سابق بخطوة.
    </p>
  );
}
