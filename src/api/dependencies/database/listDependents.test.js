import { listDependents } from './listDependents.js'

describe('#listDependents', () => {
  const metrics = {
    counter: vi.fn(),
    timer: (_name, fn) => fn()
  }

  async function sqlFor(query) {
    const pg = { query: vi.fn().mockResolvedValue({ rows: [] }) }
    await listDependents(pg, query, metrics)
    return pg.query.mock.calls[0]
  }

  test('stage filters to one docker stage', async () => {
    const [sql, values] = await sqlFor({ name: 'axios', stage: 'run' })

    expect(sql).toContain('WHERE d.name = $1 AND e.stage = $2')
    expect(values).toEqual(['axios', 'run'])
  })

  test('excludeStage filters out one docker stage', async () => {
    const [sql, values] = await sqlFor({ name: 'axios', excludeStage: 'run' })

    expect(sql).toContain('WHERE d.name = $1 AND e.stage <> $2')
    expect(values).toEqual(['axios', 'run'])
  })
})
