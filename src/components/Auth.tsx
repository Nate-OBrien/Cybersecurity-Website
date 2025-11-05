export default function Auth() {
    return (
         <section className="relative mt-24 lg:mt-26 w-full px-5 sm:px-8 md:px-14 lg:px-5" id="auth">
             <div className="flex flex-col w-full">
                 <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                     <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                             Authentication
                         </span>
                     </h1>
                     <p className="mt-4 text-lg">
                        The establishment of <span className="text-yale font-semibold">trust</span> between two parties.
                     </p>
                 </div>
                 <div className="flex flex-row justify-center mt-2 gap-4 sm:gap-6 w-full max-w-none">
                    <div className="w-1/2 mr-4">
                        <h1 className="text-xl font-semibold">What is Authentication?</h1>
                        <p className="text-base">Authentication is the process of verifying the identity of a user or system. Basically, it is proving you are who you say you are.</p>
                        <h1 className="text-xl font-semibold mt-4">Why is Authentication Important?</h1>
                        <p className="text-base">Authentication is crucial for protecting sensitive data and ensuring that users are who they claim to be. If you can't prove who you are, how can information be safely shared?</p>
                    </div>
                    <div className="w-1/2 flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]">
                        <h1 className="text-xl font-semibold text-yale">Three types of Authentication</h1>
                        <ul className="list-disc list-inside mt-4">
                            <li className="mt-4 text-lg">
                                <strong>Something you know:</strong> Passwords, PINs, or answers to security questions.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Something you have:</strong> Physical devices like smart cards, tokens, or mobile phones.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Something you are:</strong> Biometric data such as fingerprints, facial recognition, or iris scans.
                            </li>
                        </ul>
                    </div>
                 </div>
             </div>
         </section>
    );
}