import React, { useEffect, useState } from "react";
import { FaUmbrellaBeach, FaHotel, FaCarSide, FaUtensils, FaHome } from "react-icons/fa";
import { MdEvent } from "react-icons/md";
import Trust from "../components/Trust";
import { Link } from "react-router-dom";

const BASE_URL = "http://127.0.0.1:8000/";

const Home = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAirbnbs = async () => {
      try {
        const res = await fetch(`${BASE_URL}api/feature`);
        const data = await res.json();
        setFeatures(data.data || data); // handle both {data:[]} or direct array
      } catch (err) {
        console.error("Failed to load features:", err);
      } finally {
        setLoading(false);
      }
    };

    loadAirbnbs();
  }, []);

  return (
    <div className="mt-24">
      {/* HERO SECTION */}
      <section className="w-full bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center gap-10">
        <div className="w-full max-w-xl text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
            Discover Diani’s Hidden Gems
          </h1>
          <p className="mt-4 text-base sm:text-lg opacity-90">
            Explore Airbnbs, hotels, beaches, restaurants, events, and experiences — all in one place.
          </p>
          <div className="mt-6 bg-white rounded-full flex items-center px-3 py-2 shadow-lg w-full">
            <input
              type="text"
              placeholder="Search Airbnbs, restaurants..."
              className="flex-1 px-3 py-2 outline-none text-gray-700 text-sm sm:text-base"
            />
            <button className="bg-green-500 text-white px-4 sm:px-6 py-2 rounded-full font-medium">
              Search
            </button>
          </div>
        </div>

        <div className="w-full md:w-auto flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
            alt="Diani Beach"
            className="w-full max-w-[350px] rounded-xl shadow-xl"
          />
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Explore by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <CategoryCard icon={<FaHome />} label="Airbnbs" link="/explore?type=airbnbs" />
          <CategoryCard icon={<FaHotel />} label="Hotels" link="/explore?type=hotels" />
          <CategoryCard icon={<FaUtensils />} label="Restaurants" link="/explore?type=restaurants" />
          <CategoryCard icon={<FaUmbrellaBeach />} label="Beaches" link="/explore?type=beaches" />
          <CategoryCard icon={<FaCarSide />} label="Car Hire" link="/explore?type=carhire" />
          <CategoryCard icon={<MdEvent />} label="Events" link="/explore?type=events" />
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold mb-6">Featured Airbnbs</h2>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item) => {
              // parse extra images from JSON string
              let extraImages = [];
              try {
                extraImages = item.images ? JSON.parse(item.images) : [];
              } catch (e) {
                extraImages = [];
              }

              // main image for Home page: main image or first extra image or placeholder
              const imgSrc = item.image
                ? `${BASE_URL}${item.image}`
                : extraImages.length > 0
                ? `${BASE_URL}${extraImages[0]}`
                : "https://via.placeholder.com/400x300?text=No+Image";

              return (
                <FeaturedCard
                  key={item.id}
                  id={item.id}
                  image={imgSrc}
                  title={item.title}
                  description={item.description}
                  price={item.price ? `KSh ${item.price}` : "N/A"}
                />
              );
            })}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to="/explore?type=airbnbs"
            className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-green-400 transition"
          >
            View All Airbnbs
          </Link>
        </div>
      </section>

      <Trust />
    </div>
  );
};

export default Home;

/* COMPONENTS */
const CategoryCard = ({ icon, label, link }) => (
  <Link
    to={link}
    className="flex flex-col items-center bg-white shadow-md p-4 rounded-xl hover:shadow-lg transition"
  >
    <div className="text-3xl text-blue-400 mb-2">{icon}</div>
    <p className="font-medium">{label}</p>
  </Link>
);

const FeaturedCard = ({ id, image, title, price, description }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
    <img src={image} alt={title} className="h-48 w-full object-cover" />
    <div className="p-4">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-blue-600 font-medium mt-1">{price}</p>
      <p className="text-black text-sm mt-2">{description}</p>

      <Link
        to={`/feature/${id}`}
        className="mt-4 block w-full text-center bg-orange-400 text-white py-2 rounded-lg hover:bg-green-400 transition"
      >
        View Details
      </Link>
    </div>
  </div>
);
