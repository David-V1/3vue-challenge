import { ArrowRightIcon } from "@phosphor-icons/react";
import { useId } from "react";
import heroImage from "@/assets/hero/hero-vuebotanic.jpeg";
import { ButtonLink, Container } from "@/components";
import styles from "./HeroSection.module.css";

const TITLE = "Wellness.";
const TITLE_ACCENT = "By nature.";
const DESCRIPTION = "Thoughtfully crafted botanical essentials for a more balanced, energized way of living.";
const PRIMARY_ACTION = "Discover More";
const SECONDARY_ACTION = "Explore Ingredients";

interface HeroSectionProps {
	discoverHref: string;
	ingredientsHref: string;
}

export const HeroSection = ({ discoverHref, ingredientsHref }: HeroSectionProps) => {
	const titleId = useId();

	return (
		<section className={styles.hero} aria-labelledby={titleId}>
			<Container className={styles.content}>
				<h1 id={titleId} className={styles.title}>
					{TITLE} <span className={styles.titleAccent}>{TITLE_ACCENT}</span>
				</h1>
				<p className={styles.description}>{DESCRIPTION}</p>
				<div className={styles.actions}>
					<ButtonLink href={discoverHref}>
						{PRIMARY_ACTION}
						<ArrowRightIcon aria-hidden="true" />
					</ButtonLink>
					<ButtonLink href={ingredientsHref} variant="outline">
						{SECONDARY_ACTION}
						<ArrowRightIcon aria-hidden="true" />
					</ButtonLink>
				</div>
			</Container>
			{/* Decorative backdrop: the headline carries the meaning. Above the fold, so not lazy. */}
			<img className={styles.image} src={heroImage} alt="Vue Botanic hero image" fetchPriority="high" />
		</section>
	);
};
