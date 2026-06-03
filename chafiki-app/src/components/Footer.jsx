export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📞 +33 7 77 44 98 85</p>
          <p>✉️ Chafikii@yahoo.fr</p>
          <a href="http://www.abdessamadchafiki.com" target="_blank" rel="noreferrer">
            www.abdessamadchafiki.com
          </a>
        </div>

        <div className="footer-col">
          <h4>Adresse</h4>
          <p>NATIS Développement International</p>
          <p>3, Bd des Anglais</p>
          <p>44100 Nantes — France</p>
          <p>SIRET : 410 537 989 900 31</p>
        </div>


        <div className="footer-col">
          <h4>Abdessamad CHAFIKI</h4>
          <p>Chargé d'affaires et missions</p>
          <p>Développement France, Belgique, Luxembourg &amp; Maroc</p>
          <p className="footer-quote">
            "40 ans d'expérience au service de votre implantation."
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="logo-small">
          <img src="/natis.webp" alt="NATIS" width="400" height="414" loading="lazy" />
        </div>
        <p>
          © 2024 NATIS Développement International<br />
          Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
