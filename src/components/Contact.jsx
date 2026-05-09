export default function Contact() {
    return (
        <section
            id="contact"
            className="px-8 md:px-20 py-28 bg-black"
        >
            <div className="max-w-4xl mx-auto text-center">
                <p className="uppercase tracking-[0.3em] text-sm text-neutral-400 mb-5">
                    Contact
                </p>

                <h2 className="text-6xl font-bold text-white mb-8">
                    Let’s connect.
                </h2>

                <p className="text-neutral-300 text-lg mb-10">
                    Open to opportunities in Data Analytics, Business Intelligence,
                    and Data Science.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        className="bg-white text-black px-6 py-3 rounded-2xl font-medium"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://github.com"
                        target="_blank"
                        className="border border-neutral-700 text-white px-6 py-3 rounded-2xl"
                    >
                        GitHub
                    </a>

                    <a
                        href="mailto:amashapari@hawk.illinoistech.edu"
                        className="border border-neutral-700 text-white px-6 py-3 rounded-2xl"
                    >
                        Email
                    </a>
                </div>
            </div>
        </section>
    );
}