import React from "react";
import activitiesData from "@/data/activities.json"; // Import the JSON data

export default function Activities() {
  return (
    <section id="activities" className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">
          Actividades en Santa Marta
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activitiesData.map((activity, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={activity.image}
                alt={activity.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-deep-blue mb-2">
                  {activity.title}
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
