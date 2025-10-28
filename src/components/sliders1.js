'use client';
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation, Pagination, A11y } from 'swiper/modules';


const Sliders1 = () => {

  <Swiper
    modules={[Navigation, Pagination, A11y]}
    spaceBetween={50}
    slidesPerView={1}
    navigation={{
      prevEl: "prev-button",
      nextEl: "next-button"
    }}
    pagination={{ clickable: true }}
    loop={true}
  >

    <SwiperSlide>
      <Image
        src="/images/coffee banner1.png"
        alt="Banner Coffee"
        width={375}
        height={100}
      />
    </SwiperSlide>
    <SwiperSlide>
      <Image
        src="/images/coffee banner1.png"
        alt="Banner Coffee"
        width={375}
        height={100}
      />
    </SwiperSlide>
    <SwiperSlide>
      <Image
        src="/images/coffee banner1.png"
        alt="Banner Coffee"
        width={375}
        height={100}
      />
    </SwiperSlide>

  </Swiper>
}

export default Sliders1;