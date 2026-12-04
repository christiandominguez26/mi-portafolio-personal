import React, { useState } from "react";
import { motion } from "framer-motion";
import './Navbar.css';
import { useEffect } from "react";

const Navbar = () => {
    const sections = [
        { label: 'Home' },
        { label: 'Sobre mí' },
        { label: 'Proyectos' },
        { label: 'Habilidades' },
        { label: 'Contacto' }
    ];

    const handleScroll = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    // Configura cuántas barritas por sección
    const BARS_PER_SECTION = 6;

    const [barWidths, setBarWidths] = useState(
        Array(sections.length).fill().map(() =>
        Array(BARS_PER_SECTION).fill(0).map(() => randomWidth())
        )
    );

    function randomWidth() {
        return Math.floor(Math.random() * 50) + 30; // entre 30px y 80px
    }

    useEffect(() => {
        const interval = setInterval(() => {
        setBarWidths(prev =>
            prev.map(sectionBars =>
            sectionBars.map(() => randomWidth())
            )
        );
        }, 200); // actualiza cada 500ms

        return () => clearInterval(interval);
    }, []);

    return(
        <>
            <nav className="navbar">
                {/* {sections.map((section, index) => (
                    <div key={index} className="navbar-section">
                        <div className="bars">
                            <span className="bar" style={{width: '48px'}}></span>
                            <span className="bar" style={{width: '68px'}}></span>
                            <span className="bar" style={{width: '78px'}}></span>
                            <span className="bar" style={{width: '28px'}}></span>
                            <span className="bar" style={{width: '38px'}}></span>
                            <span className="bar" style={{width: '58px'}}></span>
                        </div>
                        <span className="label">{section.label}</span>
                    </div>
                ))} */}
                {sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="navbar-section">
                    <div className="bars">
                        {barWidths[sectionIndex].map((width, barIndex) => (
                        <span
                            key={barIndex}
                            className="bar"
                            style={{ width: `${width}px` }}
                        ></span>
                        ))}
                    </div>
                    <span className="label">{section.label}</span>
                    </div>
                ))}
            </nav>
        </>
    );
}

export default Navbar;