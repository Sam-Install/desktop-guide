import React, { useState } from "react";
import { useParams } from "react-router-dom";

const AirbnbDetails = () => {
  const { id } = useParams();

  // Dummy data — replace with backend later
  const listings = {
    1: {
      title: "Luxury Diani Beach Villa",
      price: "KSh 18,000 / night",
      images: [
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      ],
      description:
        "A luxurious beachfront villa offering breathtaking ocean views, a private pool, and complete privacy.",
    },
    2: {
      title: "Modern Oceanfront Apartment",
      price: "KSh 12,500 / night",
      images: [
        "/your-local-image.jpg",
        "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      ],
      description:
        "A stylish apartment with ocean views, fast WiFi, and direct beach access.",
    },
    3: {
      title: "Private Pool Cottage",
      price: "KSh 9,800 / night",
      images: [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      ],
      description:
        "A relaxing cottage featuring a private pool and calm atmosphere — perfect for couples.",
    },
  };

  const item = listings[id];
  if (!item) return <div className="mt-24 text-center">Listing Not Found</div>;

  // Set the first image as default selected
  const [selectedImage, setSelectedImage] = useState(item.images[0]);

  return (
    <div className="mt-24 p-5 max-w-6xl mx-auto">
      {/* Title */}
      <h1 className="text-3xl font-bold">{item.title}</h1>
      <p className="text-green-600 text-xl">{item.price}</p>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT — Image gallery */}
        <div>
          {/* MAIN SELECTED IMAGE */}
          <img
            src={selectedImage}
            className="w-full h-[350px] object-cover rounded-xl shadow transition-all duration-300"
            alt="main"
          />

          {/* SMALL THUMBNAILS */}
          <div className="grid grid-cols-3 gap-3 mt-3">
            {item.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setSelectedImage(img)}
                className={`h-28 w-full object-cover rounded-lg cursor-pointer shadow 
                  ${selectedImage === img ? "ring-4 ring-green-400" : "opacity-80 hover:opacity-100"}
                `}
                alt=""
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Description */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">About this place</h2>
          <p className="text-gray-700 leading-relaxed">{item.description}</p>

          <button className="mt-6 bg-green-500 text-white px-5 py-3 w-full rounded-lg text-lg font-medium hover:bg-green-600 transition">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AirbnbDetails;
