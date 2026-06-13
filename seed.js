/**
 * Strapi seed script — run via: node seed.js
 * Creates Pages and Articles content types programmatically via admin API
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
  return r.json();
}

async function main() {
  // 1. Register admin
  console.log('Registering admin...');
  const adminReg = await api('POST', '/admin/register-admin', {
    firstname: 'Klaus',
    lastname: 'Admin',
    email: 'admin@strapi.claus.io',
    password: 'Strapi2026Admin!',
  });

  if (adminReg.error || adminReg.data?.error) {
    console.log('Admin may already exist, trying login...');
  }

  // 2. Login
  const loginResp = await api('POST', '/admin/login', {
    email: 'admin@strapi.claus.io',
    password: 'Strapi2026Admin!',
  });

  const token = loginResp?.data?.token;
  if (!token) {
    console.error('Login failed:', JSON.stringify(loginResp));
    process.exit(1);
  }
  console.log('Logged in ✅');

  // 3. Create content types via Content-Type Builder
  console.log('Creating Page content type...');
  const pageType = await api('POST', '/content-type-builder/content-types', {
    contentType: {
      displayName: 'Page',
      singularName: 'page',
      pluralName: 'pages',
      description: 'Страницы сайта',
      draftAndPublish: true,
      attributes: {
        title: { type: 'string', required: true },
        slug: { type: 'uid', targetField: 'title', required: true },
        content: { type: 'richtext' },
        seoTitle: { type: 'string' },
        seoDescription: { type: 'text' },
      },
    },
  }, token);
  console.log('Page type:', pageType?.data?.uid || JSON.stringify(pageType).slice(0, 80));

  console.log('Creating Article content type...');
  const articleType = await api('POST', '/content-type-builder/content-types', {
    contentType: {
      displayName: 'Article',
      singularName: 'article',
      pluralName: 'articles',
      description: 'Статьи блога',
      draftAndPublish: true,
      attributes: {
        title: { type: 'string', required: true },
        slug: { type: 'uid', targetField: 'title', required: true },
        summary: { type: 'text' },
        body: { type: 'richtext' },
        author: { type: 'string' },
        publishedAt: { type: 'datetime' },
      },
    },
  }, token);
  console.log('Article type:', articleType?.data?.uid || JSON.stringify(articleType).slice(0, 80));

  console.log('\n⚠️  Content types created — Strapi will restart to apply schema changes.');
  console.log('Run seed-data.js after restart to populate data.');
}

main().catch(console.error);
