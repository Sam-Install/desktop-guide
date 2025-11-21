import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "http://localhost:8000/";

const ShowE = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all explore items
  const fetchItems = async () => {
    try {
      const res = await fetch(`${BASE_URL}api/explore`);
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Error fetching explore items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // DELETE handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      const res = await fetch(`${BASE_URL}api/explore/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setItems(items.filter((item) => item.id !== id));
      } else {
        console.error("Delete failed");
      }
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 text-xl font-semibold">
        Loading Explore Items...
      </div>
    );
  }

  if (items.length === 0) {
    return <p className="text-center py-20 text-lg">No explore items found.</p>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto mt-32">

<Link to='/admin/createE'><button className="mt-4 px-8 py-2 bg-red-400 text-sm text-white rounded">Create</button></Link>

      <h1 className="text-3xl font-bold mb-6">All Explore Items</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => {
          // Parse extra images safely
          let extraImages = [];
          try {
            extraImages = item.images ? JSON.parse(item.images) : [];
          } catch (e) {
            extraImages = [];
          }

          return (
            <div
              key={item.id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col"
            >
              {/* MAIN IMAGE */}
              {item.image ? (
                <img
                  src={`${BASE_URL}${item.image}`}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded">
                  No Image
                </div>
              )}

              {/* EXTRA IMAGES */}
              {extraImages.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {extraImages.map((img, index) => (
                    <img
                      key={index}
                      src={`${BASE_URL}${img}`}
                      alt={`extra-${index}`}
                      className="h-20 w-full object-cover rounded"
                    />
                  ))}
                </div>
              )}

              {/* CONTENT */}
              <h2 className="text-xl font-bold mt-4">{item.title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                Category: <span className="font-semibold">{item.category}</span>
              </p>
              {item.price && (
                <p className="text-sm text-gray-800 font-semibold mt-1">
                  Price: KES {item.price}
                </p>
              )}
              {item.description && (
                <p className="text-sm text-gray-700 mt-2 line-clamp-3">{item.description}</p>
              )}

              {/* ACTION BUTTONS */}
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/admin/editE/${item.id}`}
                  className="px-3 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm flex-1 text-center"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm flex-1"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShowE;
