// components/UI/SecondaryButton.jsx

import "@fontsource/cairo/600.css";

export default function SecondaryButton({ text, onClick }) {
    return (
      <button
        style={{
          fontFamily: '"Cairo", sans-serif',
          fontWeight: 600,
        }}
        onClick={onClick}
        className="w-[238px] h-[62px] cursor-pointer rounded-[6px] bg-[#33C5FF] text-[#EDEDEE] font-semibold text-[20px] leading-[30px] text-center hover:opacity-90 transition"
      >
        {text}
      </button>
    );
  }
  