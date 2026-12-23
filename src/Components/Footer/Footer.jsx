import React from "react";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="appfooter" role="contentinfo">
            <div className="footertext">
                <p className="footertop">
                    Multi-language support coming soon! More useful
                    tools/optimizers are in the works!
                </p>

                <p className="footermid">
                    If this enchantment optimizer helped you, consider
                    supporting my work or getting in touch.
                </p>

                <p className="footerbot">
                    <a
                        href="https://buymeacoffee.com/codewithbottle"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Buy Me a Coffee
                    </a>
                </p>

                <p className="footerbot">
                    <a href="mailto:codewithbottle@gmail.com">
                        codewithbottle@gmail.com
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
