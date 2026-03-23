import "./HomePage.css";
import { useNavigate } from "react-router-dom";
import logo from "../../images/iteration-1-images/logo.svg";
import homeBanner from "../../images/iteration-1-images/home-banner.png";

function HomePage() {
  const navigate = useNavigate();

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <img src={homeBanner} alt="Pizza banner" className="landing-bg" />
        <div className="landing-overlay">
          <img src={logo} alt="Teknolojik Yemekler" className="landing-logo" />
          <h1>
            KOD ACIKTIRIR
            <br />
            PİZZA, DOYURUR
          </h1>
          <button type="button" onClick={() => navigate("/pizza")}>ACIKTIM</button>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
