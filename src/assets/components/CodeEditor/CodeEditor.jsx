import React, { useState } from "react";
import TypewriterLine from "./TypewriterLine";
import "./CodeEditor.css";

const codeLines = [
    [
        { text: "const", className: "keyword" },
        { text: " christian", className: "variable" },
        { text: " =", className: "operator" },
        { text: " {", className: "bracket" },
    ],

    [
        { text: "    name", className: "property" },
        { text: ": ", className: "operator" },
        { text: '"Christian Domínguez"', className: "string" },
        { text: ",", className: "punctuation" },
    ],

    [
        { text: "    role", className: "property" },
        { text: ": ", className: "operator" },
        { text: '"Frontend Developer"', className: "string" },
        { text: ",", className: "punctuation" },
    ],

    [
        { text: "    location", className: "property" },
        { text: ": ", className: "operator" },
        { text: '"Mexico"', className: "string" },
        { text: ",", className: "punctuation" },
    ],

    [
        { 
            text: "    about", 
            className: "property" 
        },

        { 
            text: ": ", 
            className: "operator" 
        },

        { 
            text: "`", 
            className: "string" 
        },
    ],

    [
        {
            text: "Soy Christian Domínguez, Ingeniero en Comunicaciones y Electrónica, Frontend Developer. Me gusta convertir ideas en experiencias web funcionales, atractivas y con personalidad. Disfruto aprender, experimentar y seguir mejorando con cada proyecto que construyo.",
            className: "string about-text",
        },
    ],

    [
        {
            text: "Mi camino en el desarrollo frontend nació de combinar mi interés por la tecnología con una parte de mí que siempre ha disfrutado lo visual y lo creativo. Me gusta aprender constantemente, experimentar con nuevas ideas y convertir conceptos en interfaces que sean claras, atractivas y agradables de utilizar.",
            className: "string about-text",
        },
    ],

    [
        {
            text: "`",
            className: "string",
        },

        {
            text: ",",
            className: "punctuation",
        },
    ],

    [
        { text: "};", className: "bracket" },
    ]
];

const CodeEditor = () => {
    const [activeLine, setActiveLine] = useState(0);
    
    return (
        <div className="code-editor">

            <div className="code-editor-header">

                <div className="window-controls">
                    <span className="window-dot dot-red"></span>
                    <span className="window-dot dot-yellow"></span>
                    <span className="window-dot dot-green"></span>
                </div>

                <span className="file-name">
                    christian.js
                </span>

            </div>

            <div className="code-editor-body">

                {codeLines.map((line, index) => (
                    <div key={index} className="code-line-wrapper">
                        <span className="line-number">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <TypewriterLine
                            tokens={line}
                            shouldStart={index === activeLine}
                            showCursor={index === activeLine}
                            onComplete={() => {
                                if (index < codeLines.length - 1) {
                                    setActiveLine(index + 1);
                                }
                            }}
                            speed={25}
                            className={
                                line.some((token) =>
                                    token.className.includes("about-text")
                                )
                                    ? "about-line"
                                    : ""
                            }
                        />
                    </div>
                ))}

            </div>

        </div>
    );
};

export default CodeEditor;