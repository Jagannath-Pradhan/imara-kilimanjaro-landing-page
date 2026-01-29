import CardTwo from "../components/CardTwo";

const routesData = [
  {
    image: "/images/people-climbing/solo.webp",
    title: "SOLO"
  },
  {
    image: "/images/people-climbing/duo.webp",
    title: "DUO"
  },
  {
    image: "/images/people-climbing/3-people.webp",
    title: "3 PEOPLE"
  },
  {
    image: "/images/people-climbing/4-people.webp",
    title: "4+ PEOPLE"
  }
];

const PeopleClimbing = () => {
  return (
    <section className="py-10 sm:py-14 lg:py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-10 sm:mb-14 text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-gray-700 capitalize">
            2. How many people are climbing?
          </h2>

          <p className="text-sm sm:text-base text-gray-600 sm:ps-0 mx-auto sm:mx-0">
            Select the number of climbers in your group so we can plan support, pacing, and logistics properly.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {routesData.map((route, index) => (
            <CardTwo key={index} {...route} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PeopleClimbing;
