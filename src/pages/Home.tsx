
import { Link } from "react-router";

function Home() {
  return (
    <div className="home">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pathway+Gothic+One&family=Yeseva+One&display=swap');

        :root {
          --navy: #3E4155;
          --cream: #F7F2F0;
          --gold: #EAAC23;
          --blue: #C8D1D9;
          --tan: #DDB074;
        }

        .home,
        .home * {
          box-sizing: border-box;
        }

        .home {
          width: 100%;
          min-height: 100vh;
          overflow-x: clip;
          background: var(--cream);
          color: var(--navy);
          font-family: Georgia, serif;
        }

        /* Sidebar */

        .home .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: 220px;
          height: 100vh;
          padding: 35px 20px;
          background: var(--navy);
          z-index: 100;
          overflow-y: auto;
        }

        .home .sidebar h2 {
          font-family: 'Yeseva One', serif;
          color: var(--cream);
          font-size: 24px;
          text-align: center;
          margin: 0 0 65px;
          font-weight: normal;
        }

        .home .sidebar ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .home .sidebar li {
          padding: 13px 15px;
          margin-bottom: 10px;
          color: var(--cream);
          font-family: 'Pathway Gothic One', sans-serif;
          font-size: 21px;
          border-radius: 4px;
          transition: background 0.2s, color 0.2s;
        }

        .home .sidebar li:hover {
          background: rgba(247,242,240,0.15);
        }

        .home .sidebar li.active {
          background: var(--gold);
          color: var(--navy);
        }

        .home .sidebar a {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        /* Main Content */

        .home .main {
          width: calc(100% - 220px);
          min-width: 0;
          margin-left: 220px;
        }

        .home section {
          width: 100%;
          padding: clamp(45px, 7vw, 90px) clamp(25px, 8%, 110px);
        }

        .home h1,
        .home h2,
        .home h3 {
          font-family: 'Yeseva One', serif;
          font-weight: normal;
        }

        /* Hero */

        .home .hero {
          min-height: clamp(420px, 65vh, 650px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          background: var(--cream);
        }

        .home .hero h1 {
          font-size: clamp(48px, 6vw, 75px);
          line-height: 1.15;
          margin: 0 0 20px;
        }

        .home .hero h1 span {
          color: var(--gold);
        }

        .home .hero h2 {
          font-family: Georgia, serif;
          font-size: clamp(19px, 2.2vw, 25px);
          line-height: 1.5;
          margin: 0 0 20px;
          max-width: 850px;
        }

        .home .hero p {
          font-size: clamp(16px, 1.5vw, 18px);
          line-height: 1.8;
          max-width: 700px;
          margin: 0 0 30px;
        }

        /* Buttons */

        .home .button-group {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }

        .home .button {
          display: inline-block;
          padding: 14px 24px;
          border: none;
          border-radius: 4px;
          font-family: 'Pathway Gothic One', sans-serif;
          font-size: 20px;
          text-decoration: none;
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s, opacity 0.2s;
        }

        .home .button:hover {
          transform: translateY(-2px);
          opacity: 0.9;
        }

        .home .gold-button {
          background: var(--gold);
          color: var(--navy);
        }

        .home .navy-button {
          background: var(--navy);
          color: var(--cream);
        }

        /* What We Do */

        .home .activities {
          background: var(--blue);
        }

        .home .activities h2,
        .home .problems h2,
        .home .join h2 {
          font-size: clamp(30px, 4vw, 42px);
          line-height: 1.25;
          margin: 0 0 25px;
        }

        .home .activity-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(14px, 2vw, 24px);
          width: 100%;
          margin-top: 35px;
        }

        .home .activity-card {
          min-width: 0;
          width: 100%;
          padding: clamp(20px, 2.5vw, 35px);
          background: rgba(247,242,240,0.6);
          border-top: 4px solid var(--gold);
          text-align: center;
          overflow-wrap: break-word;
        }

        .home .activity-card h3 {
          font-size: clamp(18px, 2vw, 24px);
          line-height: 1.35;
          margin: 15px 0 20px;
        }

        .home .activity-card p {
          font-size: clamp(15px, 1.5vw, 17px);
          line-height: 1.7;
          margin: 0;
        }

        /* Problems */

        .home .problems {
          background: var(--navy);
          color: var(--cream);
        }

        .home .problems h2 {
          color: var(--cream);
        }

        .home .problems p {
          font-size: clamp(16px, 1.5vw, 18px);
          line-height: 1.8;
          max-width: 700px;
          margin-bottom: 30px;
        }

        /* Join Us */

        .home .join {
          background: var(--tan);
        }

        .home .join p {
          font-size: clamp(16px, 1.5vw, 18px);
          line-height: 1.8;
          max-width: 650px;
          margin-bottom: 25px;
        }

        /* Footer */

        .home .footer {
          background: var(--navy);
          color: var(--cream);
          text-align: center;
          padding: 25px;
        }

        .home .footer p {
          margin: 0;
        }

        /* Medium Screens */

        @media (max-width: 1050px) {
          .home .sidebar {
            width: 190px;
            padding: 30px 15px;
          }

          .home .main {
            width: calc(100% - 190px);
            margin-left: 190px;
          }

          .home .activity-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* Tablets and Smaller Laptops */

        @media (max-width: 750px) {
          .home .sidebar {
            position: relative;
            width: 100%;
            height: auto;
            padding: 20px;
            overflow: visible;
          }

          .home .sidebar h2 {
            margin-bottom: 20px;
          }

          .home .sidebar ul {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 5px;
          }

          .home .sidebar li {
            font-size: 18px;
            padding: 10px 13px;
            margin: 0;
          }

          .home .main {
            width: 100%;
            margin-left: 0;
          }

          .home .hero {
            min-height: 430px;
          }

          .home .activity-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* Mobile Screens */

        @media (max-width: 520px) {
          .home .sidebar {
            padding: 18px 12px;
          }

          .home .sidebar h2 {
            font-size: 22px;
          }

          .home .sidebar li {
            font-size: 17px;
            padding: 9px 11px;
          }

          .home section {
            padding: 55px 22px;
          }

          .home .hero {
            min-height: 400px;
          }

          .home .hero h1 {
            font-size: clamp(43px, 12vw, 58px);
          }

          .home .hero h2 {
            font-size: 19px;
          }

          .home .activity-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .home .activity-card {
            padding: 25px;
          }

          .home .activity-card h3 {
            font-size: 22px;
          }

          .home .activity-card p {
            font-size: 16px;
          }

          .home .button-group {
            width: 100%;
            align-items: stretch;
          }

          .home .button {
            width: 100%;
          }
        }
      `}</style>

      {/* Sidebar */}

      <aside className="sidebar">
        <h2>Math Club</h2>

        <ul>
          <li className="active">
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About Us</Link>
          </li>

          <li>
            <Link to="/practice">Problems</Link>
          </li>

          <li>
            <Link to="/activities">Activities</Link>
          </li>

          <li>
            <Link to="/faq">FAQ</Link>
          </li>

          <li>
            <Link to="/auth">Join Us</Link>
          </li>
        </ul>
      </aside>

      {/* Main Content */}

      <main className="main">

        {/* Hero */}

        <section className="hero">
          <h1>
            Math <span>Club.</span>
          </h1>

          <h2>
            Explore Mathematics. Solve Problems.
            Think Beyond.
          </h2>

          <p>
            We are a student-led math club dedicated to exploring
            mathematical concepts, solving challenging problems,
            and building a community of students who enjoy mathematics.
          </p>

          <div className="button-group">
            <Link
              to="/activities"
              className="button gold-button"
            >
              Explore Our Activities
            </Link>

            <Link
              to="/about"
              className="button navy-button"
            >
              About Us
            </Link>
          </div>
        </section>

        {/* What We Do */}

        <section className="activities">
          <h2>What We Do</h2>

          <div className="activity-grid">

            <div className="activity-card">
              <h3>Problem Solving</h3>
              <p>
                Practise mathematical reasoning and tackle
                challenging questions.
              </p>
            </div>

            <div className="activity-card">
              <h3>Mathematical Exploration</h3>
              <p>
                Discover concepts beyond the regular
                classroom curriculum.
              </p>
            </div>

            <div className="activity-card">
              <h3>Collaboration</h3>
              <p>
                Work with other students, exchange ideas,
                and learn different approaches.
              </p>
            </div>

          </div>
        </section>

        {/* Featured Problems */}

        <section className="problems">
          <h2>Challenge Your Thinking</h2>

          <p>
            Explore mathematical problems that encourage
            logical reasoning, creativity, and deeper understanding.
          </p>

          <Link
            to="/practice"
            className="button gold-button"
          >
            View All Problems
          </Link>
        </section>

        {/* Join Us */}

        <section className="join">
          <h2>Join the Math Club</h2>

          <p>
            Whether you enjoy solving difficult problems or
            simply want to explore mathematics, there is always
            something new to discover.
          </p>

          <Link
            to="/auth"
            className="button navy-button"
          >
            Learn How to Join
          </Link>
        </section>

        {/* Footer */}

        <footer className="footer">
          <p>Math Club © 2026</p>
        </footer>

      </main>
    </div>
  );
}

export default Home;
