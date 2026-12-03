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
  const res = http.get(__ENV.SITE_URL);
  const html = res.body || '';
  check(res, {
    'статус ответа 200 OK': r => r.status === 200,
    'тип контента text/html': r => (r.headers['Content-Type'] || '').includes('text/html'),
    'есть заголовок Калькулятор рендера': () => html.includes('Калькулятор рендера'),
    'есть поле ввода frameTime': () => html.includes('id="frameTime"'),
    'есть кнопка Рассчитать время рендера': () => html.includes('Рассчитать время рендера'),
  });
  sleep(1);
}

export function handleSummary(data) {
  const lines = [
    '## Результаты k6',
    '| Проверка | Успешно | Ошибок |',
    '|---|---:|---:|',
  ];
  for (const item of data.root_group.checks) {
    lines.push(`| ${item.name} | ${item.passes} | ${item.fails} |`);
  }
  lines.push('', '| Метрика | Порог | Значение | Итог |', '|---|---|---:|---|');
  for (const [name, metric] of Object.entries(data.metrics)) {
    for (const [limit, result] of Object.entries(metric.thresholds || {})) {
      const value = metric.type === 'rate'
        ? (metric.values.rate * 100).toFixed(1) + '%'
        : metric.values['p(95)'].toFixed(1) + ' мс';
      lines.push(`| ${name} | \`${limit}\` | ${value} | ${result.ok ? '✅' : '❌'} |`);
    }
  }
  const report = lines.join('\n') + '\n';
  return { stdout: report, 'k6-report.md': report };
}
