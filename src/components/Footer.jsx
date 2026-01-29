const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black/85 text-white py-5 shadow-sm">
            <div className="text-center px-4">
                <p className="text-xs sm:text-sm text-white font-medium">
                    JERRY TANZANIA TOURS {currentYear}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
