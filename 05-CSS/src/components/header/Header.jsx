import React from 'react'
 import styles from './header.module.css'
const Header = () => {
  return (
    <div className={styles.head}>
        <h3>Yes group </h3>
        <button className={styles.btn}>Login</button>
    </div>
  )
}

export default Header