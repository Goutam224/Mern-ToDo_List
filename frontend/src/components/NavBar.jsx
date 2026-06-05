import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
import { useEffect, useState } from "react";

function NavBar() {
    const navigate = useNavigate();
    const [Login,setLogin]=useState(localStorage.getItem("login"));
  
    const isLoggedIn = localStorage.getItem("login");

    const handleLogout = () => {
        localStorage.removeItem("login");
        setLogin(null);
        setTimeout(()=>{
        navigate("/login");

        },0);
    };

    useEffect(()=>{
        const handlestorage=()=>{
             setLogin(localStorage.getItem("login"));
        }

        window.addEventListener("localStorage-change",handlestorage)
        return ()=>{
            window.removeEventListener("localStorage-change",handlestorage);
        }
    },[] );

    return (
        <nav className="navbar">
            <div className="logo">Todo App</div>

            {isLoggedIn && (
                <ul className="navlinks">
                    <li>
                        <Link to="/">List</Link>
                    </li>
                    <li>
                        <Link to="/add">Add Task</Link>
                    </li>
                    <li>
                        <Link onClick={handleLogout}>Logout</Link>
                    </li>
                </ul>
            )}
        </nav>
    );
}

export default NavBar;