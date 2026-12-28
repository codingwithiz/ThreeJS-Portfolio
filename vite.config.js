import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Expose the server-only key to the dev middleware (never bundled to the client)
  if (env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY) {
    process.env.OPENAI_API_KEY = env.OPENAI_API_KEY;
  }

  return {
    plugins: [
      react(),
      {
        // Serve the functions in api/ during `npm run dev`
        // (Vite doesn't run /api functions on its own — this bridges to the same handlers Vercel uses)
        name: 'dev-api',
        configureServer(server) {
          for (const name of ['chat', 'weather']) {
            server.middlewares.use(`/api/${name}`, async (req, res) => {
              try {
                const mod = await server.ssrLoadModule(`/api/${name}.js`);
                await mod.default(req, res);
              } catch (e) {
                console.error(`dev /api/${name} error`, e);
                if (!res.headersSent) res.statusCode = 500;
                res.end(`${name} error`);
              }
            });
          }
        },
      },
    ],
  };
});
