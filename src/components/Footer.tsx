import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark-blue text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p>
          &copy; {new Date().getFullYear()} Santa Marta Paradise. Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  );
}
