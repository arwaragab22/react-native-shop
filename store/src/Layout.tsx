import "./App.css";

import Header from "@/components/layout/Header";

import Footer from "./components/layout/Footer";
import { Outlet, ScrollRestoration } from "react-router";
import Breadcrump from "./components/ui/Breadcrump";

function Layout() {

    return (
        <div className="flex h-screen flex-col">
            <Header />
            <main className="flex-1">
                <Breadcrump></Breadcrump>
                <Outlet />
            </main>
            <Footer />
                  <ScrollRestoration />

        </div>
    );
}

export default Layout;
