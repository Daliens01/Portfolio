import React from "react";
import { useLocation } from "react-router-dom"
const Nav = () => {
    const [isAtBottom, setIsAtBottom] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight;
            const totalHeight = document.documentElement.scrollHeight;
            // Margen de 20px por redondeos o rebotes de scroll
            setIsAtBottom(scrollPosition >= totalHeight - 300);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const textColorClass = isAtBottom ? "text-white" : "text-gray-700";
    const location = useLocation().pathname;
    return (
        <nav className=" justify-items-center nav py-2  sticky top-0 z-50 transition-colors duration-300">
            {location == "/" ?
                <ul className={`grid grid-flow-col font-bold transition-colors duration-300 ${textColorClass}`} >
                    <li className="  p-1.5 mx-5  ">
                        {location == "/" ? <a href={"/#carousell"} >Home</a> : null}
                    </li>
                    <li className="  p-1.5 mx-5 ">
                        {location == "/" ? <a href={"/#projects"} >My projects</a> : null}
                    </li>
                    <li className="  p-1.5 mx-5  ">
                        {location == "/" ? <a href="/#about" >About Me</a> : null}
                    </li>
                </ul>
                :
                <ul className={`grid grid-flow-col font-bold transition-colors duration-300 ${textColorClass}`}>
                    <li className="  p-1.5 mx-5  ">
                        <a href="/"> Home</a>
                    </li>
                </ul>
            }
        </nav>
    )
}

export default Nav