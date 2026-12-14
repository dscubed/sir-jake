import { expect, test } from '@playwright/test';
import { AFTER, DURING, seriousA11yViolations } from './helpers';
import { subteamName, teamsOf } from '../../src/lib/config/landing';
import { recruitment } from '../../src/lib/config/recruitment';

// Open or closed is worked out from the browser clock, so each test sets it

test('while applications are open, the buttons go to the form', async ({ page }) => {
	await page.clock.setFixedTime(new Date(DURING));
	await page.goto('/');

	const hero = page.getByRole('link', { name: 'Apply now' }).first();
	await expect(hero).toBeVisible();
	await hero.click();
	await expect(page).toHaveURL(/\/apply$/);
	await expect(page.getByRole('heading', { name: 'Application Form' })).toBeVisible();
});

test('after applications close, there is nothing to click through to', async ({ page }) => {
	await page.clock.setFixedTime(new Date(AFTER));
	await page.goto('/');

	await expect(page.getByText('Applications closed').first()).toBeVisible();
	await expect(page.getByRole('link', { name: 'Apply now' })).toHaveCount(0);
});

test('shows one card per team in the config', async ({ page }) => {
	await page.goto('/');
	for (const team of teamsOf(recruitment.roles)) {
		await expect(page.getByRole('heading', { name: team.name, exact: true })).toBeVisible();
		for (const role of team.roles.filter((r) => r.team)) {
			await expect(
				page.getByRole('heading', { name: subteamName(role), exact: true })
			).toBeVisible();
		}
	}
});

test('has no serious accessibility issues', async ({ page }) => {
	await page.clock.setFixedTime(new Date(DURING));
	await page.goto('/');
	expect(await seriousA11yViolations(page)).toEqual([]);
});
