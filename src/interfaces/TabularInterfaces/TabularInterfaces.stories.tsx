// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import type { Meta, StoryObj } from '@storybook/react'

import {
  Table,
  TableRow,
  TableCell,
  Checkbox,
  Search,
  TabBar,
  Button,
  Tag,
  Breadcrumb,
  MultiActionButton,
} from '../../components'
import { AiIcon, ColumnsIcon, FilterIcon, SideBarIcon } from '../shared/icons'
import {
  PlaceholderIcon,
  MenuDotsIcon,
  CheckIcon,
  UserIcon,
  ShareIcon,
} from '../../components/icons'

const columns = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
  },
  {
    key: 'email',
    label: 'Email',
    sortable: true,
  },
  {
    key: 'age',
    label: 'Age',
    sortable: true,
  },
]

type RowData = {
  id: string | number
  name: string
  email: string
  age: number
}

const data: Record<string, string | number>[] = Array(100)
  .fill(0)
  .map((_, i) => ({
    id: i,
    name: `Item ${i + 1}`,
    email: `user${i + 1}@example.com`,
    age: i,
  }))

const TabularInterfaces = () => {
  const totalItems = 100
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedRows, setSelectedRows] = useState<RowData[]>([])
  const [filterText, setFilterText] = useState('')

  const [sortColumn, setSortColumn] = useState<{ key: string; order: string }>({
    key: '',
    order: '',
  })

  const startRange = (currentPage - 1) * pageSize

  let fullData = [
    ...data.filter(
      (item) =>
        item.name.toString().toLowerCase().includes(filterText.toLowerCase()) ||
        item.email.toString().toLowerCase().includes(filterText.toLowerCase()),
    ),
  ]

  if (sortColumn && sortColumn.key !== '') {
    const { key, order } = sortColumn
    const isDesc = order === 'desc'

    fullData = fullData.sort((a, b) => {
      if (typeof a[key] === 'string' && typeof b[key] === 'string') {
        const newA = a[key]
        const newB = b[key]

        return isDesc ? newA.localeCompare(newB) : newB.localeCompare(newA)
      }

      const newA = a[key] as number
      const newB = b[key] as number

      return isDesc ? newA - newB : newB - newA
    })
  }

  const dataByPage = fullData.slice(
    startRange,
    startRange + pageSize,
  ) as RowData[]

  const selectableRenderRow = (rowData: RowData) => {
    const handleOnRowSelected = ({
      checked,
    }: {
      checked: boolean | string
    }) => {
      const isChecked = checked === true || checked === 'true'
      setSelectedRows((current = [] as RowData[]) => {
        if (isChecked) {
          return [...current, rowData]
        }

        return current.filter((item) => item.id !== rowData.id)
      })
    }

    return (
      <TableRow
        aria-selected={selectedRows?.some((item) => item.id === rowData.id)}
      >
        <TableCell>
          <Checkbox
            name={`checkbox-${rowData.id}`}
            onCheckedChange={handleOnRowSelected}
            checked={selectedRows?.some((item) => item.id === rowData.id)}
          />
        </TableCell>
        <TableCell>{rowData.name}</TableCell>
        <TableCell>{rowData.email}</TableCell>
        <TableCell>{rowData.age}</TableCell>
      </TableRow>
    )
  }

  const onAllItemsSelected = (checked: boolean) => {
    if (checked) {
      setSelectedRows(dataByPage)
    } else {
      setSelectedRows([])
    }
  }

  const searchOptions = data.map((col) => ({
    id: col.id.toString(),
    label: col.name.toString(),
    value: col.name.toString(),
  }))

  return (
    <div className='bg-primary-100 min-h-screen'>
      <div className='bg-neutral-100 border-b border-neutral-300 flex flex-wrap justify-between gap-4 p-4'>
        <Breadcrumb
          links={[
            {
              label: 'Page Level 1',
              link: '#',
              icon: <SideBarIcon />,
            },
            {
              label: 'Page Level 2',
              link: '#',
            },
            {
              label: '...',
              link: '#',
            },
            {
              label: 'Page Level 3',
              link: '#',
            },
          ]}
          linkRouter={RouterLink}
        />

        <div className='flex gap-2'>
          <Button
            variant='secondary'
            size='small'
            label='Ask AI'
            leftIcon={<AiIcon />}
            onClick={() => {}}
          />
          <Button
            variant='secondary'
            size='small'
            label='Manage Access (10)'
            leftIcon={<UserIcon />}
            onClick={() => {}}
          />
          <Button
            variant='secondary'
            size='small'
            label='Share'
            leftIcon={<ShareIcon />}
            onClick={() => {}}
          />
          <Button
            variant='borderless'
            size='small'
            label=''
            leftIcon={<MenuDotsIcon />}
            onClick={() => {}}
          />
        </div>
      </div>
      <div className='bg-neutral-100 border-b border-neutral-300'>
        <TabBar
          variant='transparent'
          tabs={[
            { label: 'Label 1', value: 'one', icon: <PlaceholderIcon /> },
            { label: 'Label 2', value: 'two', icon: <PlaceholderIcon /> },
            { label: 'Label 3', value: 'three', icon: <PlaceholderIcon /> },
            { label: 'Label 4', value: 'four', icon: <PlaceholderIcon /> },
            { label: 'Label 5', value: 'five', icon: <PlaceholderIcon /> },
            { label: 'Label 6', value: 'six', icon: <PlaceholderIcon /> },
            { label: 'Label 7', value: 'seven', icon: <PlaceholderIcon /> },
          ]}
        />
      </div>
      <div className='flex flex-wrap justify-between gap-4 p-4'>
        <div className='flex flex-wrap gap-2'>
          <div>
            <div className='w-80'>
              <Search
                size='small'
                options={searchOptions}
                placeholder='Search'
                displayResults='none'
                onChange={setFilterText}
              />
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant='secondary'
              size='small'
              label='Filter (2)'
              leftIcon={<FilterIcon />}
              onClick={() => {}}
            />
            <Tag
              label='Label'
              variant='success'
              icon={<CheckIcon />}
              size='small'
            />
            <Tag label='Label' variant='info-white' size='small' />
          </div>
        </div>
        <div className='flex gap-2'>
          <Button
            variant='secondary'
            size='small'
            label='Group: Label'
            onClick={() => {}}
          />
          <Button
            variant='secondary'
            size='small'
            label='Sort: Label'
            onClick={() => {}}
          />
          <div className='h-6 w-px bg-neutral-300' />
          <Button
            variant='secondary'
            size='small'
            label='Columns'
            leftIcon={<ColumnsIcon />}
            onClick={() => {}}
          />
          <div className='h-6 w-px bg-neutral-300' />
          <div>
            <MultiActionButton
              variant='secondary'
              size='small'
              mainActionLabel='Export'
              mainActionOnClick={() => {}}
              otherActions={[
                {
                  label: 'Second Action',
                  value: 'second-action',
                  onClick: () => {},
                },
              ]}
            />
          </div>
        </div>
      </div>
      <div className='flex gap-2 px-4'>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className='w-1/4 rounded border border-neutral-300 bg-neutral-100 pb-1'
          >
            <div className='flex justify-between p-2'>
              <div>
                <p className='text-xs font-normal text-neutral-700 m-0'>
                  Stat title
                </p>
                <p className='text-sm font-bold text-neutral-800 m-0'>Stat</p>
              </div>
              <div>
                <PlaceholderIcon />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className='flex flex-col gap-12.5 p-4'>
        <div className='w-full'>
          <Table
            columns={columns}
            data={dataByPage}
            renderRow={selectableRenderRow}
            onSortColumn={setSortColumn}
            onPageSizeChange={setPageSize}
            onPageChange={setCurrentPage}
            pagination={{
              totalItems,
              currentPage,
              pageSize,
              showItemCount: true,
            }}
            onAllItemsSelected={onAllItemsSelected}
            selectedRows={selectedRows}
            selectable
          />
        </div>
      </div>
    </div>
  )
}

const meta = {
  title: 'Interfaces/Tabular Interfaces',
  component: TabularInterfaces,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Data-table interface with header actions, TabBar navigation, search with filters, stat cards, and a selectable sortable paginated Table. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TabularInterfaces>

export default meta
type Story = StoryObj<typeof meta>

export const TabularInterface: Story = {
  render: () => <TabularInterfaces />,
}
