import React, { useState } from "react";

const CreateE = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    description: "",
    image: null,
    images: [], // array of files
  });

  

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMainImage = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleExtraImageChange = (index, file) => {
    const updatedImages = [...formData.images];
    updatedImages[index] = file;
    setFormData((prev) => ({ ...prev, images: updatedImages }));
  };

  const addImageField = () => {
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, null],
    }));
  };

  const removeImageField = (index) => {
    const updated = [...formData.images];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, images: updated }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("price", formData.price);
    data.append("description", formData.description);

    if (formData.image) data.append("image", formData.image);

    formData.images.forEach((img) => {
      if (img) data.append("images[]", img);
    });

    try {
      const res = await fetch("http://localhost:8000/api/explore", {
        method: "POST",
        body: data,
      });

      const json = await res.json();

      if (res.ok) {
        setMsg(" Created successfully!");
     

        setFormData({
          title: "",
          category: "",
          price: "",
          description: "",
          image: null,
          images: [],
        });
      } else {
        setMsg(json.message || "Failed to create.");
      }
    } catch (err) {
      console.log(err);
      setMsg("Error creating item.");
    }

    setLoading(false);
  };

  return (
    <div className="mt-24 flex justify-center px-4">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-8 border border-gray-200">

        <h2 className="text-3xl font-bold text-gray-800 mb-6">Create Explore Item</h2>

        {msg && (
          <p className="mb-4 text-center text-green-600 font-semibold">{msg}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select category</option>
              <option value="airbnbs">Airbnbs</option>
              <option value="hotels">Hotels</option>
              <option value="restaurants">Restaurants</option>
              <option value="carhire">Car Hire</option>
              <option value="tours">Tours</option>
              <option value="events">Events</option>
              <option value="beaches">Beaches</option>
              <option value="shop">Shopping</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Price</label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          {/* Main Image */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Main Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleMainImage}
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>

          {/* Multiple image fields */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Extra Images
            </label>

            <div className="space-y-3">
              {formData.images.map((img, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleExtraImageChange(index, e.target.files[0])
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  />

                  <button
                    type="button"
                    onClick={() => removeImageField(index)}
                    className="text-red-500 font-bold text-lg"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addImageField}
                className="mt-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
              >
                + Add Another Image
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {loading ? "Creating..." : "Create Item"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateE;
