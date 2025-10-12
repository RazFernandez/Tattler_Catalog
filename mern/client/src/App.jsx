import React, { useState, useEffect, useCallback } from 'react';

// --- Configuration ---
const API_BASE_URL = 'http://localhost:5050/restaurants';

// --- Helper Components ---

const RestaurantCard = ({ restaurant, onEdit, onDelete }) => {
  const { name, description, cuisineType, price, address } = restaurant;
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-xl text-gray-800">{name}</h3>
          <span className="text-lg font-semibold text-green-600">{price}</span>
        </div>
        <p className="text-sm text-gray-500 mb-4">{address}</p>
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full mb-4">{cuisineType}</span>
        <p className="text-gray-700 text-base">{description}</p>
      </div>
      <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
        <button onClick={() => onEdit(restaurant)} className="px-3 py-1 rounded-md bg-blue-100 text-sm font-medium text-blue-700 hover:bg-blue-200">Edit</button>
        <button onClick={() => onDelete(restaurant._id)} className="px-3 py-1 rounded-md bg-red-100 text-sm font-medium text-red-700 hover:bg-red-200">Delete</button>
      </div>
    </div>
  );
};

const RestaurantForm = ({ onSave, onCancel, restaurant }) => {
  const [formData, setFormData] = useState({
    name: restaurant?.name || '',
    description: restaurant?.description || '',
    cuisineType: restaurant?.cuisineType || 'Mexican',
    price: restaurant?.price || '$',
    address: restaurant?.address || '',
    location: restaurant?.location || { type: "Point", coordinates: [-100.31, 25.67] },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">{restaurant ? 'Edit Restaurant' : 'Create New Restaurant'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded text-gray-900" required />
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border rounded text-gray-900" required />
          <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full p-2 border rounded text-gray-900" required />
          <div className="flex gap-4">
            <select name="cuisineType" value={formData.cuisineType} onChange={handleChange} className="w-full p-2 border rounded text-gray-900">
              {['Mexican', 'Italian', 'Japanese', 'Chinese', 'Seafood', 'Café'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select name="price" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded text-gray-900">
              {['$', '$$', '$$$'].map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-gray-800">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState(null);

  const fetchRestaurants = useCallback(async (url = API_BASE_URL) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const data = await response.json();
      setRestaurants(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const handleSave = async (restaurantData) => {
    const isEditing = !!editingRestaurant;
    const url = isEditing ? `${API_BASE_URL}/${editingRestaurant._id}` : API_BASE_URL;
    const method = isEditing ? 'PATCH' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(restaurantData),
      });
      if (!response.ok) throw new Error('Failed to save restaurant');
      await fetchRestaurants();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsFormOpen(false);
      setEditingRestaurant(null);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this restaurant?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Failed to delete restaurant');
        await fetchRestaurants();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    fetchRestaurants(term ? `${API_BASE_URL}/query/${term}` : API_BASE_URL);
  };

  const handleFilter = (type, value) => {
    if (!value) {
      fetchRestaurants(API_BASE_URL);
      return;
    }
    const encodedValue = encodeURIComponent(value);
    fetchRestaurants(`${API_BASE_URL}/${type}/${encodedValue}`);
  };

  const openCreateForm = () => {
    setEditingRestaurant(null);
    setIsFormOpen(true);
  };

  const openEditForm = (restaurant) => {
    setEditingRestaurant(restaurant);
    setIsFormOpen(true);
  };

  const renderContent = () => {
    if (loading) {
      return <p className="text-center text-gray-500 py-10">Loading restaurants...</p>;
    }
    if (error) {
      return <p className="text-center text-red-600 py-10">Error: {error}</p>;
    }
    if (restaurants.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map(r => (
            <RestaurantCard key={r._id} restaurant={r} onEdit={openEditForm} onDelete={handleDelete} />
          ))}
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-gray-50 rounded-lg">
        <h3 className="text-2xl font-semibold text-gray-700">No Restaurants Found</h3>
        <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
      </div>
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans flex flex-col">
      {isFormOpen && <RestaurantForm onSave={handleSave} onCancel={() => setIsFormOpen(false)} restaurant={editingRestaurant} />}

      <div className="container mx-auto p-8 flex flex-col flex-grow">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-800">Tattler</h1>
          <p className="text-lg text-gray-500 mt-2">Your guide to the best restaurants in Monterrey.</p>
        </header>

        <div className="bg-white p-6 rounded-lg shadow-lg mb-8 sticky top-0 z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
            <input onChange={handleSearch} type="text" placeholder="Search by name..." className="p-2 border rounded lg:col-span-2 text-gray-900" />
            <select onChange={(e) => handleFilter('cuisine', e.target.value)} className="p-2 border rounded text-gray-900">
              <option value="">All Cuisines</option>
              {['Mexican', 'Italian', 'Japanese', 'Chinese', 'Seafood', 'Café'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select onChange={(e) => handleFilter('price', e.target.value)} className="p-2 border rounded text-gray-900">
              <option value="">All Prices</option>
              {['$', '$$', '$$$'].map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <button onClick={openCreateForm} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Add Restaurant</button>
          </div>
        </div>

        <main className="flex-grow pb-10 min-h-[60vh]">{renderContent()}</main>
      </div>
    </div>
  );
}

export default App;
