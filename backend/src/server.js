import { createApp } from './app.js';
import { connectDb } from './config/db.js';
import { initFirebase } from './config/firebase.js';
import { env } from './config/env.js';

async function bootstrap() {
  await connectDb();
  initFirebase();

  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`API listening on ${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to boot', error);
  process.exit(1);
});
