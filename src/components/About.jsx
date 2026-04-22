import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/about.css'

const STACK = [
  {
    icon: '⚛️',
    name: 'React',
    role: 'Built the entire UI as reusable components — cards, navbars and more.',
    tag: 'Frontend',
  },
  {
    icon: '🎨',
    name: 'CSS',
    role: 'Custom stylesheets for the core design system — dark theme and typography.',
    tag: 'Styling',
  },
  {
    icon: '💨',
    name: 'Tailwind',
    role: 'Used for utility-first styling in select pages for rapid layout building.',
    tag: 'Styling',
  },
  {
    icon: '🔗',
    name: 'Axios',
    role: 'Used to fetch food data from the API cleanly and consistently.',
    tag: 'Networking',
  },
  {
    icon: '🧭',
    name: 'React Router',
    role: 'Manages page navigation and redirects — including sending new users straight to signup.',
    tag: 'Routing',
  },
]

const HIGHLIGHTS = [
  {
    title: 'Component-Driven Architecture',
    desc: 'Every piece of the UI — from food cards to shimmer skeletons — is its own reusable React component.',
  },
  {
    title: 'Clean Data Fetching with Axios',
    desc: 'Food data is fetched using Axios with loading shimmer states and error fallbacks so the UI never feels broken.',
  },
  {
    title: 'Dynamic Food Listings',
    desc: 'Food items are fetched via Axios and rendered with loading states and error handling built in.',
  },
  {
    title: 'Responsive at Every Breakpoint',
    desc: 'The grid layouts adapt from 4 columns on desktop down to a single column on mobile.',
  },
]

const About = () => {
  const navigate = useNavigate()

  return (
    <div className="about">

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-label">🍽️ The Project</div>
          <h1 className="about-hero-title">
            Built with passion,<br />
            <em>one component at a time.</em>
          </h1>
          <p className="about-hero-sub">
            This is a food ordering app built as a frontend project to explore
            real-world React patterns — from auth flows to
            dynamic data fetching and responsive design. Here's everything that went into it.
          </p>
        </section>


      {/* STATS */}
      <div className="about-stats">
        <div className="about-stat">
          <div className="about-stat-num">5<span>+</span></div>
          <div className="about-stat-label">Technologies Used</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-num">5<span>+</span></div>
          <div className="about-stat-label">React Components</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-num">100<span>%</span></div>
          <div className="about-stat-label">Custom CSS Design</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-num">1<span> app</span></div>
          <div className="about-stat-label">Built from Scratch</div>
        </div>
      </div>

      {/* TECH STACK */}
      <section className="about-stack">
        <p className="about-section-label">What I used</p>
        <h2 className="about-section-title">The Tech Stack</h2>
        <div className="about-stack-grid">
          {STACK.map((tech) => (
            <div className="stack-card" key={tech.name}>
              <div className="stack-card-icon">{tech.icon}</div>
              <div>
                <div className="stack-card-name">{tech.name}</div>
                <div className="stack-card-tag">{tech.tag}</div>
              </div>
              <p className="stack-card-role">{tech.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW I BUILT IT */}
      <section className="about-story">
        <p className="about-section-label">Behind the scenes</p>
        <h2 className="about-section-title">How I Built It</h2>
        <div className="about-story-grid">
          <div className="about-story-text">
            <p>
              I started with a simple goal — build a food ordering app that felt
              <strong> polished and real</strong>, not just a tutorial clone. The design system
              came first: a dark background, sharp orange accents, and fonts.
            </p>
            <p>
              The component structure was planned upfront. <strong>FoodCard, Navbar</strong> —
              each built in isolation with its own CSS, then assembled into pages.
              This made iterating fast and kept things clean.
            </p>
            <p>
              React Router handles all the navigation — including
              <strong> redirecting new visitors straight to the signup page</strong> so
              the app always starts with the right entry point.
            </p>
            <p>
              <strong>Axios</strong> was used to keep API calls tidy and consistent.
              Every fetch has loading shimmer states and error fallbacks so the UI never
              feels broken — even when the data hasn't arrived yet.
            </p>
          </div>

          <div className="about-story-highlights">
            {HIGHLIGHTS.map((item) => (
              <div className="highlight-item" key={item.title}>
                <div className="highlight-item-title">{item.title}</div>
                <div className="highlight-item-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  )
}

export default About