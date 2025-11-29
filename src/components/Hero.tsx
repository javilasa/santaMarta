import React from "react";

export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center h-[500px]"
      style={{ backgroundImage: "url(https://picsum.photos/1200/500)" }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
        <h2 className="text-5xl font-bold">
          Tu Paraíso Privado en Santa Marta
        </h2>
        <p className="mt-4 text-lg">
          Apartamentos con vista al mar y todas las comodidades que necesitas.
        </p>
        <a
          href="#contact"
          className="mt-8 px-6 py-3 bg-colonial-yellow text-dark-blue font-bold rounded-md hover:bg-santorini-blue hover:text-white"
        >
          Reserva Ahora
        </a>
      </div>
    </section>
  );
}
