import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
	eyebrow: string;
	title: string;
	id: string;
	children?: ReactNode;
}

export const SectionHeading = ({ eyebrow, title, id, children }: SectionHeadingProps) => (
	<hgroup className={styles.heading}>
		<p className={styles.eyebrow}>{eyebrow}</p>
		<h2 id={id}>{title}</h2>
		{children}
	</hgroup>
);
