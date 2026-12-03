
import { Link, NavLink } from "react-router-dom";
import { Menu, Search } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useEffect } from "react";

import { NAVIGATIONS } from "../../data/navigations";
import Container from "../ui/Container";
import MobileMenu from "./MobileMenu";
import useToggle from "../../hooks/useToggle";

const Header = () => {
    const menu = useToggle(false);

    useEffect(() => {
        if (!menu.isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [menu.isOpen]);

    return (
        <header className="relative z-50 w-full border-b border-gray-200 bg-white">
            <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4">

                {/* Mobile menu trigger */}
                <div className="flex items-center md:hidden">
                    <button
                        type="button"
                        onClick={menu.open}
                        aria-label="Open navigation menu"
                        aria-expanded={menu.isOpen}
                        aria-controls="mobile-navigation"
                        className="p-2"
                    >
                        <Menu size={22} />
                    </button>
                </div>

                {/* Desktop navigation */}
                <nav
                    aria-label="Desktop navigation"
                    className="hidden items-center gap-6 md:flex"
                >
                    {NAVIGATIONS.map((navigation) => (
                        <NavLink
                            key={navigation.id}
                            to={navigation.path}
                            end
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors ${isActive
                                    ? "text-purple-700"
                                    : "text-gray-700 hover:text-purple-700"
                                }`
                            }
                        >
                            {navigation.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logo */}
                <Link
                    to="/"
                    className="whitespace-nowrap text-xl font-bold tracking-tight"
                >
                    ShopVerse
                </Link>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3">
                    <Link
                        to="/shop#product-search"
                        aria-label="Search products"
                        className="p-2"
                    >
                        <Search size={21} />
                    </Link>
                </div>
            </Container>

            {/* Mobile navigation */}
            <AnimatePresence>
                {menu.isOpen && (
                    <MobileMenu close={menu.close} />
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
