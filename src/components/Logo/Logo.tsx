import iconLogo from "@/assets/vue-logo/newdark-surface-icon-logo.svg";
import fullLogo from "@/assets/vue-logo/newdark-surface-logo.svg";
import styles from "./Logo.module.css";

const VARIANTS = {
	full: { src: fullLogo, width: 3331, height: 768 },
	icon: { src: iconLogo, width: 718, height: 768 }
};

/** Key names of type which are: "full" | "icon". */
interface LogoProps {
	variant?: keyof typeof VARIANTS;
}

export const Logo = ({ variant = "full" }: LogoProps) => {
	const { src, width, height } = VARIANTS[variant];

	return <img className={styles.logo} src={src} alt="Vue Botanic" width={width} height={height} />;
};
