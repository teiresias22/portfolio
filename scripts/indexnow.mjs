// 배포 직후 sitemap의 URL 전부를 IndexNow(Bing·Naver·Yandex 등)에 알린다 — deploy.yml이 실행.
// 키 파일 static/<KEY>.txt가 도메인 루트에 서빙된다. 비밀값이 아니다(joon-dev-web scripts/indexnow.mjs와 같은 키).
import { readFileSync } from 'node:fs'

const HOST = 'joon.is-a.dev'
const KEY = '2f0a8639f00d1e5fb6cbdc2f39e7f566'
const urlList = [...readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
})
console.log(`IndexNow: ${urlList.length} URLs → HTTP ${res.status}`)
if (!res.ok) process.exitCode = 1
