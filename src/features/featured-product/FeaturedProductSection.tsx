import { ArrowRightIcon, CheckCircleIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { ButtonLink, Container, SectionHeading } from "@/components";
import type { FeaturedProduct } from "@/types/modules";
import styles from "./FeaturedProductSection.module.css";

const DESCRIPTION =
	"A carefully formulated blend of time-honored botanicals and nutrient-rich ingredients to support your everyday wellness, naturally.";

const HIGHLIGHTS = ["Plant-based ingredients", "Thoughtfully sourced", "Made for daily wellness"];

interface FeaturedProductSectionProps {
	product: FeaturedProduct;
	id?: string;
}

export const FeaturedProductSection = ({ product, id }: FeaturedProductSectionProps) => {
	const titleId = useId();

	return (
		<section id={id} className={styles.section} aria-labelledby={titleId}>
			<Container className={styles.inner}>
				<img className={styles.image} src={product.imageUrl} alt="Field of flowers at golden hour" loading="lazy" />
				<div className={styles.content}>
					<SectionHeading eyebrow="Featured product" title={product.title} id={titleId}>
						<p className={styles.subtitle}>{product.subtitle}</p>
					</SectionHeading>
					<p>{DESCRIPTION}</p>
					<ul className={styles.highlights} role="list">
						{HIGHLIGHTS.map((highlight) => (
							<li key={highlight} className={styles.highlight}>
								<CheckCircleIcon className={styles.highlightIcon} weight="fill" aria-hidden="true" />
								{highlight}
							</li>
						))}
					</ul>
					<ButtonLink href={product.linkUrl}>
						{product.linkTitle}
						<ArrowRightIcon aria-hidden="true" />
					</ButtonLink>
				</div>
			</Container>
		</section>
	);
};
