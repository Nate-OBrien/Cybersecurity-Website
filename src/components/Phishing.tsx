export default function Phishing() {
    return (
        <section className="relative mt-24 lg:mt-26 w-full px-5 sm:px-8 md:px-14 lg:px-5" id="passwords">
            <div className="flex flex-col w-full">
                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Phishing
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        The easiest way for hackers to gain access to your accounts is through phishing attacks.
                    </p>
                    <p className="text-lg">Phishing attacks often come in the form of fake emails, phone calls, websites, and more that appear to be from legitimate sources.</p>
                </div>
                <div className="flex flex-col sm:flex-row mt-2 gap-4 sm:gap-6 w-full max-w-none">
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-heading-2 w-max relative font-semibold md:text-xl">1. Receival</h2>
                            <p className="text-lg">
                                An email with a link or attachment is sent to the target, often appearing to be from a trusted source.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-heading-2 w-max relative font-semibold md:text-xl">2. Trust</h2>
                            <p className="text-lg">
                                The goal is to trick the target into clicking the link or opening the attachment by creating a sense of urgency or importance.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h1 className="text-heading-2 w-max relative font-semibold md:text-xl">3. Scam</h1>
                            <p className="text-lg">
                                The user will be prompted to enter sensitive information, such as login credentials or financial information, on a fake website that looks legitimate.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-row justify-center mt-18 gap-4 sm:gap-6 w-full max-w-none">
                    <div className="w-1/2 mr-4">
                        <h1 className="font-bold text-2xl text-yale">Spotting Phishing Emails</h1>
                        <p className="text-base mt-2">Phishing emails tend to have a few key characteristics to make it easier to identify them:</p>
                        <p className="text-base mt-2">They often contain <strong>misspellings</strong>, the <strong>sender and email address's</strong> don't match, or the attached URL <strong>does not match the text when hovered over</strong>.</p>
                        <h1 className="font-bold text-2xl text-yale mt-8">Phishing Vs. Spam</h1>
                        <p className="text-base mt-2">While they both can be annoying, there are a few key differences between phishing and spam emails:</p>
                        <p className="text-base mt-2">Phishing emails are malicious attempts, using urgency, designed to steal sensitive information, while spam emails are typically just unsolicited advertisements sent to a wide range of people.</p>
                    </div>
                    <div className="w-1/2 flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]">
                        <h1 className="text-xl font-semibold text-yale">Four Specializations of Phishing</h1>
                        <ul className="list-disc list-inside mt-4">
                            <li className="mt-4 text-lg">
                                <span className="font-bold text-yale">Spear-Phishing:</span> A scam targeting a specific individual or organization, often using personal information to make the email appear more legitimate.
                            </li>
                            <li className="mt-4 text-lg">
                                <span className="font-bold text-yale">Whaling:</span> A scam targeting high-profile individuals, such as executives or important figures within an organization.
                            </li>
                            <li className="mt-4 text-lg">
                                <span className="font-bold text-yale">Vishing:</span> A phishing scam conducted via voice calls.
                            </li>
                            <li className="mt-4 text-lg">
                                <span className="font-bold text-yale">Smishing:</span> A phishing scam conducted via SMS or text messages.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}