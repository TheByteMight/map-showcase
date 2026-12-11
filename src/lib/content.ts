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

export type ProblemCardId = "navigation" | "time" | "map";

export type ProblemCard = {
	id: ProblemCardId;
	title: string;
	text: string;
	kind: "problem" | "solution";
};

export const PROBLEM_CARDS: ProblemCard[] = [
	{
		id: "navigation",
		title: "Складна навігація",
		text: "У великих корпусах паперові схеми й таблички не завжди допомагають швидко знайти потрібне місце.",
		kind: "problem",
	},
	{
		id: "time",
		title: "Пошук забирає час",
		text: "Поки шукають потрібну аудиторію, першокурсники й гості нервують і можуть прийти на заняття пізніше, ніж планували.",
		kind: "problem",
	},
	{
		id: "map",
		title: "Цифровий маршрут у смартфоні",
		text: "Інтерактивна мапа миттєво визначає точку входу та прокладає зрозумілий покроковий шлях до потрібного кабінету.",
		kind: "solution",
	},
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

export type ArchNodeId =
	| "frontend"
	| "core-api"
	| "sync-worker"
	| "ai-worker"
	| "university-source";

export type ArchNode = {
	id: ArchNodeId;
	title: string;
	platform: string;
	modalPlatform: string;
	description: string;
	tags: string[];
	external?: boolean;
};

export const ARCH_NODES: Record<ArchNodeId, ArchNode> = {
	frontend: {
		id: "frontend",
		title: "Frontend & Routing Engine",
		platform: "Cloudflare Pages",
		modalPlatform: "Cloudflare Pages",
		description:
			"Клієнтський рендер векторних планів поверхів, побудова навігаційного графа та локальний розрахунок найкоротших маршрутів безпосередньо у браузері користувача. Взаємодіє з Core API для отримання геометрії та з AI Worker для голосових/текстових підказок.",
		tags: ["SvelteKit", "Leaflet", "Three.js", "Client Pathfinding"],
	},
	"core-api": {
		id: "core-api",
		title: "Core Data API",
		platform: "Cloudflare Workers",
		modalPlatform: "Cloudflare Workers",
		description:
			"Основний бекенд-воркер, що виступає прослойкою доступу до даних: виконує швидкі вибірки (SELECT) геометрії мап, графів та інформації про аудиторії з бази Cloudflare D1 і сховища R2.",
		tags: ["Cloudflare Workers", "D1 SQL", "R2 Storage", "Backend API"],
	},
	"sync-worker": {
		id: "sync-worker",
		title: "Data Sync Worker",
		platform: "Cloudflare Workers",
		modalPlatform: "Cloudflare Workers • Cron Triggers",
		description:
			"Окремий фоновий воркер, який відповідає за періодичну синхронізацію даних із зовнішнім джерелом закладу освіти та оновлює базу Cloudflare D1 і сховище R2.",
		tags: ["Cloudflare Workers", "Cron Triggers", "D1 SQL", "Data Sync"],
	},
	"ai-worker": {
		id: "ai-worker",
		title: "AI Assistant Worker",
		platform: "Cloudflare Workers AI",
		modalPlatform: "Cloudflare Workers",
		description:
			'Окремий легкий мікроворкер для інтеграції з AI-моделями. Обробляє природномовні запити користувачів у чаті (наприклад: "Де зараз проходить пара з алгоритмізації?" або "Як пройти до деканату?") та допомагає швидко знаходити потрібні локації.',
		tags: ["Workers AI", "LLM Integration", "Chat API"],
	},
	"university-source": {
		id: "university-source",
		title: "University Data Source",
		platform: "External / Custom Adapter",
		modalPlatform: "External Adapter • Open Source Hook",
		description:
			"Абстрактне зовнішнє джерело реальних даних навчального закладу (розклад, реєстр аудиторій, викладачі). У базовій open source версії дані замокані для швидкого старту, а при впровадженні у конкретному ВНЗ цей адаптер-синхронізатор легко підлаштовується під внутрішній API або базу даних закладу.",
		tags: ["Mocked Data", "Custom Webhook", "Open Source Adapter"],
		external: true,
	},
};
