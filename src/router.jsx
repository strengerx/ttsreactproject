import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Categories from "./pages/Categories";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true, element: <Home />
            },
            {
                path: "shop",
                children: [
                    {
                        index: true,
                        element: <Shop />
                    },
                    {
                        path: ":id",
                        element: <Product />
                    }
                ]
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "categories",
                element: <Categories />
            }
        ]
    },
    {
        path: "*",
        element: <NotFound />
    }

])

export default router