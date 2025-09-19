
import DesertSunsetGalleryEmbed from "@/components/DesertSunsetGalleryEmbed";

// Static list with paths in /public/images/gallery
const items = [
  // Residential (Finished First)
  { file: "/images/gallery/20210817_110554.jpg", caption: "Shelving with integrated LED puck lights", cat: "residential" },
  { file: "/images/gallery/20210817_110611.jpg", caption: "Living room remodel with recessed lighting", cat: "residential" },
  { file: "/images/gallery/20210831_105852.jpg", caption: "Closet retrofit with LED step light", cat: "residential" },
  { file: "/images/gallery/20211107_094738.jpg", caption: "Finished kitchen with recessed LEDs", cat: "residential" },
  { file: "/images/gallery/20211107_083126.jpg", caption: "LED kitchen (alt view)", cat: "residential" },
  { file: "/images/gallery/20211107_094726.jpg", caption: "LED kitchen detail", cat: "residential" },
  { file: "/images/gallery/0122201110.jpg", caption: "Under-cabinet lighting retrofit", cat: "residential" },
  { file: "/images/gallery/20211202_165757.jpg", caption: "Ceiling fan + recessed lighting", cat: "residential" },
  { file: "/images/gallery/20211202_165804.jpg", caption: "Kitchen recessed lights finished", cat: "residential" },
  { file: "/images/gallery/20220316_095221.jpg", caption: "Fireplace wall with floating shelves + LEDs", cat: "residential" },
  { file: "/images/gallery/20220506_140838.jpg", caption: "Living space with new recessed lighting", cat: "residential" },
  { file: "/images/gallery/20220506_140852.jpg", caption: "Trim-out close-up", cat: "residential" },
  { file: "/images/gallery/20220506_140901.jpg", caption: "Puck light detail", cat: "residential" },
  { file: "/images/gallery/20220511_113651.jpg", caption: "Finished living area LEDs", cat: "residential" },
  { file: "/images/gallery/0122201110a.jpg", caption: "Under-cabinet lighting — after", cat: "residential" },
  { file: "/images/gallery/0122201110c.jpg", caption: "Under-cabinet lighting — before", cat: "residential" },
  { file: "/images/gallery/0301200914.jpg", caption: "Dining chandelier install", cat: "residential" },

  // Outdoor & Utility
  { file: "/images/gallery/200A_Sub-Panel_Main_Breaker.jpg", caption: "200A main breaker close-up", cat: "outdoor" },
  { file: "/images/gallery/20210622_133917.jpg", caption: "Exterior service panel (paint-matched)", cat: "outdoor" },
  { file: "/images/gallery/20210702_072122.jpg", caption: "Generator receptacle close-up", cat: "outdoor" },
  { file: "/images/gallery/20210702_072129.jpg", caption: "Generator cable staging", cat: "outdoor" },
  { file: "/images/gallery/20210702_072139.jpg", caption: "Generator disconnect (Homeline load center)", cat: "outdoor" },
  { file: "/images/gallery/1000005561.jpg", caption: "Old exterior breaker box (assessment)", cat: "outdoor" },
  { file: "/images/gallery/0301201001.jpg", caption: "Exterior wall light replacement", cat: "outdoor" },
  { file: "/images/gallery/0302200932.jpg", caption: "Pool equipment wiring & disconnect", cat: "outdoor" },
  { file: "/images/gallery/0610200958.jpg", caption: "Pool pump conduit & gear", cat: "outdoor" },
  { file: "/images/gallery/0610200958a.jpg", caption: "Pool pad overview", cat: "outdoor" },

  // Commercial
  { file: "/images/gallery/FB_IMG_1681458345134.jpg", caption: "Commercial conduit & panel work", cat: "commercial" },
  { file: "/images/gallery/FB_IMG_1681458413723.jpg", caption: "Industrial distribution panels", cat: "commercial" },
  { file: "/images/gallery/FB_IMG_1681458418076.jpg", caption: "Conduit organization examples", cat: "commercial" },
  { file: "/images/gallery/FB_IMG_1681458421312.jpg", caption: "Large panel room overview", cat: "commercial" },

  // Behind the Scenes
  { file: "/images/gallery/20210622_133928.jpg", caption: "Panel interior with labeling", cat: "behind" },
  { file: "/images/gallery/20210920_084252.jpg", caption: "Materials run (Halo cans, wire, sealants)", cat: "behind" },
  { file: "/images/gallery/20210713_092307.jpg", caption: "Kitchen ceiling open for recessed lighting rough-in", cat: "behind" },
  { file: "/images/gallery/20210713_092318.jpg", caption: "Kitchen recessed lighting rough-in", cat: "behind" },
  { file: "/images/gallery/20210713_092333.jpg", caption: "Kitchen recessed lighting progress", cat: "behind" },
  { file: "/images/gallery/20210723_092549.jpg", caption: "Panel interior with clear labeling", cat: "behind" },
  { file: "/images/gallery/20210831_105859.jpg", caption: "Panel labeling detail", cat: "behind" },

  // Resources & Tips
  { file: "/images/gallery/IMG-20220418-WA0007.jpeg", caption: "Pop-up countertop outlet (USB/USB-C)", cat: "resources" },
  { file: "/images/gallery/Screenshot_19.png", caption: "Armacost 60W LED driver (spec)", cat: "resources" },
  { file: "/images/gallery/Screenshot_23.png", caption: "LED product reference screenshot", cat: "resources" },
  { file: "/images/gallery/Wire_size.jpg", caption: "Wire size vs. amp chart", cat: "resources" },
];

export default function GalleryPage(){
  return (
    <div className="py-6">
      <DesertSunsetGalleryEmbed items={items} />
    </div>
  );
}
