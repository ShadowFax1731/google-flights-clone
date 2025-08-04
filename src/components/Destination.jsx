const Destination = ({ dest }) => {
  return (
    <div className="flex-shrink-0 w-[150px] h-[100px] rounded-lg overflow-hidden relative cursor-pointer">
      <img
        src={dest.image}
        alt={dest.presentation.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-2">
        <p className="text-white text-sm font-bold">
          {dest.presentation.suggestionTitle}
        </p>
      </div>
    </div>
  );
};

export default Destination;
