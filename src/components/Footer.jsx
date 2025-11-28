import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-4">
      © {new Date().getFullYear()} Mon Freelance — Tous droits réservés
    </footer>
  );
}