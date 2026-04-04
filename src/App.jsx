import './App.css'
import NavBar from './components/navBar/navBar'
import Hero from './components/hero/hero'
import About from './components/about/about'
import Habili from './components/habili/habili'
import Contact from './components/contact/contact'
import Footer from './components/footer/footer'
import Exp from './components/exp/exp'
import { useState, useEffect } from 'react';

function App() {
  //Dark mode
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    //Inicialização
    if (savedTheme) {
      setTheme(savedTheme)
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      setTheme(prefersDark ? "dark" : "light")
    }
  }, [])

  //Aplica o tema
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  //Salva quando o usuario mudar manualmente
  const changeTheme = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className={`principal ${theme}`}>

      <NavBar theme={theme} setTheme={changeTheme}></NavBar>

      <Hero></Hero>
      <About></About>
      <Exp></Exp>
      <Habili></Habili>
      <Contact></Contact>
      <Footer></Footer>

    </div>
  )
}

export default App
