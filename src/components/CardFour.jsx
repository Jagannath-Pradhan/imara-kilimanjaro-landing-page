const CardFour = ({ image, title, subtitle, description }) => {
  return (
    <div className="rounded shadow-md px-6 py-8 transition p-6 text-center h-full flex flex-col items-center bg-[#f9f9f9]">

      {/* Circular Image */}
      <div className="w-38 h-38 rounded-full overflow-hidden mb-5">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <h3 className="text-base font-extrabold uppercase mb-2">
        {title}
      </h3>

      {/* Subtitle */}
      <p className="text-sm italic text-gray-500 mb-4">
        {subtitle}
      </p>

      {/* Description */}
      <p className="text-sm text-gray-700 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default CardFour;
