export default function B2BPage() {
  return (
    <main className="b2bPage">

      <section className="b2bHero">
        <h1>Livraison de Produits Frais aux Restaurants & Traiteurs ou pour votre Entreprise.</h1>
      </section>

      <section style={{padding:"40px"}}>
        <p>Pour passer commande, merci de remplir le formulaire ci-dessous...</p>
        <textarea placeholder="Décrivez vos besoins..." style={{width:"100%",height:"160px"}}/>
        <br/><br/>
        <button>Envoyer</button>
      </section>

    </main>
  );
}