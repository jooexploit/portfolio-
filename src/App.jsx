import React from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import DevOpsLoop from './components/DevOpsLoop'
import Quote from './components/Quote'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Sidebar />
      <main className="ml-20 md:ml-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <DevOpsLoop />
        <Quote />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

export default App