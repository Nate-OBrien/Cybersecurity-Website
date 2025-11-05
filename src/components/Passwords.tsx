import { useState } from "react";
import Container from "./Container";
import { estimateCrackTime } from "../utils/getPasswordStrength";

export default function Passwords() {

    const [password, setPassword] = useState("");
    const strength = password ? estimateCrackTime(password) : null;

    return (
        <section className="relative mt-24 lg:mt-26 w-full px-5 sm:px-8 md:px-14 lg:px-5" id="passwords">
            <div className="flex flex-col w-full">
                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Passwords
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        A combination of <span className="text-yale font-semibold">numbers and characters</span> that secure your accounts.
                    </p>
                    <p className="text-lg">Having a bad password can lead to unauthorized access to your accounts and data breaches.</p>
                </div>
                <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
                    <div className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                                                lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
                        <h1 className="text-heading-1 text-3xl font-semibold">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                                What Hackers Know About Your Passwords
                            </span>
                        </h1>
                        <p className="mt-4 text-lg">
                            Based on common data, hackers can figure out a majority of passwords very easily. For example:
                        </p>
                        <ul className="list-disc list-inside mt-4">
                            <li className="mt-4 text-lg">
                                <strong>50%</strong> chance that there is a vowel in a password
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Capital Letters</strong> usually are at the start of a password, and are followed by vowels.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>1 and 2</strong> are the most common numbers, and are usually at the start or end of a password.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>People</strong> use their interests in passwords. Women tend to use personal names, while men use hobbies.
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col flex-1 lg:w-1/2 relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl lg:h-96 xl:h-[500px]">
                        <div className="relative h-full">
                            <img src="https://imgs.search.brave.com/flmQKeebiJQ8XxECk8vJ-iE95yd9W-wQh23V-xQ7GKU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvMzg3/MzE2NTMvc3RvY2st/cGhvdG8tcGFzc3dv/cmQtYm94LWluLWlu/dGVybmV0LWJyb3dz/ZXI"
                                alt="Password Image"
                                className="w-full h-full lg:absolute lg:inset-0 rounded-3xl object-cover max-h-96 lg:max-h-none"
                            />
                        </div>
                        <p className="mt-4 lg:mt-0 lg:absolute lg:bottom-4 lg:left-4 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-2 py-1 rounded max-w-fit">
                            <a href="https://imgs.search.brave.com/flmQKeebiJQ8XxECk8vJ-iE95yd9W-wQh23V-xQ7GKU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvMzg3/MzE2NTMvc3RvY2st/cGhvdG8tcGFzc3dv/cmQtYm94LWluLWlu/dGVybmV0LWJyb3dz/ZXI" target="_blank" rel="noopener noreferrer" className="hover:text-yale transition-colors">
                                Image Source (CLICK)
                            </a>
                        </p>
                    </div>
                </Container>
                <div className="relative flex flex-col items-center text-center lg:py-8 w-full max-w-7xl mx-auto">
                    <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl font-bold">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                            Check Password Strength
                        </span>
                    </h1>
                    <p className="mt-4 text-lg">
                        Enter a password here to see how strong it is. Don't enter any real passwords!
                    </p>

                    <div className="mt-10 w-full flex max-w-md mx-auto lg:mx-0">
                        <div className="flex sm:flex-row flex-col gap-5 w-full">
                            <form
                                onSubmit={
                                    (e) => {
                                        e.preventDefault();
                                        estimateCrackTime(password);
                                    }
                                }
                                className="py-1 pl-6 w-full pr-1 flex gap-3 items-center text-heading-3
                                                        shadow-lg shadow-box-shadow border border-box-border
                                                        bg-box-bg rounded-full ease-linear focus-within:bg-body
                                                        focus-within:border-primary"
                            >
                                <input
                                    type="text"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full py-3 outline-none bg-transparent" />
                            </form>
                        </div>
                    </div>
                    <div className="w-full border-box-bg mt-6 text-lg">
                        {strength && (
                            <p>
                                Estimated crack time: {strength}
                            </p>
                        )}
                    </div>
                </div>
                <Container className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-12">
                    <div className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                                                lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
                        <h1 className="text-heading-1 text-3xl font-semibold">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yale to-fern">
                                How Hackers Crack Your Passwords
                            </span>
                        </h1>
                        <p className="mt-4 text-lg">
                            Here are some ways a hacker can figure out your password:
                        </p>
                        <ul className="list-disc list-inside mt-4">
                            <li className="mt-4 text-lg">
                                <strong>Dictionary Attack:</strong> Either the hacker, or a program, will guess many common words or phrases until they find the right one.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Hybrid Attack:</strong> A combination of dictionary and brute force attacks. The hacker will try common words with added numbers or symbols.
                            </li>
                            <li className="mt-4 text-lg">
                                <strong>Password Spraying:</strong> This involves trying a few common passwords against many accounts.
                            </li>
                        </ul>
                    </div>
                    <div className="flex flex-col flex-1 lg:w-1/2 relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl lg:h-96 xl:h-[500px]">
                        <div className="relative h-full">
                            <img src="https://imgs.search.brave.com/8sEd_REgJ4xGUntuxT3qu5QmDjh1MDFaz8PrgbZEOmY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvaGFj/a2VyLXBpY3R1cmVz/LTQweHphajJsYWdt/cTZ0cHkuanBn" alt="Hacker Image"
                                className="w-full h-full lg:absolute lg:inset-0 rounded-3xl object-cover max-h-96 lg:max-h-none"
                            />
                        </div>
                        <p className="mt-4 lg:mt-0 lg:absolute lg:bottom-4 lg:left-4 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-2 py-1 rounded max-w-fit">
                            <a href="https://imgs.search.brave.com/8sEd_REgJ4xGUntuxT3qu5QmDjh1MDFaz8PrgbZEOmY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvaGFj/a2VyLXBpY3R1cmVz/LTQweHphajJsYWdt/cTZ0cHkuanBn" target="_blank" rel="noopener noreferrer" className="hover:text-yale transition-colors">
                                Image Source (CLICK)
                            </a>
                        </p>
                    </div>
                </Container>
            </div>
        </section>
    );
}