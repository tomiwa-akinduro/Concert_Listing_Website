import Hello from "./components/Hello";
import makersLogo from "./assets/Makers-Logo.png";
import Gig from "./components/Gig"
import "./Gig.css"
import "./App.css";

function App() {
  return (
    <>
      <Hello name="World" />
      <img className="logo" src={makersLogo}></img>
      <Gig/>
    </>
  );
}

export default App;
