import {useEffect, useRef, useState} from "react";
import nav_arrow_img from "/dropdown_arrow.svg";

export default function Dropdown({options, styles, callback, defaultSelected = undefined}) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(() => defaultSelected ? defaultSelected : options[0]);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className={styles.dropdown} ref={dropdownRef}>
            <div className={`${styles.trigger} ${isOpen ? styles.active : ''}`} onClick={() => setIsOpen(!isOpen)}>
                <span>{selected}</span>
                <img src={nav_arrow_img} className={styles.arrow} alt="arrow" />
            </div>

            <ul className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
                {options.map((option) => (
                    <li
                        key={option}
                        className={styles.item}
                        onClick={() => {
                            setSelected(option);
                            callback(option);
                            setIsOpen(false);
                        }}
                    >
                        {option}
                    </li>
                ))}
            </ul>
        </div>
    )
}