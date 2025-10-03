// The component where you place your Free Fire Banner
import Image from 'next/image';

export default function HeroBanner() {
    return (
        <div className="container h-40">
            <div className="">
                <Image
                src="/hero2.png" // Assuming you name and place your file here
                alt="Free Fire Diamond Top Up Banner"   // The original height of your high-res file
                className="w-full object-cover"
                width={100}  // The original width of your high-res file
                height={100}  // Adjust height as needed for your design
                priority  // Ensures the image loads quickly
            />
            </div>

            {/* TEXT OVERLAY (Place your text like 'Fast • Secure' on top) */}
            {/* <div className="absolute inset-0 flex items-center justify-center text-center"> */}
                {/* Your text content here, ensure it uses responsive font sizing */}
                {/* <h1 className="text-white text-3xl sm:text-5xl md:text-6xl font-extrabold drop-shadow-lg">
                    FREE FIRE DIAMOND TOP-UP
                </h1> */}
            {/* </div> */}
        </div>
    );
}