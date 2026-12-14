import type { RecruitmentConfig } from './types';

export function configProblems(config: RecruitmentConfig): string[] {
	const problems: string[] = [];

	if (config.roles.length < 2) problems.push('There must be at least two roles.');

	const ids = config.roles.map((r) => r.id);
	const names = config.roles.map((r) => r.name);
	for (const id of duplicates(ids)) problems.push(`Duplicate role id: ${id}`);
	for (const name of duplicates(names)) problems.push(`Duplicate role name: ${name}`);

	for (const r of config.roles) {
		if (r.team && !r.name.startsWith(`${r.team}: `)) {
			problems.push(`Role ${r.id} must be named "${r.team}: …"`);
		}
		if (Boolean(r.link) !== r.description.includes('{link}')) {
			problems.push(`Role ${r.id} needs both a link and {link} in its description, or neither`);
		}
	}

	return problems;
}

function duplicates(values: string[]): string[] {
	return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}
