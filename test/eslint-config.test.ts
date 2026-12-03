import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'

import test from 'ava'
import { ESLint } from 'eslint'

test('the exported ESLint config detects TypeScript ESM cycles', async (t) => {
  const cwd = await mkdtemp(join(tmpdir(), 'smith-eslint-'))
  t.teardown(async () => {
    await rm(cwd, { recursive: true, force: true })
  })

  const configUrl = import.meta.resolve('@seamapi/smith/eslint-config')
  await writeFile(
    join(cwd, 'eslint.config.mjs'),
    `export { default } from ${JSON.stringify(configUrl)}\n`,
  )

  const entry = 'entry.ts'
  const dependency = join('nested', 'dependency.tsx')
  await mkdir(join(cwd, 'nested'))
  await writeFile(
    join(cwd, entry),
    "export { value } from './nested/dependency.js'\n",
  )
  await writeFile(
    join(cwd, dependency),
    "export { value } from '../entry.js'\n",
  )

  const lint = async () => {
    const eslint = new ESLint({ cwd })
    const results = await eslint.lintFiles([entry, dependency])
    return Object.fromEntries(
      results.map(({ filePath, messages }) => [
        relative(cwd, filePath),
        messages.map(({ ruleId }) => ruleId),
      ]),
    )
  }

  t.deepEqual(await lint(), {
    [entry]: ['import/no-cycle'],
    [dependency]: ['import/no-cycle'],
  })

  await writeFile(join(cwd, dependency), 'export const value: number = 42\n')
  t.deepEqual(await lint(), { [entry]: [], [dependency]: [] })

  await writeFile(join(cwd, entry), "export { value } from './entry.js'\n")
  await writeFile(
    join(cwd, dependency),
    "import { value } from '../nested/dependency.js'\n\nexport const doubled = value * 2\n",
  )
  t.deepEqual(await lint(), {
    [entry]: ['import/no-self-import'],
    [dependency]: ['import/no-self-import'],
  })
})
