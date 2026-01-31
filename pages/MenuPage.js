import React from 'react';

function MenuPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Our Full Menu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Add more menu items here */}
        <div className="bg-white rounded-md shadow-md">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500" alt="Dish 1" className="w-full h-48 object-cover rounded-t-md" />
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2">Delicious Dish 1</h3>
            <p className="text-gray-600">A flavorful dish.</p>
          </div>
        </div>
        <div className="bg-white rounded-md shadow-md">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599e7e603?w=500" alt="Dish 2" className="w-full h-48 object-cover rounded-t-md" />
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-2">Exquisite Dish 2</h3>
            <p className="text-gray-600">An exquisite culinary.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuPage;