import React, { useEffect, useState } from "react";

const TypewriterLine = ({
    tokens,
    shouldStart,
    onComplete,
    showCursor,
    speed = 35,
    className = "",
}) => {
    const [visibleCharacters, setVisibleCharacters] = useState(0);

    const fullText = tokens.map((token) => token.text).join("");

    useEffect(() => {
        if (!shouldStart) return;

        // Si la línea está vacía, avanzamos inmediatamente.
        if (fullText.length === 0) {
            onComplete();
            return;
        }

        setVisibleCharacters(0);

        let currentCharacter = 0;

        const intervalId = setInterval(() => {
            currentCharacter += 1;

            setVisibleCharacters(currentCharacter);

            if (currentCharacter >= fullText.length) {
                clearInterval(intervalId);

                setTimeout(() => {
                    onComplete();
                }, 150);
            }
        }, speed);

        return () => {
            clearInterval(intervalId);
        };
    }, [shouldStart, fullText, speed, onComplete]);

    let charactersConsumed = 0;

    return (
        <div className={`code-line ${className}`}>

            <span className="code-content">

                {tokens.map((token, tokenIndex) => {

                    const tokenStart = charactersConsumed;
                    const tokenEnd =
                        charactersConsumed + token.text.length;

                    charactersConsumed = tokenEnd;

                    const visibleEnd = Math.min(
                        visibleCharacters,
                        tokenEnd
                    );

                    const visibleLength = Math.max(
                        0,
                        visibleEnd - tokenStart
                    );

                    const visibleText =
                        token.text.slice(0, visibleLength);

                    return (
                        <span
                            key={tokenIndex}
                            className={token.className}
                        >
                            {visibleText}
                        </span>
                    );
                })}

                {showCursor && (
                    <span className="code-cursor" />
                )}

            </span>

        </div>
    );
};

export default TypewriterLine;