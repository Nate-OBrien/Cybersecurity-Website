import Container from "./Container";

export default function Hero() {

    return (
        <section className="relative mt-18 lg:mt-20">
            <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
                {/* Glow for hero */}
                <div className="absolute w-full lg:w-1/2 inset-y-0 lg:right-0">
                    <span className="absolute -left-6 md:left-4 top-24 lg:top-28 w-24 h-24 rotate-90 
                                    skew-x-12 rounded-3xl bg-gradient-to-r from-yale to-gr-green
                                    blur-xl opacity-60 lg:opacity-95 lg:block hidden"
                    ></span>
                    <span className="absolute right-4 bottom-12 w-24 h-24 rounded-3xl bg-primary blur-xl opacity-80"></span>
                </div>

                <div className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                                lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2"
                >
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        How to
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-gr-green ml-2 sm:ml-3 md:ml-4">
                            stay aware.
                        </span>
                    </h1>
                    <h1 className="mt-8 text-3xl font-bold">
                        Cybersecurity is important because it helps protect sensitive information from unauthorized access and cyber threats.
                    </h1>
                </div>

                <div className="flex flex-col flex-1 lg:w-1/2 relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl lg:h-96 xl:h-[500px]">
                    <div className="relative h-full">
                        <img src="https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg"
                            alt="Hero Image"
                            width={2350}
                            height={2359}
                            className="w-full h-full lg:absolute lg:inset-0 rounded-3xl object-cover max-h-96 lg:max-h-none"
                        />
                    </div>
                    <p className="mt-4 lg:mt-0 lg:absolute lg:bottom-4 lg:left-4 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-2 py-1 rounded max-w-fit">
                        <a href="https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg" target="_blank" rel="noopener noreferrer" className="hover:text-yale transition-colors">
                            Image Source (CLICK)
                        </a>
                    </p>
                </div>
            </Container>
        </section>
    );
}