import styles from "./Header.module.scss";
import { pageSettings } from "@data/static.jsx";
import { useLocation, useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const segment = location.pathname.split("/").filter(Boolean)[0] || "main";
    const pageName = pageSettings.has(segment) ? segment : "";

    return (
        <div className={styles.header_box}>
            <div
                className={styles.portfolio_title}
                onClick={() => navigate("/")}
                style={{ cursor: "pointer" }}
            >
                ProGiple's portfolio
            </div>
            <nav className={styles.navigator_box}>
                {[...pageSettings.entries()].map(([key, value]) => {
                    const IconComponent = value.icon;
                    const targetPath = key === "main" ? "/" : `/${key}`;
                    return <div
                        key={key}
                        onClick={() => navigate(targetPath)}
                        className={`${styles.navigator_button} ${key === pageName ? styles.selected : ''}`}>
                            {IconComponent && <IconComponent size={20} className={styles.nav_icon} />}
                            <span>{value.display}</span>
                        </div>
                })}
            </nav>
        </div>
    )
}
