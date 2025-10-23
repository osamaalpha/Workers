import 'dotenv/config';
import { getChunks } from './middlewares/preloadChunks';
import app from './server';
const port = Number(process.env.PORT ?? 4000);
(async () => {
  await getChunks(app); // <-- block until chunks are ready
  app.listen(port, () => {
    console.log(`[dracManager] listening on ${port}`);
  });
})();
