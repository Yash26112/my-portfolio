import "./App.css";

function App() {
  return (
    <>
      {/* Navigation */}
      <nav>
        <h2>Yash Yadav</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home">
        <p className="intro">HELLO, I'M</p>

        <h1>Yash Yadav</h1>

        <h2>Computer Science Student</h2>

        <p className="tagline">
          Software Developer | Cloud & DevOps Enthusiast | AI/ML Learner
        </p>

        <p className="description">
          I build practical software solutions and explore cloud infrastructure,
          DevOps, automation, and modern application development.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-button">
            View My Projects
          </a>

          <a
            href="/Yash-Yadav-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            View Resume
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>

        <div className="social-buttons">
          <a
            href="https://github.com/Yash26112"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/yash-yadav-822857336"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <hr />

      {/* About */}
      <section id="about">
        <h2>About Me</h2>

        <p>
          I am a Computer Science student with an interest in software
          development, cloud computing, DevOps, Linux administration,
          infrastructure automation, and artificial intelligence.
        </p>

        <p>
          I enjoy working on practical projects involving application
          development, cloud infrastructure, containerization, automation, and
          system monitoring.
        </p>
      </section>

      <hr />

      {/* Skills */}
      <section id="skills">
        <h2>Technical Skills</h2>

        <p className="section-intro">
          Technologies and tools I use to build, deploy, and manage software
          applications and cloud infrastructure.
        </p>

        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-icon">☁️</div>
            <h3>AWS & Cloud</h3>
            <p>EC2 • S3 • IAM • VPC • Security Groups</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🐳</div>
            <h3>Docker</h3>
            <p>Containerization • Docker Images • Containers</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🐧</div>
            <h3>Linux</h3>
            <p>Linux Administration • Shell Scripting • Server Monitoring</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">☕</div>
            <h3>Programming</h3>
            <p>Java • Python • C++ • JavaScript</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚙️</div>
            <h3>CI/CD & DevOps</h3>
            <p>Git • GitHub • CI/CD • Automation</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚛️</div>
            <h3>Web Development</h3>
            <p>React • Node.js • HTML • CSS • SQL</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">📊</div>
            <h3>System Monitoring</h3>
            <p>CPU • Memory • Disk Monitoring • Reporting</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔐</div>
            <h3>Networking & Security</h3>
            <p>VPC • Security Groups • Network Security</p>
          </div>
        </div>
      </section>

      <hr />

      {/* Projects */}
      <section id="projects">
        <h2>Projects</h2>

        <article>
          <h3>AWS Cloud Project</h3>
          <h4>Cloud-Based Web Application Deployment</h4>

          <p>
            Designed and deployed a scalable web application on AWS using EC2,
            S3, IAM, VPC, and Security Groups.
          </p>

          <p>
            Configured secure user access through IAM policies, managed
            networking using VPC and Security Groups, and hosted application
            assets using Amazon S3.
          </p>

          <p>
            Focused on security, scalability, and effective cloud resource
            management.
          </p>

          <strong>Technologies:</strong>
          <p>AWS • EC2 • S3 • IAM • VPC • Security Groups</p>
        </article>

        <article>
          <h3>Dockerized Web Application</h3>

          <p>
            Containerized a Python-based web application using Docker to
            simplify deployment and maintain consistency across development
            environments.
          </p>

          <p>
            Created Docker images, managed containers, and improved application
            portability and deployment efficiency.
          </p>

          <strong>Technologies:</strong>
          <p>Python • Docker • Linux</p>
        </article>

        <article>
          <h3>Linux Server Monitoring System</h3>

          <p>
            Developed a Linux-based server monitoring solution using Python and
            Shell scripting to track CPU, memory, and disk utilization.
          </p>

          <p>
            Automated health monitoring tasks and generated resource usage
            reports for practical server administration.
          </p>

          <strong>Technologies:</strong>
          <p>Linux • Python • Shell Scripting</p>
        </article>

        <article>
          <h3>Automated CI/CD Pipeline</h3>

          <p>
            Designed an automated CI/CD workflow to streamline application
            testing and deployment.
          </p>

          <p>
            Focused on automating repetitive development tasks and improving
            consistency throughout the software delivery process.
          </p>

          <strong>Technologies:</strong>
          <p>Git • GitHub • CI/CD • Linux • Docker</p>
        </article>

        <article>
          <h3>Speech Emotion Recognition Using Machine Learning</h3>

          <p>
            Developed a speech emotion recognition system using machine learning
            and audio feature extraction techniques.
          </p>

          <ul>
            <li>
              Extracted MFCC, pitch, and spectral features from speech signals
              for emotion classification.
            </li>

            <li>
              Evaluated machine learning classification models for potential
              applications in virtual assistants and sentiment-aware systems.
            </li>
          </ul>

          <strong>Technologies:</strong>
          <p>
            Python • Machine Learning • Audio Processing • Feature Extraction
          </p>
        </article>
      </section>

      <hr />

      {/* Experience */}
      <section id="experience">
        <h2>Experience</h2>

        {/* Current Job */}
        <article>
          <h3>Cloud Support Engineer</h3>

          <h4>Bharat Cloud Services</h4>

          <p className="experience-date">August 2026 – Present</p>

          <p>
            Currently working as a Cloud Support Engineer, supporting cloud
            infrastructure and assisting with cloud operations, troubleshooting,
            monitoring, and technical support.
          </p>

          <strong>Focus:</strong>

          <p>
            Cloud Infrastructure • Technical Support • Troubleshooting •
            Monitoring • Cloud Operations
          </p>
        </article>

        {/* DRDO Internship */}
        <article>
          <h3>Software Development Intern</h3>

          <h4>SSPL, Defence Research & Development Organisation (DRDO)</h4>

          <p className="experience-date">May 2025 – July 2025</p>

          <h4>HR Mentor — Full Stack Website</h4>

          <p>
            Developed a dual-dashboard web application that enabled HR
            administrators and mentors to manage interns, assign projects,
            monitor internship activities, and issue certificates.
          </p>

          <ul>
            <li>
              Developed separate dashboards for HR administrators and mentors.
            </li>

            <li>
              Implemented secure role-based authentication and access control.
            </li>

            <li>Designed a responsive user interface using Bootstrap.</li>

            <li>
              Designed and optimized a relational database using SQL Server for
              efficient internship data management and real-time tracking.
            </li>
          </ul>

          <strong>Technologies:</strong>

          <p>ASP.NET • C • SQL Server • Bootstrap</p>

          <a
            href="/DRDO-Internship-Certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-button"
          >
            View Internship Certificate
          </a>
        </article>

        {/* Social Project */}
        <article>
          <h3>Social Project Intern</h3>

          <h4>Prajna Foundation</h4>

          <p>
            Contributed more than 80 hours to educational and social initiatives
            focused on supporting rural students.
          </p>

          <ul>
            <li>Conducted educational sessions for rural students.</li>

            <li>Assisted in planning and delivering educational activities.</li>

            <li>
              Developed communication, teamwork, presentation, and
              problem-solving skills through direct community engagement.
            </li>
          </ul>
        </article>
      </section>

      <hr />

      {/* Education */}
      <section id="education">
        <h2>Education</h2>

        <article>
          <h3>Bachelor of Technology in Computer Science & Engineering</h3>

          <h4>Amity University, Noida</h4>

          <p>2022 – 2026</p>

          <p>
            <strong>CGPA:</strong> 7.37 / 10
          </p>

          <p>
            Focused on software development, cloud computing, databases,
            operating systems, computer networks, artificial intelligence, and
            system design.
          </p>
        </article>
      </section>

      <hr />

      {/* Certifications */}
      <section id="certifications">
        <h2>Certifications</h2>

        <ul>
          <li>
            <strong>Technical Communication for Engineers</strong>
            <br />
            SWAYAM NPTEL — November 2024
          </li>

          <li>
            <strong>Design Thinking</strong>
            <br />
            SWAYAM NPTEL — April 2024
          </li>
        </ul>
      </section>

      <hr />

      {/* Areas of Interest */}
      <section id="interests">
        <h2>Areas of Interest</h2>

        <p>
          Cloud Computing • DevOps • Infrastructure Automation • Site
          Reliability Engineering • Linux Administration
        </p>

        <p>
          Network Security • Distributed Systems • System Design • Cloud
          Infrastructure
        </p>
      </section>

      <hr />

      {/* Contact */}
      <section id="contact">
        <h2>Contact Me</h2>

        <p>
          📞 Phone: <a href="tel:7042481013">7042481013</a>
        </p>

        <p>📧 Email: your-email@example.com</p>

        <p>
          🔗 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/yash-yadav-822857336"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn Profile
          </a>
        </p>

        <p>
          💻 GitHub:{" "}
          <a
            href="https://github.com/Yash26112"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Profile
          </a>
        </p>
      </section>
    </>
  );
}

export default App;
