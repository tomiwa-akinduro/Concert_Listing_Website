import Hello from "./components/Hello";
import makersLogo from "./assets/Makers-Logo.png";
import Gig from "./components/Gig"
import "./Gig.css"
import "./App.css";

function App() {
  return (
    <>
      <Gig name="Nemzzz" image="https://www.moshtix.com.au/uploads/bfff56c8-0dce-4c7c-920b-dec2763b0cf6x600x600" />
      <Gig description="The Locked In Tour is Manchester rapper Nemzzz's 22-date headline run across Europe and the UK in support of his 17-track mixtape Locked In"/>
      <Gig date_time="Date: 03/12/2026. Time: 19:00" location="Location: O2 Institute Birmingham, UK"/>
    </>
  );
}

export default App;
