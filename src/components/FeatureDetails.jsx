import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BASE_URL = "http://127.0.0.1:8000/";

const FeatureDetails = () => {
  const { id } = useParams();
  const [feature, setFeature] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeature = async () => {
      try {
        const res = await fetch(`${BASE_URL}api/feature/${id}`);
        if (!res.ok) throw new Error("Feature not found");
        const data = await res.json();

        const extraImages = data.images ? JSON.parse(data.images) : [];
        setFeature({ ...data, extraImages });
        setMainImage(data.image ? `${BASE_URL}${data.image}` : extraImages[0] ? `${BASE_URL}${extraImages[0]}` : null);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeature();
  }, [id]);

  if (loading) return <div className="mt-24 text-center">Loading...</div>;
  if (error) return <div className="mt-24 text-center text-red-500">{error}</div>;
  if (!feature) return <div className="mt-24 text-center">Feature Not Found</div>;

  // Ensure we always have 3 thumbnails below main image
  const thumbnails = feature.extraImages.slice(0, 3);

  return (
    <div className="mt-24 p-5 flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
      
      {/* Images Section */}
      <div className="flex-1">
        {mainImage && (
          <img
            src={mainImage}
            alt={feature.title}
            className="w-full h-96 object-cover rounded-xl shadow-lg"
          />
        )}

        {/* Thumbnails */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {thumbnails.map((img, index) => (
            <img
              key={index}
              src={`${BASE_URL}${img}`}
              alt={`${feature.title}-${index}`}
              className={`h-28 w-full object-cover rounded-lg cursor-pointer border-2 ${mainImage === `${BASE_URL}${img}` ? "border-blue-500" : "border-transparent"}`}
              onClick={() => setMainImage(`${BASE_URL}${img}`)}
            />
          ))}
        </div>
      </div>

      {/* Description Section */}
      <div className="flex-1 flex flex-col justify-start">
        <h1 className="text-3xl font-bold">{feature.title}</h1>
        <p className="text-green-600 text-xl mt-2">{feature.price}</p>
        <p className="mt-6 text-gray-700">{feature.description}</p>
      </div>
    </div>
  );
};

export default FeatureDetails;
