const CardOne = ({ image, title, price, highlights, acclimatization, successRate, isSuggestion }) => {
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
                {isSuggestion ? (
                    <p className="text-gray-600 font-medium leading-relaxed px-2">
                        Not sure which route suits you best? We recommend the most suitable option for you.
                    </p>
                ) : (
                    <>
                        <p className="font-medium mb-1 text-gray-500">
                            Price: {price}
                        </p>
                        <p className="font-medium mb-1 text-gray-500">
                            {highlights}
                        </p>
                        <p className="font-medium mb-1 text-gray-500">
                            Acclimatization: {acclimatization}
                        </p>
                        <p className="font-medium text-gray-500">
                            Success Rate: {successRate}
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default CardOne;
