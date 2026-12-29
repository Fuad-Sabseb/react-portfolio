import { personalInfo } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h2 className="greeting">{personalInfo.greeting}</h2>
        <h1 className="main-name">{personalInfo.name}</h1>

    
        <div className="wrapper">
          <h2 className="static-txt">I'm</h2>
          <ul className="Dynamic-txt">
            {personalInfo.roles.map((role, index) => (
              <li key={index}>{role}</li>
            ))}
          </ul>
        </div>

        <p className="description">{personalInfo.description}</p>

       
        <div className="social-icon">
          {personalInfo.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              title={social.name}
            >
              <i className={`fa ${social.icon}`}></i>
            </a>
          ))}
        </div>

        <div className="home-btn">
          <a href="#contact" className="btn">
            Hire Me
          </a>
          <a href="#project" className="btn">
            My Work
          </a>
        </div>
      </div>

      <div className="home-img">
        <img src={personalInfo.profileImage} alt={personalInfo.name} />
      </div>
    </section>
  );
}