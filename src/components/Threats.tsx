import Container from "./Container";

export default function Threats() {
    return (
        <section className="relative mt-24 lg:mt-26 w-full px-5 sm:px-8 md:px-14 lg:px-5" id="threats">
            <div className="flex flex-col w-full">
                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Cybersecurity Threats
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        The most common ways to get hacked are with password attacks or database breaches.
                    </p>
                </div>
            </div>
            <Container className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-12">
                <div className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                                              lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
                    <h1 className="text-heading-1 text-3xl font-semibold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Password Attacks Vs. Data Breaches
                        </span>
                    </h1>
                     <div className="w-full ml-4 mt-4">
                        <h1 className="text-xl font-semibold">Data Breaches are when a company's data is leaked online, usually containing personal information.</h1>
                        <p className="text-base">Hackers then take this information for many purposes, one of which is for a password attack.</p>
                        <h1 className="text-xl font-semibold mt-4">Why should I care?</h1>
                        <p className="text-base">If your data is part of a breach, it could be used against you in various ways, including identity theft and unauthorized access to your accounts.</p>
                        <h1 className="mt-4 text-2xl font-semibold text-yale">If you want to protect yourself, here is what you should do:</h1>
                        <ul className="list-disc list-inside mt-4 text-lg">
                            <li>Use <strong>different</strong> passwords to make it harder to get hacked.</li>
                            <li><strong>Enable two-factor authentication</strong> on your accounts for an extra layer of security.</li>
                            <li><strong>Keep track of data breaches</strong> involving your accounts by checking websites such as <a className="text-yale underline hover" href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer">Have I Been Pwned</a>.</li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col flex-1 lg:w-1/2 relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl lg:h-96 xl:h-[500px]">
                    <div className="relative h-full">
                        <img src="https://www.ncsc.gov.uk/images/library/Data_breaches.png"
                            alt="Password Image"
                            className="w-full h-full lg:absolute lg:inset-0 rounded-3xl object-cover max-h-96 lg:max-h-none"
                        />
                    </div>
                    <p className="mt-4 lg:mt-0 lg:absolute lg:bottom-4 lg:left-4 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-2 py-1 rounded max-w-fit">
                        <a href="https://www.ncsc.gov.uk/images/library/Data_breaches.png" target="_blank" rel="noopener noreferrer" className="hover:text-yale transition-colors">
                            Image Source (CLICK)
                        </a>
                    </p>
                </div>
            </Container>
        </section>
    );
}