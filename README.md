# Handyman In Cleveland

Проект на Next.js App Router и React со строгой типизацией TypeScript. Проверка типов запускается командой `npm run typecheck`. Интерфейс сайта на английском языке. Для проверки использовались Node.js 26 и npm 11.

## Локальный запуск

Распакуйте архив и откройте терминал в папке, где находится `package.json`. Установите зависимости и запустите режим разработки.

```sh
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000/). Для проверки производственной версии остановите режим разработки, затем выполните команды ниже.

```sh
npm run build
npm start
```

## Публикация и SEO

Укажите `SITE_URL` в настройках хостинга или в файле `.env.local` до сборки. Значением должен быть полный адрес сайта с https без пути. При размещении на Vercel проект также учитывает `VERCEL_PROJECT_PRODUCTION_URL`. Для локального просмотра по умолчанию используется `http://localhost:3000`.

После изменения домена выполните повторную сборку. Проверьте адреса в `/sitemap.xml`, `/robots.txt`, canonical, Open Graph и JSON-LD. Подключение домена и внешние сервисы индексации настраиваются на стороне владельца.

## Где править сайт

Прайс находится в `lib/prices.ts`. Поле `priceCents` задаёт цену в центах США за единицу `unit`, значение `null` выводит «On request». Для подключения API замените источник данных в серверной функции `getPrices()`, сохранив формат массива групп `{ slug, title, items: [{ id, name, description, unit, priceCents }] }`. При переходе на API настройте обновление данных по частоте изменения цен.

- `app/` содержит главную страницу, каталог, страницы шести услуг, контакты, блог и статьи. Цвета, шрифты и адаптивная сетка находятся в `globals.css` и `sections.css`.
- `components/` содержит шапку, меню, галерею, форму, карточки, отзывы, зону выезда, подвал и FAQ.
- `lib/content.ts` хранит услуги и материалы блога. Для новой страницы добавьте элемент с уникальным slug и соответствующую иллюстрацию.
- В `lib/business.ts` задаются название, телефон, округа и отзывы. Звонки, SMS, WhatsApp, Telegram и SEO-разметка используют один номер из `displayPhone`. Для показа Facebook укажите адрес страницы в `NEXT_PUBLIC_FACEBOOK_URL`.
- Форма в `components/EstimateForm.tsx` открывает черновик WhatsApp. Клиент подтверждает отправку в мессенджере. Можно добавить фотографию к сообщению.
- В массиве `reviews` пять демонстрационных отзывов с пометкой `sample: true`. Заменяйте их согласованными отзывами в формате `{ quote: "Текст", author: "Подпись", service: "Услуга", rating: 5 }`, указывая фактическую оценку. Отзывы сменяются каждые пять секунд. Кнопка Write a review открывает форму `components/ReviewForm.tsx`. Посетитель подтверждает отправку через WhatsApp, а публикацию на сайте выполняет владелец.
- `components/SmoothScroll.tsx` отвечает за плавную прокрутку колесом, а `components/ServiceReveal.tsx` запускает анимацию карточек GSAP при входе в область просмотра. Оба компонента учитывают системную настройку уменьшения движения.
- `public/images/` содержит локальные изображения WebP. Главное фото перенесено из предыдущей версии. Иллюстрации шести услуг и трёх проектов созданы встроенным ImageGen. Настройки галереи находятся в `components/Gallery.tsx`.

<details>
<summary>Промпты для иллюстраций</summary>

**Услуги** · `public/images/{slug}.webp`

A rectangular photographic contact sheet EXACTLY THREE COLUMNS and TWO ROWS of six different photoreal, premium home repair editorial photographs. Landscape canvas aspect ratio 2.25:1, 3072 x 1360 px or as large as possible. Each cell MUST be an equal size landscape photograph, aspect ratio 3:2; absolutely edge-to-edge touching with ZERO gutters or margins. Each photograph is self-contained and full-bleed to its own cell. No lettering, no icons, no borders, no text or logos. Look: tactile detail, candid closeup home improvement photos for a local Cleveland, Ohio residential handyman. Natural warm sunlight and golden oak details, fresh greens and warm ivory highlights with rich shadows, harmonious colors. No faces. CENTER the focal point in each shot. TOP LEFT: closeup of a hand holding a wooden handled metal spackling knife applying white joint compound to patch a small hole in a pale taupe drywall, morning sunlight and shadows, a detail of white door trim. TOP MIDDLE: clean cinematic oblique closeup of a neat cream rain gutter and fittings at the eaves of a green clapboard American craftsman house with tree canopy and blue sky and a few autumn leaves in daylight. TOP RIGHT: close up of a tradesperson’s hand and a screwdriver adjusting a satin brass handle on a beautiful honey oak paneled entry door, bokeh porch garden. BOTTOM LEFT: close up of a beautiful glowing wall sconce with rounded opal glass globe and brass mount against a deep moss green paneled wall, warm interior design details. BOTTOM MIDDLE: closeup chrome curved kitchen faucet above a porcelain sink, soft morning window light on the water, blurred herb pot behind. BOTTOM RIGHT: suburban front garden of neatly pruned boxwood shrubs and a small American house with porch and mulched beds, foreground garden shears trimming a hedge, golden sunlight. Remember precise 3 by 2 photographic grid with 6 equally sized cells, no whitespace, not a website screenshot.

**Примеры проектов** · `public/images/kitchen.webp`, `entry.webp`, `yard.webp`

Create a professional architectural photography triptych as a VERTICAL contact sheet, exactly THREE equal horizontal landscape photographs arranged one above the other. Canvas portrait ratio 2:3. Each of three photos is wide 2:1 and spans the whole width. Perfectly touching edge to edge, no padding, no borders, no writing or captions. These are three different showcase examples of attractive finished home projects for a modest Ohio craftsman home under bright natural daylight. First/top third: beautifully finished light oak Shaker kitchen cabinets with satin brass pull handles along sage green walls, cream tile backsplash, a few grounded kitchen objects on a clean white quartz countertop. Second/middle third: front of a soft warm white Ohio suburban home with a clean inviting deep forest green painted front door, brass hardware, symmetrical porch planters and early summer greenery. Third/bottom third: landscaped green residential garden with freshly edged mulched garden beds and hydrangeas with a stepping stone path, suburban back yard bathed in golden late-afternoon sunlight. Realistic editorial interior and garden photography, slightly filmic natural colors, crisp sharp details. Absolutely no people, no UI, no logos, no typography. Three distinct scenes. Photographs must occupy precisely 33.333% of canvas each with perfectly horizontal cut lines.
</details>

#   h a n d y m a n i n c l e v e l a n d  
 