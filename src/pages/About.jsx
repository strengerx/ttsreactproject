
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    PackageCheck,
    ShieldCheck,
    HeartHandshake,
    Truck,
} from "lucide-react";

import Container from "../components/ui/Container";
import { useEffect } from "react";

const VALUES = [
    {
        id: 1,
        icon: PackageCheck,
        title: "Thoughtfully Selected",
        description:
            "Discover products chosen with quality, usefulness, and everyday living in mind.",
    },
    {
        id: 2,
        icon: ShieldCheck,
        title: "Shop With Confidence",
        description:
            "We believe shopping should feel simple, transparent, and dependable.",
    },
    {
        id: 3,
        icon: HeartHandshake,
        title: "People First",
        description:
            "Great experiences begin with understanding what customers actually need.",
    },
    {
        id: 4,
        icon: Truck,
        title: "Convenience Matters",
        description:
            "From discovering products to making decisions, every step should feel effortless.",
    },
];

const About = () => {

    console.log("mounting");

    useEffect(() => {
        console.log("effect runs");

        return () => console.log("unmount");
    }, []);

    return (
        <div className="bg-white text-gray-950">

            {/* Hero */}
            <section className="border-b border-gray-200 py-16 md:py-24">
                <Container>
                    <div className="max-w-4xl">
                        <span className="mb-6 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-purple-700">
                            About ShopVerse
                        </span>

                        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
                            Better finds.
                            <br />
                            Better everyday.
                            <span className="text-purple-600"> Better you.</span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
                            ShopVerse is a modern shopping experience built
                            around discovery, simplicity, and thoughtful design.
                            We make exploring products feel effortless.
                        </p>

                        <Link
                            to="/shop"
                            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-purple-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                        >
                            Explore products
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </Container>
            </section>

            {/* Our Story */}
            <section className="py-16 md:py-24">
                <Container>
                    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-widest text-purple-700">
                                01 / Our Story
                            </span>

                            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
                                Shopping should be simple.
                            </h2>
                        </div>

                        <div className="space-y-5 text-base leading-8 text-gray-600">
                            <p>
                                We started ShopVerse with a simple idea:
                                finding great products shouldn't feel complicated.
                            </p>

                            <p>
                                In a world filled with endless choices, we want
                                to make product discovery easier, clearer,
                                and more enjoyable.
                            </p>

                            <p>
                                Our focus is on building an experience where
                                useful information, thoughtful presentation,
                                and intuitive navigation come together.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Values */}
            <section className="bg-gray-50 py-16 md:py-24">
                <Container>
                    <div className="mb-10 max-w-xl">
                        <span className="text-xs font-semibold uppercase tracking-widest text-purple-700">
                            02 / What Matters
                        </span>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
                            Built around what matters.
                        </h2>

                        <p className="mt-4 leading-7 text-gray-600">
                            The principles shaping the ShopVerse experience.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {VALUES.map(({ id, icon: Icon, title, description }) => (
                            <article
                                key={id}
                                className="border border-gray-200 bg-white p-6 transition-colors hover:border-purple-300 rounded-md"
                            >
                                <div className="mb-8 flex size-12 items-center justify-center rounded-md bg-purple-100 text-purple-700">
                                    <Icon size={23} strokeWidth={1.7} />
                                </div>

                                <h3 className="text-lg font-semibold tracking-tight">
                                    {title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {description}
                                </p>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Mission */}
            <section className="py-16 md:py-24">
                <Container>
                    <div className="grid gap-10 border-t border-gray-200 pt-12 lg:grid-cols-[1fr_2fr]">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-widest text-purple-700">
                                03 / Our Mission
                            </span>
                        </div>

                        <div>
                            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                                Make every product discovery
                                <span className="text-purple-600"> feel worthwhile.</span>
                            </h2>

                            <p className="mt-6 max-w-xl leading-8 text-gray-600">
                                Our mission is to create a shopping experience
                                that values clarity, accessibility, and
                                simplicity at every step.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* CTA */}
            <section className="bg-purple-950 py-16 text-white md:py-20">
                <Container>
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-300">
                                Discover ShopVerse
                            </p>

                            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
                                Find something worth loving.
                            </h2>
                        </div>

                        <Link
                            to="/shop"
                            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-gray-950 transition-colors hover:bg-purple-100"
                        >
                            Start exploring
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default About;
