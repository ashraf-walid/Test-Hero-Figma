
// src/App.js
import "./App.css";
import HeroSection from './components/HeroSection'
import HeroTitle from './components/HeroTitle'
import HeroDescription from './components/HeroDescription'
import ButtonsSection from './components/ButtonsSection'
import Footer from './components/LastSection'    

function App() {
  return (
    <div className="layout">
      <HeroSection/>
      <HeroTitle/>
      <HeroDescription/>
      <ButtonsSection/>
      <Footer/>
      <img src="/flags/abu-dhabi.svg" style={{ position: "absolute", top:"220px", left:"-9px", }} />
      <img src="/flags/arabic-coffee.svg" style={{ position: "absolute", top:"357px", left:"1355px", }} />
      <img src="/flags/arabic-language.svg" style={{ position: "absolute", top:"661px", left:"1222px", }} />
    </div>
  );
}

export default App;