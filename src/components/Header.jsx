import HeaderSVG from "./HeaderSVG";

const Header = () => {
    return (
        <div className="max-w-[1280px] mt-0 mx-auto mb-[40px] position-relative overflow-hidden">
            <div className="">
                <HeaderSVG />
                <div className="text-5xl text-center text-black">Flights</div>
            </div>
        </div>
    );
};

export default Header;
