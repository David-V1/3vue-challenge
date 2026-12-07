import { useId } from "react";
import { Container, SectionHeading } from "@/components";
import type { Product } from "@/types/modules";
import { ProductCarousel } from "./components/ProductCarousel/ProductCarousel";
import styles from "./ProductCollectionSection.module.css";

/* Static design copy: the API supplies only the products. */
const EYEBROW = "Our product collection";
const TITLE = "Health in its simplest form.";
const DESCRIPTION =
	"A curated collection of nature-inspired wellness essentials designed to support your everyday health and vitality.";

interface ProductCollectionSectionProps {
	products: Product[];
	/** Anchor id, so in-page links can target the section. */
	id?: string;
}

export const ProductCollectionSection = ({ products, id }: ProductCollectionSectionProps) => {
	const titleId = useId();

	return (
		<section id={id} className={styles.section} aria-labelledby={titleId}>
			<Container className={styles.inner}>
				<div className={styles.intro}>
					<SectionHeading eyebrow={EYEBROW} title={TITLE} id={titleId} />
					<p className={styles.description}>{DESCRIPTION}</p>
				</div>
				{products.length > 0 ? (
					<ProductCarousel products={products} />
				) : (
					<p>No products are available right now.</p>
				)}
			</Container>
		</section>
	);
};
