import ProductCard from "./components/ProductCard";

function App() {
  let cardData = [
    {
      src: "/1.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/2.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/3.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/4.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/5.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/6.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/7.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/8.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
    {
      src: "/1.png",
      title: '18K GOLD PLATED STAINLESS STEEL "HEART" BRACELET, INTENSITY',
      price: "5.99 AED",
      stars: "/stars.svg",
    },
  ];
  return (
    <div>
      <h1>Product Cards</h1>
      <div className="flex">
        {cardData.map((data, index) => (
          <ProductCard
            key={index}
            src={data.src}
            title={data.title}
            price={data.price}
            stars={data.stars}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
