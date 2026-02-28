import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"

const categories = ["Todos", "PC Gamer", "Monitores", "Perifericos", "Audio", "Streaming"]

const productsData = [
  {
    id: 1,
    name: "PC Ares R7",
    price: 4299000,
    category: "PC Gamer",
    image:
      "https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Ryzen 7, RTX 4060 y 16GB DDR5 para juegos AAA."
  },
  {
    id: 2,
    name: "Laptop Titan 15",
    price: 3899000,
    category: "PC Gamer",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Portatil gamer 144Hz con SSD NVMe de 1TB."
  },
  {
    id: 3,
    name: "Monitor Helix 27",
    price: 1299000,
    category: "Monitores",
    image:
      "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Panel IPS 165Hz con tiempo de respuesta de 1ms."
  },
  {
    id: 4,
    name: "Monitor Nova 34 UltraWide",
    price: 2199000,
    category: "Monitores",
    image:
      "https://images.unsplash.com/photo-1630201129622-a8e8ef3f7245?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Resolucion QHD para immersion total en simuladores."
  },
  {
    id: 5,
    name: "Teclado Neon MK3",
    price: 159900,
    category: "Perifericos",
    image:
      "https://images.unsplash.com/photo-1598057076865-c67fefd248d3?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Switches lineales hot-swap y retroiluminacion RGB."
  },
  {
    id: 6,
    name: "Mouse Orion RGB",
    price: 89900,
    category: "Perifericos",
    image:
      "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Sensor de 26K DPI con 8 botones programables."
  },
  {
    id: 7,
    name: "Diadema Pulse 7.1",
    price: 229900,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Sonido envolvente y microfono removible con cancelacion."
  },
  {
    id: 8,
    name: "Microfono Vortex",
    price: 319900,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Condenser USB-C y brazo articulado para streaming."
  },
  {
    id: 9,
    name: "Webcam Stream 4K",
    price: 279900,
    category: "Streaming",
    image:
      "https://images.unsplash.com/photo-1613412200862-15142467885d?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Auto focus HDR y gran angular para directos."
  },
  {
    id: 10,
    name: "Aro LED Creator Pro",
    price: 139900,
    category: "Streaming",
    image:
      "https://images.unsplash.com/photo-1629102981237-c44ffad32775?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Luz regulable para mejorar imagen en videollamadas."
  }
]

const formatPrice = (price) => `$${new Intl.NumberFormat("es-CO").format(price)}`

function ProductList() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  const [sortOption, setSortOption] = useState("destacados")
  const [showList, setShowList] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [visibleProducts, setVisibleProducts] = useState([])

  useEffect(() => {
    setIsLoading(true)

    const timer = setTimeout(() => {
      const filteredProducts =
        activeCategory === "Todos"
          ? productsData
          : productsData.filter((product) => product.category === activeCategory)

      const sortedProducts = [...filteredProducts]

      if (sortOption === "alfabetico") {
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name, "es"))
      } else if (sortOption === "precio-menor") {
        sortedProducts.sort((a, b) => a.price - b.price)
      } else if (sortOption === "precio-mayor") {
        sortedProducts.sort((a, b) => b.price - a.price)
      }

      setVisibleProducts(sortedProducts)
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [activeCategory, sortOption])

  const handleAlphabeticOrder = () => {
    setSortOption((prev) => (prev === "alfabetico" ? "destacados" : "alfabetico"))
  }

  return (
    <section id="productos" className="products">
      <div className="products-header">
        <h2>Todos los productos</h2>
        <div className="categories">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-toolbar">
          <p className="products-count">
            Mostrando <strong>{visibleProducts.length}</strong>{" "}
            {visibleProducts.length === 1 ? "producto" : "productos"}
          </p>

          <div className="toolbar-actions">
            <button
              className={`utility-btn ${sortOption === "alfabetico" ? "active" : ""}`}
              onClick={handleAlphabeticOrder}
            >
              Ordenar A-Z
            </button>

            <label className="sort-wrap" htmlFor="sort-products">
              Orden:
              <select
                id="sort-products"
                value={sortOption}
                onChange={(event) => setSortOption(event.target.value)}
              >
                <option value="destacados">Destacados</option>
                <option value="precio-menor">Precio menor</option>
                <option value="precio-mayor">Precio mayor</option>
                <option value="alfabetico">Alfabetico</option>
              </select>
            </label>

            <button className="utility-btn" onClick={() => setShowList((prev) => !prev)}>
              {showList ? "Ocultar lista" : "Mostrar lista"}
            </button>
          </div>
        </div>
      </div>

      {showList ? (
        isLoading ? (
          <div className="loading-state" role="status" aria-live="polite">
            <span className="spinner" />
            <p>Cargando productos...</p>
          </div>
        ) : visibleProducts.length === 0 ? (
          <p className="empty-state">No hay productos en esta categoria por ahora.</p>
        ) : (
          <div className="grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                category={product.category}
                price={formatPrice(product.price)}
                image={product.image}
                description={product.description}
              />
            ))}
          </div>
        )
      ) : (
        <p className="empty-state">Lista oculta. Pulsa "Mostrar lista" para verla otra vez.</p>
      )}
    </section>
  )
}

export default ProductList
