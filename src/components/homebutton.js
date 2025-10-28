'use client'
import Image from "next/image"

const Homebutton = () => {
    return (
<div className="flex flex-col items-center mx-auto max-w-sm my-4 rounded-xl overflow-hidden"> 
            
            {/* 1. Gradient Header Section (The top banner) */}
            <div className="w-full h-[80px] px-4 py-2 text-white 
                          bg-gradient-to-r from-[#5B0202] to-[#200E01] 
                          flex items-center space-x-3">
                
                {/* Profile Image (Placeholder size and styling) */}
                <Image
                    src='/profile-placeholder.png' // Replace with your actual image path
                    alt='User Profile'
                    width={40} 
                    height={40}
                    className="rounded-full object-cover"
                />

                {/* Text Block */}
                <div className="flex flex-col text-sm font-medium">
                    <p className="font-semibold text-base">Welcome Users~</p>
                    <p className="text-sm font-light">How about chilling with a cup of coffee?</p>
                </div>
            </div>

            {/* 2. White Spacer/Separator (The blank line between header and buttons) */}
            <div className="w-full h-[1px] bg-white">
                 {/* This creates the necessary separation line visible in the design */}
            </div>
            
            {/* 3. Button Container */}
            <div className="flex flex-row w-full justify-between space-x-2 p-4">
                
                {/* Delivery Button */}
                <button className="flex-1 h-[70px] flex items-center justify-between px-3 
                                   bg-gradient-to-r from-[#5B0202] to-[#200E01] rounded-lg 
                                   text-white text-lg font-bold">
                    
                    <span>Delivery</span>
                    
                    {/* Icon for Delivery (Ensure your SVG/PNG is correctly sized) */}
                    <Image
                        src='/Coffee.svg' // Replace with your actual clock/coffee icon
                        alt='Delivery Icon'
                        width={40} 
                        height={40}
                        className="opacity-90"
                    />
                </button>

                {/* Promo's Button */}
                <button className="flex-1 h-[70px] flex items-center justify-between px-3 
                                   bg-gradient-to-r from-[#5B0202] to-[#200E01] rounded-lg 
                                   text-white text-lg font-bold">
                    
                    <span>Promo's</span>
                    
                    {/* Icon for Promos */}
                    <Image
                        src='/promos.svg' // Replace with your actual tag icon
                        alt='Promotions Icon'
                        width={40} 
                        height={40}
                        className="opacity-90"
                    />
                </button>
            </div>

        </div>
    )
}

export default Homebutton;