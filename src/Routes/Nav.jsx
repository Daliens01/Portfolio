import React from "react";
import { useLocation, Link } from "react-router-dom";

const Nav = () => {
    const [isAtBottom, setIsAtBottom] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight;
            const totalHeight = document.documentElement.scrollHeight;
            setIsAtBottom(scrollPosition >= totalHeight - 300);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const textColorClass = isAtBottom ? "text-white" : "text-gray-700";
    const location = useLocation().pathname;

    return (
        <nav className="justify-items-center nav py-2 sticky top-0 z-50 transition-colors duration-300">
            {location === "/" ? (
                <ul className={`grid grid-flow-col font-bold transition-colors duration-300 ${textColorClass}`}>
                    <li className="p-1.5 mx-5">
                        <a href="#carousell" onClick={(e) => scrollToSection(e, "carousell")}>
                            Home
                        </a>
                    </li>
                    <li className="p-1.5 mx-5">
                        <a href="#projects" onClick={(e) => scrollToSection(e, "projects")}>
                            My projects
                        </a>
                    </li>
                    <li className="p-1.5 mx-5">
                        <a href="#about" onClick={(e) => scrollToSection(e, "about")}>
                            About Me
                        </a>
                    </li>
                </ul>
            ) : (
                <ul className={`grid grid-flow-col font-bold transition-colors duration-300 ${textColorClass}`}>
                    <li className="p-1.5 mx-5">
                        <Link to="/">Home</Link>
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Nav;