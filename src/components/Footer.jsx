import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer>
      <div className="Footer-txt">
        <h4>
          {personalInfo.name} | {personalInfo.title}
        </h4>
      </div>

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

      <p>{personalInfo.name} | © 2026 All rights reserved.</p>
    </footer>
  );
}