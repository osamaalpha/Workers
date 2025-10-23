// TODO: create more workers
import { WorkerClient } from './WorkerClient';
import { logger } from './Logger';
import 'dotenv/config';

// Initialize WorkerClient instance
const client = new WorkerClient({
  managerUrl: process.env.MANAGER_URL!,
  token: process.env.WORKER_TOKEN!,
  workerId: process.env.WORKER_ID,
});

// Sleep utility function to pause execution for a given time (in ms)
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function loop() {
  // Infinite loop to fetch and process work continuously
  while (true) {
    try {
      const didWork = await client.workOnce(); // Attempt to fetch a chunk of work

      if (didWork) {
        // If work was processed successfully, continue immediately
        logger.info('Successfully processed work');
        continue; // Grab the next chunk right away
      }

      // If no work was available, wait for a short period before retrying
      logger.info('No work available, waiting...');
      await sleep(500); // Wait for 500 ms before checking again
    } catch (err) {
      // Handle any errors that occur during the work fetching/processing
      logger.error({ err }, 'Worker error');
      await sleep(500); // Wait before retrying after an error
    }
  }
}

loop();
