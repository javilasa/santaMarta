import React from "react";

export default function Activities() {
  const activities = [
    {
      id: 1,
      name: "Parque Nacional Natural Tayrona",
      description: "Explora las playas más hermosas de Colombia.",
      imageUrl: "https://picsum.photos/400/300?random=4",
    },
    {
      id: 2,
      name: "Minca",
      description: "Descubre la sierra nevada y sus cascadas.",
      imageUrl: "https://picsum.photos/400/300?random=5",
    },
    {
      id: 3,
      name: "Taganga",
      description: "Disfruta de la vida nocturna y el buceo.",
      imageUrl: "https://picsum.photos/400/300?random=6",
    },
  ];

  return (
    <section id="activities" className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">
          Actividades en Santa Marta
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={activity.imageUrl}
                alt={activity.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-deep-blue mb-2">
                  {activity.name}
                </h3>
                <p className="text-gray-600">{activity.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
