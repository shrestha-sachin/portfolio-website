import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Leadership from './components/Leadership'
import Contact from './components/Contact'
import Chatbot from './components/Chatbot'

export default function App() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
  function changeTheme() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }

  // Support bookmarked sections even before React has mounted.
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(location.hash.slice(1))
      if (target instanceof HTMLDetailsElement) target.open = true
      return target
    }
    const frame = requestAnimationFrame(() => reveal()?.scrollIntoView({ behavior: 'instant' }))
    window.addEventListener('hashchange', reveal)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', reveal)
    }
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar light={light} changeTheme={changeTheme} />
      <main id="main">
        <Hero light={light} />
        <About />
        <Experience />
        <Projects />
        <Leadership />
        <Contact />
      </main>
      <Chatbot />
    </>
  )
}
