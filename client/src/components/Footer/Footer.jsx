import './Footer.css';

/**
 * Footer component displaying name and course info. 
 */
export default function Footer() {
  return (
    <footer>
      <p className="footer-title oswald-font" >Poverty & Crime in Montreal</p>

      <nav className="footer-links">
        <a href="https://donnees.montreal.ca/dataset/actes-criminels">
          Montreal Crimes Data Set
        </a>
        <a href="https://donnees.montreal.ca/dataset/portrait-thematique-sur-la-pauvrete-2021">
          Poverty Index per Area in Montreal
        </a>
        <a href="https://www.cheneliere.ca/fr/criminologie-generale-4e-edition-13287.html">
          Admo, Nina, et al. Criminologie Générale. Modulo, 2021. 
        </a>
      </nav>
      
      <p className="footer-credit">Dawson College CS&T 520 | Afsana Khayer | Abdullah Mian | Tin Tran</p>
    </footer>
  );
}