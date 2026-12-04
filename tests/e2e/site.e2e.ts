import { expect, test } from '@playwright/test';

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

test('home page renders from the static build', async ({ page }) => {
	await page.goto('/');

	await expect(
		page.getByRole('heading', {
			level: 1,
			name: "Helping Michigan's Grower Community Make Sense of the Weather"
		})
	).toBeVisible();
});

test('links page is prerendered and available from navigation', async ({ page }) => {
	await page.goto('/');

	await page.getByRole('link', { name: 'Links', exact: true }).click();

	await expect(page).toHaveURL(/\/links\/$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Weather and Climate Links' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'NOAA National Weather Service', exact: true })).toBeVisible();
});

test('legacy forecast route renders data from the PHP-compatible endpoint', async ({ page }) => {
	await page.route('**/api/forecast-proxy.php?station=klan', async (route) => {
		await route.fulfill({
			contentType: 'application/json',
			body: JSON.stringify(forecastResponse)
		});
	});

	await page.goto('/forecasts/fcst.asp/?station=klan');

	await expect(page.getByRole('heading', { name: 'Weather Forecast Summaries' })).toBeVisible();
	await expect(page.getByRole('table')).toBeVisible();
	await expect(page.getByRole('cell', { name: '36°' })).toBeVisible();
});

test('forecast station selection preserves the legacy route shape', async ({ page }) => {
	await page.goto('/forecasts/fcst.asp/?station=klan');

	await page.getByLabel('Select weather station for forecast').selectOption('kgrr');

	await expect(page).toHaveURL(/\/forecasts\/fcst\.asp\/?\?station=kgrr$/);
});
