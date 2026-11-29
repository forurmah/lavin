// Starts Vitest from a path with an upper-case drive letter.
//
// Why: on Windows, terminals (VS Code's included) sometimes report the project as "c:\..." instead of
// "C:\...". Node then loads Vitest under one spelling and the test files under the other, so Vitest
// runs as two copies and every file fails with "Vitest failed to find the current suite".
// Re-launching from the normalised path keeps one copy. On macOS/Linux this changes nothing.
//
// Usage (via package.json): node scripts/vitest.mjs run

import { spawnSync } from 'node:child_process'
import { join } from 'node:path'

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase())
const cli = join(cwd, 'node_modules', 'vitest', 'vitest.mjs')
const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], { cwd, stdio: 'inherit' })

process.exit(result.status ?? 1)
