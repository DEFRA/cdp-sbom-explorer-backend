import { listDependents } from './listDependents.js'

describe('#listDependents', () => {
  const metrics = {
    counter: vi.fn(),
    timer: (_name, fn) => fn()
  }

  test('ltVersion filters dependencies below the version', async () => {
    const pg = { query: vi.fn().mockResolvedValue({ rows: [] }) }

    await listDependents(
      pg,
      { name: 'node', type: 'binary', ltVersion: 22n },
      metrics
    )

    const [sql, values] = pg.query.mock.calls[0]
    expect(sql).toContain(
      'WHERE d.name = $1 AND d.type = $2 AND d.version_num < $3'
    )
    expect(values).toEqual(['node', 'binary', 22n])
  })
})
