import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const port = process.env.PORT ? Number(process.env.PORT) : 5000

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
  const safePath = path.normalize(urlPath).replace(/^([.][.][\/\\])+/, '')
  let filePath = path.join(process.cwd(), safePath === '/' ? 'index.html' : safePath)

  try {
    const stat = fs.statSync(filePath, { throwIfNoEntry: false })
    if (stat && stat.isDirectory()) {
      filePath = path.join(filePath, 'index.html')
    }
  } catch (_) {
    // ignore
  }

  const ext = path.extname(filePath).toLowerCase()
  const contentType = contentTypes[ext] || 'application/octet-stream'

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    res.writeHead(200, { 'Content-Type': contentType })
    res.end(data)
  })
})

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`)
})
