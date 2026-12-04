#!/usr/bin/env node
'use strict'

import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import yaml from 'js-yaml'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const MANIFESTS_DIR = path.resolve(__dirname, '../manifests')
const OUTPUT = path.resolve(__dirname, '../v1/index.json')

// Adegua questi tre valori se la repo viene pubblicata sotto un account/org diverso.
const OWNER = 'vlT-vl'
const REPO = 'nxget.packages'
const BRANCH = 'api'
const BASE_URL = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}`

function git(...args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
}

function readPreviousDates() {
  if (!existsSync(OUTPUT)) return new Map()
  const { apps = [] } = JSON.parse(readFileSync(OUTPUT, 'utf8'))
  return new Map(apps.filter(app => app.added_at).map(app => [app.id, app.added_at]))
}

function readHistoryDates() {
  const dates = new Map()
  try {
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') return dates
    const log = git('log', '--diff-filter=A', '--no-renames', '--format=@%cI', '--name-only', '--', 'manifests')
    let date = null
    for (const line of log.split('\n')) {
      if (line.startsWith('@')) {
        date = new Date(line.slice(1)).toISOString()
        continue
      }
      const id = line.match(/^manifests\/([^/]+)\/\1\.yaml$/)?.[1]
      if (id) dates.set(id, date)
    }
  } catch {
    return new Map()
  }
  return dates
}

function main() {
  const previous = readPreviousDates()
  const history = readHistoryDates()
  if (!previous.size && !history.size) throw new Error('added_at: serve la storia git completa o un index.json che la contenga gia')
  const now = new Date().toISOString()

  const ids = readdirSync(MANIFESTS_DIR, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)

  const apps = ids
    .map(id => {
      const file = path.join(MANIFESTS_DIR, id, `${id}.yaml`)
      if (!existsSync(file)) throw new Error(`manifest non trovato: ${file}`)

      const manifest = yaml.load(readFileSync(file, 'utf8'))
      return {
        id: manifest.id,
        name: manifest.name,
        publisher: manifest.publisher,
        category: manifest.category,
        added_at: previous.get(manifest.id) ?? history.get(manifest.id) ?? now,
        manifest: `${BASE_URL}/manifests/${id}/${id}.yaml`,
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  const index = {
    api: 'nxget-packages-v1',
    schema_version: '1.0',
    generated_at: new Date().toISOString(),
    base_url: BASE_URL,
    apps,
  }

  writeFileSync(OUTPUT, JSON.stringify(index, null, 2) + '\n')
  console.log(`index.json: ${apps.length} app(s)`)
}

main()
