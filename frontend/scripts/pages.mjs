import { cp } from 'node:fs/promises'

// Deploy only the generated bundle and entry point. Never empty the repository root.
for (const entry of ['assets', 'index.html']) {
  await cp('dist/' + entry, '../' + entry, { recursive: true })
}
