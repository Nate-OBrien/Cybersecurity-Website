import Container from "./Container";

export default function Social() {
    return (
        <section className="relative mt-24 lg:mt-26 w-full px-5 sm:px-8 md:px-14 lg:px-5" id="social">
            <div className="flex flex-col w-full">
                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Social Engineering
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        How humans can be the easiest target for hackers to exploit.
                    </p>
                    <p className="text-lg">Social Engineering is meant to trick a person into giving information or access to untrusted users.</p>
                </div>
                <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
                    <div className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                                                                lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
                        <h1 className="text-heading-1 text-3xl font-semibold">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                                Different Social Engineering Attacks
                            </span>
                        </h1>
                        <ul className="list-disc list-inside mt-4">
                            <li className="mt-4 text-lg">
                                <strong>Baiting:</strong> Offering a prize for doing something.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Shoulder Surfing:</strong> Looking over someone's shoulder while they are entering sensitive information.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Piggybacking:</strong> Somebody gets you to hold the door for them so they can enter a restricted area.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Written Info:</strong> Somebody has a sticky note on their monitor with their password written on it.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Dumpster Diving:</strong> Somebody can look through your trash to find sensitive information.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Pretexting (Emergency):</strong> Using a sense of urgency to get information easier.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Pretexting (Authority):</strong> Pretending to be someone in a position of authority to gain information.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Scareware:</strong> Software that tricks users into thinking their computer is infected with malware.
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col flex-1 lg:w-1/2 relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl lg:h-96 xl:h-[500px]">
                        <div className="relative h-full">
                            <img src="https://images.squarespace-cdn.com/content/v1/51533cfce4b0e8635a163f97/ba3e47b9-12d6-4fce-8e7a-d1a36441cc62/GettyImages-1291542410.jpg"
                                alt="Password Image"
                                className="w-full h-full lg:absolute lg:inset-0 rounded-3xl object-cover max-h-96 lg:max-h-none"
                            />
                        </div>
                        <p className="mt-4 lg:mt-0 lg:absolute lg:bottom-4 lg:left-4 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-2 py-1 rounded max-w-fit">
                            <a href="https://images.squarespace-cdn.com/content/v1/51533cfce4b0e8635a163f97/ba3e47b9-12d6-4fce-8e7a-d1a36441cc62/GettyImages-1291542410.jpg" target="_blank" rel="noopener noreferrer" className="hover:text-yale transition-colors">
                                Image Source (CLICK)
                            </a>
                        </p>
                    </div>
                </Container>

                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            How to Protect Against Social Engineering
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        Following these best practices can help protect against social engineering attacks.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row mt-2 gap-4 sm:gap-6 w-full max-w-none">
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="w-max relative font-semibold md:text-xl text-yale">Baiting</h2>
                            <p className="text-lg">
                                Make sure to verify the source before accepting any offers or prizes.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-yale w-max relative font-semibold md:text-xl">Shoulder Surfing</h2>
                            <p className="text-lg">
                                Be aware of your surroundings and use privacy screens when entering sensitive information.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h1 className="text-yale w-max relative font-semibold md:text-xl">Piggybacking</h1>
                            <p className="text-lg">
                                Use security guards, turnstiles, or gates to prevent unauthorized access.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h1 className="text-yale w-max relative font-semibold md:text-xl">Written Info</h1>
                            <p className="text-lg">
                                Don't write down passwords or sensitive information where others can see them.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row mt-6 gap-4 sm:gap-6 w-full max-w-none">
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-yale w-max relative font-semibold md:text-xl">Dumpster Diving</h2>
                            <p className="text-lg">
                                Make sure to shred or securely dispose of sensitive documents.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-yale w-max relative font-semibold md:text-xl">Pretexting (Emergency)</h2>
                            <p className="text-lg">
                                Make sure to verify the identity of anyone requesting sensitive information, even in emergency situations.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h1 className="text-yale w-max relative font-semibold md:text-xl">Pretexting (Authority)</h1>
                            <p className="text-lg">
                                Be cautious of unsolicited requests for sensitive information, even if they appear to come from authority figures.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.1]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h1 className="text-yale w-max relative font-semibold md:text-xl">Scareware</h1>
                            <p className="text-lg">
                                Use antivirus software and keep it updated to protect against scareware.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}