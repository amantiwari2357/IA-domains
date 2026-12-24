"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

interface Banner {
  id: string;
  imageUrl: string;
  altText?: string;
  link?: string;
}

interface HeroBannerProps {
  banners: Banner[];
}

export function HeroBanner({ banners }: HeroBannerProps) {
  if (!banners || banners.length === 0) {
    return (
      <section className="relative w-full h-[220px] md:h-[380px] bg-gradient-to-r from-blue-600 to-blue-800 animate-pulse" />
    );
  }

  return (
    <section className="relative w-full group/hero h-auto z-30 pointer-events-none bg-transparent">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        autoHeight={false}
        loop={banners.length > 1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="w-full h-auto overflow-hidden pointer-events-auto bg-transparent"
      >
        {banners.map((banner, index) => {
          if (!banner.imageUrl) return null;

          const slideContent = (
            <div className="relative w-full h-[220px] md:h-[380px] overflow-hidden cursor-pointer">
              <img
                src={banner.imageUrl}
                alt={banner.altText || 'Property Banner'}
                className="w-full h-full object-cover object-center"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );

          return (
            <SwiperSlide key={banner.id || index}>
              {banner.link ? (
                <a href={banner.link} className="block w-full h-full">
                  {slideContent}
                </a>
              ) : (
                slideContent
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>

      <style dangerouslySetInnerHTML={{
        __html: `
        .group\\/hero, .swiper, .swiper-slide, .swiper-slide div {
          border-radius: 0 !important;
          background: transparent !important;
        }
        .group\\/hero {
          overflow: visible !important;
          margin-bottom: 60px;
          background: transparent !important;
        }
        .group\\/hero .swiper {
          height: 380px !important;
          background: transparent !important;
        }
        @media (max-width: 768px) {
          .group\\/hero .swiper {
            height: 220px !important;
          }
        }
        .group\\/hero .swiper-slide {
          height: 100% !important;
          background: transparent !important;
        }
        .group\\/hero .swiper-pagination {
          bottom: 20px !important;
          position: absolute !important;
          z-index: 10 !important;
        }
        .group\\/hero .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: white !important;
          opacity: 0.5;
        }
        .group\\/hero .swiper-pagination-bullet-active {
          opacity: 1;
          width: 20px;
          border-radius: 4px;
        }
      `}} />
    </section>
  );
}
