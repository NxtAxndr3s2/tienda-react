import { useMemo, useState } from "react"

const offers = [
  {
    id: 1,
    name: "Bundle Streamer Pro",
    baseDiscount: 20,
    price: 699900,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Incluye microfono, webcam y aro LED para empezar a transmitir."
  },
  {
    id: 2,
    name: "Monitor Volt 27 240Hz",
    baseDiscount: 15,
    price: 1899000,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Respuesta ultra rapida para shooters competitivos y esports."
  },
  {
    id: 3,
    name: "Teclado + Mouse Neo Pack",
    baseDiscount: 25,
    price: 329900,
    image:
      "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    description: "Combo RGB con switches lineales y sensor de alta precision."
  }
]

const SECRET_CODE = "NEONBYTE"

const formatPrice = (price) => `$${new Intl.NumberFormat("es-CO").format(price)}`
const clampDiscount = (value) => Math.min(value, 70)

function Offers() {
  const [clickCount, setClickCount] = useState(0)
  const [clickUnlocked, setClickUnlocked] = useState(false)
  const [rouletteDiscount, setRouletteDiscount] = useState(0)
  const [rouletteMessage, setRouletteMessage] = useState("Gira para intentar ganar hasta 12% extra.")
  const [codeInput, setCodeInput] = useState("")
  const [codeUnlocked, setCodeUnlocked] = useState(false)
  const [codeFeedback, setCodeFeedback] = useState("Ingresa un codigo para sumar 8% extra.")

  const clickDiscount = clickUnlocked ? 10 : 0
  const codeDiscount = codeUnlocked ? 8 : 0
  const extraDiscount = clickDiscount + rouletteDiscount + codeDiscount

  const discountedOffers = useMemo(
    () =>
      offers.map((offer) => {
        const totalDiscount = clampDiscount(offer.baseDiscount + extraDiscount)
        const finalPrice = Math.round((offer.price * (1 - totalDiscount / 100)) / 100) * 100

        return {
          ...offer,
          totalDiscount,
          finalPrice
        }
      }),
    [extraDiscount]
  )

  const handleClickChallenge = () => {
    if (clickUnlocked) {
      return
    }

    setClickCount((prevCount) => {
      const nextCount = Math.min(prevCount + 1, 10)

      if (nextCount === 10) {
        setClickUnlocked(true)
      }

      return nextCount
    })
  }

  const handleRoulette = () => {
    const rewards = [0, 4, 6, 8, 12]
    const reward = rewards[Math.floor(Math.random() * rewards.length)]

    if (reward === 0) {
      setRouletteMessage("No ganaste en esta tirada. Intenta de nuevo.")
      return
    }

    setRouletteDiscount((currentBest) => Math.max(currentBest, reward))
    setRouletteMessage(`Ganaste ${reward}% en la ruleta. Tu mejor bonus es ${Math.max(rouletteDiscount, reward)}%.`)
  }

  const handleCodeSubmit = (event) => {
    event.preventDefault()

    const normalizedCode = codeInput.trim().toUpperCase()

    if (!normalizedCode) {
      setCodeFeedback("Debes escribir un codigo para canjear.")
      return
    }

    if (normalizedCode === SECRET_CODE) {
      setCodeUnlocked(true)
      setCodeFeedback("Codigo valido. Se sumo 8% a tus descuentos.")
      return
    }

    setCodeFeedback(`Codigo invalido. Prueba con ${SECRET_CODE}.`)
  }

  return (
    <section id="ofertas" className="offers">
      <div className="offers-header">
        <p className="eyebrow">Deals</p>
        <h2>Gana descuentos con mini juegos</h2>
        <p className="subhead">
          Completa retos para sumar bonus y desbloquear precios mas bajos en los productos en oferta.
        </p>
      </div>

      <div className="discount-games">
        <article className="game-card">
          <h3>Reto de clics</h3>
          <p>Llega a 10 clics para activar un bonus de 10%.</p>
          <p className="game-value">
            Progreso: <strong>{clickCount}/10</strong>
          </p>
          <button className="utility-btn" onClick={handleClickChallenge}>
            {clickUnlocked ? "Bonus desbloqueado" : "Sumar clic"}
          </button>
        </article>

        <article className="game-card">
          <h3>Ruleta gamer</h3>
          <p>Gira y conserva tu mejor bonus entre 4%, 6%, 8% o 12%.</p>
          <p className="game-value">
            Mejor bonus: <strong>{rouletteDiscount}%</strong>
          </p>
          <button className="utility-btn" onClick={handleRoulette}>
            Girar ruleta
          </button>
          <p className="game-note">{rouletteMessage}</p>
        </article>

        <article className="game-card">
          <h3>Codigo secreto</h3>
          <p>Escribe el codigo correcto y gana 8% adicional.</p>
          <form className="code-form" onSubmit={handleCodeSubmit}>
            <input
              type="text"
              value={codeInput}
              placeholder="Escribe tu codigo"
              onChange={(event) => setCodeInput(event.target.value.toUpperCase())}
            />
            <button className="utility-btn" type="submit">
              Canjear
            </button>
          </form>
          <p className="game-note">{codeFeedback}</p>
          {codeUnlocked && <p className="game-success">Codigo aplicado correctamente.</p>}
        </article>
      </div>

      <div className="discount-summary">
        <p>
          Bonus total ganado: <strong>{extraDiscount}%</strong>
        </p>
        <p>Se suma al descuento base de cada oferta.</p>
      </div>

      {extraDiscount > 0 ? (
        <>
          <h3 className="offers-result-title">Productos con tu descuento activo</h3>
          <div className="offers-grid">
            {discountedOffers.map((offer) => (
              <article key={offer.id} className="offer-card">
                <div className="offer-media">
                  <img src={offer.image} alt={offer.name} loading="lazy" decoding="async" />
                  <span className="offer-badge">{offer.totalDiscount}% OFF</span>
                </div>

                <h3>{offer.name}</h3>
                <p>{offer.description}</p>
                <p className="offer-meta">
                  Base {offer.baseDiscount}% + Bonus {extraDiscount}%
                </p>
                <div className="offer-price-wrap">
                  <span className="offer-old-price">{formatPrice(offer.price)}</span>
                  <strong className="offer-price">{formatPrice(offer.finalPrice)}</strong>
                </div>
                <a href="#productos" className="offer-btn">
                  Ver en productos
                </a>
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="offers-lock-message">
          Completa al menos un juego para que aparezcan los productos con descuento personalizado.
        </p>
      )}
    </section>
  )
}

export default Offers
