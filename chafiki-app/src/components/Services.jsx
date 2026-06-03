const cards = [
  {
    icon: "🎯",
    title: "Missions",
    text: "Trouver de nouveaux clients, ouvrir de nouveaux comptes, nouer des partenariats, accompagner vos projets d'investissement, délocaliser, expatriation et installation au Maroc.",
  },
  {
    icon: "💼",
    title: "Expertise",
    text: "40 ans d'expériences des écosystèmes dans différents secteurs d'activités — culture et conduite des affaires en France et au Maroc.",
  },
  {
    icon: "⚙️",
    title: "Moyens",
    text: "Création de votre support opérationnel en local dédié, qualification, identification et détection des opportunités d'affaires, gestion de vos projets, coordination des supports et des opérations, conseil sur les réglementations.",
  },
];

export default function Services() {
  return (
    <section className="sections">
      <h2 className="section-title">Notre offre</h2>
      <div className="cards">
        {cards.map((card) => (
          <div className="card" key={card.title}>
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
