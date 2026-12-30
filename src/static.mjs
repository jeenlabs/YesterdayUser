import {realpath, readFile, stat} from 'node:fs/promises'
import {relative, resolve, isAbsolute, extname, sep} from 'node:path'

const types = {
  '.html':'text/html', '.css':'text/css', '.js':'text/javascript',
  '.mjs':'text/javascript', '.json':'application/json', '.svg':'image/svg+xml',
  '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp',
  '.woff2':'font/woff2', '.wasm':'application/wasm', '.ico':'image/x-icon'
}

function inside(root, path) {
  const rel = relative(root, path)
  return !isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep)
}

export async function staticBuild(directory) {
  const root = await realpath(directory)
  async function asset(name) {
    if (name.includes(':') || name.includes('\\') || name.includes('\0')) return
    const path = resolve(root, name)
    if (!inside(root, path)) return
    const file = await realpath(path)
    if (!inside(root, file) || !(await stat(file)).isFile()) return
    return {data:await readFile(file), type:types[extname(file).toLowerCase()] ?? 'application/octet-stream'}
  }
  if (!await asset('index.html')) throw Error('Missing index.html in ' + root)
  return async url => {
    const name = decodeURIComponent(new URL(url, 'http://localhost').pathname.slice(1))
    return asset(!name || name.endsWith('/') ? name + 'index.html' : name)
  }
}
