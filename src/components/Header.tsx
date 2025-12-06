"use client";
import Image from "next/image";
import React, { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-off-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Image
          src="/images/logo-SantaMarta-Paradise2.svg"
          alt="Santa Marta Paradise Logo"
          width={400}
          height={100}
        />
        <nav className="hidden md:block">
          <ul className="flex space-x-4">
            <li>
              <a
                href="#about"
                className="text-dark-blue hover:text-santorini-blue"
              >
                Nosotros
              </a>
            </li>
            <li>
              <a
                href="#apartments"
                className="text-dark-blue hover:text-santorini-blue"
              >
                Apartamentos
              </a>
            </li>
            <li>
              <a
                href="#activities"
                className="text-dark-blue hover:text-santorini-blue"
              >
                Actividades
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-dark-blue hover:text-santorini-blue"
              >
                Contacto
              </a>
            </li>
          </ul>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-dark-blue"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-dark-blue"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-off-white">
          <nav>
            <ul className="flex flex-col space-y-4 p-4">
              <li>
                <a
                  href="#about"
                  className="text-dark-blue hover:text-santorini-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#apartments"
                  className="text-dark-blue hover:text-santorini-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Apartamentos
                </a>
              </li>
              <li>
                <a
                  href="#activities"
                  className="text-dark-blue hover:text-santorini-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Actividades
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-dark-blue hover:text-santorini-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Contacto
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
