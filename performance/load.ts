import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 15 }, // sube de 0 a 15 usuarios
    { duration: '30s', target: 15 }, // se mantiene en 15
    { duration: '10s', target: 0 },  // baja a 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // el p95 debe ser menor de 500 ms
    http_req_failed: ['rate<0.01'],   // menos del 1 % de errores
  },
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com/');

  check(res, {
    'status es 200': (r) => r.status === 200,
  });

  sleep(1);
}