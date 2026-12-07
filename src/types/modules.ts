/** Module2 */
export interface FeaturedProduct {
	title: string;
	subtitle: string;
	imageUrl: string;
	linkTitle: string;
	linkUrl: string;
}

/** Module1 */
export interface Product {
	title: string;
	description: string;
	imageUrl: string;
}

/** Names each piece of content after what it is */
export interface Modules {
	featuredProduct: FeaturedProduct;
	productCollection: Product[];
}
