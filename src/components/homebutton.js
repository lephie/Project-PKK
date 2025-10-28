import Image from "next/image"

const Homebutton = () => {
    <div>
        <div className="welcome w-[374px] h-[40px] bg-gradient-to-r from-[#5B0202] to-[#200E01] rounded-t-2xl">
            <p>Welcome Users~</p>
            <p>How about chilling with a cup of coffee?</p>
        </div>

        <div className="w-[374px] h-[55px] bg-[#FFFFFF]">
        </div>

        <div className="flex flex-row">
            
            <div className="flex flex-col">
            <button className="w-[160px] h-[60px] flex-col bg-gradient-to-r from-[#5B0202] to-[#200E01] rounded-t-2xl">
                <p>Delivery</p>
                <Image
                src='/Coffee.svg'
                />
            </button>
            </div>

            <div>
            <button className="w-[160px] h-[60px] bg-gradient-to-r from-[#5B0202] to-[#200E01] rounded-t-2xl">
                <p>Promo's</p>
                <Image
                src='/promos.png'
                />
            </button>
            </div>
        </div>

    </div>
}

export default Homebutton;