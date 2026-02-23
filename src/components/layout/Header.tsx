"use client";

import { useEffect, useState } from "react";
import { FiSearch, FiShoppingCart, FiMenu } from "react-icons/fi";

export default function Header({ cartItems, setCartItems }) {

  const messages = [
    "🍓 Promotions de saison chaque semaine",
    "🛍️ Click & Collect disponible en boutique",
    "🌿 Produits frais sélectionnés quotidiennement"
  ];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false); 
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {

      setAnimate(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setAnimate(true);
      }, 300);

    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header>

      <div className="promoBar">
        <span className={animate ? "promoText show" : "promoText"}>
          {messages[index]}
        </span>
      </div>

      <div className="navContainer">

        <div className="logo">
          BODELET <span>Primeur</span>
        </div>

   
<nav className={`nav ${menuOpen ? "navOpen" : ""}`}>

  <div className="navLinks">

    <a href="/">Accueil</a>
    <a href="/boutique">Boutique</a>
    <a href="/marches">Marchés</a>
    <a href="/b2b">Professionnels</a>
    <a href="/notre-histoire">Notre histoire</a>

  </div>

  <div className="navRight">

    <div className="searchBox">
      <FiSearch />
      <input placeholder="Rechercher un produit..." />
    </div>

  <button className="cartButton" onClick={() => setCartOpen(true)}>
              <FiShoppingCart />
             {cartItems?.length > 0 && <span className="cartCount">{cartItems.length}</span>}
            </button>

            <button className="menuMobile" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>

  </div>

</nav>

      </div>
  {/* Cart overlay */}
      {cartOpen && (
        <div className="cartOverlay">
          <div className="cartContent">
            <button className="closeCart" onClick={() => setCartOpen(false)}><FiX /></button>
            <h3>Votre panier</h3>
            {cartItems.length === 0 ? (
              <p>Votre panier est vide.</p>
            ) : (
              <ul>
                {cartItems.map((item, i) => (
                  <li key={i}>
                    <span>{item.name}</span> - <span>{item.price} €</span>
                    <button onClick={() => {
                      const newCart = cartItems.filter((_, idx) => idx !== i);
                      setCartItems(newCart);
                    }}>Supprimer</button>
                  </li>
                ))}
              </ul>
            )}
            <button className="checkout">Passer à la caisse</button>
          </div>
        </div>
      )}
    </header>
  );
}
 