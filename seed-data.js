/**
 * Strapi seed data — run after restart with new content types
 */

const BASE = 'http://127.0.0.1:1337';

async function api(method, path, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const r = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  try { return JSON.parse(text); }
  catch { return { _raw: text }; }
}

async function main() {
  // Login
  const loginResp = await api('POST', '/admin/login', {
    email: 'admin@strapi.claus.io',
    password: 'Strapi2026Admin!',
  });
  const token = loginResp?.data?.token;
  if (!token) { console.error('Login failed:', loginResp); process.exit(1); }
  console.log('Logged in ✅');

  // Create roles via users-permissions
  console.log('Creating roles...');
  const roles = await api('GET', '/users-permissions/roles', null, token);
  console.log('Existing roles:', roles?.roles?.map(r => r.name).join(', '));

  const editorRole = await api('POST', '/users-permissions/roles', {
    name: 'Editor',
    description: 'Can create and manage content',
    permissions: {},
  }, token);
  console.log('Editor role:', editorRole?.ok ? 'created' : JSON.stringify(editorRole).slice(0, 60));

  const viewerRole = await api('POST', '/users-permissions/roles', {
    name: 'Viewer',
    description: 'Read-only access to content',
    permissions: {},
  }, token);
  console.log('Viewer role:', viewerRole?.ok ? 'created' : JSON.stringify(viewerRole).slice(0, 60));

  // Seed Pages
  console.log('\nSeeding pages...');
  const pages = [
    {
      title: 'Главная',
      slug: 'home',
      content: '# Добро пожаловать!\n\nЭто главная страница сайта. Здесь размещается основная информация о проекте.',
      seoTitle: 'Главная — My Site',
      seoDescription: 'Добро пожаловать на наш сайт',
    },
    {
      title: 'О нас',
      slug: 'about',
      content: '## О компании\n\nМы занимаемся разработкой современных веб-решений с 2020 года.\n\n- 10+ завершённых проектов\n- 5 разработчиков в команде\n- Клиенты из 3 стран',
      seoTitle: 'О нас — My Site',
      seoDescription: 'Узнайте больше о нашей команде',
    },
    {
      title: 'Контакты',
      slug: 'contacts',
      content: '## Свяжитесь с нами\n\nEmail: hello@example.com\n\nTelegram: @example\n\nМы отвечаем в течение 24 часов.',
      seoTitle: 'Контакты — My Site',
    },
    {
      title: 'Услуги',
      slug: 'services',
      content: '## Наши услуги\n\nМы предлагаем полный цикл разработки: от дизайна до деплоя.',
    },
  ];

  for (const page of pages) {
    const r = await api('POST', '/api/pages', { data: { ...page, publishedAt: new Date().toISOString() } }, token);
    const id = r?.data?.id || r?.data?.documentId;
    console.log(`  Page "${page.title}" → id:${id || JSON.stringify(r).slice(0, 60)}`);
  }

  // Seed Articles
  console.log('\nSeeding articles...');
  const articles = [
    {
      title: 'Введение в Headless CMS',
      slug: 'intro-headless-cms',
      summary: 'Что такое Headless CMS и почему это лучший выбор для современных проектов',
      body: '## Что такое Headless CMS?\n\nHeadless CMS — система управления контентом, предоставляющая контент через API.\n\n**Преимущества:**\n- Полная свобода в выборе фронтенда\n- Лёгкое масштабирование\n- API-first подход',
      author: 'Ivan Petrov',
    },
    {
      title: 'Сравнение: Strapi vs Directus',
      slug: 'strapi-vs-directus',
      summary: 'Детальное сравнение двух популярных Headless CMS систем',
      body: '## Strapi\n\nStrapi — популярная Node.js CMS с богатой экосистемой плагинов.\n\n## Directus\n\nDirectus работает поверх существующей БД и предоставляет автоматический REST и GraphQL API.',
      author: 'Maria Sidorova',
    },
    {
      title: 'Деплой CMS на VPS: пошаговое руководство',
      slug: 'cms-vps-deploy',
      summary: 'Как развернуть Headless CMS на собственном сервере с Nginx и SSL',
      body: '## Шаги деплоя\n\n1. Установка Docker\n2. Настройка docker-compose.yml\n3. Выпуск SSL через acme.sh\n4. Конфигурация Nginx reverse proxy',
      author: 'Ivan Petrov',
    },
  ];

  for (const article of articles) {
    const r = await api('POST', '/api/articles', { data: { ...article, publishedAt: new Date().toISOString() } }, token);
    const id = r?.data?.id || r?.data?.documentId;
    console.log(`  Article "${article.title.slice(0,35)}" → id:${id || JSON.stringify(r).slice(0, 60)}`);
  }

  console.log('\n✅ Strapi seed complete!');
  console.log('   Admin: admin@strapi.claus.io / Strapi2026Admin!');
}

main().catch(console.error);
