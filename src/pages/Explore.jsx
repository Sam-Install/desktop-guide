import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

const BASE_URL = "http://127.0.0.1:8000/";

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("type") || "airbnbs";

  const [search, setSearch] = useState("");
  const [listings, setListings] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { name: "Airbnbs", type: "airbnbs" },
    { name: "Hotels", type: "hotels" },
    { name: "Restaurants", type: "restaurants" },
    { name: "Beaches", type: "beaches" },
    { name: "Car Hire", type: "carhire" },
    { name: "Events", type: "events" },
    {name: "Shopping", type:"shop"},
  ];

  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true);

        // Fetch normal listings
        const res = await fetch(`${BASE_URL}api/explore?category=${categoryParam}`);
        const data = await res.json();
        setListings(data);

        // Only fetch featured if category is airbnbs
        if (categoryParam === "airbnbs") {
          const featRes = await fetch(`${BASE_URL}api/feature`);
          const featData = await featRes.json();
          setFeatured(featData);
        } else {
          setFeatured([]);
        }
      } catch (err) {
        console.error("Error fetching listings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [categoryParam]);

  const filteredListings = listings.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredFeatured = featured.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">Explore Diani</h1>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {categories.map(cat => (
          <button
            key={cat.type}
            onClick={() => setSearchParams({ type: cat.type })}
            className={`px-4 py-2 rounded-full font-medium transition ${
              categoryParam === cat.type
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder={`Search ${categoryParam}...`}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 rounded-full border outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Listings */}
      {loading ? (
        <p className="text-center text-xl font-semibold">Loading {categoryParam}...</p>
      ) : (
        <>
          {/* Featured Section */}
          {filteredFeatured.length > 0 && (
            <>
              <h2 className="text-xl font-semibold mb-4 text-center">Featured Airbnbs</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {filteredFeatured.map(item => {
                  const extraImages = item.images ? JSON.parse(item.images) : [];
                  const imgSrc = item.image
                    ? `${BASE_URL}${item.image}`
                    : extraImages.length > 0
                    ? `${BASE_URL}${extraImages[0]}`
                    : "https://via.placeholder.com/400x300?text=No+Image";

                  return (
                    <ListingCard
                      key={item.id}
                      id={item.id}
                      title={item.title}
                      image={imgSrc}
                      price={item.price}
                      description={item.description}
                    />
                  );
                })}
              </div>
            </>
          )}

          {/* Normal Listings */}
          {filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredListings.map(item => {
                const extraImages = item.images ? JSON.parse(item.images) : [];
                const imgSrc = item.image
                  ? `${BASE_URL}${item.image}`
                  : extraImages.length > 0
                  ? `${BASE_URL}${extraImages[0]}`
                  : "https://via.placeholder.com/400x300?text=No+Image";

                return (
                  <ListingCard
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    image={imgSrc}
                    price={item.price}
                    description={item.description}
                  />
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500">No {categoryParam} found.</p>
          )}
        </>
      )}
    </div>
  );
};

export default Explore;

const ListingCard = ({ id, title, image, price, description }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
    <img src={image} alt={title} className="h-48 w-full object-cover" />
    <div className="p-4">
      <h3 className="font-semibold text-lg">{title}</h3>
      {price && <p className="text-green-400 font-medium mt-1">KSh {price}</p>}
      {description && <p className="text-gray-600 font-medium mt-3">{description}</p>}
      <Link
        to={`/explore-details/${id}`}
        className="mt-4 w-full bg-orange-400 text-white py-2 rounded-lg hover:bg-blue-700 inline-block text-center"
      >
        View Details
      </Link>
    </div>
  </div>
);
