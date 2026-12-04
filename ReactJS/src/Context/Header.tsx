import { useContext } from "react";
import { ThemeContext } from "./themeContext";

function Header(){
    
    const theme = useContext(ThemeContext)
    
    return(
        <div>
            <h1>
                Tema atual: {theme}
            </h1>
        </div>
    )
}

export default Header