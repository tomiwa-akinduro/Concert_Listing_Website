import Hello from "./components/Hello";
import makersLogo from "./assets/Makers-Logo.png";
import Gig from "./components/Gig"
import "./Gig.css"
import "./App.css";

function App() {
  return (
    <div className="gig-list">
      <Gig
        name="Nemzzz"
        image="https://www.moshtix.com.au/uploads/bfff56c8-0dce-4c7c-920b-dec2763b0cf6x600x600"
        description="The Locked In Tour is Manchester rapper Nemzzz's 22-date headline run across Europe and the UK in support of his 17-track mixtape Locked In"
        date_time="Date: 03/12/2026. Time: 19:00"
        location="Location: O2 Institute Birmingham, UK"
      />
      <Gig
        name="Luna Vale"
        image="https://picsum.photos/seed/lunavale/600/600"
        description="Indie-pop singer Luna Vale brings her Midnight Static Tour to the UK, playing songs from her debut album Glasshouse alongside brand new material."
        date_time="Date: 14/01/2027. Time: 20:00"
        location="Location: Albert Hall, Manchester, UK"
      />
      <Gig
        name="The Copper Kings"
        image="https://picsum.photos/seed/copperkings/600/600"
        description="Four-piece rock band The Copper Kings return for one night only, celebrating ten years since their breakthrough record Rust & Thunder."
        date_time="Date: 21/02/2027. Time: 19:30"
        location="Location: O2 Academy Brixton, London, UK"
      />
    </div>
  );
}

export default App;
