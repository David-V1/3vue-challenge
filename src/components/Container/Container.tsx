import type { ComponentProps } from "react";
import styles from "./Container.module.css";

type ContainerProps = ComponentProps<"div">;

export const Container = ({ className, ...props }: ContainerProps) => (
	<div className={className ? `${styles.container} ${className}` : styles.container} {...props} />
);
