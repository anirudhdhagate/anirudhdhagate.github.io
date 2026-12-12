// Project content by route. Existing copy, assets, and link targets are preserved.
import React from 'react';

function Index() {
  return (
    <div id={"main"}>
      <article className={"post featured"}>
        <header className={"major"}>
          <h2>
            <a href={"#"}>{"Featured Projects"}<br /></a>
          </h2>
          <p>{"Some of my favorite data analysis projects:"}</p>
          <h3>{"Data Cleaning in SQL"}</h3>
        </header>
        <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"} className={"image main"}>
          <img src={"images/airpollution.jpg"} alt={""} />
        </a>
        <p>{"Global Air Pollution Analysis using SQL"}</p>
        <ul className={"actions special"}>
          <li>
            <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"} className={"button large"}>{"View Project"}</a>
          </li>
        </ul>
      </article>
      <section className={"posts"}>
        <article>
          <header>
            <span className={"date"}>{"April 23, 2024"}</span>
            <h2>
              <a href={"#"}>{"Covid Analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Covid%20Analysis"} className={"image fit"}>
            <img src={"images/covid.jpg"} alt={""} />
          </a>
          <p>{"Covid Analysis using SQL"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/Sales%20Data%20Analysis"}>{"Sales Data Analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/Sales%20Data%20Analysis"} className={"image fit"}>
            <img src={"images/salesdata.jpg"} alt={""} />
          </a>
          <p>{"Sales data was analyzed in this project using python and pandas."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/Sales%20Data%20Analysis"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"April 14, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Effect%20of%20Socio-economic%20factors%20on%20Global%20Suicide%20Rates.pbix"}>{"Global Suicide Rates Analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Effect%20of%20Socio-economic%20factors%20on%20Global%20Suicide%20Rates.pbix"} className={"image fit"}>
            <img src={"images/suicide.jpg"} alt={""} />
          </a>
          <p>{"This is a Power BI report showcasing the effects of socio-economic factors on global suicide rates."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Effect%20of%20Socio-economic%20factors%20on%20Global%20Suicide%20Rates.pbix"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"March 1, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Data%20Professionals%20Survey.pbix"}>{"Data Professionals "}<br />{"Survey"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Data%20Professionals%20Survey.pbix"} className={"image fit"}>
            <img src={"images/dataprofsurvey.jpg"} alt={""} />
          </a>
          <p>{"This is a data professionals survey analysis, implemented in Power BI."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Data%20Professionals%20Survey.pbix"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
      <footer>
        <div className={"pagination"}>
          <a href={"#"} className={"page active"}>{"1"}</a>
          <a href={"#"} className={"page"}>{"2"}</a>
          <a href={"#"} className={"page"}>{"3"}</a>
          <span className={"extra"}>{"…"}</span>
          <a href={"#"} className={"page"}>{"8"}</a>
          <a href={"#"} className={"page"}>{"9"}</a>
          <a href={"#"} className={"page"}>{"10"}</a>
          <a href={"#"} className={"next"}>{"Next"}</a>
        </div>
      </footer>
    </div>
  );
}

function Sql() {
  return (
    <div id={"main"}>
      <section className={"posts"}>
        <article>
          <header>
            <span className={"date"}>{"April 23, 2024"}</span>
            <h2>
              <a href={"#"}>{"Covid "}<br />{"Analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Covid%20Analysis"} className={"image fit"}>
            <img src={"images/covid.jpg"} alt={""} />
          </a>
          <p>{"Covid Analysis using SQL"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"}>{"Global Air Pollution"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"} className={"image main"}>
            <img src={"images/airpollution.jpg"} alt={""} />
          </a>
          <p>{"Global Air Pollution Analysis using SQL"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/SQL-Projects/tree/master/Global%20Air%20Pollution"} className={"button large"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function Python() {
  return (
    <div id={"main"}>
      <section className={"post"}>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/Sales%20Data%20Analysis"}>{"Sales Data Analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/Sales%20Data%20Analysis"} className={"image fit"}>
            <img src={"images/salesdata.jpg"} alt={""} />
          </a>
          <p>{"Sales data was analyzed in this project using python and pandas."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/Sales%20Data%20Analysis"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
      <section className={"post"}>
        <article>
          <header>
            <span className={"date"}>{"May 8, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/EDA%20S%26P500"}>{"EDA S&P 500"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/EDA%20S%26P500"} className={"image fit"}>
            <img src={"images/SP50.webp"} alt={""} />
          </a>
          <p>{"This is an exploratory data analysis application, built using Streamlit library, which explores the S&P 500 stocks from the YFinance library."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Data%20Analysis/EDA%20S%26P500"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function Powerbi() {
  return (
    <div id={"main"}>
      <section className={"posts"}>
        <article>
          <header>
            <span className={"date"}>{"April 23, 2024"}</span>
            <h2>
              <a href={"#"}>{"Data Professionals Survey"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Data%20Professionals%20Survey.pbix"} className={"image fit"}>
            <img src={"images/dataprofsurvey.jpg"} alt={""} />
          </a>
          <p>{"Data Professionals Survey Analysis in Power BI"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Data%20Professionals%20Survey.pbix"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Effect%20of%20Socio-economic%20factors%20on%20Global%20Suicide%20Rates.pbix"}>{"Global Suicide Rates Analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Effect%20of%20Socio-economic%20factors%20on%20Global%20Suicide%20Rates.pbix"} className={"image main"}>
            <img src={"images/suicide.jpg"} alt={""} />
          </a>
          <p>{"Global Suicide Rates Analysis"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Effect%20of%20Socio-economic%20factors%20on%20Global%20Suicide%20Rates.pbix"} className={"button large"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Toystore%20Analysis.pbix"}>{"Toystore KPI Report"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Toystore%20Analysis.pbix"} className={"image main"}>
            <img src={"images/toys.jpg"} alt={""} />
          </a>
          <p>{"KPI report on Toystore analysis in Power BI"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/PowerBI/blob/main/Toystore%20Analysis.pbix"} className={"button large"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function Machinelearning() {
  return (
    <div id={"main"}>
      <section className={"post"}>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Machine%20Learning/Board%20Game%20Review%20Prediction"}>{"Board Game Review Prediction"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/Python/tree/main/Machine%20Learning/Board%20Game%20Review%20Prediction"} className={"image fit"}>
            <img src={"images/boardgames.jpg"} alt={""} />
          </a>
          <p>{"Predicted board games review using Python and ML."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/Python/tree/main/Machine%20Learning/Board%20Game%20Review%20Prediction"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function Tableau() {
  return (
    <div id={"main"}>
      <section className={"post"}>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://public.tableau.com/app/profile/anirudh.dhagate/viz/Book1_17107444512150/Dashboard1"}>{"Covid Analysis"}</a>
            </h2>
          </header>
          <a href={"https://public.tableau.com/app/profile/anirudh.dhagate/viz/Book1_17107444512150/Dashboard1"} className={"image main"}>
            <img src={"images/covid.jpg"} alt={""} />
          </a>
          <p>{"Covid Analysis using Tableau"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://public.tableau.com/app/profile/anirudh.dhagate/viz/Book1_17107444512150/Dashboard1"} className={"button large"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://public.tableau.com/app/profile/anirudh.dhagate/viz/Book2_17117223106920/Dashboard1"}>{"Global Air Pollution Analysis"}</a>
            </h2>
          </header>
          <a href={"https://public.tableau.com/app/profile/anirudh.dhagate/viz/Book2_17117223106920/Dashboard1"} className={"image main"}>
            <img src={"images/airpollution.jpg"} alt={""} />
          </a>
          <p>{"Global Air Pollution Analysis using Tableau"}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://public.tableau.com/app/profile/anirudh.dhagate/viz/Book2_17117223106920/Dashboard1"} className={"button large"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function Excel() {
  return (
    <div id={"main"}>
      <section className={"post"}>
        <article>
          <header>
            <span className={"date"}>{"April 15, 2024"}</span>
            <h2>
              <a href={"https://github.com/anirudhdhagate/Excel/blob/main/CO2main.csv"}>{"CO2 analysis"}</a>
            </h2>
          </header>
          <a href={"https://github.com/anirudhdhagate/Excel/blob/main/CO2main.csv"} className={"image fit"}>
            <img src={"images/salesdata.jpg"} alt={""} />
          </a>
          <p>{"CO2 dashboard created in Excel."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"https://github.com/anirudhdhagate/Excel/blob/main/CO2main.csv"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function R() {
  return (
    <div id={"main"}>
      <section className={"post"}>
        <article>
          <header>
            <span className={"date"}>{"August 31, 2024"}</span>
            <h2>
              <a href={"./R-Notebook-Document.html"}>{"Udemy Finance Courses Analysis"}</a>
            </h2>
          </header>
          <img src={"images/udemyfinancec.jpg"} alt={""} />
          <p>{"Analysis of development-related courses available on Udemy under the Finance and Accounting categories."}</p>
          <ul className={"actions special"}>
            <li>
              <a href={"./R-Notebook-Document.html"} className={"button"}>{"View Project"}</a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

export const projects = {
  'index.html': Index,
  'sql.html': Sql,
  'python.html': Python,
  'powerbi.html': Powerbi,
  'machinelearning.html': Machinelearning,
  'tableau.html': Tableau,
  'excel.html': Excel,
  'r.html': R,
};
