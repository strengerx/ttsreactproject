
import { Link } from "react-router-dom";

import {
    FaInstagram,
    FaFacebook,
    FaGithub,
    FaXTwitter,
} from "react-icons/fa6";

import Container from "../ui/Container";
import { NAVIGATIONS } from "../../data/navigations";

const SOCIAL_LINKS = [
    {
        label: "Instagram",
        icon: FaInstagram,
        url: "https://instagram.com",
    },
    {
        label: "Facebook",
        icon: FaFacebook,
        url: "https://facebook.com",
    },
    {
        label: "GitHub",
        icon: FaGithub,
        url: "https://github.com",
    },
    {
        label: "X",
        icon: FaXTwitter,
        url: "https://x.com",
    },
];

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-gray-200 bg-gray-50 py-12 md:py-16">
            <Container>

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

                    {/* Brand */}
                    <div className="sm:col-span-2">
                        <Link
                            to="/"
                            className="text-2xl font-bold tracking-tight text-gray-950"
                        >
                            ShopVerse.
                        </Link>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-gray-600">
                            Discover quality products, explore new trends,
                            and enjoy a simple shopping experience.
                        </p>

                        {/* Social Icons */}
                        <div className="mt-6 flex items-center gap-3">
                            {SOCIAL_LINKS.map(({ label, icon: Icon, url }) => (
                                <a
                                    key={label}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex size-10 items-center justify-center rounded-md border border-gray-200 text-gray-700 transition-colors hover:border-purple-600 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gray-900">
                            Explore
                        </h2>

                        <nav
                            aria-label="Footer navigation"
                            className="flex flex-col items-start gap-3"
                        >
                            {NAVIGATIONS.map((item) => (
                                <Link
                                    key={item.id}
                                    to={item.path}
                                    className="text-sm text-gray-600 transition-colors hover:text-purple-700"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col gap-3 border-t border-gray-200 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {currentYear} ShopVerse. All rights reserved.
                    </p>

                    <p>Built with React & Tailwind CSS</p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
