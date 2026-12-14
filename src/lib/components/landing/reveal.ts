// Fades an element up on first scroll into view. Runs after hydration, so the page works without JS
export function reveal(node: HTMLElement) {
	if (node.getBoundingClientRect().top < innerHeight) return;
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.classList.add('reveal');
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			node.classList.add('revealed');
			observer.disconnect();
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);
	observer.observe(node);
	return { destroy: () => observer.disconnect() };
}
