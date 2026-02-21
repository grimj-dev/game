import { FOOTER } from '../../constants/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__links">
          {FOOTER.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="footer__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="footer__copyright">{FOOTER.copyright}</p>
      </div>
    </footer>
  );
}
