import styles from "./Header.module.scss";
import {useEffect, useState} from "react";
import {getNowPageName, pageSettings} from "@data/static.jsx";
import {useNavigate} from "react-router-dom";

export default () => {
    const [pageName, setPageName] = useState("");

    useEffect(() => {
        setPageName(getNowPageName());
    }, []);

    return (
        <div className={styles.header_box}>
            <div className={styles.portfolio_title}>
                ProGiple's portfolio
            </div>
            <nav className={styles.navigator_box}>
                {[...pageSettings.entries()].map(([key, value]) => {
                    const IconComponent = value.icon;
                    return <div
                        key={key}
                        onClick={() => window.location.href = "/" + key}
                        className={`${styles.navigator_button} ${key === pageName ? styles.selected : ''}`}>
                            {IconComponent && <IconComponent size={20} className={styles.nav_icon} />}
                            <span>{value.display}</span>
                        </div>
                })}
            </nav>
        </div>
    )
}