import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="page">
      <h1>Projects</h1>

      <div className="project-grid">

        <ProjectCard
          title="Weather App"
          description="Developed a responsive weather application that fetches real-time weather data using APIs. Users can search for any city and view current temperature, humidity, wind speed, and weather conditions."
          tech="React, JavaScript, CSS, Weather API"
        />

        <ProjectCard
          title="Todo Application"
          description="Created a task management application that allows users to add, edit, delete, and mark tasks as completed. Implemented local storage to retain tasks even after refreshing the page."
          tech="React, JavaScript, CSS"
        />

        <ProjectCard
          title="E-Commerce Website"
          description="Built an online shopping platform featuring product listings, category filtering, cart functionality, and responsive design. Focused on providing a smooth user experience."
          tech="React, Redux, JavaScript, CSS"
        />

      </div>
    </div>
  );
}

export default Projects;