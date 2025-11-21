import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BASE_URL = "http://localhost:8000/";

const ExploreDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await fetch(`${BASE_URL}api/explore/${id}`);
        const data = await res.json();

        // parse extra images
        let extras = [];
        try {
          extras = data.images ? JSON.parse(data.images) : [];
        } catch (e) {
          extras = [];
        }

        setItem({
          ...data,
          images: extras.map((img) => `${BASE_URL}${img}`), // extra images
          mainImage: data.image ? `${BASE_URL}${data.image}` : null, // main image
        });
      } catch (error) {
        console.error("Error fetching item:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!item) return <p className="text-center py-10">Item not found.</p>;

  return (
    <div className="max-w-4xl mx-auto mt-24 p-4">
      <h1 className="text-3xl font-bold mb-4">{item.title}</h1>
      {item.mainImage && (
        <img
          src={item.mainImage}
          alt={item.title}
          className="w-full h-96 object-cover rounded mb-4"
        />
      )}
      {item.images.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-4">
          {item.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${item.title}-extra-${idx}`}
              className="h-32 w-full object-cover rounded"
            />
          ))}
        </div>
      )}
      {item.price && <p className="text-green-600 font-semibold mb-2">{item.price}</p>}
      {item.description && <p className="text-gray-700">{item.description}</p>}
    </div>
  );
};

export default ExploreDetails;
