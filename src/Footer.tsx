import type { MouseEvent } from "react";
import "./Footer.css";

const EXPLORE_LINKS = [
    { number: "01", label: "Home", id: "home" },
    { number: "02", label: "About", id: "about" },
    { number: "03", label: "Ingredients", id: "ingredients" },
    { number: "04", label: "FAQ", id: "faq" },
];

function Footer() {
    const handleNavClick = (
        e: MouseEvent<HTMLAnchorElement>,
        id: string
    ) => {
        const container = document.querySelector(
            ".page-container"
        ) as HTMLElement | null;

        if (!container) return;

        e.preventDefault();

        if (id === "home") {
            container.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        const section = document.getElementById(id);
        if (!section) return;

        container.scrollTo({
            top: section.offsetTop,
            behavior: "smooth",
        });
    };

    return (
        <footer className="footer-container">

            {/* ================================
                TOP
            ================================= */}

            <div className="footer-top">
                <div className="footer-label">
                    <span />
                    MORI MUNG
                    <span />
                </div>
            </div>

            {/* ================================
                MAIN FOOTER
            ================================= */}

            <div className="footer-main">

                {/* EXPLORE */}
                <div className="footer-column">
                    <span className="footer-column-label">
                        EXPLORE
                    </span>

                    <nav className="footer-nav" aria-label="Footer navigation">
                        {EXPLORE_LINKS.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                onClick={(e) => handleNavClick(e, link.id)}
                            >
                                <span>{link.number}</span>
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                {/* SOCIAL */}
                <div className="footer-column">
                    <span className="footer-column-label">
                        FOLLOW
                    </span>

                    <div className="footer-social">
                        <a href="#">
                            TikTok
                            <span>↗</span>
                        </a>
                    </div>
                </div>

                {/* CONTACT */}
                <div className="footer-column footer-contact-column">
                    <span className="footer-column-label">
                        GET IN TOUCH
                    </span>

                    <a
                        href="mailto:hello@morimung.com"
                        className="footer-email"
                    >
                        hello@morimung.com
                    </a>

                    <span className="footer-location">
                        Malaysia
                    </span>
                </div>

            </div>

            {/* ================================
                HUGE BRAND
            ================================= */}

            <div className="footer-brand-name" aria-hidden="true">
                MORI MUNG
            </div>

            {/* ================================
                BOTTOM
            ================================= */}

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Mori Mung. All rights reserved.
                </p>

                <div className="footer-bottom-right">
                    <span>NATURALLY BETTER</span>
                    <span className="footer-green-dot" />
                    <span>NATURALLY YOU</span>
                </div>
            </div>

        </footer>
    );
}

export default Footer;
