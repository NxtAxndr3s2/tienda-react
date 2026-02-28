import { useEffect, useState } from "react"
import "./App.css"
import Header from "./components/Header"
import Hero from "./components/Hero"
import ProductList from "./components/ProductList"
import Offers from "./components/Offers"
import Footer from "./components/Footer"

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "dark"
    }

    const storedTheme = window.localStorage.getItem("theme")
    return storedTheme === "light" ? "light" : "dark"
  })

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)

    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", theme)
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))
  }

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <ProductList />
      <Offers />
      <Footer />
    </>
  )
}

export default App
