function ProductCard({ name, price, image, description, category }) {
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={image} alt={name} loading="lazy" decoding="async" />
      </div>
      <span className="category-tag">{category}</span>
      <h3>{name}</h3>
      <p>{description}</p>
      <strong className="price">{price}</strong>
    </article>
  )
}

export default ProductCard
