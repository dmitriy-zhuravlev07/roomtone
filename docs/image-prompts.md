# Cameo — промпты для GPT Image

## Как работать с серией

1. **Промпт 1** генерируем без референсов, перебираем варианты, пока корпус не станет «тем самым». Это мастер-изображение.
2. **Промпт 2** — к нему прикрепляем мастер и получаем лист с 4 видами. Дальше в каждую генерацию прикрепляем **мастер + лист**.
3. В каждый промпт вставляем блок **PRODUCT DNA** без изменений. Если правим форму или цвет, правим только его (и в [brief.md](brief.md)).
4. Вечерний кадр (5) делаем **редактированием** дневного (4), а не новой генерацией, иначе слайдер «до/после» не совпадёт.
5. Размеры GPT Image: `1024x1024`, `1536x1024` (горизонталь), `1024x1536` (вертикаль). Пишем формат в начале промпта.
6. Если продукт «поплыл» (появились лишние кнопки, ручка, сменился цвет кольца), не правим словами весь кадр. Добавляем в конец: `Fix only the projector: make it match the attached reference exactly.`

---

## PRODUCT DNA (вставлять во все промпты)

```
PRODUCT: "Cameo", a compact portable smart projector.
Shape: a soft rounded cube, 11 cm wide × 11 cm tall × 10 cm deep, with generous 2.5 cm rounded corners and a very slightly domed front face. About the size of a large coffee mug — it fits comfortably in one adult hand.
Body: seamless matte soft-touch shell in warm chalk white (#EEE9E0), no visible screws, seams or vents.
Front: one large round lens, 4.5 cm in diameter, centered on the front face, deep glossy black glass with faint blue-violet coating reflections, framed by a thin flat ring in bright sky blue (#2E8BFF).
Top: one flush circular button in the same sky blue, 1.5 cm in diameter, centered.
Back: the whole back face is covered with fine light warm-grey knit fabric (speaker), with one small USB-C port at the bottom edge.
Branding: a tiny debossed lowercase wordmark "cameo" in the lower right corner of the front face, tone-on-tone, barely visible.
Must NOT have: handle, strap, legs, stand, screen, display, extra buttons, LEDs, cables, antennas.
```

---

## 1 · Product master packshot
`1024x1024` · без референсов

```
Square 1024x1024 studio product photograph.

[PRODUCT DNA]

Three-quarter front view from the left, camera slightly above the product, 85mm lens, product centered with generous empty space around it. The projector stands on a seamless warm light-grey background (#F2F0EC) with a soft, natural contact shadow beneath it.
Lighting: large soft key light from the upper left, gentle fill from the right, subtle rim light separating the top edge from the background.
Show realistic material detail: fine matte micro-texture on the shell, a sliver of the knit fabric visible on the back edge, believable reflections in the lens glass.
Style: premium consumer electronics catalog photography, calm minimalist Scandinavian-Japanese industrial design. Photorealistic. No props, no text other than the tiny wordmark.
```

## 2 · Reference sheet (turnaround)
`1536x1024` · прикрепить: мастер (1)

```
Landscape 1536x1024 product reference sheet.

Use the attached image as the exact reference. Keep the projector identical: same shape, proportions, colors, materials, lens size, sky-blue ring and button.

[PRODUCT DNA]

Show four orthographic views of the same projector in a single row, evenly spaced, at identical scale: front, right side, back (knit fabric panel with USB-C), top (round sky-blue button).
Seamless warm light-grey background (#F2F0EC), even soft studio lighting, soft shadows under each view, no perspective distortion. No labels, no dimensions, no text.
```

Дополнительно, чтобы зафиксировать масштаб (по желанию):

```
Square 1024x1024 close-up photo of an adult hand holding the projector from the attached reference, palm under its base, lens facing the camera, showing that it fits comfortably in one hand. Same product exactly as referenced. Plain warm light-grey background, soft studio light, photorealistic.

[PRODUCT DNA]
```

---

## 3 · Hero — человек с проектором
`1024x1536` · прикрепить: мастер (1) + лист (2)

```
Portrait 1024x1536 bright, joyful advertising campaign photo.

Use the attached images as the exact reference for the projector. Keep its shape, proportions, colors, lens ring and size identical — it must stay small, about the size of a large coffee mug.

[PRODUCT DNA]

Subject: a stylish person in their mid-20s with warm brown skin and short curly hair, wearing round light-tinted sunglasses and a soft butter-yellow knit polo shirt over a white t-shirt. They hold the Cameo projector in one hand at chest height, lens facing the camera, and smile widely, glancing slightly up and past the camera. Relaxed, confident, playful energy.

Camera: low-angle shot, framed from the waist up, 50mm lens, subject centered, generous empty sky above the head for headline text.
Background: vivid saturated sky blue, deeper (#2E8BFF) at the top fading lighter (#8CC8FF) toward the bottom, with soft fluffy white clouds along the bottom of the frame.
Light: crisp sunny midday light from the upper right, soft rim light on the shoulders and hair, clean natural skin texture.
Style: clean, high-end commercial photography, sharp focus on the face and the projector, photorealistic.
```

Вариант для вёрстки (вырезать фигуру и положить на CSS-градиент):

```
Same person, pose, clothing and projector as in the attached image. Remove the background completely — transparent background PNG, clean edges around hair and hands, no clouds, no shadow.
```

> В интерфейсе ChatGPT прозрачный фон иногда игнорируется. Тогда проще попросить однотонный `#2E8BFF` фон и вырезать в Figma / remove.bg.

---

## 4 · Комната днём
`1536x1024` · прикрепить: мастер (1) + лист (2)

```
Landscape 1536x1024 interior photograph.

Use the attached images as the exact reference for the projector. Keep it identical and at realistic small scale (about the size of a large coffee mug).

[PRODUCT DNA]

Scene: a cozy, lived-in living room in a small city apartment, daytime. Camera at seated eye level in the corner of the room, 35mm lens, looking diagonally across:
- left half of the frame: a large, completely empty, smooth warm-white plaster wall (it will later serve as a projection screen);
- right side: a low light-oak sideboard with a few stacked books, a ceramic vase with dried grasses, a small trailing plant — and the Cameo projector standing among them like a decor object, its lens aimed across the room at the empty wall;
- center foreground: a low oatmeal bouclé sofa facing the wall, linen cushions, a folded terracotta throw, a jute rug, a small round side table with a cup of coffee.
Keep the projector, sofa and empty wall within the central part of the frame so the image can be cropped to 4:5.

Light: warm natural daylight from a window out of frame on the right, soft window-frame and leaf shadows falling on the floor and sideboard.
Palette: warm whites, light oak, terracotta, sage green. The projector is switched off.
Style: editorial interior magazine photography, calm and realistic, no people, no TV, no text.
```

## 5 · Та же комната вечером (редактирование)
`1536x1024` · прикрепить: дневной кадр (4) + мастер (1)

```
Edit the attached daytime room photo.

Keep EXACTLY the same room, camera position, angle, framing, furniture, objects and their positions. Change only the time of day, the lighting and the projector state.

It is now evening, after sunset. The room is dim and cozy: a warm table lamp (2700K) glows on the sideboard area, deep blue dusk light comes faintly from the window on the right.
The Cameo projector on the sideboard is switched on — same projector, same position as in the reference. A large, bright 16:9 picture (about 100 inches) is projected onto the empty white wall on the left: a dreamy cinematic shot of a sunlit coastline at golden hour. No recognizable film, no people, no text or logos in the projected image.
The projected picture is sharp and vivid with soft natural light spill on the surrounding wall, and faint colored reflections on the sofa and floor. Only a very subtle, barely visible light beam from the lens.

Style: realistic low-light interior photography, warm and cinematic, slight film grain.
```

> Если модель сдвигает мебель — повторить с припиской: `Pixel-level match of the composition is more important than anything else.` Мелкие расхождения выравниваем в Figma перед слайдером.

---

## 3b · Hero v2 — вырезанная фигура (как в референсе Wavy)
`1024x1536` · прикрепить: `_source/hero.png` (тот же герой) + мастер продукта (1)
Сохранить в проект как `_source/hero-cutout.png`.

```
Portrait 1024x1536 PNG with a fully transparent background (alpha channel). No sky, no clouds, no floor, no shadow, no backdrop of any kind — only the person and the product, cleanly cut out.

Use the first attached image as the identity reference: the same man — warm brown skin, short dark curly hair, light-tinted round sunglasses, soft butter-yellow knit polo shirt over a white t-shirt. Use the second attached image as the exact product reference for the projector: keep its shape, proportions, chalk-white matte shell, black lens with a thin sky-blue ring and the round sky-blue button on top identical. The projector is small — about the size of a large coffee mug.

[PRODUCT DNA]

Pose: playful, energetic, low-angle campaign shot. He stretches his right arm forward and slightly to the left of the frame, holding the Cameo projector toward the camera in one open hand, lens facing the viewer, with natural foreshortening so the projector and hand appear a bit larger in the foreground. His head tilts slightly, he laughs with a wide open smile, looking up and to the right past the camera. The other arm is relaxed and mostly out of frame.
Framing: from the top of the head down to the waist; the body continues off the bottom edge of the frame (the bottom will be hidden behind clouds on the website). Leave some empty transparent space above the head. The subject is centered horizontally, the extended arm reaches the left third of the frame.
Light: bright sunny midday light from the upper right, soft blue sky bounce light on the left side of the face and shoulders and on the projector (so it matches a blue sky backdrop), crisp rim light on hair and shoulders.
Style: high-end commercial photography, photorealistic, sharp focus on the face and the projector, natural skin texture. Clean, precise edges around hair, fingers and the projector.
```

Если прозрачность не получилась (в ChatGPT такое бывает), повтори с этой строкой вместо первого абзаца — и потом убери фон в remove.bg / Figma:
```
Portrait 1024x1536 photo on a perfectly flat, evenly lit, pure white (#FFFFFF) studio background with no shadows and no gradients.
```

## 3c · Облака для низа hero и финального блока
`1536x1024` · без референсов. Сохранить как `_source/clouds.png`.

```
Landscape 1536x1024 PNG with a fully transparent background (alpha channel).
A wide, horizontal band of soft, fluffy, sunlit white cumulus clouds filling the bottom 45% of the frame, like the top of a cloud sea seen from just above it. The top edge of the band is irregular and billowy with soft feathered wisps; the bottom part is dense, almost solid white so it can blend into a white web page.
Bright midday light from the upper right, very subtle cool blue-grey shading in the cloud valleys. The upper 55% of the frame is completely transparent — no sky color, no blue tint.
Photorealistic, high detail, seamless left and right edges.
```

---

## Вторая волна

### 6 · Эскиз ручки-подставки
`1536x1024` · прикрепить: мастер (1)

```
Landscape 1536x1024 industrial design sketch sheet on off-white marker paper.

Concept for a variant of the attached Cameo projector: a rotating carry handle that doubles as a tilt stand. A slim U-shaped bar in sky-blue anodized aluminum attaches to the centers of the two side faces via round pivot hubs.
Show three states of the same projector: (1) handle up for carrying, (2) handle folded back flat against the body, (3) handle rotated underneath as a kickstand, tilting the projector about 15° upward.
Black fineliner line work, grey marker shading, sky-blue accent marker on the handle, light construction lines, curved arrows showing rotation, a few short handwritten-style notes: "carry", "fold flat", "tilt 0–30°".
Style: professional hand-drawn product design presentation sketch, not a photo.
```

### 7 · 3D-иконки для hero
`1024x1024` · по одной иконке на генерацию — так проще получить единый стиль

```
Square 1024x1024 single 3D icon on a transparent background: [a striped popcorn bucket / a film clapperboard / a crescent moon / a rounded play button / a music note].
Soft glossy inflated clay style, rounded chunky shapes, slightly tilted 3/4 view, palette of sky blue (#2E8BFF), white, warm butter yellow and coral. Soft studio lighting with gentle highlights, no shadow on the ground, no text.
```

### 8 · Сцены для блока Rooms (шаблон)
`1536x1024` · прикрепить: мастер (1) + лист (2)

```
Landscape 1536x1024 lifestyle interior photograph, evening.

Use the attached images as the exact reference for the projector; keep it identical and small.

[PRODUCT DNA]

Scene: [bedroom — the projector on a nightstand tilted up, a large picture projected on the white ceiling, a person in bed looking up, linen bedding / small balcony with string lights, two chairs, picture projected on a light wall / campsite at dusk, picture projected on the inside wall of a white canvas tent / kids' room, picture of a starry sky projected on the wall, kids under a blanket fort].
Warm, cozy, realistic light; the same warm palette as the rest of the series (warm whites, oak, terracotta, sage). Editorial lifestyle photography, photorealistic, no text or logos in the projected image.
```

### 9 · «Take it along» — замена эскиза ручки
`1536x1024` · прикрепить: мастер (1) + лист (2) · сохранить как `_source/carry.png`

```
Landscape 1536x1024 lifestyle product photograph, late afternoon golden hour.

Use the attached images as the exact reference for the projector; keep its shape, size, lens and colours identical.

[PRODUCT DNA]

Scene: the projector half slipped into a soft oatmeal knit travel sleeve, the lens and the blue button visible, resting on top of an open natural canvas tote bag on a light linen blanket on a wooden balcony floor. Next to it: a ceramic cup, a folded paperback, a coiled cream USB-C cable and a small potted plant. A hand is reaching in from the right edge to lift it by the sleeve, only the hand and wrist visible.
Calm warm palette that matches the rest of the series: warm white, oatmeal, oak, terracotta, sage; background softly out of focus with warm sunlight and a hint of string lights. Shallow depth of field, editorial lifestyle photography, photorealistic. Leave calm empty space on the left third. No text, no extra logos, no other devices.
```

## Третья волна — улучшения (сайт работает и без них)

### 10 · Новые карточки для веера Rooms
`1024x1536` (вертикально) · прикрепить: мастер (1) + лист (2) · по одной картинке на сцену
Сохранить как `_source/fan-tent.png`, `fan-kids.png`, `fan-kitchen.png`, `fan-garden.png`

```
Portrait 1024x1536 lifestyle photograph, evening.

Use the attached images as the exact reference for the projector; keep its shape, proportions, lens ring and button identical. It is small, about 11 cm.

[PRODUCT DNA]

Scene: [TENT — inside a white canvas bell tent at dusk, warm string lights, linen bedding and a low wooden crate; the projector stands on the crate in the lower right and projects a landscape film onto the pale canvas wall]
/ [KIDS — a calm kids' room, a blanket fort with two children seen from behind; the projector on a low shelf in the lower right projects a starry night sky onto the wall]
/ [KITCHEN — a small kitchen with a dining table after dinner, two friends seen from behind; the projector on the table next to glasses projects a film onto the plain wall]
/ [GARDEN — a garden at dusk, a white bedsheet hung between two trees, floor cushions and a lantern; the projector on a stool in the lower right projects a film onto the sheet].

Composition: the projected picture fills the upper half, the projector is clearly visible in the lower right third, the bottom 15% stays calm and dark for a caption. The light beam is soft and physically correct: it starts at the lens and ends exactly at the picture.
Same warm palette as the series: warm white, oatmeal, oak, terracotta, sage, amber light. Editorial, photorealistic. No text, no logos in the projected image, no other devices.
```

### 11 · Пустые сцены для блока App (на них сайт сам накладывает картинку)
`1536x1024` · прикрепить: мастер (1) + лист (2) · сохранить как `_source/scene-tent.png`, `_source/scene-living.png`

```
Landscape 1536x1024 interior photograph, dim evening, straight-on camera at eye level, no lens tilt.

Use the attached images as the exact reference for the projector.

[PRODUCT DNA]

Scene: [TENT — inside a white canvas tent, the flat back panel faces the camera and is completely blank; string lights above, linen bedding in the foreground]
/ [LIVING ROOM — a large blank light plaster wall faces the camera, the back of a sofa along the bottom edge, a plant and a floor lamp on the sides].
The projector stands on a low table at the bottom centre, seen from behind, its back covered in grey knit fabric, pointing at the blank surface and switched on: only a faint warm glow leaves the lens.
IMPORTANT: no picture is projected. The surface must be empty, evenly lit and unobstructed across the central 60% of the frame, with clean straight edges and no furniture, shadows or lamps in front of it.
Warm palette: warm white, oak, terracotta, sage. Photorealistic. No people, no text.
```

### 12 · Кадры фильмов в полном качестве
`1536x1024`, важное держать в центральной полосе 16:9 · сохранить как `_source/film-misty.png`, `film-coast.png`, `film-river.png`

```
Landscape 1536x1024 cinematic film still, full frame, no borders. Scene: [MISTY — layered forest mountains in morning mist, sunrise on the left, pink and gold clouds, flowers in the lower left corner] / [COAST — rocky golden coastline at sunset, sun over the sea on the left, cliffs on the right, pink flowers in the foreground] / [RIVER — wide valley with a winding river at sunset, autumn forest, low fog].
Painterly but realistic, rich warm colour, deep detail, soft film grain. No people, no text, no watermark. Keep the main subject inside the central 16:9 area.
```
