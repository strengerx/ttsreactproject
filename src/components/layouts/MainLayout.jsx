import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const MainLayout = () => {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main
                id="main-content"
                className="flex-1 bg-green-100"
            >
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;
