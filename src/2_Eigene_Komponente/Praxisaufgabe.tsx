import { useState } from 'react'

interface TaskItemProps {
  title: string;
  priority?: string;
}

export default function TaskItem({ title, priority = 'Normal' }: TaskItemProps) {
  const [isDone, setIsDone] = useState(false)

  return (
    <div>
      <h2>{title}</h2>
      <p>Priority: {priority}</p>
      <button onClick={() => setIsDone((done) => !done)}>
        {isDone ? 'Undo' : 'Complete'}
      </button>
    </div>
  )
}
