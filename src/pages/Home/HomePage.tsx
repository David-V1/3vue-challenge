import { getModules } from "@/api/modules";
import { Button } from "@/components";
import { FeaturedProductSection } from "@/features/featured-product";
import { HeroSection } from "@/features/hero";
import { PartnersSection } from "@/features/partners";
import { PillarsSection } from "@/features/pillars";
import { ProductCollectionSection } from "@/features/product-collection";
import { SiteFooter } from "@/features/site-footer";
import { SiteHeader } from "@/features/site-header";
import { useFetch } from "@/hooks/useFetch";
import styles from "./HomePage.module.css";

/*
 * The page owns its sections' ids
 */
const SECTION_ID = {
	featuredProduct: "featured-product",
	productCollection: "products",
	pillars: "wellness",
	footer: "contact"
} as const;

const NAV_LINKS = [
	{ label: "Products", href: `#${SECTION_ID.productCollection}` },
	{ label: "Our Story", href: `#${SECTION_ID.pillars}` },
	{ label: "Ingredients", href: `#${SECTION_ID.featuredProduct}` },
	{ label: "Wellness", href: `#${SECTION_ID.pillars}` },
	{ label: "Contact", href: `#${SECTION_ID.footer}` }
];

export const HomePage = () => {
	const { data, error, loading, reload } = useFetch(getModules);

	return (
		<>
			<SiteHeader links={NAV_LINKS} />
			<main>
				<HeroSection
					discoverHref={`#${SECTION_ID.productCollection}`}
					ingredientsHref={`#${SECTION_ID.featuredProduct}`}
				/>
				<PartnersSection />
				{loading && (
					<p className={styles.status} role="status">
						Loading…
					</p>
				)}
				{error && (
					<div className={styles.status} role="alert">
						{/* Retry edge case */}
						<p>Sorry, we couldn't load this page's content.</p>
						<Button onClick={reload}>Try again</Button>
					</div>
				)}
				{data && <FeaturedProductSection id={SECTION_ID.featuredProduct} product={data.featuredProduct} />}
				<PillarsSection id={SECTION_ID.pillars} />
				{data && <ProductCollectionSection id={SECTION_ID.productCollection} products={data.productCollection} />}
			</main>
			<SiteFooter id={SECTION_ID.footer} links={NAV_LINKS} />
		</>
	);
};
