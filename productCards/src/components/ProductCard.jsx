import { Link } from "react-router-dom";

function ProductCard({ src, title, price, stars, id }) {
  return (
    <div className="card">
      <img className="pic" src={`/${src}`} alt="" />
      <p>{title}</p>
      <p>
        <b>{price}</b>
      </p>
      <img src={`/${stars}`} alt="stars" />

      <Link to={`/productDetails/${id}`} className="details-button">
        Go to Product Details
      </Link>
    </div>
  );
}

export default ProductCard;
