const slots = [
  { title: 'Slot', content: 'Add button or input' },
  { title: 'Slot', content: 'Add button or input' },
  { title: 'Slot', content: 'Add button or input' },
]

const Slots = () => (
  <div className='flex flex-wrap gap-2'>
    {slots.map((slot, index) => (
      <div
        // eslint-disable-next-line react/no-array-index-key
        key={`${slot.title}-${index}`}
        className='min-w-21 rounded border border-dashed border-neutral-600 bg-neutral-200 p-1'
      >
        <p className='m-0 p-0 whitespace-pre-line text-[8px] leading-4 text-neutral-800'>
          <span className='font-bold'>{slot.title}</span>
          {slot.content}
        </p>
      </div>
    ))}
  </div>
)

export default Slots
