import {useEffect, useState, useRef} from "react";

export default ({
                      texts,
                      printSpeed = 100,
                      removeSpeed = 100,
                      preWaitTime = 0,
                      textClass = "typewriter",
                      cursorClass = "cursor"
                  }) => {
    const [displayText, setDisplayText] = useState(texts[0]);
    const [removeState, setRemoveState] = useState(true);
    const [nowTextIndex, setNowTextIndex] = useState(0);

    useEffect(() => {
        if (removeState) {
            if (displayText === "") {
                let nextIndex = (nowTextIndex + 1) % texts.length;
                setNowTextIndex(nextIndex);

                setRemoveState(false);
                return;
            }

            setTimeout(() => {
                setDisplayText(displayText.substr(0, displayText.length - 1));
            }, removeSpeed);
        }
        else {
            let printedChars = displayText.length;
            if (printedChars >= texts[nowTextIndex].length) {
                setTimeout(() => {
                    setRemoveState(true);
                }, preWaitTime);
                return;
            }

            setTimeout(() => {
                setDisplayText(displayText + texts[nowTextIndex].charAt(printedChars));
            }, printSpeed);
        }
    }, [texts, removeSpeed, printSpeed, nowTextIndex, removeState, displayText]);

    return (
        <div className={textClass}>
            {displayText}
            <span className={cursorClass} />
        </div>
    );
}