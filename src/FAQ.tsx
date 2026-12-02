import { useState } from "react";

import "./FAQ.css";

import packaging from "./assets/new-front.png";
import packaging_back from "./assets/new-back.png";
import mascot from "./assets/morimung-mascot.png";


const faqs = [
    {
        question: "What is Mori Mung?",
        answer:
            "A crispy twist on classic murukku made with moringa and mung beans-crafted for everyday snacking with rich flavour and wholesome goodness in every bite."
    },
    {
        question: "What ingredients are used?",
        answer:
            "Mori Mung uses carefully selected ingredients. Explore our Ingredients section to discover more about what goes into our products."
    },
    {
        question: "Is Mori Mung suitable for daily consumption?",
        answer:
            "Mori Mung is designed to be an easy addition to your daily routine. Please refer to the product packaging for specific serving and ingredient information."
    },
    {
        question: "How can I request a quotation?",
        answer:
            "Click the Mori Mung mascot below three times to reveal our contact information and get in touch with us for a quotation.",
        hasMascot: true
    }
];


function FAQ() {

    const [openFAQ, setOpenFAQ] = useState<number | null>(null);

    // mascot state
    const [clickCount, setClickCount] = useState(0);
    const [showContact, setShowContact] = useState(false);
    const [isVibrating, setIsVibrating] = useState(false);


    const handleFAQClick = (index: number) => {

        setOpenFAQ(
            openFAQ === index
                ? null
                : index
        );

    };


    const handleMascotClick = () => {

        setIsVibrating(true);

        setTimeout(() => {
            setIsVibrating(false);
        }, 300);

        setClickCount((prev) => {
            const newCount = prev + 1;
            if (newCount >= 3) {
                setShowContact(true);
            }
            return newCount;
        });

    };


    return (

        <section
            className="faq-container"
        >

            <img
                src={packaging_back}
                alt=""
                className="faq-packaging-overlay"
            />


            {/* ================================================
                BACKGROUND
            ================================================= */}

            <div className="faq-glow faq-glow-one" />

            <div className="faq-glow faq-glow-two" />


            {/* ================================================
                LEFT SIDE
            ================================================= */}

            <div className="faq-intro">

                <div className="faq-label">

                    <span className="faq-label-line" />

                    <span>
                        NEED TO KNOW?
                    </span>

                </div>


                <h1>

                    Questions,
                    <br />

                    <span>answered.</span>

                </h1>


                {/* ============================================
                    PRODUCT
                ============================================= */}

                <div className="faq-product">

                    <div className="product-circle" />

                    <img
                        src={packaging}
                        alt="Mori Mung packaging"
                    />

                </div>

            </div>


            {/* ================================================
                RIGHT SIDE
            ================================================= */}

            <div className="faq-content">


                <div className="faq-header">

                    <span>
                        FAQ
                    </span>

                    <p>
                        Find quick answers to
                        common questions.
                    </p>

                </div>


                <div className="faq-list">

                    {faqs.map((faq, index) => {

                        const isOpen =
                            openFAQ === index;


                        return (

                            <div
                                key={faq.question}
                                className={`faq-item ${
                                    isOpen
                                        ? "faq-open"
                                        : ""
                                }`}
                            >


                                <button
                                    className="faq-question"
                                    aria-expanded={isOpen}
                                    onClick={() =>
                                        handleFAQClick(index)
                                    }
                                >

                                    <div className="faq-question-left">

                                        <span className="faq-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="faq-question-text">
                                            {faq.question}
                                        </span>

                                    </div>


                                    <span className="faq-icon">

                                        <span />

                                        <span />

                                    </span>

                                </button>


                                {isOpen && (
                                    <div className="faq-answer">

                                        <div className="faq-answer-inner">

                                            <p className="faq-answer-text">
                                                {faq.answer}
                                            </p>

                                            {faq.hasMascot && (
                                                <div className="faq-mascot-section">

                                                    {!showContact && (
                                                        <div className="mascot-hint" key={clickCount}>

                                                            {clickCount === 0 && (
                                                                <p>
                                                                    Something interesting is
                                                                    hiding here... 👀
                                                                </p>
                                                            )}

                                                            {clickCount === 1 && (
                                                                <p>
                                                                    Hmm... try clicking again!
                                                                </p>
                                                            )}

                                                            {clickCount === 2 && (
                                                                <p>
                                                                    One more time! 👀
                                                                </p>
                                                            )}

                                                        </div>
                                                    )}

                                                    <div className="mascot-content">

                                                        {!showContact && (
                                                            <div className="mascot-float">
                                                                <button
                                                                    type="button"
                                                                    className="mascot-container"
                                                                    onClick={handleMascotClick}
                                                                    aria-label="Mori Mung mascot"
                                                                >
                                                                    <img
                                                                        src={mascot}
                                                                        alt="Mori Mung Mascot"
                                                                        className={`mascot ${
                                                                            isVibrating
                                                                                ? "is-vibrating"
                                                                                : ""
                                                                        }`}
                                                                    />
                                                                </button>
                                                            </div>
                                                        )}

                                                        {showContact && (
                                                            <div className="content-reveal">

                                                                <button
                                                                    type="button"
                                                                    className="contact-close"
                                                                    onClick={() => {
                                                                        setShowContact(false);
                                                                        setClickCount(0);
                                                                    }}
                                                                    aria-label="Close contact"
                                                                >
                                                                    ×
                                                                </button>

                                                                <span className="contact-label">
                                                                    LET'S CONNECT
                                                                </span>

                                                                <h3>
                                                                    Interested in
                                                                    <br />
                                                                    Mori Mung?
                                                                </h3>

                                                                <p>
                                                                    Want to request a quotation
                                                                    or share your experience
                                                                    with us?
                                                                </p>

                                                                <div className="contact-buttons">

                                                                    <a
                                                                        href="tel:+60123456789"
                                                                        className="contact-btn"
                                                                    >
                                                                        <span>
                                                                            REQUEST A QUOTATION
                                                                        </span>

                                                                        <b>↗</b>
                                                                    </a>

                                                                    <a
                                                                        href="mailto:hello@morimung.com"
                                                                        className="contact-btn"
                                                                    >
                                                                        <span>
                                                                            SHARE YOUR TESTIMONY
                                                                        </span>

                                                                        <b>↗</b>
                                                                    </a>

                                                                </div>

                                                            </div>
                                                        )}

                                                    </div>

                                                </div>
                                            )}

                                        </div>

                                    </div>
                                )}


                            </div>

                        );

                    })}

                </div>


                <div className="faq-footer">

                    <span>
                        STILL HAVE QUESTIONS?
                    </span>

                    <span className="faq-footer-line" />

                    <span>
                        GET IN TOUCH
                    </span>

                </div>


            </div>

        </section>

    );
}


export default FAQ;