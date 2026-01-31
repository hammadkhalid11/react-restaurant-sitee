import React from 'react';

function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="hero mb-8">
        <div className="bg-cover bg-center h-96 rounded-md"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}>
          <div className="flex items-center justify-center h-full bg-black bg-opacity-50 rounded-md">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-white mb-4">Welcome to Our Restaurant</h1>
              <p className="text-lg text-gray-200">Experience the best food in town.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="menu">
        <h2 className="text-3xl font-bold mb-4">Our Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-md shadow-md hover:shadow-lg transition duration-300">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500" alt="Dish 1" className="w-full h-48 object-cover rounded-t-md" />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Delicious Dish 1</h3>
              <p className="text-gray-600">A flavorful dish that will tantalize your taste buds.</p>
            </div>
          </div>
          <div className="bg-white rounded-md shadow-md hover:shadow-lg transition duration-300">
            <img src="https://images.unsplash.com/photo-1546069901-ba9599e7e603?w=500" alt="Dish 2" className="w-full h-48 object-cover rounded-t-md" />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Exquisite Dish 2</h3>
              <p className="text-gray-600">An exquisite culinary creation that will leave you wanting more.</p>
            </div>
          </div>
          <div className="bg-white rounded-md shadow-md hover:shadow-lg transition duration-300">
            <img src="https://images.unsplash.com/photo-1482049016688-2d36e1b9a055?w=500" alt="Dish 3" className="w-full h-48 object-cover rounded-t-md" />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">Savory Dish 3</h3>
              <p className="text-gray-600">A savory dish that is sure to satisfy your cravings.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;