import type { Role } from './types.ts';

export const landing = {
	hero: {
		title: 'Join the largest data science student society in Australia',
		/** The part of the title set in the accent colour. */
		highlight: 'data science',
		lead: 'Gain valuable experiences, meet life-long friends, and make the most out of your time at uni.'
	},
	about: {
		words: ['Learn.', 'Connect.', 'Belong.'],
		lead: 'DSCubed supports data science students to grow into world-class data scientists, representing students from every data science related course at the University of Melbourne.',
		body: 'As an officer, you’ll help run the socials, workshops, industry nights and study groups that make that happen.'
	},
	teams: {
		title: '{count} teams are hiring'
	},
	process: {
		title: 'Our recruitment process',
		application: 'Choose two preferred teams, answer a few short questions and upload your resume.',
		group:
			'A short group exercise with other applicants and members of the committee. You’ll choose the sessions you can attend when you apply.',
		individual:
			'An interview with directors from your preferred teams. You’ll choose the days you can do when you apply.',
		offer: 'Successful applicants will hear back by email and join onboarding.'
	},
	faq: {
		title: 'Frequently asked questions',
		items: [
			{
				q: 'Do I need committee experience?',
				a: 'No. Officer roles are made for students getting involved for the first time. We care about initiative and enthusiasm more than your CV.'
			},
			{
				q: 'Can I apply for more than one team?',
				a: 'Yes. You’ll choose a first and second preference on the application page.'
			},
			{
				q: 'Who can apply?',
				a: 'We welcome students from any university in Melbourne, studying any course, not just data science students! As long as you have the passion and willingness to contribute.'
			},
			{
				q: 'How much time does it take?',
				a: 'Expect a few hours a week, with busier periods around major events.'
			}
		]
	},
	/** Calls to action change with the application window. */
	cta: {
		open: {
			label: 'Apply now',
			title: 'Ready to join the committee?',
			body: 'Choose your preferred teams on the application page. It takes about 20 minutes.'
		},
		/** Shown before applications open and after they close. */
		closed: 'Applications closed'
	}
};

const numberWords = [
	'Zero',
	'One',
	'Two',
	'Three',
	'Four',
	'Five',
	'Six',
	'Seven',
	'Eight',
	'Nine',
	'Ten'
];

/** "Six" for 6, digits above ten. */
export function countInWords(n: number): string {
	return numberWords[n] ?? String(n);
}

/** Roles grouped into landing cards, in config order. Roles with the same `team` share a card. */
export function teamsOf(roles: readonly Role[]): { name: string; roles: Role[] }[] {
	const teams = new Map<string, Role[]>();
	for (const role of roles) {
		const name = role.team ?? role.name;
		teams.set(name, [...(teams.get(name) ?? []), role]);
	}
	return [...teams].map(([name, roles]) => ({ name, roles }));
}

/** "IT" for "Products: IT". */
export const subteamName = (role: Role) =>
	role.team ? role.name.slice(role.team.length + 2) : role.name;
