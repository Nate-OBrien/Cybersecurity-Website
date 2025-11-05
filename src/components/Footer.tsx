import Container from "./Container.tsx";

export default function Footer() {
    return(
        <footer className={`relative pt-15 rounded-t-3xl bg-platinum w-full}`}>
            <Container className="pb-8 w-full">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    {/* Logo and title */}
                    <div className="flex items-center gap-3 mb-4 md:mb-0">
                        <img src="/cyber_logo.png" alt="Logo" className="w-10 h-10 mb-4 md:mb-0"/>
                        <span className="text-lg font-semibold text-heading-1 ">Cybersecurity Website</span>
                    </div>
                </div>
                {/* Copyright and disclaimer */}
                <p className="pt-6 text-heading-2 text-left font-medium">&copy; Nathan O'Brien, 2025.</p>
                <p className="pt-1 text-heading-2 text-left ont-medium">
                    All content is sourced from the Cyber.Org Slideshows. Logo sourced from Shutterstock. AI used for password strength function, and styling troubleshooting.
                </p>
            </Container>
        </footer>
    );
}