import React, { createContext,useEffect, useState } from 'react'
export const Context = createContext()
function ThemeChanger({ children }) {
   const [isdark, setIsdark] = useState(localStorage.getItem("theme")||"light")

    return (
        <Context.Provider value={{ isdark,setIsdark }}>
            {children}
        </Context.Provider>
    )
}

export default ThemeChanger