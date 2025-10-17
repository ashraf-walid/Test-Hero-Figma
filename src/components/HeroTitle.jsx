// src/components/HeroTitle.jsx

import "@fontsource/tajawal/800.css";

export default function HeroTitle() {
  return (
    <div className="w-[1105px] h-[279px] text-center mx-auto relative">
      <h1
        dir="rtl"
        className="relative text-[#626262] text-[62px] leading-[101px] tracking-[-3.5px] font-extrabold"
        style={{ fontFamily: '"Tajawal", sans-serif' }}
      >
        {/* Decorative images */}
        <img
          src="/group.svg"
          alt="group"
          className="absolute top-[35px] left-[435px] w-[370px] h-[240px]"
        />
        <img
          src="/cursor.svg"
          alt="cursor"
          className="absolute top-[214px] left-[780px]"
        />
        <img
          src="/tag.svg"
          alt="tag"
          className="absolute top-[130px] left-[25px]"
        />

        {/* Text content */}
        مستقبل علامتك التجارية يبدأ من هنا<br />
        بدعم تقني،
        <span className="text-[#33C5FF]"> تفكير إبداعي </span>
        ، وتنفيذ لا يرضى بأقل من التميز.
      </h1>
    </div>
  );
}
