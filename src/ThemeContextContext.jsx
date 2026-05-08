import { createContext } from 'react'
import React from 'react'
import App from "./App"

const ThemeContext = createContext()

export const ThemeContextProvider = () => {
    const [theme, setTheme] = React.useState('dark')
    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            <App/>
        </ThemeContext.Provider>
    )
}

export { ThemeContext }

