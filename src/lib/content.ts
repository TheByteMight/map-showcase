/**
 * Placeholder copy (Ukrainian). Safe to replace with final texts.
 */
export type NavLink = { id: string; label: string };

export const NAV_LINKS: NavLink[] = [
	{ id: "problem", label: "Проблема" },
	{ id: "how-it-works", label: "Як працює" },
	{ id: "stack", label: "Стек" },
	{ id: "team", label: "Команда" },
	{ id: "architecture", label: "Архітектура" },
];

export type Feature = { title: string; text: string };

export const FEATURES: Feature[] = [
	{
		title: "Пошук аудиторії",
		text: "Введіть номер кабінету, прізвище викладача або назву підрозділу — мапа одразу покаже, де це розташовано.",
	},
	{
		title: "Найкоротший маршрут",
		text: "Побудова шляху між поверхами та корпусами з урахуванням сходів, ліфтів і переходів.",
	},
	{
		title: "Інформація про кабінет",
		text: "Призначення, відповідальні особи, розклад і доступність приміщення — в одній картці.",
	},
];

export type Tech = {
	name: string;
	short: string;
	role: string;
	why: string;
};

export const TECH_STACK: Tech[] = [
	{
		name: "SvelteKit",
		short: "SK",
		role: "Frontend-фреймворк",
		why: "Компілятор замість важкого рантайму дає мінімальний розмір бандла та швидкий старт навіть на слабких телефонах. Svelte 5 з рунами спрощує реактивність інтерактивної мапи.",
	},
	{
		name: "TypeScript",
		short: "TS",
		role: "Типізація",
		why: "Спільні типи між клієнтом і воркерами дають наскрізну безпеку: від таблиць БД до UI-компонентів. Менше помилок на етапі інтеграції.",
	},
	{
		name: "Tailwind CSS",
		short: "TW",
		role: "Стилізація",
		why: "Утилітарний підхід разом з daisyUI дозволяє швидко збирати узгоджений інтерфейс без окремого дизайн-системного шару.",
	},
	{
		name: "Cloudflare Workers",
		short: "CW",
		role: "Серверна логіка",
		why: "Код виконується на краю мережі поруч із користувачем: низька затримка, відсутність серверів для підтримки та вигідна вартість для open source проєкту.",
	},
	{
		name: "Cloudflare D1",
		short: "D1",
		role: "База даних",
		why: "Реляційна SQLite-база на краю мережі підходить для структурованих даних корпусів, аудиторій і розкладу та тісно інтегрована з Workers.",
	},
	{
		name: "Leaflet & Three.js",
		short: "3D",
		role: "Мапи та візуалізація",
		why: "Leaflet відповідає за зовнішню мапу кампусу, а Three.js — за об'ємні внутрішні плани поверхів із маршрутом.",
	},
];

export type Member = { handle: string; role: string; initials: string };

/** TODO: replace handles with real GitHub usernames. */
export const TEAM: Member[] = [
	{ handle: "team-lead", role: "Team Lead", initials: "TL" },
	{ handle: "backend-dev-1", role: "Backend Developer", initials: "BE" },
	{ handle: "backend-dev-2", role: "Backend Developer", initials: "BE" },
	{ handle: "frontend-dev", role: "Frontend Developer", initials: "FE" },
];

export type ArchNode = {
	title: string;
	platform: string;
	text: string;
	tags: string[];
};

export const ARCH_NODES: ArchNode[] = [
	{
		title: "Frontend",
		platform: "Cloudflare Pages",
		text: "Клієнтська частина та рендер мапи: інтерактивні плани поверхів, пошук і відображення маршруту.",
		tags: ["SvelteKit", "Leaflet", "Three.js"],
	},
	{
		title: "Backend Service #1",
		platform: "Cloudflare Workers",
		text: "Логіка пошуку та прокладання маршрутів: робота з графом переходів між аудиторіями, поверхами й корпусами.",
		tags: ["Workers", "Routing", "Search"],
	},
	{
		title: "Backend Service #2",
		platform: "Workers + D1 / R2",
		text: "Керування даними корпусів, аудиторій та геометрією мап. Структуровані дані — в D1, файли мап — в R2.",
		tags: ["Workers", "D1", "R2"],
	},
];
