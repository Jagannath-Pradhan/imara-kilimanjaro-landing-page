const CardTwo = ({ image, title }) => {
    return (
        <div className="bg-white shadow-md hover:shadow-lg transition overflow-hidden text-center rounded">
            {/* Image */}
            <img
                src={image}
                alt={title}
                className="h-44 w-full object-cover"
            />

            {/* Content */}
            <div className="p-4">
                <h3 className="text-lg mb-2 uppercase text-orange-500 font-black">{title}</h3>
            </div>
        </div>
    );
};

export default CardTwo;
