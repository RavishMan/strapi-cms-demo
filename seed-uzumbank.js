/**
 * Seed script for Uzumbank Strapi architecture
 * Заполняет все новые коллекции моковыми данными
 */

const BASE = 'http://127.0.0.1:1337'

async function api(method, path, body, token) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`
  const r = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await r.text()
  try { return JSON.parse(text) }
  catch { return { _raw: text.slice(0, 200) } }
}

async function create(token, uid, data) {
  const r = await api('POST', `/content-manager/collection-types/${uid}`, data, token)
  return r?.data?.id || r?.id || JSON.stringify(r).slice(0, 80)
}

async function publish(token, uid, docId) {
  await api('POST', `/content-manager/collection-types/${uid}/${docId}/actions/publish`, {}, token)
}

async function main() {
  const l = await api('POST', '/admin/login', { email: 'admin@strapi.claus.io', password: 'Strapi2026Admin!' })
  const token = l?.data?.token
  if (!token) { console.error('Login failed:', l); process.exit(1) }
  console.log('✅ Logged in')

  // --- Homepage Banners ---
  console.log('\n🖼 Homepage Banners...')
  const banners = [
    { title: 'Узум Карта — ваша первая карта', subtitle: 'Бесплатная виртуальная карта Visa. Получите за 5 минут без посещения банка', cta_text: 'Открыть карту', cta_link: '/ru/card/', is_active: true, order: 1 },
    { title: 'Вклад «Манзил» — до 27% годовых', subtitle: 'Надёжные вклады с высокой доходностью в узбекских сумах и иностранной валюте', cta_text: 'Узнать подробнее', cta_link: '/ru/deposites/', is_active: true, order: 2 },
    { title: 'Кредит на всё — онлайн за 15 минут', subtitle: 'Одобрение без справок. Сумма до 100 млн сум, ставка от 0%', cta_text: 'Подать заявку', cta_link: '/ru/loans/', is_active: true, order: 3 },
  ]
  for (const b of banners) {
    const id = await create(token, 'api::homepage-banner.homepage-banner', b)
    await publish(token, 'api::homepage-banner.homepage-banner', id)
    console.log(`  Banner "${b.title.slice(0,30)}" → ${id}`)
  }

  // --- Products ---
  console.log('\n📦 Products...')
  const products = [
    { name: 'Узум Карта', slug: 'uzum-karta', category: 'card', hero_title: 'Бесплатная карта Visa для всего', hero_subtitle: 'Виртуальная карта за 5 минут. Кэшбэк до 10% в экосистеме Uzum', description: '## Uzum Карта\n\nПервая бесплатная дебетовая карта Visa от Uzum Bank.\n\n**Преимущества:**\n- Бесплатное обслуживание навсегда\n- Кэшбэк до 10% в Uzum Market\n- Мгновенные переводы по номеру телефона\n- Оплата в 200+ странах мира\n\n**Условия:**\n- Валюта: UZS\n- Лимит: без ограничений\n- Срок действия: 3 года', is_featured: true, order: 1 },
    { name: 'Вклад «Манзил»', slug: 'vklad-manzil', category: 'deposit', hero_title: 'Выгодный вклад до 27% годовых', hero_subtitle: 'Копите на мечту с максимальной доходностью', description: '## Вклад «Манзил»\n\nСамый выгодный вклад Uzum Bank в узбекских сумах.\n\n**Условия:**\n- Ставка: до 27% годовых\n- Срок: 3, 6, 9, 12 месяцев\n- Минимальная сумма: 500 000 сум\n- Возможно пополнение\n- Досрочное снятие без потери процентов', is_featured: true, order: 2 },
    { name: 'Потребительский кредит', slug: 'potrebitelskiy-kredit', category: 'loan', hero_title: 'Кредит на всё нужное', hero_subtitle: 'До 100 млн сум онлайн, решение за 15 минут', description: '## Потребительский кредит\n\nБыстрый кредит без лишних документов.\n\n**Условия:**\n- Сумма: от 1 до 100 млн сум\n- Ставка: от 0% (акция)\n- Срок: 3–60 месяцев\n- Одобрение: 15 минут\n- Без справок о доходах', is_featured: true, order: 3 },
    { name: 'Денежные переводы', slug: 'perevody', category: 'transfer', hero_title: 'Переводы по всему миру', hero_subtitle: 'Western Union, Swift, мгновенные переводы внутри Узбекистана', description: '## Переводы\n\nОтправляйте деньги быстро и выгодно.\n\n**Варианты:**\n- Внутри Узбекистана: мгновенно, 0%\n- Western Union: 200+ стран\n- Swift: международные переводы\n- По номеру карты: любой банк', is_featured: false, order: 4 },
  ]
  for (const p of products) {
    const id = await create(token, 'api::product.product', p)
    await publish(token, 'api::product.product', id)
    console.log(`  Product "${p.name}" → ${id}`)
  }

  // --- News ---
  console.log('\n📰 News...')
  const newsList = [
    {
      title: 'Uzum Bank вошёл в топ-5 банков Узбекистана по числу клиентов',
      slug: 'uzum-bank-top5',
      type: 'news',
      excerpt: 'По итогам 2024 года Uzum Bank обслуживает более 4 миллионов активных клиентов, что ставит банк на пятое место в стране.',
      body: '## Uzum Bank в топ-5\n\nПо данным Центрального банка Узбекистана, Uzum Bank по итогам 2024 года вошёл в пятёрку крупнейших банков страны по количеству активных клиентов.\n\nКлючевые показатели:\n- **4,2 млн** активных клиентов\n- **700 000+** карт Visa выпущено\n- Рост клиентской базы **+180%** год к году\n\nГенеральный директор Uzum Bank отметил: «Мы строим финансовую экосистему, доступную каждому жителю Узбекистана.»',
      published_on: '2025-01-15',
      is_featured: true,
    },
    {
      title: 'Новые тарифы на обслуживание карт с 1 марта 2025 года',
      slug: 'novye-tarify-mart-2025',
      type: 'news',
      excerpt: 'Uzum Bank обновляет тарифы на обслуживание карточных продуктов. Узнайте об изменениях подробнее.',
      body: '## Изменение тарифов\n\nС 1 марта 2025 года вступают в силу обновлённые тарифы на обслуживание карт Uzum Bank.\n\n**Основные изменения:**\n- Бесплатное CMC-уведомление (ранее 2 000 сум/мес)\n- Снижение комиссии за снятие наличных в банкоматах партнёров до 0,5%\n- Увеличение лимита переводов без комиссии до 5 млн сум в месяц\n\nПолный актуальный тариф доступен для скачивания ниже.',
      published_on: '2025-02-20',
      is_featured: false,
    },
    {
      title: 'Uzum Bank запускает программу лояльности для вкладчиков',
      slug: 'programma-loyalnosti-vkladchiki',
      type: 'press_release',
      excerpt: 'Клиенты с вкладами на сумму от 10 млн сум получают привилегированный статус и дополнительные бонусы.',
      body: '## Программа лояльности «Uzum Prime»\n\nС апреля 2025 года Uzum Bank запускает программу привилегий для клиентов с крупными вкладами.\n\n**Условия участия:**\n- Сумма вкладов от 10 млн сум\n- Автоматическое подключение\n\n**Привилегии:**\n- Повышенная ставка по вкладу +1%\n- Приоритетная поддержка 24/7\n- Бесплатные переводы без лимита\n- Доступ к закрытым предложениям',
      published_on: '2025-03-01',
      is_featured: true,
    },
  ]
  for (const n of newsList) {
    const id = await create(token, 'api::news.news', n)
    await publish(token, 'api::news.news', id)
    console.log(`  News "${n.title.slice(0,40)}" → ${id}`)
  }

  // --- Documents (PDF) ---
  console.log('\n📄 Documents...')
  const docs = [
    { title: 'Устав банка (ред. 2024)', category: 'charter', description: 'Устав акционерного общества Uzum Bank в редакции 2024 года', doc_date: '2024-03-15', is_current: true },
    { title: 'Лицензия ЦБ РУз №47', category: 'license', description: 'Лицензия на осуществление банковской деятельности, выданная Центральным банком Республики Узбекистан', doc_date: '2022-11-01', is_current: true },
    { title: 'Годовой отчёт 2024', category: 'reporting', description: 'Аудированная финансовая отчётность по МСФО за 2024 финансовый год', doc_date: '2025-03-31', is_current: true },
    { title: 'Годовой отчёт 2023', category: 'reporting', description: 'Аудированная финансовая отчётность по МСФО за 2023 финансовый год', doc_date: '2024-04-15', is_current: false },
    { title: 'Тарифы на услуги (03.01.2025)', category: 'tariff', description: 'Актуальные тарифы на все банковские услуги, действующие с 3 января 2025 года', doc_date: '2025-01-03', is_current: true },
    { title: 'Кодекс корпоративного управления', category: 'corporate_governance', description: 'Принципы и стандарты корпоративного управления Uzum Bank', doc_date: '2023-06-01', is_current: true },
    { title: 'Стратегия развития 2024–2027', category: 'development_strategy', description: 'Стратегический план развития банка на 2024–2027 годы', doc_date: '2024-01-10', is_current: true },
    { title: 'Аудиторское заключение 2024 (KPMG)', category: 'auditing', description: 'Заключение независимого аудитора KPMG по финансовой отчётности за 2024 год', doc_date: '2025-03-31', is_current: true },
  ]
  for (const d of docs) {
    const id = await create(token, 'api::document.document', d)
    console.log(`  Document "${d.title.slice(0,40)}" → ${id}`)
  }

  // --- Tariff Archive ---
  console.log('\n🗂 Tariff Archive...')
  const tariffs = [
    { title: 'Тарифы 03.01.2025 (RU)', effective_date: '2025-01-03', locale_code: 'ru', note: 'Основные изменения: бесплатные SMS, снижение комиссий' },
    { title: 'Тарифы 28.11.2024 (RU)', effective_date: '2024-11-28', locale_code: 'ru' },
    { title: 'Тарифы 22.10.2024 (RU)', effective_date: '2024-10-22', locale_code: 'ru' },
    { title: 'Тарифы 15.10.2024 (RU)', effective_date: '2024-10-15', locale_code: 'ru' },
    { title: 'Тарифы 23.09.2024 (RU)', effective_date: '2024-09-23', locale_code: 'ru' },
    { title: 'Тарифы 04.09.2024 (RU)', effective_date: '2024-09-04', locale_code: 'ru' },
  ]
  for (const t of tariffs) {
    const id = await create(token, 'api::tariff-archive.tariff-archive', t)
    console.log(`  Tariff "${t.title}" → ${id}`)
  }

  // --- Managers ---
  console.log('\n👔 Managers...')
  const managers = [
    { name: 'Акбар Хасанов', position: 'Председатель правления', bio: '## Акбар Хасанов\n\nОкончил Ташкентский государственный экономический университет. Имеет более 20 лет опыта в банковской сфере. Руководит Uzum Bank с момента его основания в 2022 году.', order: 1 },
    { name: 'Нилуфар Юсупова', position: 'Заместитель председателя по розничному бизнесу', bio: '## Нилуфар Юсупова\n\nЭксперт в области розничного банкинга и цифровых финансовых продуктов. Ранее занимала руководящие должности в крупнейших банках региона.', order: 2 },
    { name: 'Шерзод Рахимов', position: 'Заместитель председателя по технологиям', bio: '## Шерзод Рахимов\n\nОтвечает за цифровую трансформацию банка и развитие IT-инфраструктуры. Под его руководством создано мобильное приложение Uzum Bank.', order: 3 },
  ]
  for (const m of managers) {
    const id = await create(token, 'api::manager.manager', m)
    await publish(token, 'api::manager.manager', id)
    console.log(`  Manager "${m.name}" → ${id}`)
  }

  // --- Vacancies ---
  console.log('\n💼 Vacancies...')
  const vacancies = [
    { title: 'Frontend-разработчик (React/Vue)', department: 'IT-департамент', location: 'Ташкент', description: '## Обязанности\n\n- Разработка пользовательских интерфейсов для веб-приложений банка\n- Оптимизация производительности\n- Code review\n\n## Условия\n\n- ЗП: от 3 000 USD в месяц\n- Гибкий график\n- ДМС', requirements: '- Опыт от 2 лет с React или Vue\n- TypeScript обязателен\n- Знание REST API / GraphQL', is_active: true },
    { title: 'Менеджер по работе с корпоративными клиентами', department: 'Корпоративный блок', location: 'Ташкент', description: '## Обязанности\n\n- Привлечение корпоративных клиентов\n- Развитие существующей клиентской базы\n- Кросс-продажи банковских продуктов\n\n## Условия\n\n- ЗП: оклад + % от привлечённого портфеля\n- Корпоративный автомобиль', requirements: '- Опыт в корпоративных продажах от 3 лет\n- Знание банковских продуктов\n- Русский, узбекский языки', is_active: true },
    { title: 'Риск-менеджер', department: 'Управление рисками', location: 'Ташкент', description: '## Обязанности\n\n- Оценка кредитных и операционных рисков\n- Разработка моделей скоринга\n- Подготовка отчётности для ЦБ', requirements: '- Высшее экономическое/математическое образование\n- Опыт в управлении рисками от 2 лет\n- SQL, Python приветствуется', is_active: true },
  ]
  for (const v of vacancies) {
    const id = await create(token, 'api::vacancy.vacancy', v)
    await publish(token, 'api::vacancy.vacancy', id)
    console.log(`  Vacancy "${v.title.slice(0,40)}" → ${id}`)
  }

  // --- Tenders ---
  console.log('\n🏗 Tenders...')
  const tenderList = [
    { title: 'Поставка серверного оборудования для ЦОД (2025)', description: '## Тендер №T-2025-001\n\nUzum Bank объявляет тендер на поставку серверного оборудования для нужд центра обработки данных.\n\n**Требования к участникам:**\n- Юридическое лицо, зарегистрированное в Узбекистане\n- Опыт поставок IT-оборудования от 3 лет\n- Наличие сертификатов вендора\n\nТехническое задание прилагается.', deadline: '2025-04-30', status: 'open' },
    { title: 'Оказание охранных услуг для отделений банка', description: '## Тендер №T-2025-002\n\nОказание услуг физической охраны для 12 отделений Uzum Bank в Ташкенте.\n\n**Требования:**\n- Лицензия МВД на охранную деятельность\n- Опыт работы с банковскими структурами\n- Круглосуточное дежурство', deadline: '2025-03-15', status: 'closed' },
  ]
  for (const t of tenderList) {
    const id = await create(token, 'api::tender.tender', t)
    await publish(token, 'api::tender.tender', id)
    console.log(`  Tender "${t.title.slice(0,40)}" → ${id}`)
  }

  // --- Branch Countries ---
  console.log('\n🌍 Branch Countries...')
  const countries = [
    { country: 'Узбекистан', city: 'Ташкент', address: 'г. Ташкент, ул. Буюк Ипак Йули, 107', phone: '+998 78 140 11 11', order: 1 },
    { country: 'Россия', city: 'Москва', address: 'г. Москва, ул. Большая Полянка, 2', phone: '+7 495 123 45 67', order: 2 },
    { country: 'Южная Корея', city: 'Сеул', address: 'Seoul, Gangnam-gu, Teheran-ro 521', phone: '+82 2 123 4567', order: 3 },
  ]
  for (const c of countries) {
    const id = await create(token, 'api::branch-country.branch-country', c)
    console.log(`  Country "${c.country}" → ${id}`)
  }

  console.log('\n✅ Uzumbank seed complete!')
}

main().catch(console.error)
