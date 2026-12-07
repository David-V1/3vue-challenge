import { InstagramLogoIcon, LinkedinLogoIcon, YoutubeLogoIcon } from "@phosphor-icons/react";
import { Container, Logo } from "@/components";
import type { NavLink } from "@/types/navigation";
import styles from "./SiteFooter.module.css";

const SOCIAL_LINKS = [
	{ label: "Instagram", href: "#", Icon: InstagramLogoIcon },
	{ label: "YouTube", href: "#", Icon: YoutubeLogoIcon },
	{ label: "LinkedIn", href: "#", Icon: LinkedinLogoIcon }
];

interface SiteFooterProps {
	links: NavLink[];
	id?: string;
}

export const SiteFooter = ({ links, id }: SiteFooterProps) => (
	<footer id={id} className={styles.footer}>
		<Container className={styles.bar}>
			<a className={styles.logo} href="#top">
				<Logo variant="icon" />
			</a>
			<nav className={styles.nav} aria-label="Footer">
				<ul className={styles.navList} role="list">
					{links.map((link) => (
						<li key={link.label}>
							<a className={styles.navLink} href={link.href}>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</nav>
			<ul className={styles.social} role="list">
				{SOCIAL_LINKS.map(({ label, href, Icon }) => (
					<li key={label}>
						<a className={styles.iconLink} href={href} aria-label={label}>
							<Icon aria-hidden="true" />
						</a>
					</li>
				))}
			</ul>
		</Container>
	</footer>
);
