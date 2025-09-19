
import React, { useMemo, useState } from "react";

type Item = { file: string; caption: string; cat: string };

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "residential", label: "Residential" },
  { key: "outdoor", label: "Outdoor & Utility" },
  { key: "commercial", label: "Commercial / Industrial" },
  { key: "behind", label: "Behind the Scenes" },
  { key: "resources", label: "Resources & Tips" },
];

function cls(...xs: (string | false | undefined)[]) { return xs.filter(Boolean).join(" "); }

export default function DesertSunsetGalleryEmbed({ items }: { items: Item[] }) {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<null | Item>(null);
  const filtered = useMemo(() => active === "all" ? items : items.filter(i => i.cat === active), [active, items]);

  return (
    <section className="w-full">
      <div className="mb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight">Project Gallery</h2>
        <nav className="flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <button key={c.key} onClick={() => setActive(c.key)}
              className={cls("px-3 py-1.5 rounded-full border text-sm",
                active===c.key ? "bg-orange-500 border-orange-500 text-white shadow" : "bg-white border-neutral-300 hover:bg-neutral-100")}>
              {c.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((item, i) => (
          <figure key={item.file + i} className="group relative overflow-hidden rounded-2xl bg-white shadow">
            <img src={item.file} alt={item.caption}
                 className="h-56 w-full object-cover transition duration-300 group-hover:scale-105 cursor-pointer"
                 loading="lazy" onClick={() => setLightbox(item)} />
            <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent text-white p-3 text-xs">
              {item.caption}
            </figcaption>
            <div className="absolute top-2 left-2">
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/60 text-white">{item.cat}</span>
            </div>
          </figure>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="bg-white rounded-2xl max-w-5xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-3 border-b">
              <p className="text-sm text-neutral-600">{lightbox.caption}</p>
              <button className="px-3 py-1.5 text-sm rounded-full bg-neutral-900 text-white" onClick={() => setLightbox(null)}>Close</button>
            </div>
            <div className="p-3">
              <img src={lightbox.file} alt={lightbox.caption} className="w-full max-h-[78vh] object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
