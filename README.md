# Калькулятор рендера · 03.12.2026

[Открыть калькулятор](https://ad6660022-source.github.io/render-calculator/) · [История запусков](https://github.com/ad6660022-source/render-calculator/actions/workflows/k6.yml)

Калькулятор делит произведение времени одного кадра и числа кадров на число параллельных потоков. Например, 120 кадров по 10 секунд на двух потоках займут 10 минут. Для расчёта нажмите Enter или кнопку под полями.

## Три работы

| Работа | Команда из корня проекта | Что проверяет |
| --- | --- | --- |
| [Экзамен k6](exam/exam-k6.js) | `k6 run exam/exam-k6.js` | Шесть запросов к сайту преподавателя. Статус, HTML, время, фраза, один h1, ожидаемый 404 |
| [Playwright](tests/calc.spec.js) | `npm ci`, затем `npm test` | Расчёт, потоки, долгий рендер, пустые поля и Enter на собственном сайте |
| [k6 в Actions](tests/exam-k6.js) | `k6 run tests/exam-k6.js` | Пять проверок своего сайта, 5 виртуальных пользователей, 10 секунд |

Для локального запуска нужны k6, Node.js 20 или новее и Google Chrome. Тесты Playwright используют установленный Chrome.

## Как воспроизвести ошибки

Учебные копии опубликованы отдельно. Главная страница остаётся исправной.

1. В [копии Playwright](https://ad6660022-source.github.io/render-calculator/demo/playwright/) убрано деление на потоки и изменён порог долгого рендера. Команда для macOS и Linux — `URL=https://ad6660022-source.github.io/render-calculator/demo/playwright/ npm test`. Должны упасть №2 и №3. Затем выполните `npm test` для исправной страницы.
2. Во вкладке Actions откройте «Проверка калькулятора» → Run workflow и включите проверку страницы с двумя ошибками. В [копии k6](https://ad6660022-source.github.io/render-calculator/demo/k6/) изменены h1 и идентификатор поля времени. Ожидается FAILED с 60% успешных проверок. Повторите запуск без флажка для основного сайта.
3. В Summary каждого запуска видны статус, доля успешных проверок, время ответа и результат каждого условия. В Artifacts доступен архив k6-report с JSON. Порог прохождения требует 100% успешных проверок, ноль ошибок HTTP и p95 ниже 1500 мс.

[Workflow](.github/workflows/k6.yml) автоматически запускается после успешной публикации GitHub Pages.

## Результаты 14 декабря 2026 года

| Работа | Результат | Подтверждение |
| --- | --- | --- |
| Экзамен k6 на сайте преподавателя | 6 из 6 | [Скрипт](exam/exam-k6.js) |
| Playwright на учебной копии | 3 прошли, 2 упали | [Прогоны в Chrome](https://github.com/ad6660022-source/render-calculator/actions/workflows/playwright.yml) |
| Playwright на основном сайте | 5 из 5 | [Прогоны в Chrome](https://github.com/ad6660022-source/render-calculator/actions/workflows/playwright.yml) |
| Actions на учебной копии | FAILED · 150 из 250 (60%) | [Запуск с двумя дефектами](https://github.com/ad6660022-source/render-calculator/actions/runs/49253906436) |
| Actions на основном сайте | PASSED · 250 из 250 (100%) | [Запуск после исправления](https://github.com/ad6660022-source/render-calculator/actions/runs/49254098597) |
