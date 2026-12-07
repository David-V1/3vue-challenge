import { useId } from "react";
import acmeLogo from "@/assets/logos/logoipsum-403.svg";
import apertureLogo from "@/assets/logos/logoipsum-378.svg";
import logipsumLogo from "@/assets/logos/logoipsum-393.svg";
import loremLogo from "@/assets/logos/logoipsum-428.svg";
import { Container } from "@/components";
import styles from "./PartnersSection.module.css";

const TITLE = "Goodness you can believe in.";
const PARTNERS = [
	{ name: "Lorem", logo: loremLogo },
	{ name: "Aperture", logo: apertureLogo },
	{ name: "Acme", logo: acmeLogo },
	{ name: "Logipsum", logo: logipsumLogo }
];

export const PartnersSection = () => {
	const titleId = useId();

	return (
		<section className={styles.section} aria-labelledby={titleId}>
			<Container className={styles.inner}>
				<h2 id={titleId} className={styles.title}>
					{TITLE}
				</h2>
				<ul className={styles.partners} role="list">
					{PARTNERS.map((partner) => (
						<li key={partner.name} className={styles.partner}>
							<img className={styles.logo} src={partner.logo} alt={partner.name} />
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
};
