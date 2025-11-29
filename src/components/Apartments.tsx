import React from "react";

export default function Apartments() {
  const apartments = [
    {
      id: 1,
      name: "Apartamento con Vista al Mar",
      description: "Disfruta de una vista espectacular al mar caribe.",
      imageUrl: "https://picsum.photos/400/300?random=1",
    },
    {
      id: 2,
      name: "Apartamento Familiar",
      description: "Espacio y comodidad para toda la familia.",
      imageUrl: "https://picsum.photos/400/300?random=2",
    },
    {
      id: 3,
      name: "Apartamento de Lujo",
      description: "Acabados de lujo y todas las comodidades que puedas desear.",
      imageUrl: "https://picsum.photos/400/300?random=3",
    },
  ];

  return (
    <section id="apartments" className="py-20 bg-colonial-yellow">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">
          Nuestros Apartamentos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {apartments.map((apartment) => (
            <div
              key={apartment.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={apartment.imageUrl}
                alt={apartment.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-deep-blue mb-2">
                  {apartment.name}
                </h3>
                <p className="text-gray-600">{apartment.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
