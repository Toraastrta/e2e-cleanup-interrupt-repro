import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  workers: 1,
  targets: [{ name: 'web', engine: web(), app: { url: 'http://127.0.0.1:4377' } }],
} satisfies E2EConfig;
