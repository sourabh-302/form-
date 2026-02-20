import React from "react";
 
import Button from "./components/Button"; 
import image1 from "./assets/image1.png";
import image2 from "./assets/image2.png";
import image4 from "./assets/image4.png";

function Card() {

      const cards = [
    {
      id: 1,
      heading: "First Card ",
      para: "This is the first card",
      img: image1
    },
    {
      id: 2,
      heading: "Second Card",
      para: "This is the second card",
      img: image2
    },
    {
      id: 3,
      heading: "third Card ",
      para: "This is the third card",
      img: image4
    }
  ];

  const handleClick = (card) => {
    console.log("Heading:", card.heading);
    console.log("Paragraph:", card.para);
  };
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center flex-col">
      
      <div className="flex flex-col lg:flex-row gap-6 p-6">

        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleClick(card)}
            className="cursor-pointer bg-white/50 shadow-lg  p-2.5 overflow-hidden w-72  hover:shadow-2xl "
          >
 
            <img
              src={card.img}
              alt={card.heading}
              className="h-40 w-full object-cover"
            />

            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">
                {card.heading}
              </h2>

              <p className="text-black">
                {card.para}
              </p>
 
            </div>

          </div>
        ))}

      </div>
      
              <Button/>
    </div>
     
  );
}


export default Card