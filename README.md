# YovelLabs: лендинг

Сайт студии YovelLabs: AI и автоматизация для бизнеса. Язык сайта: английский.

## Стек

- [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, runes) + TypeScript
- Vite
- Деплой: Cloudflare Workers (`@sveltejs/adapter-cloudflare`, конфиг в `wrangler.jsonc`)
- Шрифт: Inter Variable (`@fontsource-variable/inter`)
- Prettier для форматирования

## Быстрый старт

Нужен Node.js 22+.

```bash
npm install
npm run gen        # сгенерировать типы Cloudflare (worker-configuration.d.ts)
npm run dev        # http://localhost:5173
```

## Команды

| Команда           | Что делает                                                   |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Дев-сервер с hot reload                                      |
| `npm run build`   | Продакшн-сборка в `.svelte-kit/cloudflare`                   |
| `npm run preview` | Локальный запуск собранного сайта через Wrangler (порт 4173) |
| `npm run check`   | Проверка типов (svelte-check)                                |
| `npm run gen`     | Перегенерировать типы после изменения `wrangler.jsonc`       |
| `npm run format`  | Отформатировать код Prettier                                 |
| `npm run lint`    | Проверить форматирование                                     |

## Структура

```
src/
  app.css               глобальные стили, цвета, кнопки, сетка секций
  app.html              HTML-шаблон
  lib/
    content.ts          ВЕСЬ текст сайта: hero, услуги, шаги, продукты, отзывы, контакты
    index.ts            реэкспорт (импорт через '#lib')
    assets/favicon.svg  иконка
  routes/
    +layout.svelte      шрифт, глобальные стили, <title> и description
    +page.svelte        разметка и стили всех секций лендинга
static/                 файлы, которые отдаются как есть (robots.txt, картинки)
wrangler.jsonc          конфиг Cloudflare Workers
```

## Как менять контент

Тексты не нужно искать в разметке: всё лежит в `src/lib/content.ts`.

- `site`: название, email, ссылка на Telegram
- `hero`: подзаголовок, главный заголовок, описание
- `clients`: список клиентов для полоски логотипов
- `services`: карточки услуг (заголовок, текст, теги, градиент)
- `steps`: шаги «Как мы работаем»
- `products`: продукты в разделе Labs
- `testimonials`: отзывы (цитата, имя, роль, результат)

## Что ещё заменить (TODO)

- [ ] Реальный email и Telegram в `site`
- [ ] Реальные клиенты в `clients` (лучше логотипы SVG в `static/logos/`)
- [ ] Реальные отзывы в `testimonials`, с цифрами в поле `result`
- [ ] Названия и описания продуктов в `products`
- [ ] Open Graph картинка и мета-теги для соцсетей
- [ ] Форма заявки (например, через SvelteKit form action + Telegram-бот или email)
- [ ] Аналитика (Cloudflare Web Analytics)

## Дизайн

Ориентир: стиль ElevenLabs. Белый фон, крупная чёрная типографика с плотным
межбуквенным интервалом, много воздуха. Цвет только в мягких пастельных
градиентах (лаванда, розовый, персик, голубой, мятный). Основные переменные
в `src/app.css` (`--fg`, `--muted`, `--line`, `--soft`, `--radius`).

## Деплой на Cloudflare

Вариант 1, из терминала:

```bash
npx wrangler login
npm run build
npx wrangler deploy
```

Сайт появится на `https://yovellabs.<ваш-аккаунт>.workers.dev`. Свой домен
подключается в Cloudflare Dashboard → Workers & Pages → yovellabs → Settings → Domains & Routes.

Вариант 2, автодеплой из GitHub: Cloudflare Dashboard → Workers & Pages → Create →
Import a repository. Build command: `npm run build`, deploy command: `npx wrangler deploy`.
