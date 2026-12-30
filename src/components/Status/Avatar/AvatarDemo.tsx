import { Avatar, Tooltip } from '../..'
import DemoWrapper from '../../UI/DemoWrapper'

const AvatarDemo = () => (
  <DemoWrapper title='Avatar'>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div
        style={{
          display: 'flex',
          gap: '1.25rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <Avatar name='John Doe' src='https://bit.ly/sage-adebayo' />
        <Avatar
          name='John Doe'
          src='https://bit.ly/sage-adebayo'
          size='small'
        />
        <Avatar name='Heather Perkins' />
        <Avatar name='Heather Perkins' size='small' />
        <Tooltip content='Fenny Delphine'>
          <Avatar
            name='Fenny Delphine'
            src='https://i.pravatar.cc/150?u=fenny-delphine'
          />
        </Tooltip>
        <Tooltip content='Fenny Delphine'>
          <Avatar
            name='Fenny Delphine'
            src='https://i.pravatar.cc/150?u=fenny-delphine'
            size='small'
          />
        </Tooltip>
      </div>
    </div>
  </DemoWrapper>
)

export default AvatarDemo
