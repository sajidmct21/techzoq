import React from "react";
import ProductCard from "./ProductCard";
import { Data } from "../data/data";

function Home() {
let cardData = Data;
  return (
    <div>
      <h1 className="center">Product Cards</h1>
      <div className="flex">
        {cardData.map((data, index) => (
          <ProductCard
            key={index}
            src={data.src}
            title={data.title}
            price={data.price}
            stars={data.stars}
            id={data.id}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
