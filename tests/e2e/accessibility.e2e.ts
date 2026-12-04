import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const forecastResponse = {
	station: 'klan',
	initialized_at: '2026-12-04T12:00:00-05:00',
	units: {
		temperature: 'F',
		wind_speed: 'mph',
		precipitation: 'in',
		probability: '%',
		cloud_cover: '%'
	},
	forecasts: [
		{
			valid_at: '2026-12-04T15:00:00-05:00',
			temperature: 36,
			dew_point: 30,
			relative_humidity: 78,
			wind_speed: 8,
			wind_direction: 'SW',
			cloud_cover: 60,
			cloud_description: 'Partly cloudy',
			precipitation_probability_6h: 20,
			thunderstorm_probability_6h: 0,
			precipitation_amount_6h: 0.02,
			snow_amount_6h: 0,
			precipitation_probability_12h: 20,
			thunderstorm_probability_12h: 0,
			precipitation_amount_12h: 0.02,
			max_min_temperature_12h: 39
		}
	]
};

const pages = [
	{ name: 'home', path: '/' },
	{ name: 'articles', path: '/articles/' },
	{ name: 'weather links', path: '/links/' },
	{ name: 'forecast index', path: '/forecasts/' },
	{ name: '60-hour forecast', path: '/forecasts/fcst.asp/?station=klan' },
	{ name: 'weather guidance', path: '/weather/' }
];

async function mockForecastApi(page: Page) {
	await page.route('**/api/forecast-proxy.php?station=klan', async (route) => {
		await route.fulfill({
			contentType: 'application/json',
			body: JSON.stringify(forecastResponse)
		});
	});
}

for (const target of pages) {
	test(`${target.name} has no automated WCAG 2.2 A/AA violations`, async ({ page }) => {
		if (target.path.includes('fcst.asp')) await mockForecastApi(page);

		await page.goto(target.path);

		const results = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();

		const violations = results.violations.map((violation) => ({
			id: violation.id,
			impact: violation.impact,
			description: violation.description,
			help: violation.help,
			nodes: violation.nodes.map((node) => ({
				target: node.target,
				failureSummary: node.failureSummary
			}))
		}));

		expect(violations, `Accessibility violations on ${target.path}`).toEqual([]);
	});
}
