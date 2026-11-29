import { networkInterfaces } from 'node:os'
import { createApp } from './app.js'
import { pool } from './db.js'
import { env } from './env.js'

// Flags:
//   --site  also serve the built frontend from ../dist (demo / production)
//   --lan   listen on the local network so a phone on the same Wi-Fi can open it
const serveSite = process.argv.includes('--site')
const lan = process.argv.includes('--lan')
const host = lan ? '0.0.0.0' : '127.0.0.1'

const app = createApp({ serveSite })

// Express 5 calls this callback with an error when listening fails (e.g. the port is already taken),
// so check it before announcing that the server is up.
const server = app.listen(env.PORT, host, (error?: Error) => {
  if (error) {
    console.error(`Could not start on port ${env.PORT}: ${error.message}`)
    console.error('Is another copy of the API already running? Stop it, or set a different PORT in server/.env.')
    process.exit(1)
  }
  console.log(`Lavin API on http://localhost:${env.PORT}${serveSite ? ' (with the built site)' : ''}`)
  if (lan) {
    const addresses = Object.values(networkInterfaces())
      .flat()
      .filter((net) => net && net.family === 'IPv4' && !net.internal)
      .map((net) => `http://${net?.address}:${env.PORT}`)
    for (const address of addresses) console.log(`  on your phone: ${address}`)
  }
})

function shutdown() {
  server.close(() => {
    void pool.end().then(() => process.exit(0))
  })
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
