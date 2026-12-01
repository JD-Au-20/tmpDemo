import styles from './App.module.css'
import ButtonZahl from './Button_Zahl'

export default function App() {
  return (
    <div className={styles['card-container']}>
      <ButtonZahl text="Zählchen" />
    </div>
  )
}