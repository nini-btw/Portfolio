import "../stylesheets/footS.sass";
import { Facebook, Twitter, LinkedIn, GitHub } from "@mui/icons-material";
import { SOCIAL_LINKS } from "../constants/social";
import { useLanguage } from "../i18n/LanguageContext";

function Foot() {
  const { t } = useLanguage();
  const [before, after] = t("footer.madeBy").split("{heart}");
  return (
    <footer className="footer">
      <div className="footer-left">
        <p>
          {before}
          <span className="heart">❤️</span>
          {after}
        </p>
      </div>
      <div className="footer-right">
        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="github"
        >
          <GitHub />
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin"
        >
          <LinkedIn />
        </a>
        <a
          href={SOCIAL_LINKS.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="twitter"
        >
          <Twitter />
        </a>
        <a
          href={SOCIAL_LINKS.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="facebook"
        >
          <Facebook />
        </a>
      </div>
    </footer>
  );
}

export default Foot;
