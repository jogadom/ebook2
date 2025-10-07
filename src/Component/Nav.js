import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import { useContext } from "react";
import light from '../icons/light.svg';
import dark from '../icons/dark.svg';

function Nav (){

     const {theme,setTheme} =useContext(ThemeContext);
        console.log(theme)
    

    let myStyle ={};

    if(theme==='light'){
        myStyle ={
            background:'#6bceecff'
        }
    } else if(theme==='dark'){
        myStyle={
            background:'#9966cc'
        }
    }

    return (
        <>
        <header>
            <nav className="navbar navbar-expand-sm navbar-light " style={myStyle} 
            //onClick={()=>setTheme('dark')}
            >
                <div className="container-fluid">
                    <ul className="navbar-nav">
                    <li className="nav-item">
                        <NavLink className="nav-link active" to={"/home"}>Home</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/about"}>About</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/contactus"}>Contactus</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/Reg"}>Registration</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/Login"}>Login</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/About2"}>About2</NavLink>
                    </li>
                   { theme ==='light'?(<img src={light} onClick={ ()=>setTheme('dark')}/>):(<img src={dark} onClick={()=>setTheme('light')}/>)}
                    </ul>
                </div>
            </nav>
        </header>
        <main>
            <Outlet />            
        </main>
        </>
    )
}

export default Nav ;