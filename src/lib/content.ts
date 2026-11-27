import cloudflareD1 from "./assets/tech/cloudflare-d1.webp";
import cloudflareWorkers from "./assets/tech/cloudflare-workers.webp";
import leaflet from "./assets/tech/leaflet.webp";
import svelte from "./assets/tech/sveltekit.webp";
import tailwind from "./assets/tech/tailwindcss.webp";
import threejs from "./assets/tech/threejs.webp";
import typescript from "./assets/tech/typescript.webp";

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
	/** Logo image; falls back to the `short` monogram when absent. */
	logo?: string;
	role: string;
	why: string;
};

export const TECH_STACK: Tech[] = [
	{
		name: "SvelteKit",
		short: "SK",
		logo: svelte,
		role: "Frontend-фреймворк",
		why: "Компілятор замість важкого рантайму дає мінімальний розмір бандла та швидкий старт навіть на слабких телефонах. Svelte 5 з рунами спрощує реактивність інтерактивної мапи.",
	},
	{
		name: "TypeScript",
		short: "TS",
		logo: typescript,
		role: "Типізація",
		why: "Спільні типи між клієнтом і воркерами дають наскрізну безпеку: від таблиць БД до UI-компонентів. Менше помилок на етапі інтеграції.",
	},
	{
		name: "Tailwind CSS",
		short: "TW",
		logo: tailwind,
		role: "Стилізація",
		why: "Утилітарний підхід разом з daisyUI дозволяє швидко збирати узгоджений інтерфейс без окремого дизайн-системного шару.",
	},
	{
		name: "Cloudflare Workers",
		short: "CW",
		logo: cloudflareWorkers,
		role: "Серверна логіка",
		why: "Код виконується на краю мережі поруч із користувачем: низька затримка, відсутність серверів для підтримки та вигідна вартість для open source проєкту.",
	},
	{
		name: "Cloudflare D1",
		short: "D1",
		logo: cloudflareD1,
		role: "База даних",
		why: "Реляційна SQLite-база на краю мережі підходить для структурованих даних корпусів, аудиторій і розкладу та тісно інтегрована з Workers.",
	},
	{
		name: "Leaflet",
		short: "LF",
		logo: leaflet,
		role: "Зовнішня мапа",
		why: "Легка бібліотека інтерактивних мап для відображення території кампусу та розташування корпусів.",
	},
	{
		name: "Three.js",
		short: "3D",
		logo: threejs,
		role: "3D-візуалізація",
		why: "Об'ємні внутрішні плани поверхів із прокладеним маршрутом допомагають зорієнтуватися краще за пласку схему.",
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
		title: "Client & Routing Engine",
		platform: "Cloudflare Pages",
		text: "Клієнтський рендер мапи, робота з графом переходів та миттєве прокладання найкоротших маршрутів безпосередньо у браузері.",
		tags: ["SvelteKit", "Leaflet", "Three.js", "Pathfinding"],
	},
	{
		title: "Maps & Topology API",
		platform: "Cloudflare Workers",
		text: "Легка API-прослойка для вибірки геометрії поверхів, структури графа та координат об'єктів із бази даних.",
		tags: ["Workers", "D1", "R2", "GeoJSON"],
	},
	{
		title: "Campus Directory API",
		platform: "Cloudflare Workers + D1",
		text: "Сервіс швидких SELECT-запитів та фільтрації даних про аудиторії, корпуси, підрозділи й доступність кабінетів.",
		tags: ["Workers", "D1 SQL", "REST API"],
	},
];

export const FEEDBACK_SUBJECTS: string[] = [
	"Запитання щодо проєкту",
	"Пропозиція співпраці / Pull Request",
	"Повідомити про помилку",
];
