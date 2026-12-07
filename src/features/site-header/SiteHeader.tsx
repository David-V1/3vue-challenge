import { ListIcon, MagnifyingGlassIcon, ShoppingBagOpenIcon, XIcon } from "@phosphor-icons/react";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import logoIcon from "@/assets/vue-logo/newdark-surface-icon-logo.svg";
import { Container, Logo } from "@/components";
import type { NavLink } from "@/types/navigation";
import styles from "./SiteHeader.module.css";

const COMPACT_LOGO_MEDIA = "(max-width: 22.4375rem)";

interface SiteHeaderProps {
	links: NavLink[];
}

export const SiteHeader = ({ links }: SiteHeaderProps) => {
	const [menuOpen, setMenuOpen] = useState(false);
	const menuId = useId();
	const toggleRef = useRef<HTMLButtonElement>(null);

	const closeMenu = () => setMenuOpen(false);

	const handleKeyDown = (event: KeyboardEvent) => {
		if (event.key === "Escape" && menuOpen) {
			closeMenu();
			toggleRef.current?.focus();
		}
	};

	return (
		<header className={styles.header} onKeyDown={handleKeyDown}>
			<Container className={styles.bar}>
				<a className={styles.logo} href="#top">
					<picture>
						<source media={COMPACT_LOGO_MEDIA} srcSet={logoIcon} width={718} height={768} />
						<Logo />
					</picture>
				</a>
				<nav className={menuOpen ? `${styles.nav} ${styles.navOpen}` : styles.nav} aria-label="Main">
					<button
						ref={toggleRef}
						type="button"
						className={`${styles.iconButton} ${styles.menuToggle}`}
						aria-expanded={menuOpen}
						aria-controls={menuId}
						aria-label="Menu"
						onClick={() => setMenuOpen((open) => !open)}
					>
						{menuOpen ? <XIcon aria-hidden="true" /> : <ListIcon aria-hidden="true" />}
					</button>
					<ul id={menuId} className={styles.navList} role="list">
						{links.map((link) => (
							<li key={link.label}>
								<a className={styles.navLink} href={link.href} onClick={closeMenu}>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
				<div className={styles.actions}>
					<button type="button" className={styles.iconButton} aria-label="Search">
						<MagnifyingGlassIcon aria-hidden="true" />
					</button>
					<button type="button" className={styles.iconButton} aria-label="Cart">
						<ShoppingBagOpenIcon aria-hidden="true" />
					</button>
				</div>
			</Container>
		</header>
	);
};
