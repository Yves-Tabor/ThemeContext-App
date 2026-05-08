// import useTheme from './useTheme'
import { useContext } from 'react'
import { ThemeContext } from './ThemeContextContext'

const App = () => {
  const { theme, setTheme } = useContext(ThemeContext)
  function handleClick(){
    theme === 'dark' ? setTheme('light') : setTheme("dark")
  }
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: `${theme === 'dark' ? 'gray' : 'silver'}`, height: '100vh'}}>
      <div style={{backgroundColor: `${theme === 'dark' ? 'black' : 'white'}`, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', width: '50vw', border: '2px solid black', borderRadius: '5px'}}>
      <button
        style={{
          backgroundColor: theme === 'dark' ? 'silver' : 'black',
          color: theme === 'dark' ? 'black' : 'white',
          padding: '10px 17px',
          borderRadius: '5px', fontSize: "18px"
        }}
        onClick={handleClick}
      >
        {theme}
      </button>
      </div>
    </div>
  )
}

export default App
