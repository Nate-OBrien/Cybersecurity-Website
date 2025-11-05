import Container from "./Container";

export default function Triad() {
    return (
        <section className="relative mt-24 lg:mt-26" id="triad">
            <Container className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-12">
                <div className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                                lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            CIA Triad
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        The CIA Triad is a widely used model in cybersecurity that represents the three core principles of information security: Confidentiality, Integrity, and Availability.
                    </p>
                    <ul className="list-disc list-inside mt-4">
                        <li className="mt-4 text-lg">
                            <strong>Confidentiality:</strong> Ensuring that data is protected, and accessed only by authorized individuals.
                        </li>
                        <li className="mt-4 text-lg">
                            <strong>Integrity:</strong> Data will stay intact, and not be modified at all.
                        </li>
                        <li className="mt-4 text-lg">
                            <strong>Availability:</strong> Data will be accessible whenever needed, and not go down.
                        </li>
                    </ul>
                </div>
                <div className="flex flex-col flex-1 lg:w-1/2 relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl lg:h-96 xl:h-[500px]">
                    <div className="relative h-full">
                        <img src="https://imgs.search.brave.com/5xKsepJ92o6a_88sb275NJFDsgmuaPZ4zTMrgVCK6FY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZjUuY29tL2NvbnRl/bnQvZGFtL2Y1LWxh/YnMtdjIvYXJ0aWNs/ZS9hcnRpY2xlcy9l/ZHUvMjAxOTA3MDlf/d2hhdF9pc190aGVf/Y2lhX3RyaWFkL2Np/YV90cmlhZC5wbmc"
                            alt="CIA Triad Diagram"
                            className="w-full h-full lg:absolute lg:inset-0 rounded-3xl object-cover max-h-96 lg:max-h-none"
                        />
                    </div>
                    <p className="mt-4 lg:mt-0 lg:absolute lg:bottom-4 lg:left-4 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-2 py-1 rounded max-w-fit">
                        <a href="https://imgs.search.brave.com/5xKsepJ92o6a_88sb275NJFDsgmuaPZ4zTMrgVCK6FY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZjUuY29tL2NvbnRl/bnQvZGFtL2Y1LWxh/YnMtdjIvYXJ0aWNs/ZS9hcnRpY2xlcy9l/ZHUvMjAxOTA3MDlf/d2hhdF9pc190aGVf/Y2lhX3RyaWFkL2Np/YV90cmlhZC5wbmc" target="_blank" rel="noopener noreferrer" className="hover:text-yale transition-colors">
                            Image Source (CLICK)
                        </a>
                    </p>
                </div>
            </Container>
        </section>
    );
}