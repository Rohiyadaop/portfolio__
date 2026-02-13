import { useEffect, useRef } from 'react';
import AOS from 'aos';
import emailjs from '@emailjs/browser';
import 'aos/dist/aos.css'; // import AOS styles
import './App.css';
import './style.css';

function App() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_zohg9y3', 'template_83niket', form.current, {
        publicKey: '6heq_ijwLcBQUfoyd',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          alert('Message sent successfully!');
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert('Failed to send message: ' + error.text);
        },
      );
  };

  useEffect(() => {
    AOS.init();

    // Interaction Logic (formerly in app.js)
    const video1 = document.getElementById('projectVideo1');
    const video2 = document.getElementById('projectVideo2');
    const video3 = document.getElementById('projectVideo3');
    const video4 = document.getElementById('projectVideo4');
    const sideBar = document.querySelector('.sidebar');
    const menu = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    const hoverSign = document.querySelector('.hover-sign');

    const videoList = [video1, video2, video3, video4];

    videoList.forEach((video) => {
      if (video) {
        video.addEventListener("mouseover", function () {
          video.play();
          if (hoverSign) hoverSign.classList.add("active");
        });
        video.addEventListener("mouseout", function () {
          video.pause();
          if (hoverSign) hoverSign.classList.remove("active");
        });
      }
    });

    if (menu && sideBar) {
      menu.addEventListener("click", function () {
        sideBar.classList.remove("close-sidebar");
        sideBar.classList.add("open-sidebar");
      });
    }

    if (closeIcon && sideBar) {
      closeIcon.addEventListener("click", function () {
        sideBar.classList.remove("open-sidebar");
        sideBar.classList.add("close-sidebar");
      });
    }

    // Cleanup function
    return () => {
      // Ideally we should remove event listeners here to be clean, 
      // but for this simple case, just ensuring the script doesn't re-run is the Main Fix.
      // The component doesn't seem to unmount, so it's fine.
    };
  }, []);

  return (
    <div className="container-body">
      <div className="container">
        <video className="back-vid" autoPlay loop muted playsInline src="videos/galaxy.mp4"></video>

        <header data-aos="fade-down" data-aos-duration="2000">
          <div className="left">
            <img src="images/miladicode.png" alt="logo" />
            <h2><span style={{ color: '#72a1dea2' }}>Rohit</span>Yadav</h2>
          </div>

          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="box-icons">
            <p><i className='bx bxl-youtube'></i></p>
            <a href="https://github.com/Rohiyadaop">
              <p><i className='bx bxl-github'></i></p>
            </a>
            <a
              href="https://www.linkedin.com/in/rohit-yadav-11778028a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
              <p><i className='bx bxl-linkedin-square'></i></p>
            </a>
          </div>

          <div className="menu-icon">
            <i className='bx bx-menu'></i>
          </div>
        </header>

        <div className="sidebar">
          <div className="close-icon">
            <i className='bx bx-x'></i>
          </div>

          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="social-sidebar">
            <a href="https://www.youtube.com/"><i className='bx bxl-youtube'></i></a>
            <a href="https://github.com/Rohiyadaop"><i className='bx bxl-github'></i></a>
            <a href="https://www.linkedin.com/in/rohit-yadav-11778028a"><i className='bx bxl-linkedin-square'></i></a>
          </div>
        </div>

        <div className="blackhole-box" data-aos="fade-down" data-aos-duration="2000">
          <video autoPlay loop muted playsInline src="videos/blackhole.mp4"></video>
        </div>

        <section className="hero">
          <div className="hero-info autoBlur" data-aos="fade-right" data-aos-duration="1000">
            <div className="hero-info-title">
              <i className='bx bxl-sketch'></i>
              AI-Powered Full Stack Developer | CSE Student
            </div>

            <h1 data-aos="fade-right" data-aos-duration="3000"> Building Intelligent
              <span className="gradient">&</span>
              Scalable Digital <span className="gradient">Solutions</span>
            </h1>

            <p>I'm a 3rd-year Computer Science student passionate about AI, Full Stack Development, and Problem
              Solving. I build smart web applications and AI-powered systems that solve real-world problems.
            </p>

            <button onClick={() => window.location.href = '#contact'}>
              <i className='bx bx-send'></i> Contact Me</button>
          </div>

          <div className="skills-video-box">
            <video className="skills-video autoBlur" autoPlay loop muted playsInline
              src="videos/hero-video.mp4"></video>
          </div>

          <div className="scroll-down"></div>
        </section>

        <section className="info-section" id="about">
          <h1 className="section-title autoDisplay">Hello,There👋</h1>
          <div className="info-cards">
            <div className="card">
              <h1>Hi, I'm Rohit Yadav 👋
              </h1>
              <p>I am a B.Tech Computer Science student focused on AI integration and full-stack development. I
                enjoy building real-world projects and solving complex algorithmic problems.
              </p>

              <img src="images/grid1.png" alt="" />
            </div>

            <div className="card">
              <h1>Tech Stack</h1>
              <p>My core stack includes React, Next.js, Node.js, Python, and MongoDB. I also work with Google
                Gemini API for AI integration and have strong foundations in Data Structures & Algorithms.
              </p>

              <img src="images/grid2.png" alt="" />
            </div>

            <div className="card">
              <h1>I’m very flexible with time zone communications & locations</h1>
              <p>I'm based in India and open to remote opportunities, internships, and collaborative tech
                projects.
              </p>

              <video src="videos/glob.mp4" autoPlay loop muted playsInline></video>

              <button><i className='bx bx-send'></i> Contact Me</button>
            </div>

            <div className="card">
              <h1>My Passion for Coding</h1>
              <p>I love solving problems using code and continuously improving my technical skills. Competitive
                programming and AI development are areas I actively explore.
              </p>

              <img src="images/grid4.png" alt="" />
            </div>
          </div>
        </section>
        {/* -------------------------------------------------------  */}
        <section className="my-project" id="projects">
          <h1 className="section-title autoDisplay">My Projects 👨‍💻</h1>

          <div className="project-card">
            <div className="project-vidbox autoBlur">
              <video loop id="projectVideo1" src="videos/project1.mp4"></video>
              <div className="hover-sign"></div>
            </div>
            <div className="project-info fadein-left">
              <h1>AI Health <span className="gradient">Chat Assistant</span></h1>
              <p>An intelligent AI-powered healthcare chat assistant that provides medical guidance using OpenAI’s GPT API with context-aware conversation and real-time interaction using WebSockets.</p>
              <button onClick={() => window.open("https://medical-ai-agent-ruddy.vercel.app/", "_blank")}><i className='bx bx-link-external'></i> Website</button>
            </div>
          </div>

          <div className="project-card">
            <div className="project-vidbox autoBlur">
              <video loop id="projectVideo2" src="videos/project2.mp4"></video>
            </div>
            <div className="project-info fadein-left">
              <h1> Titan <span className="gradient">Voice Assistant</span> </h1>
              <p>A Python-based intelligent desktop voice assistant capable of executing local commands and engaging in AI-based conversations using Generative AI (Gemini integration).</p>
              <button><i className='bx bx-link-external'></i> Website</button>
            </div>
          </div>

          <div className="project-card">
            <div className="project-vidbox autoBlur">
              <video loop id="projectVideo3" src="videos/project3.mp4"></video>
            </div>
            <div className="project-info fadein-left">
              <h1>Smart <span className="gradient">Indoor Farm</span></h1>
              <p>A smart greenhouse automation system designed to monitor and control environmental conditions such as temperature and humidity using sensor data processing and decision logic.</p>
              <button><i className='bx bx-link-external'></i> Website</button>
            </div>
          </div>

          <div className="project-card">
            <div className="project-vidbox autoBlur">
              <video loop id="projectVideo4" src="videos/galaxy.mp4"></video>
            </div>
            <div className="project-info fadein-left">
              <h1>Minimal <span className="gradient">Portfolio</span></h1>
              <p>A responsible and minimal portfolio website built with Next.js, React, and Tailwind CSS, featuring a clean UI and SEO optimization.</p>
              <button><i className='bx bx-link-external'></i> Website</button>
            </div>
          </div>
        </section>
        {/* -------------------------------------------------------  */}
        <section className="skills-section" id="skills">

          <h1 className="section-title autoDisplay">
            My Skills 💪
          </h1>
          <div className="skills-box autoDisplay">
            <img className="skills-image" src="images/digital brain (2).png" alt="" />
            <div className="Designer">
              <h1 className="gradient">Designer <i className='bx bx-laptop'></i></h1>
              <p>I have expertise in HTML, CSS, JavaScript, and design tools like Figma and Adobe XD. My
                strength
                lies in blending aesthetics with functionality to create seamless user experiences.</p>
            </div>

            <div className="coder">
              <h1 className="gradient">Coder <i className='bx bx-code-block'></i></h1>
              <p>Strong in JavaScript, React, Node.js, and Python. I also practice Data Structures and
                Algorithms
                regularly through LeetCode and competitive programming.
              </p>
            </div>

            <div className="slider" style={{
              '--width': '100px',
              '--height': '100px',
              '--quantity': '9'
            }}>
              <div className="list">
                <div className="item" style={{ '--position': 2 }}><img src="images/2.png" alt="" /></div>
                <div className="item" style={{ '--position': 3 }}><img src="images/3.webp" alt="" /></div>
                <div className="item" style={{ '--position': 4 }}><img src="images/4.webp" alt="" /></div>
                <div className="item" style={{ '--position': 5 }}><img src="images/5.png" alt="" /></div>
                <div className="item" style={{ '--position': 6 }}><img src="images/6.png" alt="" /></div>
                <div className="item" style={{ '--position': 7 }}><img src="images/7.png" alt="" /></div>
                <div className="item" style={{ '--position': 8 }}><img src="images/8.png" alt="" /></div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-section" id="contact">

          <h1 className="section-title autoDisplay">Let's talk😊</h1>

          <div className="social-box autoBlur">
            <a href="tel:+919532593289"><i className='bx bxs-phone'></i> +91 9532593289</a>
            <a href="https://t.me/Rohit9584"><i className='bx bxl-telegram'></i> Contact on telegram</a>
            <a
              href="https://www.linkedin.com/in/rohit-yadav-11778028a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><i
                className='bx bxl-linkedin-square'></i> Contact on linkedin</a>
            <div className="social-icons">
              <a href="https://x.com/rohitahir45k"><i className='bx bxl-twitter'></i></a>
              <a href="https://www.facebook.com/share/p/1DjLK8dws5/"><i
                className='bx bxl-facebook-circle'></i></a>
            </div>
          </div>

          <div className="contact-box autoBlur">
            <p>Whether you're looking for a passionate developer, a project collaborator, or an AI-integrated
              web
              solution, I'm ready to build something impactful.
            </p>

            <form ref={form} onSubmit={sendEmail}>
              <p>Full Name</p>
              <input placeholder="Your Full name" type="text" name="user_name" required />

              <p>Email Address</p>
              <input placeholder="Your Email" type="email" name="user_email" required />

              <p>Your Message</p>
              <textarea className="input-message" name="message" placeholder="share your thoughts..." required style={{ width: '100%', padding: '10px', marginTop: '5px', marginBottom: '15px' }} />

              <button type="submit">Send Message <i className='bx bx-mail-send'></i></button>
            </form>
          </div>

        </section>

        <section className="footer">
          <h1>©️2026, Made with ❤️ by Rohit Yadav</h1>
          <div className="box-icons">
            <p><i className='bx bxl-youtube'></i></p>
            <p><i className='bx bxl-github'></i></p>
            <p><i className='bx bxl-linkedin-square'></i></p>
          </div>
        </section>

      </div>
    </div>
  );
}

export default App;
