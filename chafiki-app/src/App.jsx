import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import CityBanner from "./components/CityBanner";
import Benefits from "./components/Benefits";
import MissionsRealisations from "./components/MissionsRealisations";
import MissionSpeciale from "./components/MissionSpeciale";
import Clients from "./components/Clients";
import BureauRelais from "./components/BureauRelais";
import NowStrip from "./components/NowStrip";
import EBusiness from "./components/EBusiness";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <CityBanner />
        <Benefits />
        <MissionsRealisations />
        <MissionSpeciale />
        <Clients />
        <BureauRelais />
        <NowStrip />
        <EBusiness />
      </main>
      <Footer />
    </>
  );
}
