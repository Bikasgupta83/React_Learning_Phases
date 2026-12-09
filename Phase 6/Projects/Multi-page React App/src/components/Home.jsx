
import Navbar from "./Navbar";
import mensBanner from "../assets/mens_banner.png";
import foreverBanner from "../assets/forever_banner.png";

function Home() {
    return (
        <>
            <div className="w-full">
                <img
                    src={mensBanner}
                    alt="Men's fashion banner"
                    className="h-auto w-full object-cover"
                />

                <img 
                    src={foreverBanner}
                    alt="Forever banner"
                    className="h-auton w-full object-cover"
                />

            </div>
        </>
    );
}

export default Home;
