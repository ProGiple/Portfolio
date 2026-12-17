import { useEffect } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "@pages/header/Header.jsx";
import IntroSplash from "@utils/IntroSplash.jsx";

export default function RootLayout() {
    const location = useLocation();
    const outlet = useOutlet();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [location.pathname]);

    return (
        <>
            <IntroSplash />
            <header>
                <div className="container" id="header">
                    <Header />
                </div>
            </header>
            <main className="container" id="root">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                    >
                        {outlet}
                    </motion.div>
                </AnimatePresence>
            </main>
        </>
    );
}
