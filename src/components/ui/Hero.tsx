export default function Hero() {
  return (
    <section className="hero">

      <div className="heroOverlay">

        <div className="heroContent">

          <h1>Produits frais & sélection premium</h1>

          <p>
            Chez BODELET Primeur, nous sélectionnons chaque jour des fruits et légumes
            de qualité supérieure pour vous garantir fraîcheur et saveur.
          </p>

          <div className="heroButtons">
            <a className="btnPrimary" href="/boutique">
              Voir la boutique
            </a>

            <a className="btnSecondary" href="/click-and-collect">
              Click & Collect
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}