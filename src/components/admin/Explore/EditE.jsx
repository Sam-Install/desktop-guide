import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:8000/";

const EditE = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    description: "",
  });

  const [mainImage, setMainImage] = useState(null);
  const [newMainImage, setNewMainImage] = useState(null);
  const [extraImages, setExtraImages] = useState([]); // existing images
  const [newExtraImages, setNewExtraImages] = useState([]); // newly added images
  const [loading, setLoading] = useState(true);

  // Fetch existing item
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await fetch(`${BASE_URL}api/explore/${id}`);
        const data = await res.json();

        setFormData({
          title: data.title || "",
          category: data.category || "",
          price: data.price || "",
          description: data.description || "",
        });

        setMainImage(data.image ? `${BASE_URL}${data.image}` : null);

        let extras = [];
        try {
          extras = data.images ? JSON.parse(data.images) : [];
        } catch {
          extras = [];
        }
        setExtraImages(extras.map((img) => `${BASE_URL}${img}`));
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Main image handler
  const handleMainImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setNewMainImage(e.target.files[0]);
      setMainImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Add extra images one by one
  const handleAddExtraImage = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewExtraImages((prev) => [...prev, file]);
      setExtraImages((prev) => [...prev, URL.createObjectURL(file)]);
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = new FormData();
    submitData.append("_method", "PUT"); // Laravel expects this for FormData PUT
    submitData.append("title", formData.title);
    submitData.append("category", formData.category);
    submitData.append("price", formData.price);
    submitData.append("description", formData.description);

    if (newMainImage) submitData.append("image", newMainImage);

    newExtraImages.forEach((img) => submitData.append("images[]", img));

    try {
      const res = await fetch(`${BASE_URL}api/explore/${id}`, {
        method: "POST", // Keep POST because FormData + _method
        body: submitData,
      });

      if (res.ok) {
        navigate("/admin/showE"); // Redirect after update
      } else {
        console.error("Update failed");
      }
    } catch (error) {
      console.error("Error updating:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 text-xl font-semibold">
        Loading Explore Item...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Edit Explore Item</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label className="block font-medium mb-1">Price</label>
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          ></textarea>
        </div>

        {/* Main Image */}
        <div>
          <label className="block font-medium mb-1">Main Image</label>
          {mainImage && (
            <img
              src={mainImage}
              alt="Main"
              className="w-full h-48 object-cover rounded mb-2"
            />
          )}
          <input type="file" accept="image/*" onChange={handleMainImageChange} />
        </div>

        {/* Extra Images */}
        <div>
          <label className="block font-medium mb-1">Extra Images</label>
          {extraImages.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-2">
              {extraImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`extra-${idx}`}
                  className="h-20 w-full object-cover rounded"
                />
              ))}
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleAddExtraImage} />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Update Item
        </button>
      </form>
    </div>
  );
};

export default EditE;
