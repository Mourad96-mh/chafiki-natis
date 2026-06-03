const items = [
  { title: "Résultat garanti", text: "Engagement sur le résultat — rémunération 2/3 en commissions." },
  { title: "Flexibilité contractuelle", text: "Contrat de service — mission courte ou longue durée selon vos besoins." },
  { title: "Opérationnel immédiatement", text: "Expertise métier rapidement opérationnelle, sans courbe d'apprentissage." },
  { title: "Zéro contrainte", text: "Pas de contraintes, pas de risque de mobilité pour votre entreprise." },
  { title: "Réactivité", text: "Flexibilité, réactivité, efficacité et pragmatisme au quotidien." },
  { title: "Présence locale", text: "Support opérationnel dédié sur le terrain au Maroc." },
];

export default function Benefits() {
  return (
    <section className="benefits">
      <h2 className="section-title">Vos Bénéfices</h2>
      <div className="benefits-grid">
        {items.map((item) => (
          <div className="benefit-item" key={item.title}>
            <strong>{item.title}</strong>
            {item.text}
          </div>
        ))}
      </div>
    </section>
  );
}
