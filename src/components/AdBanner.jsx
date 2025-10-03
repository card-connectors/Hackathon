import adBanner from '../assets/ad_banner.png';
const AdBanner = () => {

    return (
        <>
            <div className='flex justify-center py-10'>
                <img src={adBanner} alt='Advertisement Banner' className='h-60 w-4xl rounded-3xl shadow-2xl drop-shadow-xl' />
            </div>

        </>
    )
}

export default AdBanner;