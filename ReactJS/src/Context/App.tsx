import { ThemeContext } from "./themeContext"
import Header from "./Header"

function App(){
    return(
        <ThemeContext.Provider value="dark">
            <Header/>
        </ThemeContext.Provider>
    )
}

export default App