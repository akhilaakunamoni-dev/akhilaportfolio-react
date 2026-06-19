import { FaMapMarkerAlt } from "react-icons/fa";

function About() {
  return (
    <div className="page">
      <h1>About Me</h1>

      <div className="about-container">
        <div className="pin-circle">
          <FaMapMarkerAlt size={40} />
          <p>Hyderabad</p>
        </div>

        <div className="about-text">
          <p>
            I'm a React Developer passionate about building
            modern web applications and user-friendly interfaces.
          </p>

          <p>
            I enjoy learning new technologies and creating
            responsive websites.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;