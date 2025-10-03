import Cardholders from "../components/Cardholders";
import Banner from "../components/Banner";
import UpiToggleComponent from "../components/UpiToggleComponent";
import Footer from "../components/Footer";
import AdBanner from "../components/AdBanner";


const Landing = () => {

    return (
        <>
            <Banner />
            <UpiToggleComponent />
            <AdBanner/>
            <Cardholders />
            <Footer />

        </>
    )
}

export default Landing;