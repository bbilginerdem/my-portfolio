export default function PageBackdrop() {
	return (
		<div
			className="backdrop-fade pointer-events-none absolute inset-x-0 top-0 z-0 h-[64rem] overflow-hidden"
			aria-hidden="true"
		>
			<div className="site-backdrop absolute inset-0" />
			<svg className="tile-grid absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
				<title>Square tile background</title>
				<defs>
					<pattern id="portfolio-tiles" width="80" height="80" patternUnits="userSpaceOnUse">
						<rect width="80" height="80" fill="none" stroke="var(--line)" strokeWidth="1" />
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#portfolio-tiles)" />
			</svg>
		</div>
	);
}
