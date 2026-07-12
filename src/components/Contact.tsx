import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:anshit.singh18@gmail.com"
                data-cursor="disable"
              >
                Email — anshit.singh18@gmail.com
              </a>
            </p>
            <p>
              <a
                href="https://www.linkedin.com/in/anshit-singh-rajput/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — anshit-singh-rajput
              </a>
            </p>

            <h4>Education</h4>
            <p>
              M.S. in Computer Science, State University of New York, Binghamton — May 2026 (GPA: 3.9)
            </p>
            <p>
              B.Tech in Information Technology, MIT-Art, Design and Technology University, Pune — May 2021
            </p>
          </div>

          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Anshit18"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/anshit-singh-rajput/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:anshit.singh18@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>

          <div className="contact-box">
            <h2>
              Let’s build something <br /> <span>useful together.</span>
            </h2>
            <h5>
              <MdCopyright /> 2026 Anshit Singh Rajput
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;