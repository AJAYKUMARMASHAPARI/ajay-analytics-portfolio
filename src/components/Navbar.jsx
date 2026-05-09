export default function Navbar() {
    return (
        <nav className="border-b border-neutral-800 sticky top-0 bg-black/70 backdrop-blur-xl z-50">
            <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">
                    AJAY
                </h1>

                <div className="flex gap-8 text-sm text-neutral-300">
                    <a href="#about" className="hover:text-white">
                        About
                    </a>
                    <a href="#experience" className="hover:text-white">
                        Experience
                    </a>

                    <a href="#projects" className="hover:text-white">
                        Projects
                    </a>

                    <a href="#contact" className="hover:text-white">
                        Contact
                    </a>
                </div>
            </div>
        </nav>
    );
}