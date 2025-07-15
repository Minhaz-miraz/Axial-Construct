import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const Banner = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 3000 })]
  );
  const images = ["https://i.postimg.cc/T3VH8gHb/civil-engineer-construction-worker-manager-holding-digital-tablet-blueprints-talking-planing-about-c.jpg",
"https://i.postimg.cc/L4zgSt19/crop-architect-opening-blueprint.jpg"  ];

  return (
    <div
      ref={emblaRef}
      className="relative overflow-hidden h-[70vh] md:h-[60vh] lg:h-[80vh]"
    >
      <div className="flex h-full">
        {images.map((src, idx) => (
          <div key={idx} className="flex-none w-full h-full relative">
            <img
              src={src}
              alt={`Slide ${idx}`}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
