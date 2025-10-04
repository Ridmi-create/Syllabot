import HeaderImg from "../assets/Header.png";

const Header = () => {
    return (
        <div>
            <section className="relative h-[80vh] flex items-center bg-gray-900">
                <img
                    src={HeaderImg}
                    alt="Hero Background"
                    className="absolute inset-0 w-full h-full object-cover"
                />


                <div className="relative z-10 text-left px-6 md:px-28 max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        Smarter Learning, <br /> Instant Feedback.
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-gray-200">
                        AI-driven IT training designed for Brandix leaders to <br />
                        learn smarter, progress faster, and excel with confidence.
                    </p>
                </div>
            </section>

        </div>
    )
}

export default Header;