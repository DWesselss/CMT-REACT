function MenuItem({ title, price, img, desc }) {
  return (
    <article className="menu-item">
      <img className="menu-image" src={img} alt={title} />
      <div className="menu-info">
        <header>
          <h2>{title}</h2>
          <h3>€{price.toFixed(2)}</h3>
        </header>
        <p>{desc}</p>
      </div>
    </article>
  )
}

export default MenuItem
