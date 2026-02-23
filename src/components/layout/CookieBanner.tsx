"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(!localStorage.getItem("cookiesAccepted"));
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="cookieBanner">
      <p>
        🍪 Ce site utilise des cookies pour améliorer votre expérience.{" "}
        <button onClick={acceptCookies}>Accepter</button>
      </p>
    </div>
  );
}