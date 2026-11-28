# Kosmetikinstitut N. Nebova – сайт

Новая версия сайта [kosmetik-natali.de](https://www.kosmetik-natali.de/) на Jekyll + GitHub Pages.
GitHub собирает сайт сам после каждого коммита: никаких серверов и сборок у себя не нужно.

## Как включить сайт

1. **Settings → Pages → Source: Deploy from a branch**, ветка `main`, папка `/ (root)`.
2. Через 1–2 минуты сайт будет на `https://skymaximusxo.github.io/Kosmetikinstitut/`.

## Где что менять

| Что | Файл |
|---|---|
| Цены | `_data/preise.yml` |
| Пакеты Basis / Intensiv / Luxus | `_data/pakete.yml` |
| Телефон, адрес, e-mail, Instagram, часы работы | `_config.yml` |
| Шапка и меню | `_includes/header.html` |
| Подвал и блок «Termin vereinbaren» | `_includes/footer.html` |
| Тексты страниц | `index.html`, `leistungen/…/index.html`, `preise/`, `kontakt/` и т. д. |
| Цвета и шрифты | `assets/css/style.css`, блок `:root` в начале |

Править можно прямо на github.com: открыть файл → карандаш → **Commit changes**.

## Фото

Все места под фото помечены серыми заглушками с подписью, например:

```html
<div class="ph ph-arch"><span>Foto: Nataliya im Studio …</span></div>
```

Чтобы вставить фото: загрузить файл в `assets/img/` и заменить `<span>…</span>` на

```html
<img src="{{ '/assets/img/studio-1.jpg' | relative_url }}" alt="Behandlungsraum im Studio">
```

Рамка (арка, квадрат, портрет) сохранится, фото обрежется по ней. Лучше загружать JPG/WebP шириной до 1600 px.

## Перенос домена kosmetik-natali.de

Домен и почта сейчас у **one.com** (NS: ns01/ns02.one.com, почта mx1–mx4…one.com).

1. В `_config.yml`: `url: "https://www.kosmetik-natali.de"` и `baseurl: ""`, добавить файл `CNAME` с текстом `www.kosmetik-natali.de`.
2. **Settings → Pages → Custom domain**: `www.kosmetik-natali.de`, после проверки DNS включить **Enforce HTTPS**.
3. В one.com → DNS-Einstellungen:
   - `A`-записи для `@` (без www): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` для `www`: `skymaximusxo.github.io`
   - Почты на домене больше нет (контакт: ntl.nebova@gmail.com), MX-записи не нужны.
4. Google Search Console → домен → отправить `https://www.kosmetik-natali.de/sitemap.xml`.
5. Только после этого подтвердить у one.com переход на «Reines Domainhosting» (домен остаётся, хостинг и почта отключаются).

Все старые адреса (включая `/testimonial/…` и `/cookie-richtlinie-eu/`) ведут на новые страницы.

## Форма обратной связи

Сейчас формы нет: связь через WhatsApp, телефон и e-mail. Чтобы включить форму, нужно
зарегистрироваться на [formspree.io](https://formspree.io), создать форму на ntl.nebova@gmail.com и вписать её ID в `formspree_id` в `_config.yml`.
Форма появится на странице «Kontakt», а в Datenschutz автоматически добавится абзац про Formspree.

## Локальный просмотр (необязательно)

```bash
gem install bundler jekyll jekyll-sitemap
jekyll serve
```

Шрифты Newsreader и Jost лежат локально в `assets/fonts` (лицензия OFL), Google Fonts не используется. Это важно для DSGVO.
