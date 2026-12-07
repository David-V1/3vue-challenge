import type { Product } from "@/types/modules";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
	product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => (
	<article className={styles.card}>
		<img className={styles.image} src={product.imageUrl} alt={product.title} loading="lazy" />
		<div className={styles.body}>
			<h3 className={styles.title}>{product.title}</h3>
			<p className={styles.description}>{product.description}</p>
		</div>
	</article>
);
