import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="skills-title">
        MY <span>SKILLS</span>
      </h2>

      <div className="skills-tree">
        <div className="skill-main">MY SKILLS</div>

        <div className="branches">
          <div className="skill-group left">
            {skills.frontend.map((skill) => (
              <div key={skill} className="skill-tag">
                {skill}
              </div>
            ))}
          </div>

        
          <div className="skill-group right">
            {skills.backend.map((skill) => (
              <div key={skill} className="skill-tag">
                {skill}
              </div>
            ))}
          </div>
        </div>



        <div className="bottom-skills">
          {skills.other.map((skill) => (
            <div key={skill} className="skill-tag">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}