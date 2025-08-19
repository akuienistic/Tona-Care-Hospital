import Navbar from "./Navbar.jsx";
import Home from "./Home.jsx";
import OurServices from "./OurServices.jsx";
import AboutUs from "./AboutUs.jsx";
import OurMedTeam from "./OurMedTeam.jsx";
import ContactUs from "./ContactUs.jsx";
import Booking from "./Booking.jsx";
import Footer from "./Footer.jsx";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
    useEffect(() => {
      AOS.init({
        duration: 800,
        easing: "ease-in-out",
        once: false,
      });
    }, []);
  return (
    <>
      <Navbar />
      <main className="App w-full">
        <section id="home">
          <Home />
        </section>
        <section id="our-services">
          <OurServices />
        </section>
        <section id="about-us">
          <AboutUs />
        </section>
        <section id="med-team">
          <OurMedTeam />
        </section>
        <section id="contact-us">
          <ContactUs />
        </section>
        <section id="booking">
          <Booking />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
