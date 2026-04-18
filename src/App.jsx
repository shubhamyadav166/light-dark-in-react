import { useContext, useEffect } from "react"

import { Context } from "./components/ThemeChanger"


function App() {
  const { isdark, setIsdark } = useContext(Context)

  useEffect(() => {
    console.log(isdark);
    if (isdark == "dark") {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [isdark])


  return (
    <div >
      <div className="dark:bg-zinc-900 bg-amber-100 dark:text-white text-black ">
        <div>
          <select name="" id="" className="bg-blue-400 fixed bottom-10 m-5 p-2 "
            onChange={(e) => setIsdark(e.target.value)} >
            <option>Theme</option>
            <option value="light">light</option>
            <option value="dark">dark</option>
          </select>
        </div>
        <div>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus tempora aperiam tempore possimus in quia fugit molestias neque, sed facilis ex voluptates libero magnam accusantium numquam animi doloribus voluptate enim.</div>
      </div>
    </div>
  )
}

export default App
