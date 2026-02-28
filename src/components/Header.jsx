import { useEffect, useState } from "react"

const links = [
  { id: "inicio", label: "Inicio" },
  { id: "productos", label: "Productos" },
  { id: "ofertas", label: "Ofertas" }
]

function Header({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState("inicio")

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "")
      const exists = links.some((link) => link.id === hash)
      setActiveSection(exists ? hash : "inicio")
    }

    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)

    return () => window.removeEventListener("hashchange", syncFromHash)
  }, [])

  return (
    <header className="header">
      <div className="brand">NeonByte</div>
      <nav className="nav">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeSection === link.id ? "active" : ""}
            onClick={() => setActiveSection(link.id)}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <button type="button" className="theme-toggle" onClick={onToggleTheme}>
        {theme === "dark" ? "Modo claro" : "Modo oscuro"}
      </button>
    </header>
  )
}

export default Header
