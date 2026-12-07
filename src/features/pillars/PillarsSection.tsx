import { FlowerLotusIcon, FlowerTulipIcon, LeafIcon, PlantIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { Container, SectionHeading } from "@/components";
import styles from "./PillarsSection.module.css";

const EYEBROW = "The Vue Botanic difference";
const TITLE = "Wellness without compromise.";
const DESCRIPTION =
	"Inspired by the wisdom of nature and a belief that everyday wellness should be simple, intentional, and within reach.";

const PILLARS = [
	{
		title: "Pure Ingredients",
		text: "Botanical, high-quality ingredients carefully chosen for everyday wellness.",
		Icon: LeafIcon
	},
	{
		title: "Holistic Support",
		text: "Formulated to work with your body’s natural balance and daily rhythms.",
		Icon: FlowerLotusIcon
	},
	{
		title: "Conscious Sourcing",
		text: "Responsibly selected ingredients with care for people and the planet.",
		Icon: PlantIcon
	},
	{
		title: "Everyday Wellness",
		text: "A simple, natural way to support your energy, focus, and overall well-being.",
		Icon: FlowerTulipIcon
	}
];

interface PillarsSectionProps {
	id?: string;
}

export const PillarsSection = ({ id }: PillarsSectionProps) => {
	const titleId = useId();

	return (
		<section id={id} className={styles.section} aria-labelledby={titleId}>
			<Container className={styles.inner}>
				<div className={styles.intro}>
					<SectionHeading eyebrow={EYEBROW} title={TITLE} id={titleId} />
					<p>{DESCRIPTION}</p>
				</div>
				<ul className={styles.pillars} role="list">
					{PILLARS.map(({ title, text, Icon }) => (
						<li key={title} className={styles.pillar}>
							<span className={styles.icon}>
								<Icon weight="light" aria-hidden="true" />
							</span>
							<h3 className={styles.title}>{title}</h3>
							<p className={styles.text}>{text}</p>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
};
