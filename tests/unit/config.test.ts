import { describe, expect, it } from 'vitest';
import { subteamName, teamsOf } from '../../src/lib/config/landing';
import { recruitment } from '../../src/lib/config/recruitment';
import { configProblems } from '../../src/lib/config/validate';
import { applicationWindow } from '../../src/lib/domain/window';
import type { RecruitmentConfig, Role } from '../../src/lib/config/types';

const role = (id: string, name: string): Role => ({
	id,
	name,
	description: 'd',
	lookingFor: { intro: '', points: [] },
	question: { id: `${id}_q`, label: 'q' }
});

const withRoles = (roles: Role[]): RecruitmentConfig => ({ ...recruitment, roles });

describe('recruitment config', () => {
	it('has no problems', () => {
		expect(configProblems(recruitment)).toEqual([]);
	});

	// Invalid dates would show the form while the server refuses every submission.
	it('has valid opening and closing times', () => {
		expect(applicationWindow(recruitment)).toBeDefined();
	});

	it('gives every role a question id distinct from the general question', () => {
		const ids = [recruitment.generalQuestion.id, ...recruitment.roles.map((r) => r.question.id)];
		expect(new Set(ids).size).toBe(ids.length);
	});
});

describe('configProblems', () => {
	it('rejects fewer than two roles', () => {
		expect(configProblems(withRoles([role('a', 'A')]))).toContain(
			'There must be at least two roles.'
		);
	});

	it('rejects duplicate role ids', () => {
		expect(configProblems(withRoles([role('a', 'A'), role('a', 'B')]))).toEqual([
			'Duplicate role id: a'
		]);
	});

	it('rejects duplicate role names', () => {
		expect(configProblems(withRoles([role('a', 'A'), role('b', 'A')]))).toEqual([
			'Duplicate role name: A'
		]);
	});

	it('accepts two distinct roles', () => {
		expect(configProblems(withRoles([role('a', 'A'), role('b', 'B')]))).toEqual([]);
	});

	it('rejects a subteam not named after its team', () => {
		const it = { ...role('it', 'IT'), team: 'Products' };
		expect(configProblems(withRoles([it, role('b', 'B')]))).toEqual([
			'Role it must be named "Products: …"'
		]);
	});
});

describe('teamsOf', () => {
	it('groups subteams into one card and keeps config order', () => {
		const it = { ...role('it', 'Products: IT'), team: 'Products' };
		const c3 = { ...role('c3', 'Products: Connect3'), team: 'Products' };
		const teams = teamsOf([role('a', 'A'), it, role('b', 'B'), c3]);
		expect(teams.map((t) => [t.name, t.roles.map((r) => r.id)])).toEqual([
			['A', ['a']],
			['Products', ['it', 'c3']],
			['B', ['b']]
		]);
		expect(subteamName(c3)).toBe('Connect3');
	});
});
