import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cloud Architect & Backend Developer</h4>
                <h5>37degrees Inc — Chicago, IL</h5>
              </div>
              <h3>May 2025 – Feb 2026</h3>
            </div>
            <p>
              Architected a full-stack mobile app to provision and manage a network
              of IoT portable incubators, reducing device setup time by 90% via BLE
              to Wi-Fi credentialing on AWS Cloud. Engineered 15+ RESTful APIs
              enabling seamless remote management for 100+ researchers.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Application Developer Intern</h4>
                <h5>e-Zinc — Jersey City, NJ</h5>
              </div>
              <h3>May 2025 – Aug 2025</h3>
            </div>
            <p>
              Built a reinforcement learning model using Python & TensorFlow to
              optimize battery charging/discharging cycles, extending battery
              lifespan by 15%. Developed a predictive data pipeline health model
              by analyzing 1TB+ of performance data to forecast failures 30% sooner.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Software Engineer</h4>
                <h5>Persistent Systems — Pune, India</h5>
              </div>
              <h3>Sep 2021 – Aug 2024</h3>
            </div>
            <p>
              Designed scalable infrastructure using AWS (EC2, S3, VPC) to maintain
              20+ data crawlers. Led connector development for 10+ projects, achieved
              90%+ code coverage with JUnit reducing bugs by 72%. Awarded Top Talent
              Award — top 5% of 25,000 employees.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer Intern</h4>
                <h5>Mentogram Inc — Singapore</h5>
              </div>
              <h3>Dec 2020 – Sep 2021</h3>
            </div>
            <p>
              Developed an e-learning Android application using Java and Firebase
              for 300+ users. Integrated Google Firebase across web and mobile
              platforms, improving data synchronization by 25%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;