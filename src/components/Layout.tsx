import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
    children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800">
            <Header />
            <main className="container mx-auto px-4 py-8 flex-grow max-w-2xl">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;