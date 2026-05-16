import React from "react";
import { Link, useParams } from "react-router-dom";
import { Data } from "../data/data";

function ProductDetails() {
  const { id } = useParams();
  const product = Data.find((item) => item.id === parseInt(id, 10));

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="product-details-card">
          <p className="no-product">Product not found.</p>
          <Link to="/" className="back-link">
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="product-details-card">
        <div className="details-image">
          <img src={`/${product.src}`} alt={product.title} />
        </div>

        <div className="details-info">
          <Link to="/" className="back-link">
            ← Back to shop
          </Link>

          <h1>{product.title}</h1>

          <div className="details-meta">
            <span className="product-price">{product.price}</span>
            <img
              className="product-rating"
              src={`/${product.stars}`}
              alt={`${product.title} rating`}
            />
          </div>

          <p className="product-description">
            This premium bracelet is crafted from stainless steel with an
            elegant 18K gold plating. Its polished heart design is perfect for
            everyday wear and special moments alike.
          </p>

          <div className="product-actions">
            <button className="product-action-button primary">Buy Now</button>
            <button className="product-action-button secondary">
              Add to Cart
            </button>
          </div>

          <div className="product-specs">
            <div className="spec-block">
              <span className="spec-title">Material</span>
              <span>18K gold plated stainless steel</span>
            </div>
            <div className="spec-block">
              <span className="spec-title">Design</span>
              <span>Heart pendant with polished finish</span>
            </div>
            <div className="spec-block">
              <span className="spec-title">Fit</span>
              <span>Adjustable size with secure clasp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
