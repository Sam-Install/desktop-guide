import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Show = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();
  const BASE_URL = 'http://127.0.0.1:8000/';

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const response = await fetch(`${BASE_URL}api/feature`, {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Failed to fetch features');

        const data = await response.json();
        setFeatures(data.data || data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatures();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feature?')) return;

    try {
      setDeletingId(id);
      const response = await fetch(`${BASE_URL}api/feature/${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Failed to delete feature');

      setFeatures(features.filter((f) => f.id !== id));
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading)
    return <div className="text-center mt-10 text-gray-700">Loading features...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (features.length === 0)
    return <div className="text-center mt-10 text-gray-700">No features added yet.</div>;

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 mt-32">
      <NavLink to="/admin/create">
        <button className="bg-red-500 py-3 px-4 text-white text-sm rounded mb-6">
          Create New Feature
        </button>
      </NavLink>

      <h1 className="text-2xl font-bold mb-6">All Features</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const extraImages = feature.images ? JSON.parse(feature.images) : [];
          const mainImage = feature.image;
          const previewImage = extraImages.length > 0 ? extraImages[0] : mainImage;

          return (
            <div key={feature.id} className="border rounded-lg shadow p-4 flex flex-col">
              {previewImage ? (
                <img
                  src={`${BASE_URL}${previewImage}`}
                  alt={feature.title}
                  className="h-48 w-full object-cover rounded mb-4"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
                />
              ) : (
                <div className="h-48 w-full bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Extra images */}
              {extraImages.length > 1 && (
                <div className="flex gap-2 mt-2 overflow-x-auto">
                  {extraImages.slice(1, 4).map((img, i) => (
                    <img
                      key={i}
                      src={`${BASE_URL}${img}`}
                      alt={`extra-${i}`}
                      className="w-20 h-20 object-cover rounded border"
                    />
                  ))}
                </div>
              )}

              <h2 className="text-lg font-semibold mt-4">{feature.title}</h2>
              <p className="text-gray-600 mt-1">{feature.price}</p>
              <p className="text-black mt-2">{feature.description}</p>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => navigate(`/admin/edit/${feature.id}`)}
                  className="flex-1 bg-blue-600 text-white py-1 px-2 rounded hover:bg-blue-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(feature.id)}
                  disabled={deletingId === feature.id}
                  className="flex-1 bg-red-600 text-white py-1 px-2 rounded hover:bg-red-700 disabled:opacity-50"
                >
                  {deletingId === feature.id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Show;
