function ProjectCard({ title, description, tech }) {
  return (
    <div className="project-card">
      <h2>{title}</h2>

      <p className="project-description">
        {description}
      </p>

      <h4>Technologies Used:</h4>

      <p>{tech}</p>
    </div>
  );
}

export default ProjectCard;