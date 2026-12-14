// Экзаменационные задания по k6 — 6 тестов (1 тест = 1 запрос + 1 проверка)
// Тестируемый сайт: https://ghggtygt4-boop.github.io/000/
// Запуск: k6 run exam-k6.js
import http from 'k6/http';
import { check, group, sleep } from 'k6';

const URL = 'https://ghggtygt4-boop.github.io/000/';

export const options = {
  thresholds: { checks: ['rate==1'], http_req_failed: ['rate==0'] },
};

export default function () {
  // Задание №1. Проверка доступности сайта (статус 200 OK)
  group('Задание 1: доступность сайта', () => {
    const res = http.get(URL);
    check(res, {
      'статус ответа 200 OK': (r) => r.status === 200,
    });
  });

  // Задание №2. Проверка заголовка Content-Type (text/html)
  group('Задание 2: заголовок Content-Type', () => {
    const res = http.get(URL);
    check(res, {
      'Content-Type содержит text/html': (r) =>
        (r.headers['Content-Type'] || '').includes('text/html'),
    });
  });

  // Задание №3. Проверка скорости ответа (быстрее 1500 мс)
  group('Задание 3: скорость ответа', () => {
    const res = http.get(URL);
    check(res, {
      'время ответа меньше 1500 мс': (r) => r.timings.duration < 1500,
    });
  });

  // Задание №4. Наличие текста «Калькулятор рендера» на странице
  group('Задание 4: текст на странице', () => {
    const res = http.get(URL);
    check(res, {
      'есть текст «Калькулятор рендера»': (r) => (r.body || '').includes('Калькулятор рендера'),
    });
  });

  // Задание №5. На странице ровно один заголовок <h1>
  group('Задание 5: заголовок h1', () => {
    const res = http.get(URL);
    check(res, {
      'ровно один заголовок <h1>': (r) => ((r.body || '').match(/<h1[\s>]/gi) || []).length === 1,
    });
  });

  // Задание №6. Негативный тест: несуществующая страница (статус 404)
  group('Задание 6: несуществующая страница', () => {
    // 404 здесь — ожидаемый ответ, поэтому не считаем его ошибкой в метрике http_req_failed
    const res = http.get(URL + 'missing-page', {
      responseCallback: http.expectedStatuses(404),
    });
    check(res, {
      'статус ответа 404 Not Found': (r) => r.status === 404,
    });
  });

  sleep(1);
}
