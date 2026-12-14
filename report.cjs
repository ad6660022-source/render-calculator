const data = require('./k6-report.json');
const stats = name => data.metrics[name].values || data.metrics[name];
const reqs = stats('http_reqs');
const time = stats('http_req_duration');
const checks = Object.values(data.root_group.checks);
const sum = key => checks.reduce((total, c) => total + c[key], 0);
const passed = sum('passes');
const total = passed + sum('fails');
const percent = total ? (100 * passed / total).toFixed(1) : '0.0';
const ok = process.env.K6_OUTCOME === 'success' && total > 0 && passed === total;

console.log(`
## Итоговый отчёт k6

| Показатель | Результат |
| --- | ---: |
| Статус | **${ok ? 'PASSED' : 'FAILED'}** |
| HTTP-запросы | ${reqs.count} (${reqs.rate.toFixed(2)} в секунду) |
| Проверки | ${passed} / ${total} (${percent}%) |
| Среднее время ответа | ${time.avg.toFixed(1)} мс |
| 95-й перцентиль | ${time['p(95)'].toFixed(1)} мс |

| Проверка | Успешно | Ошибок |
| --- | ---: | ---: |`);
for (const c of checks) console.log(`| ${c.name} | ${c.passes} | ${c.fails} |`);
