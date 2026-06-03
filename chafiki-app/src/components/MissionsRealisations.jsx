const items = [
  { icon: "🚀", label: "Mandats d'exportations" },
  { icon: "🏭", label: "Investissements industriels" },
  { icon: "🏪", label: "Investissements commerciaux" },
  { icon: "🏠", label: "Investissements immobiliers" },
  { icon: "🎓", label: "Partenariats académiques" },
  { icon: "✈️", label: "Expatriation & installation" },
];

export default function MissionsRealisations() {
  return (
    <section className="missions">
      <h2 className="section-title">Missions &amp; Réalisations</h2>
      <p className="missions-intro">
        Réussir avec des objectifs de résultats — plusieurs mandats accomplis avec succès dans des
        secteurs variés, en France et au Maroc.
      </p>
      <div className="missions-grid">
        {items.map((item) => (
          <div className="mission-item" key={item.label}>
            <span className="mission-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
