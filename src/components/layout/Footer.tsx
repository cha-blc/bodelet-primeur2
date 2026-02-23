export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerTop">
        <div>
          <h3>BODELET Primeur</h3>
          <p>12 rue du Marché - 75000 Paris</p>
          <p>Tel : 01 23 45 67 89</p>
        </div>

        <div>
          <h4>Navigation</h4>
          <a href="/">Accueil</a>
          <a href="/boutique">Boutique</a>
          <a href="/marches">Marchés</a>
          <a href="/b2b">Professionnels</a>
          <a href="/notre-histoire">Notre histoire</a>
        </div>

        <div>
          <h4>Suivez-nous</h4>
          <p>Facebook | Instagram | LinkedIn</p>
        </div>
      </div>

      <div className="footerBottom">
        &copy; 2026 BODELET Primeur. Tous droits réservés.
      </div>
    </footer>
  );
}