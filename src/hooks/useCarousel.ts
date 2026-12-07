import { useCallback, useEffect, useRef, useState } from "react";

interface CarouselPosition {
	index: number;
	count: number;
}

/** convert card position into scroll pixels for: arrows/dots controls */
const getStep = (track: HTMLElement) => {
	const first = track.firstElementChild;
	if (!(first instanceof HTMLElement)) return 0;
	return first.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
};

/**
 * Tracks a horizontally scrolling, scroll-snapped track and scrolls it by item.
 * Scrolling itself is native (touch, trackpad, keyboard); this hook only derives
 * the position from the scroll offset, so it never disagrees with what is on screen.
 */
export const useCarousel = <T extends HTMLElement>() => {
	const trackRef = useRef<T>(null);
	const [position, setPosition] = useState<CarouselPosition>({ index: 0, count: 1 });

	useEffect(() => {
		const track = trackRef.current; //the <ul>, now on screen
		if (!track) return;

		// measure the track,
		const measure = () => {
			const step = getStep(track);
			if (step === 0) return;
			const maxScroll = track.scrollWidth - track.clientWidth;
			const count = Math.round(maxScroll / step) + 1;
			const index = Math.min(Math.round(track.scrollLeft / step), count - 1);
			setPosition((prev) => (prev.index === index && prev.count === count ? prev : { index, count }));
		};

		measure(); // first measurement

		// listen for changes
		track.addEventListener("scroll", measure, { passive: true });
		const observer = new ResizeObserver(measure);
		observer.observe(track);

		// Clean up
		return () => {
			track.removeEventListener("scroll", measure);
			observer.disconnect();
		};
	}, []);

	/** dots and arrow function calls for idx position */
	const scrollTo = useCallback((index: number) => {
		const track = trackRef.current;
		if (track) track.scrollTo({ left: index * getStep(track) });
	}, []);

	return { trackRef, ...position, scrollTo };
};
