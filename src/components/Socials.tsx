import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGithub, faInstagram, faLinkedin, faThreads} from "@fortawesome/free-brands-svg-icons";
import styles from "./socials.module.css";
import {GH_LINK, IG_LINK, LI_LINK, THREADS_LINK} from "@/data/constants";

export default function Socials({className, iconClassName}: {className?: string; iconClassName?: string}) {
  const socials = [
    { icon: faGithub, url: GH_LINK, label: "GitHub" },
    { icon: faInstagram, url: IG_LINK, label: "Instagram" },
    { icon: faLinkedin, url: LI_LINK, label: "LinkedIn" },
    { icon: faThreads, url: THREADS_LINK, label: "Threads" }
  ];

  return (
      <ul className={`${styles.socials} ${className}`}>
        {socials.map((social) => (
            <li key={social.label}>
              <Link href={social.url} target={"_blank"} rel={"noopener noreferrer"} aria-label={social.label}>
                <FontAwesomeIcon icon={social.icon} className={`${styles.faIcon} ${iconClassName}`} />
              </Link>
            </li>
        ))}
      </ul>
  );
}