const services = [
  {
    icon: "🌐",
    title: "Site web professionnel",
    text: "Conception de votre site officiel professionnel — vitrine ou e-commerce — à votre image et vos objectifs.",
  },
  {
    icon: "🛒",
    title: "E-Commerce",
    text: "Création et optimisation de boutiques en ligne performantes pour développer vos ventes sur le web.",
  },
  {
    icon: "📈",
    title: "Référencement SEO",
    text: "Optimisation pour les moteurs de recherche afin d'augmenter votre visibilité et attirer de nouveaux clients.",
  },
  {
    icon: "📣",
    title: "Marketing Digital",
    text: "Stratégie digitale, réseaux sociaux, campagnes publicitaires et acquisition de prospects qualifiés.",
  },
];

export default function EBusiness() {
  return (
    <section className="ebusiness">
      <h2 className="section-title">E-Business &amp; Marketing Digital</h2>
      <p className="ebusiness-intro">
        Développez votre présence digitale avec des solutions sur-mesure adaptées à vos objectifs.
      </p>
      <div className="ebusiness-grid">
        {services.map((s) => (
          <div className="ebusiness-card" key={s.title}>
            <div className="ebusiness-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
