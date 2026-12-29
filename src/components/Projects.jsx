import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="project" id="project">
      <div className="main-txt">
        <h2>
          Latest <span>Projects</span>
        </h2>
      </div>

      <div className="container-1">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`profile card-${project.id}`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${project.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="contents">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}