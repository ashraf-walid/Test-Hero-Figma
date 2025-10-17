// src/components/Footer.jsx

import "@fontsource/cairo/500.css";

function Footer() {
  return (
    <div className="mx-auto w-fit mt-20 relative">
      <p 
      style={{fontFamily: '"Cairo", sans-serif',fontWeight: 500,}}
      className="text-[#626262] font-medium text-[16px] mb-6"
      
      >
          النجاح لا يحتاج تقنيات وأدوات بقدر ما يحتاج فريق يفهمك، يفكر معك ويأسس طموحك ويبني مشروعك على المدى البعيد
      </p>
      <img src="/footerSVG.svg" />
      <div className="absolute border-[#DDE1E3] border-[1px] rotate-1 w-[971px] h-[150px]  top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"/>
      <div className="absolute border-[#DDE1E3] border-[1px] -rotate-[2.2deg] w-[971px] h-[150px]  top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"/>
    </div>
  );
}

export default Footer;
