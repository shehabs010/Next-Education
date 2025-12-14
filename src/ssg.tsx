import { toSSG } from 'hono/ssg'
import fs from 'node:fs/promises'
import { cp } from 'node:fs/promises'
import app from './index'

async function build() {
    await toSSG(app, fs)
    await cp('./public/static', './static/static', { recursive: true })
    console.log('Static assets copied.')
}

build()
