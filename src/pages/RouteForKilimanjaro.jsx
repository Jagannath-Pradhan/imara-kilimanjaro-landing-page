import CardOne from "../components/CardOne";

const routesData = [
    {
        image: "/images/kilimanjaro-route/northern-circuit-route.webp",
        title: "Northern Circuit Route (9 Days)",
        price: "On Request",
        highlights: "Longest, quietest, scenic",
        acclimatization: "Very Good",
        successRate: "95–98%",
    },
    {
        image: "/images/kilimanjaro-route/lemosho-route.webp",
        title: "Lemosho Route (8 Days)",
        price: "On Request",
        highlights: "Scenic, gradual, quieter",
        acclimatization: "Good",
        successRate: "90–96%",
    },
    {
        image: "/images/kilimanjaro-route/umbwe-route.webp",
        title: "Umbwe Route (7 Days)",
        price: "On Request",
        highlights: "Steep, direct, challenging",
        acclimatization: "Poor",
        successRate: "70–80%",
    },
    {
        image: "/images/kilimanjaro-route/rongai-route.webp",
        title: "Rongai Route (8 Days)",
        price: "On Request",
        highlights: "Quiet, dry, steady",
        acclimatization: "Good",
        successRate: "86–93%",
    },
    {
        image: "/images/kilimanjaro-route/machame-route.webp",
        title: "Machame Route (7 Days)",
        price: "On Request",
        highlights: "Popular, scenic, varied",
        acclimatization: "Good",
        successRate: "88–95%",
    },
    {
        image: "/images/kilimanjaro-route/marangu-route.webp",
        title: "Marangu Route (6 Days)",
        price: "On Request",
        highlights: "Short, hut-based, direct",
        acclimatization: "Poor",
        successRate: "80–85%",
    },
    {
        image: "/images/kilimanjaro-route/not-decided-yet.webp",
        title: "Not Decided Yet",
        isSuggestion: true
    }
];

const RouteForKilimanjaro = () => {
    return (
        <section className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Heading */}
                <div className="mb-10 sm:mb-14 text-center sm:text-left">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-gray-700 capitalize">
                        1. Which Kilimanjaro Route Fits You?
                    </h2>

                    <p className="text-sm sm:text-base text-gray-600 sm:ps-0 mx-auto sm:mx-0">
                        Select the route that matches your pace, comfort, and time
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {routesData.map((route, index) => (
                        <CardOne key={index} {...route} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RouteForKilimanjaro;
