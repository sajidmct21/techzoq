function ProductCard({src, title, price, stars}) {
  return (
    <div className="card">
      <img className="pic" src={src} alt="" />
      <p>{title}</p>
      <p>
        <b>{price}</b>
      </p>
      <img src={stars} alt="stars" />
    </div>
  );
}

export default ProductCard;
