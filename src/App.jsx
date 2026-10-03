import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import Footer from "./components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative">
        {/* StarsCanvas as background */}
        <StarsCanvas />
        

        {/* Main content */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Tech />
          <Works />
          <Contact />
          <Footer/>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
