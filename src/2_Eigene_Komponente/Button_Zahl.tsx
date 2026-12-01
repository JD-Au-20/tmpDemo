import { useState } from 'react'
import styles from './App.module.css'

type Buttonprops = {
  text: string
}

export default function ButtonZahl({ text }: Buttonprops) {
  const [generatedNumber, setNumber] = useState(0)

  function number() {
    setNumber(Math.floor(Math.random() * 100) + 1)
  }

  return (
    <>
      <button className={styles.stylesbutton} onClick={number}>
        {text}
      </button>
      {generatedNumber > 0 && <p>Deine Zahl: {generatedNumber}</p>}
    </>
  )
}
