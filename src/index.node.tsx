import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import app from './index'

const port = Number(process.env.PORT) || 3000

app.use('/static/*', serveStatic({ root: './dist_node' }))

console.log(`Server is running on port ${port}`)

serve({
    fetch: app.fetch,
    port
})
