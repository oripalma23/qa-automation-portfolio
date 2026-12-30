import http from 'k6/http';
import { check, fail, sleep } from 'k6';

const BASE_URL = 'https://quickpizza.grafana.com';

export const options = {
  stages: [
    { duration: '15s', target: 5 },
    { duration: '20s', target: 5 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    'http_req_duration{name:pedir_pizza}': ['p(95)<800'],
    'http_req_duration{name:ver_valoraciones}': ['p(95)<500'],
  },
};

// Se ejecuta UNA vez, antes de empezar la carga
export function setup() {
  const res = http.post(
    `${BASE_URL}/api/users/token/login`,
    JSON.stringify({
      username: __ENV.QP_USER || 'default', // usuario público de demo
      password: __ENV.QP_PASSWORD || '12345678',
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  if (res.status !== 200) {
    fail(`Login fallido: ${res.status}`);
  }
  return { token: res.json('token') as string };
}

// Lo repite cada usuario virtual
export default function (data: { token: string }) {
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Token ${data.token}`,
  };

  const pizza = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify({ maxCaloriesPerSlice: 1000, mustBeVegetarian: false }),
    { headers, tags: { name: 'pedir_pizza' } }
  );
  check(pizza, { 'pizza: status 200': (r) => r.status === 200 });
  sleep(1);

  const ratings = http.get(`${BASE_URL}/api/ratings`, {
    headers,
    tags: { name: 'ver_valoraciones' },
  });
  check(ratings, { 'valoraciones: status 200': (r) => r.status === 200 });
  sleep(1);
}