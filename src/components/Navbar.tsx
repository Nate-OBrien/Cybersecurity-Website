export default function Navbar() {
  return (
    <nav className="bg-platinum p-4 sticky z-50 top-0 shadow-md">
        <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center">
                <img src="/cyber_logo.png" alt="Logo" className="h-16 w-16 mr-4" />
                <h1 className="text-heading-1 font-semibold text-xl">Cybersecurity</h1>
            </div>
            <div className="hidden lg:flex flex-row items-center mr-8">
                <ul>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#triad">CIA Triad</a>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#data">Data States</a>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#auth">Auth</a>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#passwords">Passwords</a>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#phishing">Phishing</a>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#social">Social Engineering</a>
                    <a className="inline-block mx-4 text-base font-semibold hover:text-yale transition-colors duration-300 cursor-pointer" href="#threats">Threats</a>
                </ul>
            </div>
        </div>
    </nav>
  )
}