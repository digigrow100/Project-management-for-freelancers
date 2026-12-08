-- Optional demo projects for a fresh local database. No task-board tables are used.

insert into projects (name, client, client_details, type, description, color, start_date, end_date, website_url)
values
  (
    'One Stop Tyres',
    'One Stop Tyres Ltd',
    '{"name":"James Carter","company":"One Stop Tyres Ltd","email":"james@onestoptyres.co.uk","phone":"+44 7700 900123","notes":"Prefers weekly ranking updates over email."}',
    'seo',
    'Full SEO overhaul: on-page, technical SEO and off-page link building.',
    '#33d485',
    '2026-06-01',
    '2026-09-30',
    'https://www.onestoptyres.co.uk'
  ),
  (
    'Bright & Co Website Redesign',
    'Bright & Co',
    '{"name":"Alicia Bright","company":"Bright & Co","email":"alicia@brightandco.com","phone":"+1 415 555 0148","notes":"Wants a staging link before every milestone review."}',
    'web_dev',
    'Rebuild the marketing site on Next.js with a booking flow.',
    '#4fc3e0',
    '2026-07-01',
    '2026-08-20',
    'https://www.brightandco.com'
  );
