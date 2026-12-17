import { useEffect, useState } from "react";

export default ({
                      texts,
                      printSpeed = 100,
                      removeSpeed = 100,
                      preWaitTime = 0,
                      textClass = "typewriter",
                      cursorClass = "cursor"
                  }) => {
    const [displayText, setDisplayText] = useState(texts[0] || "");
    const [removeState, setRemoveState] = useState(true);
    const [nowTextIndex, setNowTextIndex] = useState(0);

    useEffect(() => {
        if (!texts || texts.length === 0) return;

        let timer;
        if (removeState) {
            if (displayText === "") {
                const nextIndex = (nowTextIndex + 1) % texts.length;
                setNowTextIndex(nextIndex);
                setRemoveState(false);
                return;
            }

            timer = setTimeout(() => {
                setDisplayText((prev) => prev.slice(0, -1));
            }, removeSpeed);
        }
        else {
            const targetText = texts[nowTextIndex] || "";
            if (displayText.length >= targetText.length) {
                timer = setTimeout(() => {
                    setRemoveState(true);
                }, preWaitTime);
            } else {
                timer = setTimeout(() => {
                    setDisplayText((prev) => prev + targetText.charAt(prev.length));
                }, printSpeed);
            }
        }

        return () => clearTimeout(timer);
    }, [texts, removeSpeed, printSpeed, preWaitTime, nowTextIndex, removeState, displayText]);

    return (
        <div className={textClass}>
            {displayText}
            <span className={cursorClass} />
        </div>
    );
}
