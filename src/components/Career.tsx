import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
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
                <h4>Graphic Designer & Video Editor</h4>
                <h5>Freelance</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading independent design projects, providing end-to-end video editing and comprehensive brand identity design for diverse clients. Focus on modern aesthetics and engaging motion graphics.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analytics Virtual Intern</h4>
                <h5>Deloitte Australia</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed comprehensive data analytics job simulation. Analyzed complex datasets to extract actionable insights and applied visualization techniques to communicate findings.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cybersecurity Learner</h4>
                <h5>YUVA AI For All</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed "Inside the Mind of an Ethical Hacker" training. Gained foundational knowledge in cybersecurity principles, ethical hacking methodologies, and security best practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in AI & Data Science</h4>
                <h5>AKTU Univ.</h5>
              </div>
              <h3>2024-28</h3>
            </div>
            <p>
              Relevant coursework: Data Structures, Machine Learning, Web Development. Active participant in hackathons and coding competitions, leading cross-functional project teams.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
