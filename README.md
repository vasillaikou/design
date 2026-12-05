# LAIKOU

Статическое портфолио Василия Лайкова на Astro, TypeScript и CSS.

В корне репозитория находится проект Astro. В папке [classic/](classic/README.md) лежит самостоятельная копия на HTML, CSS и JavaScript со своей инструкцией. Изменения в одной версии нужно переносить в другую вручную, если хочешь опубликовать их в обеих.

## Node.js 24 на Intel Mac

На этом Mac Node.js 24.23.0 установлен в `~/.local/share/nodejs/`. Команды `node`, `npm` и `npx` доступны из любой папки в новом окне Терминала через `~/.local/bin`.

Для Intel нужен вариант **macOS x64** из [архива Node.js 24.23.0](https://nodejs.org/en/download/archive/v24.23.0). Для установки на другой Mac открой файл `node-v24.23.0.pkg`. После установки открой новый Терминал и проверь:

```sh
node -v
npm -v
node -p process.arch
```

Первая команда должна показать `v24.x.x`, третья — `x64`. Если у тебя уже установлен Homebrew, можно поставить Node через него:

```sh
brew install node@24
echo 'export PATH="/usr/local/opt/node@24/bin:$PATH"' >> ~/.zprofile
source ~/.zprofile
```

## Локальный запуск Astro

```sh
cd /Users/vasil/Desktop/portfolio
npm ci
npm run dev
```

Открой <http://localhost:4321/> или адрес, который напечатает Astro. Чтобы выбрать порт самому, запусти `npm run dev -- --port 4322`. Изменения в исходниках появятся в браузере автоматически. Если сервер работает в текущем окне, останови его через `Ctrl+C`. Если Терминал вернул приглашение и Astro запустился в фоне, выполни `npm run dev -- stop`. Повтори `npm ci` после изменения `package-lock.json`.

```sh
npm run check
npm run build
npm run preview
```

`check` проверяет типы и данные. `build` собирает сайт в `dist/`. `preview` показывает готовую сборку по адресу в Терминале. Фоновый сервер предпросмотра останавливается командой `npm run preview -- stop`. Если хочешь запустить Astro из любой папки, укажи путь к проекту:

```sh
npm --prefix /Users/vasil/Desktop/portfolio run dev
```

## Что редактировать

| Файл или папка | Что менять |
| --- | --- |
| `src/pages/index.astro` | Главная страница |
| `src/pages/[project].astro` | Общий шаблон всех кейсов |
| `src/content/projects/` | Тексты, порядок и галереи отдельных кейсов |
| `src/layouts/Site.astro` | Общий каркас страниц, навигация и метаданные |
| `src/components/Contact.astro` | Общий блок контактов |
| `src/styles/site.css` | Стили и адаптивность |
| `src/scripts/site.ts` | Поведение сайта в браузере |

Форма связи открывает почтовое приложение посетителя. Для смены почтового адреса обнови компонент контактов и обработчик в `src/scripts/site.ts`.

## Новая работа

1. Добавь исходные изображения в `src/assets/projects/`.
2. Создай JSON по примеру [case11.json](src/content/projects/case11.json) в `src/content/projects/`. Имя файла становится адресом страницы. Например, `case12.json` даст `case12.html`.
3. Укажи свободный `order`, заголовок, название вкладки (`pageTitle`), тип работы, дату, превью и абзацы описания. `cardTitle` и `cardDescription` задают текст карточки на главной. Порядок задаёт положение на главной и переходы между кейсами.
4. Заполни `gallery` в порядке показа. В `alt` коротко опиши то, что видно на изображении. `wide: true` занимает всю ширину галереи на больших экранах. Соседние изображения с одинаковым значением `column` складываются в одну колонку галереи. Пути к изображениям начинаются с `../../assets/projects/`.
5. Запусти проверку и сборку. Astro подготовит WebP в нескольких размерах автоматически.

## Публикация

После `npm run build` загрузи содержимое `dist/` в корень публикации. Главная открывается по корню сайта, кейсы сохраняют адреса `case1.html`–`case11.html`.

Если хостинг собирает проект из Git, укажи корень репозитория как папку проекта, Node.js 24 как среду сборки, `npm ci && npm run build` как команду сборки и `dist` как папку публикации. Для раздачи готовых файлов Node.js на сервере не нужен.

Для публикации в подкаталоге задай при сборке `PORTFOLIO_BASE`, например `/design`. Чтобы включить канонические URL, задай `PORTFOLIO_SITE` с адресом сайта. Для публикации в корне `PORTFOLIO_BASE` можно оставить пустым.

```sh
PORTFOLIO_SITE=https://example.com PORTFOLIO_BASE=/design npm run build
```

## GitHub Pages

В репозитории [vasillaikou/design](https://github.com/vasillaikou/design) отправка изменений в ветку `main` запускает сборку и публикацию обеих версий. Статус публикации виден во вкладке [Actions](https://github.com/vasillaikou/design/actions).

- [Портфолио на Astro](https://vasillaikou.github.io/design/)
- [Классическая версия](https://vasillaikou.github.io/design/classic/)
