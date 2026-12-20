import 'dotenv/config';
import { createApp } from './app';
import { pool } from './lib';

const app = createApp();
const port = Number(process.env.PORT ?? 3000);

const server = app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});

function shutdown() {
    server.close(async () => {
        await pool.end();
        process.exit(0);
    });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
