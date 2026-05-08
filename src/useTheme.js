import React from 'react'
import { ThemeContext } from './ThemeContextContext'

const useTheme = () => {
    const theme = React.useContext(ThemeContext)
    return theme
}

export default useTheme