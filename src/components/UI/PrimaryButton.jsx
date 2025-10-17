// components/UI/PrimaryButton.jsx

import "@fontsource/cairo/500.css";

export default function PrimaryButton({ text, onClick }) {
    return (
      <button
        style={{
          fontFamily: '"Cairo", sans-serif',
          fontWeight: 500,
        }}
        onClick={onClick}
        className="w-[265px] h-[62px] cursor-pointer rounded-[6px] bg-[#9757D7] text-[#EDEDEE] font-medium text-[20px] leading-[30px] text-center hover:opacity-90 transition"
      >
        {text}
      </button>
    );
  }
  