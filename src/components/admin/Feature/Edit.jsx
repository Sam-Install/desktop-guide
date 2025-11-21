import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const BASE_URL = "http://127.0.0.1:8000/";

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: null,
    images: [],
  });

  const [oldImage, setOldImage] = useState(null);
  const [oldImages, setOldImages] = useState([]);
  const [previewMain, setPreviewMain] = useState(null);
  const [previewExtras, setPreviewExtras] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchFeature = async () => {
      try {
        const res = await fetch(`${BASE_URL}api/feature/${id}`);
        const data = await res.json();

        setFormData({
          title: data.title,
          price: data.price,
          description: data.description,
          image: null,
          images: [],
        });

        setOldImage(data.image);
        setOldImages(JSON.parse(data.images || "[]"));
      } catch {
        alert("Error loading feature");
      }
      setLoading(false);
    };
    fetchFeature();
  }, [id]);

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
    setSaving(true);

    const form = new FormData();
    form.append("title", formData.title);
    form.append("price", formData.price);
    form.append("description", formData.description);

    if (formData.image) form.append("image", formData.image);
    if (formData.images.length > 0) {
      for (let i = 0; i < formData.images.length; i++) {
        form.append("images[]", formData.images[i]);
      }
    }

    form.append("_method", "PUT");

    try {
      await fetch(`${BASE_URL}api/feature/${id}`, { method: "POST", body: form });
      navigate("/admin/show");
    } catch {
      alert("Update failed");
    }
    setSaving(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-5">Edit Feature</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium">Title</label>
          <input
            type="text"
            name="title"
            className="w-full border px-3 py-2 rounded"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block font-medium">Price</label>
          <input
            type="text"
            name="price"
            className="w-full border px-3 py-2 rounded"
            value={formData.price}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <input
            type="text"
            name="description"
            className="w-full border px-3 py-2 rounded"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        {/* Main Image */}
        <div>
          <label className="block font-medium">Main Image</label>
          <input type="file" name="image" accept="image/*" onChange={handleChange} />
          {oldImage && !previewMain && (
            <img src={`${BASE_URL}${oldImage}`} className="w-40 h-32 object-cover mt-2 rounded border" />
          )}
          {previewMain && <img src={previewMain} className="w-40 h-32 object-cover mt-2 rounded border" />}
        </div>

        {/* Existing Extra Images */}
        <div>
          <label className="block font-medium">Existing Extra Images</label>
          <div className="flex gap-2 mt-2 overflow-x-auto">
            {oldImages.slice(0, 4).map((img, i) => (
              <img key={i} src={`${BASE_URL}${img}`} className="w-20 h-20 object-cover rounded border" />
            ))}
          </div>
        </div>

        {/* Add New Extra Images */}
        <div>
          <label className="block font-medium">Add More Images (Max 4)</label>
          <input type="file" name="images" accept="image/*" multiple onChange={handleChange} />
          {previewExtras.length > 0 && (
            <div className="flex gap-2 mt-2 overflow-x-auto">
              {previewExtras.slice(0, 4).map((img, i) => (
                <img key={i} src={img} className="w-20 h-20 object-cover rounded border" />
              ))}
            </div>
          )}
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={saving}>
          {saving ? "Updating..." : "Update Feature"}
        </button>
      </form>
    </div>
  );
};

export default Edit;
