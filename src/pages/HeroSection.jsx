const HeroSection = () => {
    return (
        <section className="relative h-screen max-h-screen w-full overflow-hidden">
            {/* Background Image */}
            <img
                src="/images/banner.jpeg"
                alt="Kilimanjaro"
                className="absolute inset-0 h-full w-full object-cover"
            />

             {/* Dark Overlay */}
            {/* <div className="absolute inset-0 bg-black/50"></div> */}

            {/* Logo */}
            <div className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 z-20">
                <img
                    src="/images/imaralogo.png"
                    alt="Logo-img"
                    className="w-28 sm:w-32 md:w-36 lg:w-40 mx-auto"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full items-center justify-center px-4 text-center text-white">
                <div className="max-w-3xl">
                    {/* Heading */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 uppercase">
                        Climbing Kilimanjaro
                    </h1>

                    {/* Subheading */}
                    <h2 className="text-base sm:text-lg md:text-xl lg:text-3xl mb-6 uppercase text-white/90 font-bold">
                        JUST GOT SIMPLER
                    </h2>

                    {/* <button className="inline-flex items-center justify-center rounded-xl bg-[#d87028] px-8 py-3 hover:bg-[#ef6d0f] transition cursor-pointer lg:text-xl"> */}
                    <button className="inline-flex items-center justify-center bg-[#d87028] px-[20px] py-[10px] rounded hover:bg-[#ef6d0f] transition cursor-pointer lg:text-xl">
                        ▼
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
