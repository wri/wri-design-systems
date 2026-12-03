import { TableColumn } from './types'
import {
  calculateStickyOffsets,
  CHECKBOX_COLUMN_KEY,
  createColumnsByKey,
  getCellProps,
  getColumnWidthProps,
  getLastStickyColumnKey,
  getSortedDisplayData,
  getStickyColumnKeys,
  getStickyProps,
  isRowSelected,
  keepSelectedRowsInCurrentData,
  toggleSelectedRow,
} from './utils'

const column = (
  key: string,
  extra: Partial<TableColumn> = {},
): TableColumn => ({ key, label: key, ...extra })

const row = (value: any) => ({ value })

const cell = (offsetWidth: number) =>
  ({ offsetWidth }) as unknown as HTMLTableCellElement

describe('Table utils', () => {
  describe('createColumnsByKey', () => {
    it('indexes columns by key', () => {
      const columns = [column('name'), column('age')]

      expect(createColumnsByKey(columns)).toEqual({
        name: columns[0],
        age: columns[1],
      })
    })

    it('lets later columns override earlier ones with the same key', () => {
      const result = createColumnsByKey([
        column('name', { label: 'first' }),
        column('name', { label: 'second' }),
      ])

      expect(result.name.label).toBe('second')
    })
  })

  describe('getStickyColumnKeys', () => {
    it('returns the keys of sticky columns in order', () => {
      const columns = [
        column('a'),
        column('b', { sticky: true }),
        column('c'),
        column('d', { sticky: true }),
      ]

      expect(getStickyColumnKeys(columns)).toEqual(['b', 'd'])
    })

    it('returns an empty array when no column is sticky', () => {
      expect(getStickyColumnKeys([column('a'), column('b')])).toEqual([])
    })
  })

  describe('getLastStickyColumnKey', () => {
    it('returns the last sticky column key', () => {
      expect(getLastStickyColumnKey(['a', 'b', 'c'])).toBe('c')
    })

    it('returns undefined for an empty list', () => {
      expect(getLastStickyColumnKey([])).toBeUndefined()
    })
  })

  describe('calculateStickyOffsets', () => {
    it('returns no offsets when there are no sticky columns', () => {
      const columns = [column('a'), column('b')]

      expect(
        calculateStickyOffsets(
          columns,
          { a: cell(100), b: cell(150) },
          cell(40),
        ),
      ).toEqual({})
    })

    it('offsets sticky columns after the checkbox column', () => {
      const columns = [
        column('a', { sticky: true }),
        column('b', { sticky: true }),
        column('c'),
      ]

      expect(
        calculateStickyOffsets(
          columns,
          { a: cell(100), b: cell(150), c: cell(200) },
          cell(40),
        ),
      ).toEqual({
        [CHECKBOX_COLUMN_KEY]: 0,
        a: 40,
        b: 140,
      })
    })

    it('starts sticky offsets at zero without a checkbox column', () => {
      const columns = [
        column('a', { sticky: true }),
        column('b', { sticky: true }),
      ]

      expect(
        calculateStickyOffsets(columns, { a: cell(100), b: cell(150) }),
      ).toEqual({ a: 0, b: 100 })
    })

    it('treats missing header cells as zero width', () => {
      const columns = [
        column('a', { sticky: true }),
        column('b', { sticky: true }),
      ]

      expect(calculateStickyOffsets(columns, {})).toEqual({ a: 0, b: 0 })
    })
  })

  describe('getColumnWidthProps', () => {
    it('returns width and minWidth for a column with a width', () => {
      const columnsByKey = createColumnsByKey([column('a', { width: '12rem' })])

      expect(getColumnWidthProps(columnsByKey, 'a')).toEqual({
        width: '12rem',
        minWidth: '12rem',
      })
    })

    it('returns an empty object for unknown columns and columns without width', () => {
      const columnsByKey = createColumnsByKey([column('a')])

      expect(getColumnWidthProps(columnsByKey, 'a')).toEqual({})
      expect(getColumnWidthProps(columnsByKey, 'unknown')).toEqual({})
    })
  })

  describe('getStickyProps', () => {
    it('marks sticky cells with their offset', () => {
      expect(getStickyProps({ a: 40 }, 'a', 'a')).toEqual({
        'data-sticky': 'start',
        'data-sticky-last': 'true',
        left: '40px',
      })
    })

    it('only marks the last sticky column as such', () => {
      expect(getStickyProps({ a: 40, b: 60 }, 'a', 'b')).toEqual({
        'data-sticky': 'start',
        'data-sticky-last': undefined,
        left: '40px',
      })
    })

    it('returns an empty object for non-sticky columns', () => {
      expect(getStickyProps({ a: 40 }, 'b')).toEqual({})
    })
  })

  describe('getCellProps', () => {
    it('merges width and sticky props', () => {
      const columnsByKey = createColumnsByKey([
        column('a', { width: '12rem', sticky: true }),
      ])

      expect(getCellProps(columnsByKey, { a: 0 }, 'a', 'a')).toEqual({
        width: '12rem',
        minWidth: '12rem',
        'data-sticky': 'start',
        'data-sticky-last': 'true',
        left: '0px',
      })
    })

    it('returns an empty object for plain columns', () => {
      const columnsByKey = createColumnsByKey([column('a')])

      expect(getCellProps(columnsByKey, {}, 'a')).toEqual({})
    })
  })

  describe('keepSelectedRowsInCurrentData', () => {
    const data = [{ id: 1 }, { id: 2 }, { id: 3 }]

    it('returns the original array when every selected row is still present', () => {
      const selected = [data[0], data[2]]

      expect(keepSelectedRowsInCurrentData(selected, data)).toBe(selected)
    })

    it('filters selected rows that are no longer in the data', () => {
      const selected = [{ id: 1 }, { id: 99 }]

      expect(keepSelectedRowsInCurrentData(selected, data)).toEqual([{ id: 1 }])
    })

    it('returns an empty array when the selection has no matching rows', () => {
      expect(keepSelectedRowsInCurrentData([{ id: 99 }], data)).toEqual([])
    })
  })

  describe('toggleSelectedRow', () => {
    const rowA = { id: 1 }
    const rowB = { id: 2 }

    it('adds a row when checked', () => {
      const selection = [rowA]
      const expected = [rowA, rowB]

      expect(toggleSelectedRow(selection, rowB, true)).toMatchObject(expected)
    })

    it('does not add a row twice when checked', () => {
      const selection = [rowA]

      expect(toggleSelectedRow(selection, rowA, true)).toBe(selection)
    })

    it('removes a row when unchecked', () => {
      expect(toggleSelectedRow([rowA, rowB], rowA, false)).toEqual([rowB])
    })

    it('keeps the selection when unchecked rows are not selected', () => {
      const selection = [rowA]

      expect(toggleSelectedRow(selection, rowB, false)).toEqual([rowA])
    })
  })

  describe('isRowSelected', () => {
    const rows = [{ id: 1 }]

    it('finds rows by id', () => {
      expect(isRowSelected(rows, { id: 1 })).toBe(true)
      expect(isRowSelected(rows, { id: 2 })).toBe(false)
    })
  })

  describe('getSortedDisplayData', () => {
    const sortColumn = (key: string, order: string) => ({ key, order })

    it('returns the data untouched when sorting externally', () => {
      const data = [row(2), row(1)]

      expect(getSortedDisplayData(data, sortColumn('value', 'asc'), true)).toBe(
        data,
      )
    })

    it('returns the data untouched when no sort column is active', () => {
      const data = [row(2), row(1)]

      expect(getSortedDisplayData(data, sortColumn('', 'asc'), false)).toBe(
        data,
      )
    })

    it('sorts numbers ascending and descending without mutating the source', () => {
      const data = [row(30), row(10), row(20)]

      const asc = getSortedDisplayData(data, sortColumn('value', 'asc'), false)
      const desc = getSortedDisplayData(
        data,
        sortColumn('value', 'desc'),
        false,
      )

      expect(asc.map((item) => item.value)).toEqual([10, 20, 30])
      expect(desc.map((item) => item.value)).toEqual([30, 20, 10])
      expect(data.map((item) => item.value)).toEqual([30, 10, 20])
    })

    it('sorts strings ascending and descending', () => {
      const data = [row('cherry'), row('apple'), row('banana')]

      expect(
        getSortedDisplayData(data, sortColumn('value', 'asc'), false).map(
          (item) => item.value,
        ),
      ).toEqual(['apple', 'banana', 'cherry'])
      expect(
        getSortedDisplayData(data, sortColumn('value', 'desc'), false).map(
          (item) => item.value,
        ),
      ).toEqual(['cherry', 'banana', 'apple'])
    })

    it('sorts null and undefined values last in both directions', () => {
      const data = [row(null), row(2), row(undefined), row(1)]

      expect(
        getSortedDisplayData(data, sortColumn('value', 'asc'), false).map(
          (item) => item.value,
        ),
      ).toEqual([1, 2, null, undefined])
      expect(
        getSortedDisplayData(data, sortColumn('value', 'desc'), false).map(
          (item) => item.value,
        ),
      ).toEqual([2, 1, null, undefined])
    })

    it('falls back to string comparison for mixed types', () => {
      const data = [row(10), row('2'), row(9)]

      expect(
        getSortedDisplayData(data, sortColumn('value', 'asc'), false).map(
          (item) => String(item.value),
        ),
      ).toEqual(['10', '2', '9'])
    })
  })
})
