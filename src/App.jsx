import { useEffect, useState } from 'react'
import enterpriseLogo from './assets/enterprise.svg'
import introductionImage from './assets/introduction.png'

const courseSite = 'https://owalczak1.github.io/itis3135/'
const designFirm = `${courseSite}enterprise/index.html`
const reactSite = 'https://owalczak1.github.io/itis3135-react/'

const pages = {
  home: { title: 'Home' },
  contract: { title: 'Contract' },
  introduction: { title: 'Introduction' },
  about: { title: 'About This Course Site' },
}

const primaryLinks = [
  ['home', 'Home'],
  ['contract', 'Contract'],
  ['introduction', 'Introduction'],
  ['about', 'About'],
]

const secondaryLinks = [
  ['introduction.html', 'Introduction'],
  ['about.html', 'About'],
  ['website_evaluations.html', 'Evaluations'],
  ['hobby/index.html', 'Hobby'],
  ['enterprise/index.html', 'Design Firm'],
  ['woodpecker/index.html', 'Woodpecker'],
  ['stuff/sSH%20it%20%3B~)%20.htm', 'Crappy Page'],
]

function Header({ currentPage }) {
  return (
    <header>
      <h1 className="header">Oscar Walczak's Outstanding Woodpecker | ITIS3135</h1>
      <p className="pee">{pages[currentPage].title}</p>
      <p className="tagline"><em>Outstanding ideas take flight.</em></p>
      <img className="site-logo" src={enterpriseLogo} alt="Oscar Walczak Firm logo" />
      <nav className="site-nav" aria-label="Primary navigation">
        {primaryLinks.map(([route, label]) => (
          <a
            key={route}
            href={`#/${route === 'home' ? '' : route}`}
            aria-current={currentPage === route ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <nav className="secondary-nav" aria-label="Other pages">
        <span>Other Pages:</span>
        {secondaryLinks.map(([path, label]) => (
          <a key={path} href={`${courseSite}${path}`}>{label}</a>
        ))}
        <a href={reactSite}>React3</a>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <h3 className="footer-title">Oscar Walczak Firm &copy;2026</h3>
      <p>
        Designed by Oscar Walczak. Certified in{' '}
        <a
          href="https://www.freecodecamp.org/certification/owalczak/responsive-web-design-v9"
          target="_blank"
          rel="noopener noreferrer"
        >
          Responsive Web Design
        </a>.
      </p>
      <nav className="footer-nav" aria-label="Related sites and profiles">
        <a href="https://webpages.charlotte.edu/owalczak/" target="_blank" rel="noopener noreferrer">CLT Web</a>
        <a href="https://owalczak1.github.io/" target="_blank" rel="noopener noreferrer">GitHub.io</a>
        <a href="https://github.com/Owalczak1" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.freecodecamp.org/owalczak" target="_blank" rel="noopener noreferrer">freeCodeCamp</a>
        <a href="https://www.codecademy.com/profiles/owalczak" target="_blank" rel="noopener noreferrer">Codecademy</a>
        <a href="https://www.linkedin.com/in/oscar-walczak-755801430/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={designFirm}>Design Firm Site</a>
      </nav>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <h2>Home</h2>
      <hr />
      <p>
        Welcome to my ITIS 3135 course site. Visit my{' '}
        <a href="https://owalczak1.github.io/">personal page</a> or my{' '}
        <a href={designFirm}>design firm site</a>.
      </p>
    </>
  )
}

function ContractPage() {
  return (
    <>
      <h2>Contract</h2>
      <hr />
      <p>
        I, Oscar M Walczak agree to abide by the terms of the course contract in my Fall 2026,
        ITIS3135, Front end web development with my instructor, Professor D.I. von Briesen.
      </p>
      <p>
        I understand that all work that I do on publicly available online tools will be available
        to the world and will not put information there that is inappropriate for schoolwork, or
        that I wish to keep private. I also understand that it is my work that counts for
        attendance, not logins or showing up for class.
      </p>
      <p>
        As such, failure to turn in assignments may show as absences. I also understand that
        given the structure and content of this class it’s possible to find many examples online
        or even view my classmates’ code directly. I swear that I will only use these resources
        to learn and will not cut and paste code except where I have properly given credit and
        never from my classmates.
      </p>
      <p>I agree to complete my work honestly, follow the course standards, and communicate with my instructor when I need help.</p>
      <p>Signed <em>Oscar M. Walczak, October 28, 2026</em></p>
    </>
  )
}

function IntroductionPage() {
  return (
    <>
      <h2>Introduction</h2>
      <h6>Oscar Walczak | Outstanding Woodpecker</h6>
      <figure className="intro-figure">
        <img className="intro-image" src={introductionImage} alt="My previous course introduction picture" />
        <figcaption>My previous course introduction picture</figcaption>
      </figure>
      <p>
        My name is Oscar Walczak. I am a Computer Science major, and I like going to the UREC
        center on campus. I am a full-time student at UNC Charlotte. I am interested in learning
        more about web development and technology.
      </p>
      <ul>
        <li><strong>Personal Background:</strong> Born in Massachussetts, grew up in huntersville</li>
        <li><strong>Professional Background:</strong> Working at Harris Teeter part time, currently full time student</li>
        <li><strong>Academic Background:</strong> Computer Science 2028 (expected)</li>
        <li><strong>Primary Work Computer (type, OS, and version):</strong> Hp Omnibook X Flip, Windows 11, 24H2</li>
        <li><strong>Primary Work Location:</strong> In my dorm</li>
        <li><strong>Alternate Computer &amp; Location:</strong> Uncc Library</li>
        <li>
          <strong>Courses I'm Taking, &amp; Why:</strong>
          <ol>
            <li>
              <strong>ITIS 3135 <a href="#/contract">Front-End Web App Development</a>:</strong>{' '}
              I am taking this course because it is required for the major and it will teach me
              alot of things about web development for the future.
            </li>
            <li><strong>ITIS 3130 Human-Centered Computing:</strong> This class will teach me what is considered good and bad for customers using tech.</li>
            <li><strong>ITIS 3200 Intro to Info Security &amp; Privacy:</strong> This course will teach me about the basics of cybersecurity and the common practices to use inside of the field and in tech.</li>
            <li><strong>ITSC 2600 Computing Professionals II:</strong> This class will provide me useful knowledge for getting jobs and successfully networking in the tech industry.</li>
            <li><strong>MATH 1120 Calculus:</strong> This math course will provide basic knowledge for calculus that will be the foundation for future math and computer science courses.</li>
          </ol>
        </li>
      </ul>
      <blockquote>
        <p>Your time is limited, so don't waste it living someone else's life.</p>
        <cite>- Steve Jobs</cite>
      </blockquote>
      <p><strong>Acknowledgment Statement:</strong> I acknowledge that the work I submit is my own and that I have followed the course academic integrity policy.</p>
      <p><strong>Acknowledgment Date:</strong> November 16, 2026</p>
      <nav className="introduction-links" aria-label="Personal links">
        <a href="https://webpages.charlotte.edu/owalczak/" target="_blank" rel="noopener noreferrer">CLT Web</a> |{' '}
        <a href="https://owalczak1.github.io/" target="_blank" rel="noopener noreferrer">GitHub.io</a> |{' '}
        <a href="https://github.com/Owalczak1" target="_blank" rel="noopener noreferrer">GitHub</a> |{' '}
        <a href="https://www.freecodecamp.org/owalczak" target="_blank" rel="noopener noreferrer">freeCodeCamp</a> |{' '}
        <a href="https://www.codecademy.com/profiles/owalczak" target="_blank" rel="noopener noreferrer">Codecademy</a> |{' '}
        <a href="https://www.linkedin.com/in/oscar-walczak-755801430/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <h2>About This Course Site</h2>
      <hr />
      <p>
        This page is built in part to demonstrate work for the Charlotte class ITIS 3135 -
        Front-End Web Application Development for sections taught by Mr. von Briesen. Additional
        information about the course is available on the{' '}
        <a href="https://divonbriesen.github.io/teaching/itis3135/" target="_blank" rel="noopener noreferrer">
          ITIS 3135 course site
        </a>.
      </p>
      <p>
        This course seeks to provide students with relevant experience in front-end web
        application development by building multiple websites using a variety of tools and
        techniques.
      </p>
      <h3>Course Tools</h3>
      <p>The tools the course uses specifically include the Vicunadator standards checker:</p>
      <ul>
        <li>VS Code</li>
        <li>Emmet within VS Code</li>
        <li>SFTP via FileZilla</li>
        <li>Git via GitHub Desktop and GitHub.com</li>
        <li>Various browser tools</li>
        <li>The Accumulus Validator</li>
      </ul>
      <h3>Course Websites</h3>
      <p>The sites students will build include the following. Links are provided for the sites currently available in my course portfolio.</p>
      <ul>
        <li><a href="https://owalczak1.github.io/">A personal home portfolio</a></li>
        <li><a href={courseSite}>This course site</a></li>
        <li><a href={designFirm}>A design firm site representing a fictitious or aspirational design/consulting firm named after the student</a></li>
        <li>A Crappy page, intended to do all the bad things so as to avoid them anywhere else</li>
        <li>A whimsical product company</li>
        <li>A student/colleague/peer management tool</li>
        <li>A client project website</li>
      </ul>
    </>
  )
}

const pageComponents = {
  home: HomePage,
  contract: ContractPage,
  introduction: IntroductionPage,
  about: AboutPage,
}

function getCurrentPage() {
  const route = window.location.hash.replace(/^#\/?/, '')
  return Object.hasOwn(pages, route) ? route : 'home'
}

function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage)
  const PageContent = pageComponents[currentPage]

  useEffect(() => {
    const handleHashChange = () => setCurrentPage(getCurrentPage())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = `Oscar Walczak's Outstanding Woodpecker | ITIS3135 | ${pages[currentPage].title}`
  }, [currentPage])

  return (
    <>
      <Header currentPage={currentPage} />
      <main className="main">
        <PageContent />
      </main>
      <Footer />
    </>
  )
}

export default App
