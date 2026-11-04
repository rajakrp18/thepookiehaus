import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { InstagramIcon } from "../decorative/BakeryDoodles";

export const InstagramFeed: React.FC = () => {
  const posts = [
    {
      id: "ig-1",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
      caption: "Fresh batch of Classic Chocolate Melt cookies hitting the cooling rack! 🍪✨",
    },
    {
      id: "ig-2",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
      caption: "Fudgy brownie squares made with pure Belgian cocoa. That crackly top though! 🍫",
    },
    {
      id: "ig-3",
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
      caption: "Our Vanilla Cloud Tres Leches soaked to perfection. Pure bliss in every bite ☁️🥛",
    },
    {
      id: "ig-4",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
      caption: "Blueberry cheesecake slice with homemade compote. Weekend dessert sorted 🫐🧀",
    },
    {
      id: "ig-5",
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
      caption: "Chilled creamy Cold Coffee paired with spicy Thecha cheese toast ☕🥪",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#FFFDF9] border-t border-[#633B29]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 text-center sm:text-left">
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start text-xs font-bold text-[#DDA18A] uppercase tracking-wider mb-1">
              <InstagramIcon className="w-4 h-4 text-[#DDA18A]" />
              <span>Follow Our Sweet Journey</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#633B29]"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              @thepookiehaus on Instagram
            </h2>
          </div>

          <a
            href="https://www.instagram.com/thepookiehaus/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF8E9] hover:bg-[#F2D46F] border border-[#633B29]/15 text-[#633B29] font-bold text-xs sm:text-sm transition-all shadow-2xs"
          >
            <span>Follow Us</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {posts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/thepookiehaus/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FFF8E9] border border-[#633B29]/10 block shadow-2xs"
            >
              <Image
                src={post.image}
                alt="The Pookie Haus dessert"
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3 text-center">
                <InstagramIcon className="w-6 h-6 text-white" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
