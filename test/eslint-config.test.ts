import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'

import test, { type ExecutionContext } from 'ava'
import { ESLint } from 'eslint'

const createFixture = async (t: ExecutionContext) => {
  const cwd = await mkdtemp(join(tmpdir(), 'smith-eslint-'))
  t.teardown(async () => {
    await rm(cwd, { recursive: true, force: true })
  })

  const configUrl = import.meta.resolve('@seamapi/smith/eslint-config')
  await writeFile(
    join(cwd, 'eslint.config.mjs'),
    `export { default } from ${JSON.stringify(configUrl)}\n`,
  )
  return cwd
}

test('the exported ESLint config detects TypeScript ESM cycles', async (t) => {
  const cwd = await createFixture(t)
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

test('the exported config honors a consumer TS resolver', async (t) => {
  const cwd = await createFixture(t)
  const project = join(cwd, 'tsconfig.json')
  await writeFile(
    project,
    JSON.stringify({ compilerOptions: { paths: { 'lib/*': ['./lib/*'] } } }),
  )
  await mkdir(join(cwd, 'lib'))
  await writeFile(
    join(cwd, 'lib', 'helper.ts'),
    'export const first = 1\nexport const second = 2\n',
  )
  await writeFile(
    join(cwd, 'entry.ts'),
    "import { first } from 'lib/helper.js'\n\nimport { second } from './lib/helper.js'\n\nexport const total = first + second\n",
  )

  const eslint = new ESLint({
    cwd,
    overrideConfig: {
      settings: { 'import-x/resolver': { typescript: { project } } },
    },
  })
  const results = await eslint.lintFiles(['entry.ts'])
  t.deepEqual(
    results.flatMap(({ messages }) => messages.map(({ ruleId }) => ruleId)),
    ['import/no-duplicates', 'import/no-duplicates'],
  )
})
