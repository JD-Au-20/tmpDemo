import styles from './App.module.css'
import TaskItem from './Praxisaufgabe'

export default function App() {
  return (
    <div className={styles['card-container']}>
      <TaskItem title="Praxisaufgabe erledigen" />
    </div>
  )
}