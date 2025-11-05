import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {

    return (
        <>
            <Navbar />
            
            {/* Main content area */}

            <main className="flex flex-col gap-y-20 md:gap-y-32 overflow-hidden">{children}</main>

            <Footer />
        </>
    );
}