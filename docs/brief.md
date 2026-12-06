# Cameo — бриф лендинга

Промосайт для портфолио. Язык сайта — английский, адаптивный (mobile → desktop).
Рабочее допущение: **Roomtone** — бренд, **Cameo** — продукт («Cameo by Roomtone»). Если не так, поправим.

---

## 1. Продукт: что фиксируем до генерации серии

Это «ДНК» корпуса. Все промпты ссылаются на неё, менять только здесь.

| Параметр | Решение | Почему |
|---|---|---|
| Форма | Мягкий скруглённый куб, радиус углов ~2.5 см, чуть выпуклая передняя грань | Читается как предмет декора, а не как техника; простая форма стабильнее генерируется |
| Размер | 11 × 11 × 10 см, 790 g — «размером с большую кружку», помещается в одну ладонь | Нужен понятный масштаб для кадров с человеком |
| Корпус | Матовый soft-touch пластик, тёплый меловой белый `#EEE9E0`, без винтов и швов | Контрастирует с голубым hero и вписывается в тёплые интерьеры |
| Объектив | Один круглый, Ø 4.5 см, по центру фронта, глянцевое чёрное стекло | Отсылка к названию: «камея» — портрет в круглой рамке |
| Акцент | Тонкое плоское кольцо вокруг объектива + круглая кнопка сверху, sky blue `#2E8BFF` | Один фирменный акцент связывает продукт с цветом сайта |
| Задняя панель | Трикотажная ткань светло-серого цвета (динамик), внизу USB-C | Тёплая фактура, «домашний» материал |
| Логотип | Маленькая выдавленная надпись `cameo` строчными внизу справа, в цвет корпуса | Тихо, не спорит с объективом |
| Ручка-подставка | **Не входит в базовую модель.** Только эскиз (см. промпт 6) | По твоему решению: пока вариант для скетча |

Альтернативы цвета, если белый покажется скучным: корпус целиком в sky blue с белым кольцом, или шалфейный `#B9C4B0` с голубым кольцом. Решаем до промпта 1.

---

## 2. Визуальная система

- **Фон страницы:** тёплый светлый `#F7F5F1`, карточки `#FFFFFF`, линии `#E7E3DC`
- **Hero:** яркое голубое небо, градиент `#2E8BFF → #8CC8FF`, облака внизу (как в референсе)
- **Текст:** почти чёрный `#101317`, вторичный `#5B616B`
- **Акцент:** `#2E8BFF` (кнопки, кольцо объектива, иконки)
- **Тёплые акценты из фото:** терракота `#C8714B`, дуб `#C9A27A`, шалфей `#9DAA92`
- **Шрифт:** геометрический гротеск с плотными заголовками — `Manrope` / `Geist` / `General Sans`; заголовки 600–700, плотный трекинг
- **Формы:** большие радиусы (24–32 px у карточек, pill-кнопки), мягкие тени
- **Декор:** 3D-иконки «наклейки» вокруг героя (попкорн, луна, плёнка, play, нота), как значки стран на референсе

---

## 3. Структура страницы и тексты

### 00 · Navigation
- Логотип: `cameo` (+ мелко `by Roomtone`)
- Ссылки: `Features` · `Rooms` · `Design` · `Specs` · `FAQ`
- Кнопка: `Pre-order`
- Mobile: логотип + кнопка + бургер

### 01 · Hero
Голубое небо, человек держит проектор, вокруг парят 3D-иконки.

- Eyebrow: `Meet Cameo`
- **H1:** `Small on the shelf. Huge on the wall.`
- Sub: `A pocket-sized projector that looks like decor by day and turns any wall into a 120″ cinema by night.`
- CTA primary: `Pre-order — $349`
- CTA secondary: `Watch the film ▸`
- Trust row: `★ 4.8 from 2,300 early testers` · `Free shipping` · `30-day home trial`

Запасные варианты H1:
- `Any wall is a screen.`
- `Less TV. More movie nights.`
- `The cinema that fits in your hand.`

### 02 · Numbers strip
Четыре цифры в строку (на мобильном 2×2):
- `120″` — image size
- `1080p` — native, 4K input
- `3 h` — on a single charge
- `790 g` — lighter than a bottle of wine

### 03 · Day / Night — главный интерактивный блок
Слайдер «до/после» на двух кадрах одной комнаты (промпты 4 и 5).

- Eyebrow: `One room, two moods`
- **H2:** `A shelf piece by day. A cinema by night.`
- Body: `Cameo was designed to be looked at, not hidden in a drawer. Leave it next to your books and plants — when the sun goes down, point it at the nearest wall and press play.`
- Подписи у ручки слайдера: `2 PM` / `9 PM`

Идея для портфолио: прямоугольник проекции на ночном кадре можно замаскировать и подложить туда настоящее видео (CSS `clip-path` / mask) — проекция «оживает».

### 04 · Features (bento grid)
- **H2:** `Everything a projector should have done all along.`
- Sub: `No cables, no calibrating, no remote you can never find.`

Карточки (desktop 3 колонки, разные размеры; mobile — одна колонка):
1. **Sharp in two seconds** — `Autofocus and auto-keystone square up the picture the moment you set it down.` (визуал: кривая рамка → ровная)
2. **120″ from under 3 metres** — `A 1.2:1 throw ratio fills a bedroom wall from the foot of the bed.`
3. **Sound all around** — `An 8 W 360° speaker behind a knit panel. Pair headphones when the house is asleep.`
4. **Three hours unplugged** — `Enough for the director's cut. Tops up from any USB-C charger, power bank included.`
5. **Streaming built in** — `Your apps live on Cameo itself. Or cast straight from your phone.`
6. **Looks good switched off** — `Soft-touch shell, knit back, no blinking lights. It belongs on a shelf.`
7. **Eye-safe ceiling mode** — `Tilt it up for movies on the ceiling. The light dims if someone walks in front of the lens.`

### 05 · Rooms — «Where will it play tonight?»
Аналог «Where to Next?» из референса: табы/чипы со сценами, у каждой фото и короткий текст.

- **H2:** `Where will it play tonight?`
- Табы:
  - `Living room` — `Movie night for six, without moving the sofa.`
  - `Bedroom ceiling` — `Lie back. The screen is right where you're looking.`
  - `Balcony` — `Summer evenings, one long cable shorter.`
  - `Campsite` — `Three hours of battery and a white tent wall.`
  - `Kids' room` — `Bedtime stories, forty inches tall.`

Первая версия: используем день/вечер гостиной, остальные сцены — во вторую волну генераций.

### 06 · How it works
Три шага + мокап приложения на телефоне (как блок «How Wavy works» в референсе; телефон делаем в коде, не генерацией).

- **H2:** `Set up before the popcorn's ready.`
1. `Place it` — `Any shelf, table or the floor. No mount, no tripod.`
2. `Point it` — `Cameo finds the wall, focuses and squares the image.`
3. `Press play` — `Open your app or cast from your phone. That's it.`
- CTA: `See it in action`

### 07 · Design story
Крупное студийное фото продукта (промпт 1) + детали + эскиз ручки как «из блокнота дизайнера».

- Eyebrow: `Design`
- **H2:** `Designed to be seen — even when it's off.`
- Body: `We started with a simple rule: if it lives in your home, it should look like it belongs there. One lens, one button, one soft shape you'll want to pick up.`
- Детали (3 мини-карточки): `Soft-touch shell` · `Knit speaker back` · `One-button control`
- Плашка-тизер с эскизом: `From the sketchbook: a rotating handle that doubles as a stand. Coming later.`

### 08 · Specs & comparison
Таблица сравнения в стиле референса.

- **H2:** `Cameo vs. a typical mini projector`

| | Cameo | Typical mini projector |
|---|---|---|
| Resolution | Native 1080p, 4K input | 720p |
| Brightness | 450 ANSI lm | 150–250 ANSI lm |
| Setup | Autofocus + auto-keystone | Manual focus wheel |
| Battery | 3 h | 1.5–2 h |
| Sound | 8 W, 360° | 3 W, front-firing |
| Streaming | Built in | Needs a stick |
| Weight | 790 g | ~1 kg |

Под таблицей — раскрывающийся список полных характеристик: Size `11 × 11 × 10 cm`, Throw ratio `1.2:1`, Image `40–120″`, Connectivity `Wi-Fi 6, Bluetooth 5.3, USB-C (video + 65 W PD)`, Colour `Chalk / Sky`.

### 09 · Reviews
- Рейтинг крупно: `4.8` + звёзды + `from 2,300 early testers`
- **H2:** `Small thing, big nights.`
- 3 карточки (вымышленные, для портфолио):
  - `"It lives next to my record player and guests always ask what it is. Then we watch a film on the wall." — Maya, Lisbon`
  - `"Took it camping, pointed it at the tent. Best night of the trip." — Jonas, Bergen`
  - `"Ceiling mode turned bedtime into the kids' favourite part of the day." — Priya, Leeds`

### 10 · FAQ
- `How big can the picture get?` — `From 40″ up to 120″. For 100″ you need about 2.65 m between Cameo and the wall.`
- `Do I need a screen?` — `No. Any light, smooth wall works. A white ceiling works too.`
- `Can I watch during the day?` — `Yes with curtains drawn. Like every portable projector, it shines brightest after sunset.`
- `Which apps does it support?` — `The major streaming apps run on Cameo directly, and you can cast from iOS and Android.`
- `How long does the battery last?` — `Up to 3 hours of video. It can also play while charging.`
- `When does it ship?` — `Pre-orders ship in spring. You won't be charged until your Cameo leaves the warehouse.`

### 11 · Final CTA + Footer
Снова голубое небо (замыкает страницу цветом hero), проектор крупно.

- **H2:** `Bring the cinema home. Or anywhere.`
- Sub: `Pre-order Cameo for $349 and get the travel sleeve free.`
- CTA: `Pre-order now`
- Footer: подписка `Get launch news` + ссылки `Support` · `Shipping` · `Warranty` · `Press` · `Instagram` + `© 2026 Roomtone`

---

## 4. Адаптивность (кратко)
- **Hero:** desktop — фото по центру, H1 над ним крупно (как в референсе); mobile — H1 сверху, фото обрезано по пояс, иконки уменьшены и частично скрыты
- **Day/Night:** слайдер работает на touch; на mobile кадр 4:5 с центральным кропом — поэтому в промптах важные объекты держим в центральной трети
- **Bento:** 3 колонки → 2 → 1
- **Rooms:** табы → горизонтальный скролл чипов
- **Таблица сравнения:** на mobile — карточки с переключателем `Cameo / Typical`

---

## 5. Список изображений

Первая волна (ключевые):
1. Packshot продукта (мастер-референс) — промпт 1
2. Turnaround-лист (4 вида) — промпт 2, только для консистентности, на сайт не идёт
3. Hero: человек с проектором — промпт 3
4. Комната днём — промпт 4
5. Та же комната вечером — промпт 5

Вторая волна: эскиз ручки (6), 3D-иконки (7), сцены Bedroom ceiling / Balcony / Campsite / Kids' room, макро-детали (кольцо объектива, ткань, кнопка), продукт в сумке/рюкзаке.

Промпты — в [image-prompts.md](image-prompts.md).
