
import { Link } from "react-router-dom";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

const NotFound = () => {
    return (
        <main className="flex h-svh flex-col items-center justify-center overflow-y-auto bg-white px-5 py-4 sm:py-6">
            <div className="mx-auto w-full max-w-3xl shrink-0 text-center">

                {/* Brand */}
                <Link
                    to="/"
                    className="mb-5 inline-flex items-center gap-2 text-lg font-bold tracking-tight text-gray-950 sm:mb-8 sm:text-xl"
                >
                    <ShoppingBag size={21} className="text-purple-600" />
                    ShopVerse.
                </Link>

                {/* Error code */}
                <h1 className="text-[clamp(5rem,20vw,12rem)] leading-none font-black tracking-[-0.08em] text-gray-950">
                    404<span className="text-purple-600">.</span>
                </h1>

                {/* Message */}
                <h2 className="mt-3 text-xl font-semibold tracking-tight text-gray-950 sm:mt-5 sm:text-3xl">
                    This page is out of stock.
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 sm:mt-4 sm:text-base">
                    The page you're looking for doesn't exist or may have
                    been moved. Let's get you back to something good.
                </p>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gray-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                    >
                        Back to homepage
                        <ArrowUpRight size={17} />
                    </Link>

                    <Link
                        to="/shop"
                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-gray-300 px-5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100"
                    >
                        Explore products
                    </Link>
                </div>

                {/* Bottom detail */}
                <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-400 sm:mt-12">
                    Error 404 — Page not found
                </p>
            </div>
        </main>
    );
};

export default NotFound;
