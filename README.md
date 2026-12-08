# Nova Careers

Адаптивный карьерный лендинг вымышленной IT-компании Nova,
разработанный в рамках тестового задания с акцентом на SEO и AEO.

## Стек технологий

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Lucide React
- Vercel

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Особенности реализации

- Статическая генерация страниц (SSG).
- Компонентная архитектура.
- Хранение вакансий и FAQ в JSON-файлах.
- Адаптивный дизайн.
- Доступность контента без JavaScript.
- FAQ на основе нативных HTML элементов details и summary.

## SEO и AEO

- Семантическая HTML разметка.
- Title и Meta Description.
- Open Graph и Twitter Card.
- Canonical URL.
- JSON-LD (Organization и FAQPage).
- Sitemap.xml и robots.txt.
- Alt-атрибуты изображений.

## Возможные улучшения SEO/AEO

1. Создать отдельные страницы вакансий с разметкой JobPosting
   для реальных вакансий.
2. Расширить FAQ на основе поисковых запросов кандидатов.
3. Подключить Google Search Console для анализа индексации.
4. Дополнить информацию о компании и процессе трудоустройства.
5. Автоматизировать проверки Lighthouse при каждом деплое.

## Lighthouse

![Lighthouse Mobile](docs/image.png)

## Деплой

Проект размещён на Vercel.

[Открыть сайт](https://nova-careers-ten.vercel.app/)