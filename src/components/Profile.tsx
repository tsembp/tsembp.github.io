import { assetUrl } from '../utils/asset'

const Profile = () => {
  return (
    <section id="profile">
      <div className="hero-left">
        <p className="hero-greeting">hello, world</p>
        <h1 className="hero-name">
          Panagiotis<br />Tsembekis<span className="accent-dot">.</span>
        </h1>
        <ul className="hero-roles">
          <li className="hero-role">
            Building{' '}
            <a className="cite-link" href="https://getstekki.com/" target="_blank" rel="noreferrer">Stekki</a>
          </li>
          <li className="hero-role">Previously @ Talos &amp; Wargaming</li>
          <li className="hero-role">Final-Year CS Student @ UCY</li>
          <li className="hero-role">Open to backend, infra, cloud &amp; SRE roles</li>
        </ul>
        <div className="hero-actions">
          <button
            className="btn btn-primary"
            onClick={() => window.open(assetUrl('assets/Panagiotis_Tsembekis_CV.pdf'))}
          >
            Download CV
          </button>
          <button
            className="btn btn-outline"
            onClick={() => { location.href = '#contact'; }}
          >
            Get in Touch
          </button>
        </div>
        <div className="hero-socials">
          <a
            className="social-link"
            href="https://www.linkedin.com/in/panagiotis-tsembekis/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img src={assetUrl('assets/linkedin.png')} alt="LinkedIn" />
          </a>
          <a
            className="social-link"
            href="https://github.com/tsembp/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <img src={assetUrl('assets/tech-stack-icons/github.png')} alt="GitHub" />
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-photo-wrapper">
          <img src={assetUrl('assets/profile-pic.webp')} alt="Panagiotis Tsembekis" />
        </div>
      </div>
    </section>
  );
};

export default Profile;
