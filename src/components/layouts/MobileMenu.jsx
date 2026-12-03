
import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { motion } from "motion/react";

import { NAVIGATIONS } from "../../data/navigations";

const MobileMenu = ({ close }) => {
    const panelRef = useRef(null);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        const previousFocus = document.activeElement;

        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                close();
            }

            if (event.key === "Tab" && panelRef.current) {
                const focusable = Array.from(
                    panelRef.current.querySelectorAll(
                        'a[href], button:not([disabled])'
                    )
                );

                if (!focusable.length) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            previousFocus?.focus?.();
        };
    }, [close]);

    return (
        <motion.div
            className="fixed inset-0 z-50 md:hidden"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60"
                onClick={close}
                aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
                ref={panelRef}
                id="mobile-navigation"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                className="absolute inset-y-0 left-0 flex w-[min(80vw,320px)] flex-col bg-white shadow-xl"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{
                    type: "tween",
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                {/* Drawer header */}
                <div className="flex h-16 items-center justify-between border-b border-gray-200 px-5">
                    <span className="text-lg font-bold">
                        ShopVerse
                    </span>

                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={close}
                        aria-label="Close navigation menu"
                        className="p-2"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation links */}
                <nav
                    aria-label="Mobile navigation links"
                    className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
                >
                    {NAVIGATIONS.map((navigation) => (
                        <NavLink
                            key={navigation.id}
                            to={navigation.path}
                            end
                            onClick={close}
                            className={({ isActive }) =>
                                `rounded-md px-4 py-3 text-sm font-medium transition-colors ${isActive
                                    ? "bg-purple-100 text-purple-800"
                                    : "text-gray-700 hover:bg-gray-100"
                                }`
                            }
                        >
                            {navigation.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Drawer footer */}
                <div className="border-t border-gray-200 p-5 bg-purple-950 text-center">
                    <p className="text-xs text-purple-100">
                        © {new Date().getFullYear()} ShopVerse. All rights reserved.
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default MobileMenu;