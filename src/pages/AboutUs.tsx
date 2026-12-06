
import { Link } from "react-router";

function About() {
  return (
    <div className="about-page">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pathway+Gothic+One&family=Yeseva+One&display=swap');

        :root {
          --navy: #3E4155;
          --cream: #F7F2F0;
          --gold: #EAAC23;
          --blue: #C8D1D9;
          --tan: #DDB074;
        }

        .about-page {
          min-height: 100vh;
          background: var(--cream);
          color: var(--navy);
          font-family: Georgia, serif;
        }

        .about-page * {
          box-sizing: border-box;
        }

        .about-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: 220px;
          height: 100vh;
          background: var(--navy);
          padding: 35px 20px;
          z-index: 100;
        }

        .about-sidebar h2 {
          font-family: 'Yeseva One', serif;
          color: var(--cream);
          font-size: 24px;
          text-align: center;
          font-weight: normal;
          margin-bottom: 65px;
        }

        .about-sidebar ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .about-sidebar li {
          padding: 13px 15px;
          margin-bottom: 10px;
          border-radius: 4px;
          font-family: 'Pathway Gothic One', sans-serif;
          font-size: 21px;
          color: var(--cream);
          transition: background 0.2s;
        }

        .about-sidebar li:hover {
          background: rgba(247,242,240,0.15);
        }

        .about-sidebar li.active {
          background: var(--gold);
          color: var(--navy);
        }

        .about-sidebar a {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .about-main {
          margin-left: 220px;
        }

        .about-main h1,
        .about-main h2,
        .about-main h3 {
          font-family: 'Yeseva One', serif;
          font-weight: normal;
        }

        .about-hero {
          min-height: 420px;
          padding: 100px 9%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: var(--cream);
        }

        .about-eyebrow {
          font-family: 'Pathway Gothic One', sans-serif;
          font-size: 19px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #9A742D;
          margin-bottom: 20px;
        }

        .about-hero h1 {
          font-size: clamp(48px, 7vw, 76px);
          margin: 0 0 20px;
        }

        .about-hero h1 span {
          color: var(--gold);
        }

        .about-hero p {
          max-width: 720px;
          font-size: 20px;
          line-height: 1.8;
        }

        .about-section {
          padding: 85px 9%;
        }

        .about-section h2 {
          font-size: 40px;
          margin: 0 0 25px;
        }

        .about-section p {
          font-size: 18px;
          line-height: 1.9;
          max-width: 800px;
        }

        .about-story {
          background: var(--blue);
        }

        .about-mission {
          background: var(--navy);
          color: var(--cream);
        }

        .about-mission h2 {
          color: var(--gold);
        }

        .about-values {
          background: var(--cream);
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          margin-top: 40px;
        }

        .value-card {
          padding: 30px 25px;
          background: white;
          border-top: 4px solid var(--gold);
        }

        .value-card h3 {
          font-size: 23px;
          margin-top: 0;
        }

        .value-card p {
          font-size: 16px;
          line-height: 1.8;
        }

        .about-difference {
          background: var(--tan);
        }

        .about-cta {
          background: var(--navy);
          color: var(--cream);
          text-align: center;
          padding: 85px 9%;
        }

        .about-cta h2 {
          font-size: 40px;
          color: var(--cream);
        }

        .about-cta p {
          font-size: 18px;
          line-height: 1.8;
          max-width: 650px;
          margin: 20px auto 30px;
        }

        .about-button {
          display: inline-block;
          padding: 14px 25px;
          margin: 8px;
          background: var(--gold);
          color: var(--navy);
          border-radius: 4px;
          font-family: 'Pathway Gothic One', sans-serif;
          font-size: 20px;
          text-decoration: none;
          transition: transform 0.2s;
        }

        .about-button:hover {
          transform: translateY(-3px);
        }

        .about-footer {
          background: var(--navy);
          color: var(--cream);
          text-align: center;
          padding: 25px;
          border-top: 1px solid rgba(247,242,240,0.2);
        }

        @media (max-width: 850px) {
          .values-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .about-sidebar {
            position: static;
            width: 100%;
            height: auto;
          }

          .about-sidebar h2 {
            margin-bottom: 20px;
          }

          .about-sidebar ul {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
          }

          .about-sidebar li {
            font-size: 17px;
          }

          .about-main {
            margin-left: 0;
          }

          .about-hero,
          .about-section {
            padding: 60px 25px;
          }

          .about-hero h1 {
            font-size: 50px;
          }

          .about-section h2,
          .about-cta h2 {
            font-size: 32px;
          }
        }
      `}</style>

      {/* Sidebar */}

      <aside className="about-sidebar">
        <h2>Math Club</h2>

        <ul>
          <li><Link to="/">Home</Link></li>
          <li className="active"><Link to="/about">About Us</Link></li>
          <li><Link to="/practice">Problems</Link></li>
          <li><Link to="/activities">Activities</Link></li>
          <li><Link to="/faq">FAQ</Link></li>
          <li><Link to="/auth">Join Us</Link></li>
        </ul>
      </aside>

      <main className="about-main">

        {/* Hero */}

        <section className="about-hero">
          <div className="about-eyebrow">
            Get to know us
          </div>

          <h1>
            Beyond the <span>Classroom.</span>
          </h1>

          <p>
            Mathematics is more than formulas, calculations,
            and textbooks. It is a way of thinking, questioning,
            discovering, and understanding the world around us.
            We are here to explore that together.
          </p>
        </section>

        {/* Our Story */}

        <section className="about-section about-story">
          <h2>Our Story</h2>

          <p>
            Math Club is a student-led community built around
            a shared interest in mathematics. We wanted to
            create a space where students could explore ideas,
            challenge themselves, and discover the many sides
            of mathematics beyond what is taught in class.
          </p>

          <p>
            Whether someone enjoys solving challenging problems,
            learning about unfamiliar mathematical concepts,
            or simply asking questions, there is a place for
            them here.
          </p>
        </section>

        {/* Our Mission */}

        <section className="about-section about-mission">
          <h2>Our Mission</h2>

          <p>
            Our mission is to make mathematical exploration
            engaging, accessible, and collaborative. We aim to
            encourage students to think critically, approach
            unfamiliar problems with confidence, and appreciate
            mathematics as a subject full of creativity and discovery.
          </p>
        </section>

        {/* Our Values */}

        <section className="about-section about-values">
          <h2>What We Believe</h2>

          <p>
            Learning mathematics is not just about getting
            the correct answer. It is also about the process
            of thinking, experimenting, and learning from
            different approaches.
          </p>

          <div className="values-grid">

            <div className="value-card">
              <h3>Curiosity</h3>
              <p>
                Ask questions, explore unfamiliar ideas,
                and never stop wondering how things work.
              </p>
            </div>

            <div className="value-card">
              <h3>Collaboration</h3>
              <p>
                Share ideas, learn from one another,
                and approach difficult questions together.
              </p>
            </div>

            <div className="value-card">
              <h3>Creativity</h3>
              <p>
                Discover different ways to approach problems
                and develop original mathematical thinking.
              </p>
            </div>

          </div>
        </section>

        {/* What Makes Us Different */}

        <section className="about-section about-difference">
          <h2>Mathematics Without Limits</h2>

          <p>
            We believe mathematics extends far beyond the
            regular curriculum. From number theory and
            combinatorics to geometry, logic, and other
            fascinating areas, there is always something
            new to discover.
          </p>

          <p>
            Our goal is to create opportunities for students
            to explore these topics, practise problem-solving,
            and develop a deeper appreciation for mathematics.
          </p>
        </section>

        {/* Call to Action */}

        <section className="about-cta">
          <h2>There Is Always More to Explore.</h2>

          <p>
            Join us in discovering new mathematical ideas,
            solving interesting problems, and thinking
            beyond the classroom.
          </p>

          <Link to="/practice" className="about-button">
            Explore Problems
          </Link>

          <Link to="/auth" className="about-button">
            Join the Club
          </Link>
        </section>

        <footer className="about-footer">
          <p>Math Club © 2026</p>
        </footer>

      </main>
    </div>
  );
}

export default About;
