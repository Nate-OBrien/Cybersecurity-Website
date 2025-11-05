export default function Data() {
    return (
        <section className="relative mt-24 lg:mt-26 w-full px-5 sm:px-8 md:px-14 lg:px-5" id="data">
            <div className="flex flex-col w-full">
                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Data States
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        Knowing the state a piece of data is in allows us to apply the right tools to ensure its CIA.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row mt-2 gap-4 sm:gap-6 w-full max-w-none">
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-heading-2 w-max relative font-semibold md:text-xl">At Rest</h2>
                            <p className="text-lg">
                                <span className="text-yale font-bold"
                                >
                                    Storage
                                </span>
                                : Anything stored on a hard drive, database, file system, etc.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-heading-2 w-max relative font-semibold md:text-xl">In Transit</h2>
                            <p className="text-lg">
                                <span className="text-yale font-bold"
                                >
                                    Transmission
                                </span>
                                : Anything currently being moved from one place to another, via file sharing over LAN, or transfer on the internet.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 p-5 sm:p-6 lg:p-8 rounded-3xl border border-box-border bg-box-bg 
                    shadow-lg shadow-box-shadow relative overflow-hidden transform transition 
                    duration-300 hover:scale-[1.02]"
                    >
                        <div className="mt-4 space-y-2 relative">
                            <h2 className="text-heading-2 w-max relative font-semibold md:text-xl">In Use</h2>
                            <p className="text-lg">
                                <span className="text-yale font-bold"
                                >
                                    Processing
                                </span>
                                : When a file is in use by an application. For example, during file creation, when an application is running, or when it is put into memory.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}