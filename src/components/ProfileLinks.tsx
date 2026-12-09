import { cvData } from "../cvData";

const links = cvData.profileLinks.filter((l) => l.url);

/** "Links" row in the header: labelled icon links to research profiles. Empty URLs are hidden. */
const ProfileLinks: React.FC = () => (
  <div className="profile-links">
    <span className="profile-links__label">Links</span>
    <ul className="profile-links__list">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.url} target="_blank" rel="noopener noreferrer me">
            <i className={l.icon} aria-hidden="true" />
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default ProfileLinks;
