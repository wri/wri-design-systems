jest.mock('@chakra-ui/react', () => ({
  createToaster: jest.fn(() => ({
    create: jest.fn(),
    dismiss: jest.fn(),
  })),
}))

type UtilsModule = typeof import('./utils')

let utils: UtilsModule

beforeEach(() => {
  jest.resetModules()
  // eslint-disable-next-line global-require
  utils = require('./utils')
})

const createMock = (placement: string) =>
  utils.toasters[placement].create as jest.Mock

const dismissMock = (placement: string) =>
  utils.toasters[placement].dismiss as jest.Mock

const baseProps = {
  label: 'Label',
  type: 'general' as const,
  placement: 'top' as const,
}

describe('claimToastRenderer', () => {
  it('grants ownership immediately when the renderer is free', () => {
    let claimed = false
    const release = utils.claimToastRenderer(() => {
      claimed = true
    })

    expect(claimed).toBe(true)

    release()
  })

  it('queues a claim while another instance owns the render', () => {
    let firstClaimed = false
    let secondClaimed = false

    const first = utils.claimToastRenderer(() => {
      firstClaimed = true
    })
    const second = utils.claimToastRenderer(() => {
      secondClaimed = true
    })

    expect(firstClaimed).toBe(true)
    expect(secondClaimed).toBe(false)

    first()
    second()
  })

  it('hands ownership to queued claims in FIFO order', () => {
    const claimed: number[] = []

    const first = utils.claimToastRenderer(() => claimed.push(1))
    const second = utils.claimToastRenderer(() => claimed.push(2))
    const third = utils.claimToastRenderer(() => claimed.push(3))

    first()
    expect(claimed).toEqual([1, 2])

    second()
    expect(claimed).toEqual([1, 2, 3])

    third()
    // The queue is drained, so a new claim is granted immediately again.
    let freshClaimed = false
    utils.claimToastRenderer(() => {
      freshClaimed = true
    })()
    expect(freshClaimed).toBe(true)
  })

  it('is idempotent when release is called multiple times', () => {
    let claimed = 0
    const first = utils.claimToastRenderer(() => {
      claimed += 1
    })

    first()
    first()

    // The second release must not corrupt the state: the next claim is still
    // granted immediately.
    let nextClaimed = false
    const second = utils.claimToastRenderer(() => {
      nextClaimed = true
    })

    expect(claimed).toBe(1)
    expect(nextClaimed).toBe(true)

    second()
  })

  it('cancels a queued claim before it is granted', () => {
    let ownerClaimed = false
    let queuedClaimed = false

    const owner = utils.claimToastRenderer(() => {
      ownerClaimed = true
    })
    const queued = utils.claimToastRenderer(() => {
      queuedClaimed = true
    })

    queued() // The queued instance unmounts before becoming the owner.
    owner() // The owner releases with an empty queue.

    expect(queuedClaimed).toBe(false)

    // State must be free again, so the next claim is granted immediately.
    let nextClaimed = false
    utils.claimToastRenderer(() => {
      nextClaimed = true
    })()
    expect(nextClaimed).toBe(true)
  })

  it('skips cancelled claims and grants the next queued one', () => {
    const claimed: number[] = []

    const owner = utils.claimToastRenderer(() => claimed.push(1))
    const cancelled = utils.claimToastRenderer(() => claimed.push(2))
    const next = utils.claimToastRenderer(() => claimed.push(3))

    cancelled()
    owner()

    expect(claimed).toEqual([1, 3])

    next()
  })
})

describe('showToast', () => {
  it('routes the toast to the toaster matching the placement', () => {
    utils.showToast({
      ...baseProps,
      type: 'success',
      placement: 'top-end',
    })

    expect(createMock('top-end')).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Label', type: 'success' }),
    )
    expect(createMock('top')).not.toHaveBeenCalled()
  })

  it('defaults the duration to 5000ms and honours custom durations', () => {
    utils.showToast({ ...baseProps })

    expect(createMock('top')).toHaveBeenLastCalledWith(
      expect.objectContaining({ duration: 5000 }),
    )

    utils.showToast({ ...baseProps, duration: 1000 })

    expect(createMock('top')).toHaveBeenLastCalledWith(
      expect.objectContaining({ duration: 1000 }),
    )
  })

  it('passes title, caption and meta through to the toaster', () => {
    const onClose = jest.fn()

    utils.showToast({
      ...baseProps,
      caption: 'Caption',
      closable: true,
      hideIcon: true,
      ariaLabel: 'Notification',
      onClose,
    })

    expect(createMock('top')).toHaveBeenLastCalledWith(
      expect.objectContaining({
        description: 'Caption',
        meta: expect.objectContaining({
          closable: true,
          hideIcon: true,
          ariaLabel: 'Notification',
          onClose,
        }),
      }),
    )
  })

})

describe('closeToast', () => {
  it('dismisses every toaster when called without an id', () => {
    utils.closeToast()

    Object.keys(utils.toasters).forEach((placement) => {
      expect(dismissMock(placement)).toHaveBeenCalledWith(undefined)
    })
  })

  it('dismisses every toaster with the given id', () => {
    utils.closeToast('toast-id')

    Object.keys(utils.toasters).forEach((placement) => {
      expect(dismissMock(placement)).toHaveBeenCalledWith('toast-id')
    })
  })
})
