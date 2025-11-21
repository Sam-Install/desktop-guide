import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: null,      // main image
    images: [],       // multiple images
  });

  const [previewMain, setPreviewMain] = useState(null);
  const [previewExtras, setPreviewExtras] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, files, value } = e.target;

    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
      setPreviewMain(URL.createObjectURL(files[0]));
    } else if (name === "images") {
      setFormData((prev) => ({ ...prev, images: files }));
      setPreviewExtras(Array.from(files).map((f) => URL.createObjectURL(f)));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const uploadData = new FormData();
    uploadData.append("title", formData.title);
    uploadData.append("price", formData.price);
    uploadData.append("description", formData.description);
    if (formData.image) uploadData.append("image", formData.image);
    if (formData.images.length > 0) {
      for (let i = 0; i < formData.images.length; i++) {
        uploadData.append("images[]", formData.images[i]);
      }
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/feature", {
        method: "POST",
        body: uploadData,
      });

      if (!response.ok) throw new Error("Failed to create feature");
      navigate("/admin/show");
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-lg mt-36">
      <h1 className="text-2xl font-semibold mb-5">Add New Feature</h1>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-4">
          <label className="block mb-1 font-medium">Title</label>
          <input type="text" name="title" className="w-full border px-3 py-2 rounded" onChange={handleChange} />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Price</label>
          <input type="text" name="price" className="w-full border px-3 py-2 rounded" onChange={handleChange} />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Description</label>
          <input type="text" name="description" className="w-full border px-3 py-2 rounded" onChange={handleChange} />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Main Image</label>
          <input type="file" name="image" accept="image/*" onChange={handleChange} />
          {previewMain && <img src={previewMain} className="w-40 h-32 object-cover mt-2 rounded border" />}
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Extra Images (Max 4)</label>
          <input type="file" name="images" accept="image/*" multiple onChange={handleChange} />
          {previewExtras.length > 0 && (
            <div className="flex gap-2 mt-2 overflow-x-auto">
              {previewExtras.slice(0, 4).map((img, i) => (
                <img key={i} src={img} className="w-20 h-20 object-cover rounded border" />
              ))}
            </div>
          )}
        </div>

        <button disabled={loading} className="bg-blue-600 text-white px-5 py-2 rounded w-full">
          {loading ? "Adding..." : "Add Feature"}
        </button>
      </form>
    </div>
  );
};

export default Create;
