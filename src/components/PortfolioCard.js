import { useState } from "react";
import Skills from "./Skills";

const images = [
  "https://i.pravatar.cc/150?img=12",
  "https://i.pravatar.cc/150?img=32",
  "https://i.pravatar.cc/150?img=52"
];

function PortfolioCard() {
  const [dark, setDark] = useState(false);
  const [likes, setLikes] = useState(128);
  const [index, setIndex] = useState(0);

  return (
    <div className={`portfolio-wrapper ${dark ? "dark" : ""}`}>
      <button className="toggle" onClick={() => setDark(!dark)}>
        🌙 Toggle theme
      </button>

      <div className="portfolio-card">
        <img src={images[index]} alt="profile" className="avatar" />

        <h2>TuteDude</h2>
        <h4>Product Designer & Frontend Engineer</h4>

        <p>
          I design and build calm, focused product experiences for fast-moving
          teams. Currently exploring AI-assisted interfaces, design systems, and
          high-performance UI engineering.
        </p>

        <Skills
          skills={[
            "Design Systems",
            "React",
            "TypeScript",
            "Figma",
            "Prototyping",
            "Accessibility"
          ]}
        />

        <div className="footer">
          <span onClick={() => setIndex((index + 1) % images.length)}>
            ⬅ ➡
          </span>

          <span>1 / 4</span>

          <span onClick={() => setLikes(likes + 1)}>❤️ {likes}</span>

          <button className="contact">Contact</button>
        </div>
      </div>
    </div>
  );
}

export default PortfolioCard;

