export default function Header() {
  return (
    <header className="header">
      <div className="logo-wrap">
        <img src="/natis.webp" alt="NATIS Développement International" width="400" height="414" />
      </div>

      <div className="header-center">
        <h1>Votre Implantation au Maroc</h1>
        <p className="subtitle">Développement international · France, Belgique, Luxembourg &rarr; Maroc</p>
      </div>

      <div className="profile-wrap">
        <img src="/chafiki-image.webp" alt="Abdessamad CHAFIKI" width="412" height="530" />
        <span className="profile-name">Abdessamad CHAFIKI</span>
        <span className="profile-title">Facilitateur &amp; chargé d'affaires internationales — zone Maroc</span>
      </div>
    </header>
  );
}
