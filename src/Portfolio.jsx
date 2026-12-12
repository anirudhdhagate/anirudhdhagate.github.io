// Shared portfolio shell. The original theme still owns its scrolling and mobile-menu behavior.
import React from 'react';
import { projects } from './projects.jsx';

const navigation = [
  [
    "index.html",
    "Home"
  ],
  [
    "sql.html",
    "SQL"
  ],
  [
    "python.html",
    "Python"
  ],
  [
    "powerbi.html",
    "Power BI"
  ],
  [
    "machinelearning.html",
    "Machine Learning"
  ],
  [
    "tableau.html",
    "Tableau"
  ],
  [
    "excel.html",
    "Excel"
  ],
  [
    "r.html",
    "R"
  ]
];

function Navigation({ page }) {
  return (
    <nav id="nav">
      <ul className="links">
        {navigation.map(([href, label]) => (
          <li key={href} className={href === page ? 'active' : undefined}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <ul className={"icons"}>
      <li>
        <a href={"https://www.linkedin.com/in/anirudhdh/"} className={"icon brands alt fa-linkedin"}>
          <span className={"label"}>{"LinkedIn"}</span>
        </a>
      </li>
      <li>
        <a href={"https://github.com/anirudhdhagate"} className={"icon brands alt fa-github"}>
          <span className={"label"}>{"GitHub"}</span>
        </a>
      </li>
      <li>
        <a href={"https://www.kaggle.com/anirudhdhagate"} className={"icon brands alt fa-kaggle"}>
          <span className={"label"}>{"Kaggle"}</span>
        </a>
      </li>
    </ul>
    </nav>
  );
}

function Intro() {
  return (
    <div id={"intro"}>
    <h1>{"Anirudh Dhagate"}</h1>
    <h2>{"Data Insights Analyst"}</h2>
    <p>{"A Data-Driven Analyst proficient in Python, SQL, Data Visualization, and Machine Learning techniques"}</p>
    <ul className={"icons"}>
      <li>
        <a href={"anirudhdhagate.workmail@gmail.com"} className={"icon brands alt fa-gmail"}>
          <span className={"label"}>{"Mail"}</span>
        </a>
      </li>
      <li>
        <a href={"https://www.linkedin.com/in/anirudhdh/"} className={"icon brands alt fa-linkedin"}>
          <span className={"label"}>{"LinkedIn"}</span>
        </a>
      </li>
      <li>
        <a href={"https://github.com/anirudhdhagate"} className={"icon brands alt fa-github"}>
          <span className={"label"}>{"GitHub"}</span>
        </a>
      </li>
      <li>
        <a href={"https://www.kaggle.com/anirudhdhagate"} className={"icon brands alt fa-kaggle"}>
          <span className={"label"}>{"Kaggle"}</span>
        </a>
      </li>
    </ul>
    <ul className={"actions"}>
      <li>
        <a href={"#header"} className={"button icon solid solo fa-arrow-down scrolly"}>{"Continue"}</a>
      </li>
    </ul>
  </div>
  );
}

function Footer() {
  return (
    <>
      <footer id={"footer"}>
    <section className={"split contact"}>
      <section className={"alt"}>
        <h3>{"Address"}</h3>
        <p>{"Pune, India "}</p>
      </section>
      <section>
        <h3>{"Phone"}</h3>
        <p>
          <a href={"#"}>{"(+91) 9665415735"}</a>
        </p>
      </section>
      <section>
        <h3>{"Email"}</h3>
        <p>
          <a href={"mailto:adhagate@gmail.com"}>{"adhagate@gmail.com"}</a>
        </p>
      </section>
      <section>
        <h3>{"Social"}</h3>
        <ul className={"icons alt"}>
          <li>
            <a href={"https://www.linkedin.com/in/anirudhdh/"} className={"icon brands alt fa-linkedin"}>
              <span className={"label"}>{"LinkedIn"}</span>
            </a>
          </li>
          <li>
            <a href={"https://github.com/anirudhdhagate"} className={"icon brands alt fa-github"}>
              <span className={"label"}>{"GitHub"}</span>
            </a>
          </li>
          <li>
            <a href={"https://www.kaggle.com/anirudhdhagate"} className={"icon brands alt fa-kaggle"}>
              <span className={"label"}>{"Kaggle"}</span>
            </a>
          </li>
        </ul>
      </section>
    </section>
  </footer>
      <div id={"copyright"}>
    <ul>
      <li>{"Anirudh Dhagate"}</li>
      <li>{"Data Insights Analyst"}</li>
    </ul>
  </div>
    </>
  );
}

export function Portfolio({ page, heading }) {
  const isHome = page === 'index.html';
  const ProjectPage = projects[page];
  return (
    <div id="wrapper" className={isHome ? 'fade-in' : undefined}>
      {isHome && <Intro />}
      <header id="header"><a className="logo" href="index.html">{heading}</a></header>
      <Navigation page={page} />
      <ProjectPage />
      <Footer />
    </div>
  );
}
