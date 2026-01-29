import CardFour from "../components/CardFour";

const benefits = [
  {
    image: "/images/arusha.webp",
    title: "Porters",
    subtitle: "Fair pay standards",
    description:
      "Climbers directly support fair wages, proper meals, safe loads, and ethical working conditions for Kilimanjaro porters throughout the climb on every expedition.",
  },
  {
    image: "/images/arusha.webp",
    title: "Communities",
    subtitle: "Local economic support",
    description:
      "Travel spending benefits nearby communities through accommodation, transport, food supplies, and locally sourced services before and after each Kilimanjaro trek begins and ends.",
  },
  {
    image: "/images/arusha.webp",
    title: "Environment",
    subtitle: "Trail conservation efforts",
    description:
      "Responsible trekking practices help protect trails, manage waste, conserve water sources, and reduce long-term environmental impact on Kilimanjaro for future mountain access.",
  },
  {
    image: "/images/arusha.webp",
    title: "Guides",
    subtitle: "Skilled local leadership",
    description:
      "Certified mountain guides earn sustainable incomes while sharing knowledge, safety skills, and decision-making that support successful, well-managed Kilimanjaro climbs for all climbers.",
  },
];

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
  {benefits.map((item, index) => (
    <CardFour key={index} {...item} />
  ))}
</div>

const TravellersBenefit = () => {
    return (
        <section className="py-10 sm:py-14 lg:py-12 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Heading */}
                <div className="mb-10 sm:mb-14 text-center sm:text-left">
                    <h2 className="text-xl sm:text-2xl md:text-3xl text-center lg:text-4xl font-bold mb-3 text-gray-700 uppercase">
                        How Travelers Give Back
                    </h2>

                    <p className="text-sm sm:text-base text-gray-600 sm:ps-0 mx-auto sm:mx-0 text-center">
                        Every Kilimanjaro climb supports local people, fair porter treatment, and mountain conservation through responsible operations, wages, supplies, and community-linked services, carefully selected with long-term benefits in mind for local families, guides, and future generations across Tanzania.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {benefits.map((benefit, index) => (
                        <CardFour key={index} {...benefit} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TravellersBenefit;