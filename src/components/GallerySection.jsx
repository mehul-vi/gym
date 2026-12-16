import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { galleryImages } from "../data/gymData";

const categories = [
  { id: "all", label: "All" },
  { id: "equipment", label: "Equipment" },
  { id: "cardio", label: "Cardio" },
  { id: "training", label: "Training Floor" },
];

const GallerySection = () => {
  const [filter, setFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredImages =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  const getGridSpanClass = (index) => {
    if (filter !== "all") return "sm:col-span-6 lg:col-span-4 aspect-[4/3]";
    if (index === 0) return "md:col-span-6 md:row-span-2 aspect-[4/3] md:aspect-auto";
    if (index === 1 || index === 2) return "md:col-span-3 aspect-[4/3]";
    if (index === 3) return "md:col-span-6 aspect-[16/9]";
    return "md:col-span-4 aspect-[4/3]";
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-20 bg-[#08080A] py-20 text-zinc-100 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Gallery
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Equipment &amp; Environment
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap gap-6"
          >
            {categories.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category.id)}
                  className={`relative pb-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors focus:outline-none ${
                    active
                      ? "text-white"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {category.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-orange-500"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Contact Sheet Grid */}
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-12">
          {filteredImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`group relative overflow-hidden bg-zinc-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${getGridSpanClass(
                index
              )}`}
            >
              <img
                src={image.image_url}
                alt={image.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
                  {image.categoryLabel}
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {image.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl border border-white/15 bg-[#121215]"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 bg-[#08080A]/85 p-2 text-zinc-200 transition-colors hover:bg-orange-500 hover:text-[#08080A]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedImage.image_url}
              alt={selectedImage.title}
              className="max-h-[78vh] w-full object-cover"
            />
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5">
              <span className="text-sm font-medium text-white">
                {selectedImage.title}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-500">
                {selectedImage.categoryLabel}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
