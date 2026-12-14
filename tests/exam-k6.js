import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '10s',
  thresholds: {
    checks: ['rate==1.0'],
    http_req_failed: ['rate==0.0'],
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  const res = http.get(__ENV.SITE_URL || 'https://ad6660022-source.github.io/render-calculator/');
  const html = res.body || '';
  check(res, {
    'статус ответа 200 OK': r => r.status === 200,
    'тип контента text/html': r => (r.headers['Content-Type'] || '').includes('text/html'),
    'есть заголовок Калькулятор рендера': () => html.includes('<h1>Калькулятор рендера</h1>'),
    'есть поле ввода frameTime': () => html.includes('id="frameTime"'),
    'есть кнопка Рассчитать время рендера': () => html.includes('Рассчитать время рендера'),
  });
  sleep(1);
}
