import { useState } from "react";
import { personalInfo } from "../data/portfolio";

export default function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="about" id="about">
      <div className="about-section">
       
        <div className="profile-photo">
          <img src={personalInfo.profileImage} alt={personalInfo.name} />
        </div>


        <div className="about-text">
          <div className="main-txt">
            <h2>
              About <span>Me</span>
            </h2>
          </div>


          <p>{personalInfo.about.short}</p>

         

          {showMore && (
            <div className="about-more">
              {personalInfo.about.more.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}



          <button
            className="btn read-more-btn"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Read Less" : "Read More"}
          </button>
        </div>
      </div>
    </section>
  );
}