import { useState, useEffect } from "react";
import svgPaths from "./svg-a91dm2bmw9";
import imgImagePanierSurpriseLegumesDeSaison5Kg from "figma:asset/dc56df20c143941d7c391722002034eb3c273a36.png";
import imgImageLotDe3PainsArtisanauxDeLaVeille from "figma:asset/ba05ea075b071544f2d1274a12b39c7f701c72cb.png";
import imgImageMielDeLavandeArtisanal500G from "figma:asset/61a82ae47fb3268c460fa543f4eaaa7a286f600c.png";
import imgImageAssortimentDeFromagesFermiers from "figma:asset/51f1a02e6e882568955854077304df792bdf8ce3.png";
import imgImageJusDePommePresseBio1L from "figma:asset/892535f854f0fcfae7e2ae1c28ac7c2a7e0bce7d.png";
import imgImagePanierDeFruitsFraisDeSaison3Kg from "figma:asset/d6a88a62afb555fdea92d3049d57f4885e54fa1e.png";
import imgContainer from "figma:asset/ece298d0ec2c16f10310d45724b276a6035cb503.png";
import imgHeroSection from "figma:asset/4cf2d9e2bda470ab026dd7e4ca380ec69316c708.png";
import imgLogoTestIa01C1 from "figma:asset/f517dcf09da291d456e4bf628d8c489c275594e6.png";

function Heading1() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[32px] left-0 not-italic text-[#0a0a0a] text-[24px] top-0 tracking-[0.0703px] whitespace-nowrap">
        Catégories
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Icon">
          <path
            d={svgPaths.p3adf9f40}
            id="Vector"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M7 2V22"
            id="Vector_2"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d={svgPaths.p1a19e600}
            id="Vector_3"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function CategoryIcon() {
  return (
    <div
      className="bg-[rgba(74,222,128,0.13)] flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] w-[48px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function CategoryIcon1() {
  return (
    <div
      className="h-[15px] relative shrink-0 w-[72.891px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[36.5px] not-italic text-[#0a0a0a] text-[12px] text-center top-[0.5px] whitespace-nowrap">
          Alimentation
        </p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div
      className="col-1 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0"
      data-name="Button"
    >
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center py-[12px] relative size-full">
          <CategoryIcon />
          <CategoryIcon1 />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Icon">
          <path
            d={svgPaths.p3383d380}
            id="Vector"
            stroke="var(--stroke-0, #FB7185)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function CategoryIcon2() {
  return (
    <div
      className="bg-[rgba(251,113,133,0.13)] flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] w-[48px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function CategoryIcon3() {
  return (
    <div
      className="h-[15px] relative shrink-0 w-[61.836px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[31px] not-italic text-[#0a0a0a] text-[12px] text-center top-[0.5px] whitespace-nowrap">
          Vêtements
        </p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="col-2 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0"
      data-name="Button"
    >
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center py-[12px] relative size-full">
          <CategoryIcon2 />
          <CategoryIcon3 />
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Icon">
          <path
            d={svgPaths.p2bbf6680}
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d={svgPaths.p206ad900}
            id="Vector_2"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function CategoryIcon4() {
  return (
    <div
      className="bg-[rgba(0,159,184,0.13)] flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] w-[48px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function CategoryIcon5() {
  return (
    <div
      className="h-[15px] relative shrink-0 w-[41.352px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[21px] not-italic text-[#0a0a0a] text-[12px] text-center top-[0.5px] whitespace-nowrap">
          Maison
        </p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="col-3 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0"
      data-name="Button"
    >
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center py-[12px] relative size-full">
          <CategoryIcon4 />
          <CategoryIcon5 />
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Icon">
          <path
            d={svgPaths.p1adf7700}
            id="Vector"
            stroke="var(--stroke-0, #FB923C)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M12 18H12.01"
            id="Vector_2"
            stroke="var(--stroke-0, #FB923C)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function CategoryIcon6() {
  return (
    <div
      className="bg-[rgba(251,146,60,0.13)] flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] w-[48px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function CategoryIcon7() {
  return (
    <div
      className="h-[15px] relative shrink-0 w-[27.594px]"
      data-name="CategoryIcon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[14px] not-italic text-[#0a0a0a] text-[12px] text-center top-[0.5px] whitespace-nowrap">
          Tech
        </p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div
      className="col-4 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0"
      data-name="Button"
    >
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center py-[12px] relative size-full">
          <CategoryIcon6 />
          <CategoryIcon7 />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div
      className="gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[202px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function CategoryCarousel() {
  const [page, setPage] = useState(0);

  // 4 pages × 2 categories = 8 total
  const pages = [
    [
      { label: "Alimentation", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80" },
      { label: "Vêtements",    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80" },
    ],
    [
      { label: "Maison",  img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" },
      { label: "Tech",    img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80" },
    ],
    [
      { label: "Beauté", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80" },
      { label: "Sport",  img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80" },
    ],
    [
      { label: "Jardin", img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80" },
      { label: "Livres", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80" },
    ],
  ];

  return (
    <div style={{ width: "100%", paddingLeft: 16, paddingRight: 16, paddingTop: 16, paddingBottom: 14 }}>
      {/* 2 cards per row */}
      <div style={{ display: "flex", gap: 10 }}>
        {pages[page].map((cat, i) => (
          <button
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              background: "transparent",
              border: 0,
              padding: 0,
              cursor: "pointer",
            }}
          >
            {/* Portrait rectangle image */}
            <div
              style={{
                width: "100%",
                height: 130,
                borderRadius: 12,
                overflow: "hidden",
                border: "1.5px solid rgba(0,0,0,0.07)",
                flexShrink: 0,
              }}
            >
              <img
                src={cat.img}
                alt={cat.label}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            {/* Label */}
            <span
              className="font-['Inter:Medium',sans-serif]"
              style={{
                display: "block",
                marginTop: 8,
                fontSize: 13,
                fontWeight: 500,
                color: "#0a0a0a",
                textAlign: "center",
                lineHeight: "16px",
              }}
            >
              {cat.label}
            </span>
          </button>
        ))}
      </div>

      {/* Dot indicators */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          marginTop: 12,
        }}
      >
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            style={{
              width: i === page ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: i === page ? "#009fb8" : "rgba(0,0,0,0.15)",
              border: 0,
              padding: 0,
              cursor: "pointer",
              transition: "width 0.3s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Section() {
  return (
    <div
      className="absolute left-0 top-[404px] w-[430px] h-[200px]"
      data-name="Section"
    >
      <CategoryCarousel />
    </div>
  );
}

function Heading2() {
  return (
    <div
      className="h-[32px] relative shrink-0 w-[153.102px]"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[32px] left-0 not-italic text-[#0a0a0a] text-[24px] top-0 tracking-[0.0703px] whitespace-nowrap">
          Offres du jour
        </p>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M10 12L6 8L10 4"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div
      className="bg-white relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[2px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M6 12L10 8L6 4"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div
      className="bg-white flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[16777200px]"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[2px] relative size-full">
          <Icon5 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[36px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

function SectionHeader() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-center justify-between left-[16px] top-[32px] w-[398px]"
      data-name="SectionHeader"
    >
      <Heading2 />
      <Container2 />
    </div>
  );
}

function ImagePanierSurpriseLegumesDeSaison5Kg() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Panier Surprise Légumes de Saison (5kg))"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImagePanierSurpriseLegumesDeSaison5Kg}
      />
    </div>
  );
}

function Badge() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] h-[22px] relative rounded-[8px] shrink-0 w-[69.961px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
          À 1.2 KM
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Badge1() {
  return (
    <div
      className="bg-[#a8e10c] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[84.531px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Black',sans-serif] font-black leading-[16px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Anti-gaspi
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container5() {
  return (
    <div
      className="h-[52px] relative shrink-0 w-[84.531px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Badge />
        <Badge1 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              fill="var(--fill-0, #FF637E)"
              id="Vector"
              stroke="var(--stroke-0, #FF637E)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container6 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div
      className="absolute content-stretch flex h-[52px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container5 />
      <Button6 />
    </div>
  );
}

function ProductCard() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImagePanierSurpriseLegumesDeSaison5Kg />
      <Container4 />
    </div>
  );
}

function Text() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[47px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Le Marché Bio
        </p>
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[111.219px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text />
        <Icon7 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard2() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[20.039px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          4.8
        </p>
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[54.039px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon8 />
        <ProductCard2 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container7() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button7 />
      <Badge2 />
    </div>
  );
}

function Heading3() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[213px]">
        Panier Surprise Légumes de Saison (5kg)
      </p>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[70.258px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          12.50€
        </p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[45.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          25.00€
        </p>
      </div>
    </div>
  );
}

function Badge3() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.422px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -50%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container9() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text1 />
      <Text2 />
      <Badge3 />
    </div>
  );
}

function Button8() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container8() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container9 />
      <Button8 />
    </div>
  );
}

function ProductCard1() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container7 />
        <Heading3 />
        <Container8 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[16px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard />
        <ProductCard1 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function ImageLotDe3PainsArtisanauxDeLaVeille() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Lot de 3 Pains Artisanaux de la Veille)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageLotDe3PainsArtisanauxDeLaVeille}
      />
    </div>
  );
}

function Badge4() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[71.742px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
            À 0.5 KM
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container12() {
  return (
    <div
      className="h-[22px] relative shrink-0 w-[71.742px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Badge4 />
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              id="Vector"
              stroke="var(--stroke-0, #717182)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container13 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container12 />
      <Button9 />
    </div>
  );
}

function ProductCard3() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImageLotDe3PainsArtisanauxDeLaVeille />
      <Container11 />
    </div>
  );
}

function Text3() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[63.5px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Boulangerie Louise
        </p>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[143.313px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text3 />
        <Icon10 />
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard5() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.922px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          4.9
        </p>
      </div>
    </div>
  );
}

function Badge5() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.922px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon11 />
        <ProductCard5 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container14() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button10 />
      <Badge5 />
    </div>
  );
}

function Heading4() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[232px]">
        Lot de 3 Pains Artisanaux de la Veille
      </p>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[28px] relative shrink-0 w-[61.117px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          4.00€
        </p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20px] relative shrink-0 w-[43.906px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          12.00€
        </p>
      </div>
    </div>
  );
}

function Badge6() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[51.703px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -67%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container16() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text4 />
      <Text5 />
      <Badge6 />
    </div>
  );
}

function Button11() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container15() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container16 />
      <Button11 />
    </div>
  );
}

function ProductCard4() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container14 />
        <Heading4 />
        <Container15 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[312px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard3 />
        <ProductCard4 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function ImageMielDeLavandeArtisanal500G() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Miel de Lavande Artisanal 500g)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageMielDeLavandeArtisanal500G}
      />
    </div>
  );
}

function Badge7() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[71.703px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
            À 3.2 KM
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container19() {
  return (
    <div
      className="h-[22px] relative shrink-0 w-[71.703px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Badge7 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              id="Vector"
              stroke="var(--stroke-0, #717182)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon12 />
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container20 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container19 />
      <Button12 />
    </div>
  );
}

function ProductCard6() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImageMielDeLavandeArtisanal500G />
      <Container18 />
    </div>
  );
}

function Text6() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[58.5px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Rucher des Alpes
        </p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[133.344px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text6 />
        <Icon13 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard8() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.328px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          5.0
        </p>
      </div>
    </div>
  );
}

function Badge8() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.328px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon14 />
        <ProductCard8 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container21() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button13 />
      <Badge8 />
    </div>
  );
}

function Heading5() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[194px]">
        Miel de Lavande Artisanal 500g
      </p>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[28px] relative shrink-0 w-[60.594px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          8.50€
        </p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[43.836px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          15.00€
        </p>
      </div>
    </div>
  );
}

function Badge9() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.516px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -43%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container23() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text7 />
      <Text8 />
      <Badge9 />
    </div>
  );
}

function Button14() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container22() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container23 />
      <Button14 />
    </div>
  );
}

function ProductCard7() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container21 />
        <Heading5 />
        <Container22 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[608px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard6 />
        <ProductCard7 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function App1() {
  return (
    <div className="h-[368px] relative shrink-0 w-full" data-name="App">
      <Container3 />
      <Container10 />
      <Container17 />
    </div>
  );
}

function PrimitiveDiv() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[368px] items-start left-0 overflow-clip pr-[-474px] top-[84px] w-[430px]"
      data-name="Primitive.div"
    >
      <App1 />
    </div>
  );
}

function Section1() {
  return (
    <div
      className="absolute h-[484px] left-[-1px] top-[620px] w-[430px]"
      data-name="Section"
    >
      <SectionHeader />
      <PrimitiveDiv />
    </div>
  );
}

function Heading6() {
  return (
    <div
      className="h-[32px] relative shrink-0 w-[134.141px]"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[32px] left-0 not-italic text-[#0a0a0a] text-[24px] top-0 tracking-[0.0703px] whitespace-nowrap">
          Nouveautés
        </p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M10 12L6 8L10 4"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div
      className="bg-white relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[2px] relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M6 12L10 8L6 4"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button16() {
  return (
    <div
      className="bg-white flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[16777200px]"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[2px] relative size-full">
          <Icon16 />
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[36px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
        <Button15 />
        <Button16 />
      </div>
    </div>
  );
}

function SectionHeader1() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-center justify-between left-[16px] top-[32px] w-[398px]"
      data-name="SectionHeader"
    >
      <Heading6 />
      <Container24 />
    </div>
  );
}

function ImagePotDeMielArtisanalDeForet() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Pot de Miel Artisanal de Forêt)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageMielDeLavandeArtisanal500G}
      />
    </div>
  );
}

function Badge10() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] h-[22px] relative rounded-[8px] shrink-0 w-[72.242px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
          À 2.4 KM
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Badge11() {
  return (
    <div
      className="bg-[#a8e10c] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[84.531px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Black',sans-serif] font-black leading-[16px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Anti-gaspi
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container27() {
  return (
    <div
      className="h-[52px] relative shrink-0 w-[84.531px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Badge10 />
        <Badge11 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              id="Vector"
              stroke="var(--stroke-0, #717182)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Button17() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container28 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div
      className="absolute content-stretch flex h-[52px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container27 />
      <Button17 />
    </div>
  );
}

function ProductCard9() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImagePotDeMielArtisanalDeForet />
      <Container26 />
    </div>
  );
}

function Text9() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[58.5px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Rucher des Alpes
        </p>
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button18() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[133.344px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text9 />
        <Icon18 />
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard11() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.328px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          5.0
        </p>
      </div>
    </div>
  );
}

function Badge12() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.328px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon19 />
        <ProductCard11 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container29() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button18 />
      <Badge12 />
    </div>
  );
}

function Heading7() {
  return (
    <div
      className="h-[20px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">
        Pot de Miel Artisanal de Forêt
      </p>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[28px] relative shrink-0 w-[60.805px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          8.00€
        </p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[20px] relative shrink-0 w-[43.836px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          15.00€
        </p>
      </div>
    </div>
  );
}

function Badge13() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[51.742px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -47%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container31() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text10 />
      <Text11 />
      <Badge13 />
    </div>
  );
}

function Button19() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container30() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container31 />
      <Button19 />
    </div>
  );
}

function ProductCard10() {
  return (
    <div className="h-[178px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container29 />
        <Heading7 />
        <Container30 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div
      className="absolute bg-white h-[340px] left-[16px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard9 />
        <ProductCard10 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function ImageAssortimentDeFromagesFermiers() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Assortiment de Fromages Fermiers)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAssortimentDeFromagesFermiers}
      />
    </div>
  );
}

function Badge14() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[70.195px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
            À 1.8 KM
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container34() {
  return (
    <div
      className="h-[22px] relative shrink-0 w-[70.195px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Badge14 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              id="Vector"
              stroke="var(--stroke-0, #717182)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Button20() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container34 />
      <Button20 />
    </div>
  );
}

function ProductCard12() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImageAssortimentDeFromagesFermiers />
      <Container33 />
    </div>
  );
}

function Text12() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[61px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Ferme des Prairies
        </p>
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button21() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[140.992px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text12 />
        <Icon21 />
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard14() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.055px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          4.7
        </p>
      </div>
    </div>
  );
}

function Badge15() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.055px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon22 />
        <ProductCard14 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container36() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button21 />
      <Badge15 />
    </div>
  );
}

function Heading8() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[196px]">
        Assortiment de Fromages
        <br aria-hidden="true" />
        6pcs
      </p>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[28px] relative shrink-0 w-[70.297px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          15.00€
        </p>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[20px] relative shrink-0 w-[45.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          25.00€
        </p>
      </div>
    </div>
  );
}

function Badge16() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.703px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -40%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container38() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text13 />
      <Text14 />
      <Badge16 />
    </div>
  );
}

function Button22() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container37() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container38 />
      <Button22 />
    </div>
  );
}

function ProductCard13() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container36 />
        <Heading8 />
        <Container37 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[312px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard12 />
        <ProductCard13 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function ImageJusDePommePresseBio1L() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Jus de Pomme Pressé Bio 1L)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageJusDePommePresseBio1L}
      />
    </div>
  );
}

function Badge17() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[70.141px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
            À 4.1 KM
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container41() {
  return (
    <div
      className="h-[22px] relative shrink-0 w-[70.141px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Badge17 />
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              fill="var(--fill-0, #FF637E)"
              id="Vector"
              stroke="var(--stroke-0, #FF637E)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon23 />
      </div>
    </div>
  );
}

function Button23() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container42 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container41 />
      <Button23 />
    </div>
  );
}

function ProductCard15() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImageJusDePommePresseBio1L />
      <Container40 />
    </div>
  );
}

function Text15() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[52.5px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Verger du Soleil
        </p>
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button24() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[122.031px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text15 />
        <Icon24 />
      </div>
    </div>
  );
}

function Icon25() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard17() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.859px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          4.6
        </p>
      </div>
    </div>
  );
}

function Badge18() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.859px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon25 />
        <ProductCard17 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container43() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button24 />
      <Badge18 />
    </div>
  );
}

function Heading9() {
  return (
    <div
      className="h-[20px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">
        Jus de Pomme Pressé Bio 1L
      </p>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[28px] relative shrink-0 w-[59.945px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          3.50€
        </p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[20px] relative shrink-0 w-[37.758px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          6.00€
        </p>
      </div>
    </div>
  );
}

function Badge19() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.203px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -42%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container45() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text16 />
      <Text17 />
      <Badge19 />
    </div>
  );
}

function Button25() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container44() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container45 />
      <Button25 />
    </div>
  );
}

function ProductCard16() {
  return (
    <div className="h-[178px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container43 />
        <Heading9 />
        <Container44 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div
      className="absolute bg-white h-[340px] left-[608px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard15 />
        <ProductCard16 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function App2() {
  return (
    <div className="h-[368px] relative shrink-0 w-full" data-name="App">
      <Container25 />
      <Container32 />
      <Container39 />
    </div>
  );
}

function PrimitiveDiv1() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[368px] items-start left-0 overflow-clip pr-[-474px] top-[84px] w-[430px]"
      data-name="Primitive.div"
    >
      <App2 />
    </div>
  );
}

function Section2() {
  return (
    <div
      className="absolute h-[484px] left-[-1px] top-[1410px] w-[430px]"
      data-name="Section"
    >
      <SectionHeader1 />
      <PrimitiveDiv1 />
    </div>
  );
}

function Heading10() {
  return (
    <div
      className="h-[32px] relative shrink-0 w-[249.219px]"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[32px] left-0 not-italic text-[#0a0a0a] text-[24px] top-0 tracking-[0.0703px] whitespace-nowrap">
          Meilleures Promotions
        </p>
      </div>
    </div>
  );
}

function Icon26() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M10 12L6 8L10 4"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button26() {
  return (
    <div
      className="bg-white relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[2px] relative size-full">
        <Icon26 />
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M6 12L10 8L6 4"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button27() {
  return (
    <div
      className="bg-white flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[16777200px]"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border-2 border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[2px] relative size-full">
          <Icon27 />
        </div>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[36px] relative shrink-0 w-[80px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
        <Button26 />
        <Button27 />
      </div>
    </div>
  );
}

function SectionHeader2() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-center justify-between left-[16px] top-[32px] w-[398px]"
      data-name="SectionHeader"
    >
      <Heading10 />
      <Container46 />
    </div>
  );
}

function ImagePanierDeFruitsFraisDeSaison3Kg() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Panier de Fruits Frais de Saison (3kg))"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImagePanierDeFruitsFraisDeSaison3Kg}
      />
    </div>
  );
}

function Badge20() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] h-[22px] relative rounded-[8px] shrink-0 w-[69.727px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
          À 2.1 KM
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Badge21() {
  return (
    <div
      className="bg-[#a8e10c] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[84.531px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Black',sans-serif] font-black leading-[16px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Anti-gaspi
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container49() {
  return (
    <div
      className="h-[52px] relative shrink-0 w-[84.531px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Badge20 />
        <Badge21 />
      </div>
    </div>
  );
}

function Icon28() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              id="Vector"
              stroke="var(--stroke-0, #717182)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon28 />
      </div>
    </div>
  );
}

function Button28() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container50 />
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div
      className="absolute content-stretch flex h-[52px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container49 />
      <Button28 />
    </div>
  );
}

function ProductCard18() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImagePanierDeFruitsFraisDeSaison3Kg />
      <Container48 />
    </div>
  );
}

function Text18() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[52.5px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Verger du Soleil
        </p>
      </div>
    </div>
  );
}

function Icon29() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button29() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[122.031px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text18 />
        <Icon29 />
      </div>
    </div>
  );
}

function Icon30() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard20() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[20.039px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          4.8
        </p>
      </div>
    </div>
  );
}

function Badge22() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[54.039px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon30 />
        <ProductCard20 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container51() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button29 />
      <Badge22 />
    </div>
  );
}

function Heading11() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[237px]">
        Panier de Fruits Frais de Saison (3kg)
      </p>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[28px] relative shrink-0 w-[60.164px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          9.90€
        </p>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[20px] relative shrink-0 w-[45.859px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          22.00€
        </p>
      </div>
    </div>
  );
}

function Badge23() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.172px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -55%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container53() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text19 />
      <Text20 />
      <Badge23 />
    </div>
  );
}

function Button30() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container52() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container53 />
      <Button30 />
    </div>
  );
}

function ProductCard19() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container51 />
        <Heading11 />
        <Container52 />
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[16px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard18 />
        <ProductCard19 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function ImageBoxLegumesBioAntiGaspi4Kg() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Box Légumes Bio Anti-Gaspi (4kg))"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImagePanierSurpriseLegumesDeSaison5Kg}
      />
    </div>
  );
}

function Badge24() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] h-[22px] relative rounded-[8px] shrink-0 w-[69.961px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
          À 1.5 KM
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Badge25() {
  return (
    <div
      className="bg-[#a8e10c] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[84.531px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Black',sans-serif] font-black leading-[16px] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Anti-gaspi
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container56() {
  return (
    <div
      className="h-[52px] relative shrink-0 w-[84.531px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Badge24 />
        <Badge25 />
      </div>
    </div>
  );
}

function Icon31() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              id="Vector"
              stroke="var(--stroke-0, #717182)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon31 />
      </div>
    </div>
  );
}

function Button31() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container57 />
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div
      className="absolute content-stretch flex h-[52px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container56 />
      <Button31 />
    </div>
  );
}

function ProductCard21() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImageBoxLegumesBioAntiGaspi4Kg />
      <Container55 />
    </div>
  );
}

function Text21() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[47px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Le Marché Bio
        </p>
      </div>
    </div>
  );
}

function Icon32() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button32() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[111.219px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text21 />
        <Icon32 />
      </div>
    </div>
  );
}

function Icon33() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard23() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.922px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          4.9
        </p>
      </div>
    </div>
  );
}

function Badge26() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.922px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon33 />
        <ProductCard23 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container58() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button32 />
      <Badge26 />
    </div>
  );
}

function Heading12() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[215px]">
        Box Légumes Bio Anti-Gaspi (4kg)
      </p>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[28px] relative shrink-0 w-[70.539px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          10.00€
        </p>
      </div>
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[20px] relative shrink-0 w-[46.078px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          28.00€
        </p>
      </div>
    </div>
  );
}

function Badge27() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.695px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -64%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container60() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text22 />
      <Text23 />
      <Badge27 />
    </div>
  );
}

function Button33() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container59() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container60 />
      <Button33 />
    </div>
  );
}

function ProductCard22() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container58 />
        <Heading12 />
        <Container59 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[312px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard21 />
        <ProductCard22 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function ImagePlateauDeFromagesRegionaux() {
  return (
    <div
      className="absolute h-[160px] left-0 top-0 w-[278px]"
      data-name="Image (Plateau de Fromages Régionaux)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAssortimentDeFromagesFermiers}
      />
    </div>
  );
}

function Badge28() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] w-[70.195px]"
      data-name="Badge"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[9px] py-[3px] relative size-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
            À 1.8 KM
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container63() {
  return (
    <div
      className="h-[22px] relative shrink-0 w-[70.195px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Badge28 />
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div
      className="h-[16px] overflow-clip relative shrink-0 w-full"
      data-name="Icon"
    >
      <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-5%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 14.6667 13.3333"
          >
            <path
              d={svgPaths.p1691b500}
              fill="var(--fill-0, #FF637E)"
              id="Vector"
              stroke="var(--stroke-0, #FF637E)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.33333"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon34 />
      </div>
    </div>
  );
}

function Button34() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Container64 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div
      className="absolute content-stretch flex h-[36px] items-start justify-between left-[16px] top-[16px] w-[246px]"
      data-name="Container"
    >
      <Container63 />
      <Button34 />
    </div>
  );
}

function ProductCard24() {
  return (
    <div
      className="h-[160px] overflow-clip relative shrink-0 w-full"
      data-name="ProductCard"
    >
      <ImagePlateauDeFromagesRegionaux />
      <Container62 />
    </div>
  );
}

function Text24() {
  return (
    <div
      className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[61px] not-italic text-[#009fb8] text-[14px] text-center top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          Ferme des Prairies
        </p>
      </div>
    </div>
  );
}

function Icon35() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="Icon">
          <path
            d="M5.25 10.5L8.75 7L5.25 3.5"
            id="Vector"
            stroke="var(--stroke-0, #009FB8)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.16667"
          />
        </g>
      </svg>
    </div>
  );
}

function Button35() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[140.992px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Text24 />
        <Icon35 />
      </div>
    </div>
  );
}

function Icon36() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_1_602)" id="Icon">
          <path
            d={svgPaths.p295e8380}
            fill="var(--fill-0, #FDC700)"
            id="Vector"
            stroke="var(--stroke-0, #FDC700)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_602">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProductCard26() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[19.328px]"
      data-name="ProductCard"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-0 not-italic text-[#030213] text-[12px] top-px whitespace-nowrap">
          5.0
        </p>
      </div>
    </div>
  );
}

function Badge29() {
  return (
    <div
      className="bg-[#eceef2] h-[22px] relative rounded-[8px] shrink-0 w-[53.328px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[9px] py-px relative rounded-[inherit] size-full">
        <Icon36 />
        <ProductCard26 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container65() {
  return (
    <div
      className="content-stretch flex h-[22px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Button35 />
      <Badge29 />
    </div>
  );
}

function Heading13() {
  return (
    <div
      className="h-[40px] overflow-clip relative shrink-0 w-full"
      data-name="Heading 3"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[160px]">
        Plateau de Fromages Régionaux
      </p>
    </div>
  );
}

function Text25() {
  return (
    <div className="h-[28px] relative shrink-0 w-[71.039px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[28px] left-0 not-italic text-[#030213] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">
          18.00€
        </p>
      </div>
    </div>
  );
}

function Text26() {
  return (
    <div className="h-[20px] relative shrink-0 w-[46.125px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[text-decoration-skip-ink:none] absolute decoration-solid font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 line-through not-italic text-[#717182] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
          35.00€
        </p>
      </div>
    </div>
  );
}

function Badge30() {
  return (
    <div
      className="h-[22px] relative rounded-[8px] shrink-0 w-[52.695px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[9px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#fb2c36] text-[12px] whitespace-nowrap">
          -49%
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Container67() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[28px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Text25 />
      <Text26 />
      <Badge30 />
    </div>
  );
}

function Button36() {
  return (
    <div
      className="bg-[#e5f5f8] h-[32px] relative rounded-[8px] shrink-0 w-full"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[119.2px] not-italic text-[#009fb8] text-[14px] text-center top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">
        Réserver
      </p>
    </div>
  );
}

function Container66() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] h-[72px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container67 />
      <Button36 />
    </div>
  );
}

function ProductCard25() {
  return (
    <div className="h-[198px] relative shrink-0 w-full" data-name="ProductCard">
      <div className="content-stretch flex flex-col gap-[12px] items-start pt-[20px] px-[20px] relative size-full">
        <Container65 />
        <Heading13 />
        <Container66 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div
      className="absolute bg-white h-[360px] left-[608px] rounded-[24px] top-0 w-[280px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProductCard24 />
        <ProductCard25 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
    </div>
  );
}

function App3() {
  return (
    <div className="h-[368px] relative shrink-0 w-full" data-name="App">
      <Container47 />
      <Container54 />
      <Container61 />
    </div>
  );
}

function PrimitiveDiv2() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[368px] items-start left-0 overflow-clip pr-[-474px] top-[84px] w-[430px]"
      data-name="Primitive.div"
    >
      <App3 />
    </div>
  );
}

function Section3() {
  return (
    <div
      className="absolute h-[484px] left-[-1px] top-[1862px] w-[430px]"
      data-name="Section"
    >
      <SectionHeader2 />
      <PrimitiveDiv2 />
    </div>
  );
}

function Heading14() {
  return (
    <div
      className="absolute h-[36px] left-0 top-0 w-[398px]"
      data-name="Heading 2"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Black',sans-serif] font-black leading-[36px] left-[calc(50%-0.5px)] not-italic text-[#0a0a0a] text-[26px] text-center top-0 tracking-[0.3955px] whitespace-nowrap">
        Pourquoi choisir ENSTOCK ?
      </p>
    </div>
  );
}

function Icon37() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="Icon">
          <path
            d={svgPaths.p245affc0}
            id="Vector"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p74e3dc0}
            id="Vector_2"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p12c9900}
            id="Vector_3"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d="M3.33333 11.6667H36.6667"
            id="Vector_4"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p3456c5c0}
            id="Vector_5"
            stroke="var(--stroke-0, #4ADE80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Container70() {
  return (
    <div
      className="bg-[#dcfce7] flex-[1_0_0] min-h-px min-w-px relative rounded-[16777200px] w-[80px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] relative size-full">
        <Icon37 />
      </div>
    </div>
  );
}

function Heading15() {
  return (
    <div
      className="h-[28px] relative shrink-0 w-[115.641px]"
      data-name="Heading 3"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-[58px] not-italic text-[#0a0a0a] text-[18px] text-center top-0 tracking-[-0.4395px] whitespace-nowrap">
          Soutien Local
        </p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div
      className="h-[68.25px] relative shrink-0 w-[141px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] left-[70.98px] not-italic text-[#717182] text-[14px] text-center top-px tracking-[-0.1504px] w-[109px]">
          Aidez vos commerçants de quartier
        </p>
      </div>
    </div>
  );
}

function FeatureCard() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[208.25px] items-center relative shrink-0 w-full"
      data-name="FeatureCard"
    >
      <Container70 />
      <Heading15 />
      <Paragraph />
    </div>
  );
}

function Container69() {
  return (
    <div
      className="bg-white col-1 justify-self-stretch relative rounded-[24px] row-1 self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
      />
      <div className="content-stretch flex flex-col items-start pb-px pt-[25px] px-[25px] relative size-full">
        <FeatureCard />
      </div>
    </div>
  );
}

function Icon38() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="Icon">
          <path
            d={svgPaths.p2f6a5b00}
            id="Vector"
            stroke="var(--stroke-0, #3B82F6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p3911f600}
            id="Vector_2"
            stroke="var(--stroke-0, #3B82F6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d="M10 20H10.0167M30 20H30.0167"
            id="Vector_3"
            stroke="var(--stroke-0, #3B82F6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Container72() {
  return (
    <div
      className="bg-[#dbeafe] flex-[1_0_0] min-h-px min-w-px relative rounded-[16777200px] w-[80px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] relative size-full">
        <Icon38 />
      </div>
    </div>
  );
}

function Heading16() {
  return (
    <div
      className="h-[28px] relative shrink-0 w-[140.922px]"
      data-name="Heading 3"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-[70.5px] not-italic text-[#0a0a0a] text-[18px] text-center top-0 tracking-[-0.4395px] whitespace-nowrap">
          Prix Imbattables
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div
      className="h-[45.5px] relative shrink-0 w-[141px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] left-[70.84px] not-italic text-[#717182] text-[14px] text-center top-px tracking-[-0.1504px] w-[141px]">{`Jusqu'à -70% sur vos achats quotidiens`}</p>
      </div>
    </div>
  );
}

function FeatureCard1() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[185.5px] items-center relative shrink-0 w-full"
      data-name="FeatureCard"
    >
      <Container72 />
      <Heading16 />
      <Paragraph1 />
    </div>
  );
}

function Container71() {
  return (
    <div
      className="bg-white col-2 justify-self-stretch relative rounded-[24px] row-1 self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
      />
      <div className="content-stretch flex flex-col items-start pb-px pt-[25px] px-[25px] relative size-full">
        <FeatureCard1 />
      </div>
    </div>
  );
}

function Icon39() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="Icon">
          <path
            d={svgPaths.p1941aa80}
            id="Vector"
            stroke="var(--stroke-0, #F97316)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Container74() {
  return (
    <div
      className="bg-[#ffedd5] flex-[1_0_0] min-h-px min-w-px relative rounded-[16777200px] w-[80px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] relative size-full">
        <Icon39 />
      </div>
    </div>
  );
}

function Heading17() {
  return (
    <div
      className="h-[28px] relative shrink-0 w-[71.109px]"
      data-name="Heading 3"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-[36px] not-italic text-[#0a0a0a] text-[18px] text-center top-0 tracking-[-0.4395px] whitespace-nowrap">
          Rapidité
        </p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div
      className="h-[45.5px] relative shrink-0 w-[141px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] left-[70.95px] not-italic text-[#717182] text-[14px] text-center top-px tracking-[-0.1504px] w-[129px]">
          Réservez en 2 clics, retirez de suite
        </p>
      </div>
    </div>
  );
}

function FeatureCard2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[185.5px] items-center relative shrink-0 w-full"
      data-name="FeatureCard"
    >
      <Container74 />
      <Heading17 />
      <Paragraph2 />
    </div>
  );
}

function Container73() {
  return (
    <div
      className="bg-white col-1 justify-self-stretch relative rounded-[24px] row-2 self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
      />
      <div className="content-stretch flex flex-col items-start pb-px pt-[25px] px-[25px] relative size-full">
        <FeatureCard2 />
      </div>
    </div>
  );
}

function Icon40() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="Icon">
          <path
            d={svgPaths.p975d2f0}
            id="Vector"
            stroke="var(--stroke-0, #F472B6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p12eb4400}
            id="Vector_2"
            stroke="var(--stroke-0, #F472B6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p122c2380}
            id="Vector_3"
            stroke="var(--stroke-0, #F472B6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p1ca85500}
            id="Vector_4"
            stroke="var(--stroke-0, #F472B6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p1d46f220}
            id="Vector_5"
            stroke="var(--stroke-0, #F472B6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
          <path
            d={svgPaths.p2baa4a80}
            id="Vector_6"
            stroke="var(--stroke-0, #F472B6)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Container76() {
  return (
    <div
      className="bg-[#fce7f3] flex-[1_0_0] min-h-px min-w-px relative rounded-[16777200px] w-[80px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] relative size-full">
        <Icon40 />
      </div>
    </div>
  );
}

function Heading18() {
  return (
    <div
      className="h-[28px] relative shrink-0 w-[131.516px]"
      data-name="Heading 3"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[28px] left-[66px] not-italic text-[#0a0a0a] text-[18px] text-center top-0 tracking-[-0.4395px] whitespace-nowrap">
          Anti-gaspillage
        </p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div
      className="h-[45.5px] relative shrink-0 w-[141px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] left-[70.75px] not-italic text-[#717182] text-[14px] text-center top-px tracking-[-0.1504px] w-[138px]">{`Réduisez l'impact écologique ensemble`}</p>
      </div>
    </div>
  );
}

function FeatureCard3() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[185.5px] items-center relative shrink-0 w-full"
      data-name="FeatureCard"
    >
      <Container76 />
      <Heading18 />
      <Paragraph3 />
    </div>
  );
}

function Container75() {
  return (
    <div
      className="bg-white col-2 justify-self-stretch relative rounded-[24px] row-2 self-stretch shrink-0"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
      />
      <div className="content-stretch flex flex-col items-start pb-px pt-[25px] px-[25px] relative size-full">
        <FeatureCard3 />
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div
      className="absolute gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[__258.25px_minmax(0,1fr)] h-[509.75px] left-0 top-[61px] w-[398px]"
      data-name="Container"
    >
      <Container69 />
      <Container71 />
      <Container73 />
      <Container75 />
    </div>
  );
}

function WhyChooseSection() {
  return (
    <div
      className="absolute h-[613.75px] left-[16px] top-[2354px] w-[398px]"
      data-name="WhyChooseSection"
    >
      <Heading14 />
      <Container68 />
    </div>
  );
}

function Heading19() {
  return (
    <div
      className="h-[36px] relative shrink-0 w-[220.945px]"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Black',sans-serif] font-black leading-[36px] not-italic relative shrink-0 text-[#0a0a0a] text-[30px] text-center tracking-[0.3955px] whitespace-nowrap">{`Besoin d'aide ?`}</p>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div
      className="flex-[1_0_0] min-h-px min-w-px relative w-[300px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[150.02px] not-italic text-[#717182] text-[16px] text-center top-[-0.5px] tracking-[-0.3125px] w-[295px]">
          Notre équipe est là pour vous accompagner dans votre démarche
          éco-responsable.
        </p>
      </div>
    </div>
  );
}

function Button37() {
  return (
    <div
      className="bg-[#1a1f2e] h-[48px] relative rounded-[16777200px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[220.516px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[48px] py-[24px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.3125px] whitespace-nowrap">
          Contactez-nous
        </p>
      </div>
    </div>
  );
}

function HelpSection() {
  return (
    <div
      className="content-stretch flex flex-col gap-[24px] h-[204px] items-center relative shrink-0 w-full"
      data-name="HelpSection"
    >
      <Heading19 />
      <Paragraph4 />
      <Button37 />
    </div>
  );
}

function Section4() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[302px] items-start left-[15px] pb-px pt-[49px] px-[49px] rounded-[24px] top-[2968px] w-[398px]"
      data-name="Section"
      style={{
        backgroundImage:
          "linear-gradient(142.809deg, rgb(249, 250, 251) 0%, rgba(243, 244, 246, 0.5) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
      />
      <HelpSection />
    </div>
  );
}

function HeroSection() {
  return (
    <div
      className="absolute h-[378px] left-px top-px w-[428px]"
      data-name="HeroSection"
    />
  );
}

function HeroSection1() {
  return (
    <div
      className="absolute h-[378px] left-px top-px w-[428px]"
      data-name="HeroSection"
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          alt=""
          className="absolute max-w-none object-cover size-full"
          src={imgHeroSection}
        />
        <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.7)] inset-0 to-[rgba(53,53,53,0.7)]" />
      </div>
    </div>
  );
}

function Heading20() {
  return (
    <div
      className="col-1 h-[90px] justify-self-stretch relative row-1 shrink-0"
      data-name="Heading 2"
    >
      <p className="absolute font-['Inter:Black',sans-serif] font-black leading-[45px] left-0 not-italic text-[36px] text-white top-0 tracking-[0.3691px] w-[344px]">
        Les bonnes affaires à portée de clic
      </p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div
      className="col-1 h-[62px] justify-self-stretch relative row-2 self-end shrink-0"
      data-name="Paragraph"
    >
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-[rgba(255,255,255,0.9)] top-[-0.5px] tracking-[-0.3125px] w-[281px]">
        Découvrez des produits locaux et éco-responsables à prix réduits.
      </p>
    </div>
  );
}

function Container78() {
  return (
    <div
      className="absolute gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[215px] left-0 top-0 w-[364px]"
      data-name="Container"
    >
      <Heading20 />
      <Paragraph5 />
    </div>
  );
}

function Button38() {
  return (
    <div
      className="bg-[#009fb8] h-[40px] relative rounded-[16px] w-[147px]"
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-1/2 not-italic text-[14px] text-center text-white top-[7.5px] tracking-[-0.3125px] whitespace-nowrap">
        Trouver une offre
      </p>
    </div>
  );
}

function Button39() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.95)] h-[40px] relative rounded-[16px] flex-1"
      data-name="Button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[16px]"
      />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-1/2 not-italic text-[#009fb8] text-[14px] text-center top-[7.5px] tracking-[-0.3125px] whitespace-nowrap">
        Inscrivez votre commerce
      </p>
    </div>
  );
}

function Container79() {
  return (
    <div
      className="absolute content-stretch flex flex-row gap-[10px] h-[40px] items-center left-0 top-[220px] w-[364px]"
      data-name="Container"
    >
      <Button38 />
      <Button39 />
    </div>
  );
}

function HeroSection2() {
  return (
    <div
      className="-translate-x-1/2 -translate-y-1/2 absolute h-[346px] left-1/2 top-[200px] w-[364px]"
      data-name="HeroSection"
    >
      <Container78 />
      <Container79 />
    </div>
  );
}

function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 2;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="absolute left-0 top-[-2px] w-[430px]"
      style={{ height: 330, overflow: "hidden" }}
      data-name="HeroSlideshow"
    >
      {/* Slides track */}
      <div
        style={{
          display: "flex",
          width: `${totalSlides * 100}%`,
          height: "100%",
          transform: `translateX(-${(currentSlide / totalSlides) * 100}%)`,
          transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* ─── Slide 1 : Hero actuel ─── */}
        <div style={{ width: `${100 / totalSlides}%`, height: "100%", flexShrink: 0, position: "relative" }}>
          {/* Background image + overlay */}
          <img
            alt=""
            src={imgHeroSection}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.68), rgba(30,30,30,0.75))" }} />

          {/* Content */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 364 }}>
            <p style={{ color: "white", fontSize: 34, fontWeight: 900, lineHeight: 1.2, marginBottom: 10, letterSpacing: 0.3 }}>
              Les bonnes affaires à portée de clic
            </p>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: 15, lineHeight: 1.5, marginBottom: 20 }}>
              Découvrez des produits locaux et éco-responsables à prix réduits.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1, height: 42, background: "#009fb8", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(0,159,184,0.45)" }}>
                <span style={{ color: "white", fontSize: 14, fontWeight: 600, fontFamily: "Inter, sans-serif" }}>Trouver une offre</span>
              </div>
              <div style={{ flex: 1, height: 42, background: "rgba(255,255,255,0.95)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.6)" }}>
                <span style={{ color: "#009fb8", fontSize: 14, fontWeight: 600, fontFamily: "Inter, sans-serif" }}>Mon commerce</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Slide 2 : Promo Naturalia ─── */}
        <div style={{ width: `${100 / totalSlides}%`, height: "100%", flexShrink: 0, position: "relative", background: "linear-gradient(135deg, #064e3b 0%, #047857 45%, #059669 100%)" }}>
          {/* Decorative shapes */}
          <div style={{ position: "absolute", right: -50, top: -50, width: 260, height: 260, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
          <div style={{ position: "absolute", right: 30, bottom: -60, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
          <div style={{ position: "absolute", left: -30, bottom: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(167,243,208,0.1)" }} />
          {/* Leaf pattern overlay */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 75% 40%, rgba(52,211,153,0.2) 0%, transparent 60%)" }} />

          {/* Content */}
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 28px" }}>
            {/* Partner badge */}
            <div style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)", borderRadius: 20, padding: "5px 12px", marginBottom: 14, border: "1px solid rgba(255,255,255,0.2)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
              <span style={{ color: "rgba(255,255,255,0.95)", fontSize: 10.5, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase", fontFamily: "Inter, sans-serif" }}>Partenaire ENSTOCK</span>
            </div>

            {/* Brand */}
            <p style={{ color: "rgba(167,243,208,0.9)", fontSize: 12, fontWeight: 500, marginBottom: 4, letterSpacing: 0.3, fontFamily: "Inter, sans-serif" }}>
              Naturalia · Épicerie Bio
            </p>

            {/* Headline */}
            <p style={{ color: "white", fontSize: 26, fontWeight: 900, lineHeight: 1.2, marginBottom: 6, fontFamily: "Inter, sans-serif" }}>
              Fruits &amp; Légumes Bio
              <br />
              <span style={{ color: "#6ee7b7" }}>jusqu'à -40%</span> cette semaine
            </p>

            {/* Sub */}
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, lineHeight: 1.45, marginBottom: 20, fontFamily: "Inter, sans-serif" }}>
              Commandez vos paniers de saison et récupérez-les en magasin.
            </p>

            {/* CTA row */}
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ height: 42, background: "white", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 22px", boxShadow: "0 4px 14px rgba(0,0,0,0.2)" }}>
                <span style={{ color: "#059669", fontSize: 14, fontWeight: 700, fontFamily: "Inter, sans-serif" }}>Voir les offres →</span>
              </div>
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "Inter, sans-serif" }}>Jusqu'au 31 mars</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Dots indicator ─── */}
      <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6, zIndex: 2 }}>
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            style={{
              width: i === currentSlide ? 22 : 7,
              height: 7,
              borderRadius: 4,
              background: i === currentSlide ? "white" : "rgba(255,255,255,0.45)",
              border: "none",
              padding: 0,
              cursor: "pointer",
              transition: "width 0.3s ease, background 0.3s ease",
              outline: "none",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function NearbyMerchantsCarousel() {
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "requesting" | "granted" | "denied"
  >("idle");

  const merchants = [
    {
      id: 1,
      name: "Restaurant Le Manta",
      merchantLink: "Boulangerie Louise",
      city: "Saint-Paul",
      distance: "193 m",
      rating: "4.5",
      openUntil: "15:00",
      isOpen: true,
      photo:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    },
    {
      id: 2,
      name: "Chez Élise",
      merchantLink: "Chez Élise",
      city: "Saint-Denis",
      distance: "215 m",
      rating: "4.3",
      openUntil: "20:00",
      isOpen: true,
      photo:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
    },
    {
      id: 3,
      name: "Bio & Nature",
      merchantLink: "Bio & Nature",
      city: "Le Port",
      distance: "340 m",
      rating: "4.7",
      openUntil: "19:30",
      isOpen: true,
      photo:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80",
    },
    {
      id: 4,
      name: "Boulangerie Créole",
      merchantLink: "Boulangerie Créole",
      city: "Sainte-Marie",
      distance: "450 m",
      rating: "4.6",
      openUntil: "18:00",
      isOpen: true,
      photo:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80",
    },
    {
      id: 5,
      name: "Le Marché Fleuri",
      merchantLink: "Le Marché Fleuri",
      city: "Saint-André",
      distance: "620 m",
      rating: "4.4",
      openUntil: null,
      isOpen: false,
      photo:
        "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&q=80",
    },
  ];

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("denied");
      return;
    }
    setLocationStatus("requesting");
    navigator.geolocation.getCurrentPosition(
      () => setLocationStatus("granted"),
      () => setLocationStatus("denied"),
      { timeout: 8000 }
    );
  }, []);

  const locationLabel =
    locationStatus === "requesting"
      ? "Détection en cours…"
      : locationStatus === "granted"
        ? "Saint-Denis, La Réunion"
        : locationStatus === "denied"
          ? "Activez la géolocalisation"
          : "";

  return (
    <div
      className="absolute left-0 w-[430px]"
      style={{ top: 1114, height: 280 }}
      data-name="NearbyMerchantsCarousel"
    >
      {/* ── Header : même style que SectionHeader ── */}
      <div className="absolute content-stretch flex h-[36px] items-center justify-between left-[16px] top-[0px] w-[398px]">
        {/* Titre */}
        <div className="relative shrink-0">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[32px] not-italic text-[#0a0a0a] text-[24px] tracking-[0.0703px] whitespace-nowrap">
            Près de chez vous
          </p>
        </div>
        {/* Voir tout + localisation */}
        <div className="flex flex-col items-end gap-[2px]">
          <button
            className="flex items-center gap-[4px] bg-transparent border-0 cursor-pointer p-0"
            style={{ outline: "none" }}
          >
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic text-[#009fb8] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
              Voir tout
            </p>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="#009fb8"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5.25 10.5L8.75 7L5.25 3.5" />
            </svg>
          </button>
          {/* Localisation sous-titre */}
          <div className="flex items-center gap-[3px]">
            {locationStatus === "granted" && (
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#009fb8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            )}
            {locationStatus === "requesting" && (
              <span
                className="inline-block rounded-full bg-[#f59e0b]"
                style={{ width: 6, height: 6, flexShrink: 0 }}
              />
            )}
            <p
              className={`font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic text-[11px] tracking-[-0.1504px] whitespace-nowrap ${
                locationStatus === "denied"
                  ? "text-[#717182]"
                  : "text-[#717182]"
              }`}
            >
              {locationLabel}
            </p>
          </div>
        </div>
      </div>

      {/* ── Horizontal cards scroll ── */}
      <div
        className="absolute left-0 w-full"
        style={{
          top: 48,
          overflowX: "auto",
          display: "flex",
          gap: 12,
          paddingLeft: 16,
          scrollbarWidth: "none",
        }}
      >
        {merchants.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-[24px] relative shrink-0"
            style={{
              width: 280,
              border: "1px solid rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            {/* ── Photo area (identique aux ProductCard existantes) ── */}
            <div
              className="relative shrink-0"
              style={{ height: 160, width: 278, overflow: "hidden" }}
            >
              <img
                src={m.photo}
                alt={m.name}
                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              />

              {/* Badge distance (style Badge existant : bg-white/95, text-[#009fb8], rounded-[8px]) */}
              <div className="absolute content-stretch flex h-[36px] items-start justify-between left-[16px] top-[16px] w-[246px]">
                <div className="bg-[rgba(255,255,255,0.95)] h-[22px] relative rounded-[8px] shrink-0">
                  <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full px-[9px] py-[3px]">
                    <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic shrink-0 text-[#009fb8] text-[12px] whitespace-nowrap">
                      À {m.distance}
                    </p>
                  </div>
                </div>

                {/* Badge ouvert/fermé (style Badge1 existant : bg-[#a8e10c] / rouge) */}
                <div
                  className={`h-[22px] relative rounded-[8px] shrink-0 ${m.isOpen ? "bg-[#a8e10c]" : "bg-[rgba(0,0,0,0.55)]"}`}
                >
                  <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full px-[9px] py-[3px]">
                    <p className="font-['Inter:Black',sans-serif] font-black leading-[16px] not-italic shrink-0 text-[12px] text-white whitespace-nowrap">
                      {m.isOpen
                        ? `Ouvert · ${m.openUntil}`
                        : "Fermé"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Heart button (style Button9 existant) */}
              <div className="absolute" style={{ top: 16, right: 16 }}>
                <div className="bg-[rgba(255,255,255,0.95)] relative rounded-[16777200px] shrink-0 size-[36px]">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#717182"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Infos (même style que les info-cards existantes) ── */}
            <div className="flex flex-col gap-[6px] px-[16px] py-[12px]">
              {/* Nom du marchand (bold, #0a0a0a) */}
              <p className="font-['Inter:Bold',sans-serif] font-bold leading-[20px] not-italic text-[#0a0a0a] text-[14px] tracking-[-0.1504px] whitespace-nowrap truncate">
                {m.name}
              </p>

              {/* Lien marchand + note (même style Text3 / #009fb8) */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[4px]">
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic text-[#009fb8] text-[13px] tracking-[-0.1504px] whitespace-nowrap">
                    {m.city}
                  </p>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="#009fb8"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5.25 10.5L8.75 7L5.25 3.5" />
                  </svg>
                </div>

                {/* Note ★ (FDC700 comme existant) */}
                <div className="flex items-center gap-[4px]">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="#FDC700" stroke="#FDC700" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0">
                    <path d="M6 1l1.545 3.13L11 4.635l-2.5 2.435.59 3.44L6 8.86l-3.09 1.65.59-3.44L1 4.635l3.455-.505z" />
                  </svg>
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic text-[#0a0a0a] text-[12px] whitespace-nowrap">
                    {m.rating}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Sentinel right padding */}
        <div className="shrink-0 w-[4px]" />
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div
      className="absolute h-[330px] left-0 top-[-2px] w-[430px]"
      data-name="Container"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover opacity-0 pointer-events-none size-full"
        src={imgContainer}
      />
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <HeroSection />
        <HeroSection1 />
        <HeroSection2 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  );
}

function Icon41() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Icon">
          <path
            d={svgPaths.pcddfd00}
            id="Vector"
            stroke="var(--stroke-0, #717182)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d="M17.5 17.5L13.9167 13.9167"
            id="Vector_2"
            stroke="var(--stroke-0, #717182)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
      </svg>
    </div>
  );
}

function Input() {
  return (
    <div
      className="flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[8px]"
      data-name="Input"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          Rechercher près de chez vous...
        </p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div
      className="flex-[1_0_0] h-[36px] min-h-px min-w-px relative"
      data-name="Container"
    >
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
          <Icon41 />
          <Input />
        </div>
      </div>
    </div>
  );
}

function Icon42() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d={svgPaths.p14548f00}
            id="Vector"
            stroke="var(--stroke-0, #030213)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d={svgPaths.p17781bc0}
            id="Vector_2"
            stroke="var(--stroke-0, #030213)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function SearchBar1() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[62.719px]"
      data-name="SearchBar"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[16px] left-[31.5px] not-italic text-[#030213] text-[12px] text-center top-px whitespace-nowrap">
          Saint-Paul
        </p>
      </div>
    </div>
  );
}

function Button40() {
  return (
    <div
      className="bg-[#eceef2] h-[32px] relative rounded-[14px] shrink-0 w-[104.719px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center justify-center px-[10px] relative size-full">
        <Icon42 />
        <SearchBar1 />
      </div>
    </div>
  );
}

function SearchBar() {
  return (
    <div
      className="absolute bg-white content-stretch flex gap-[8px] h-[50px] items-center left-[16px] px-[7px] py-px rounded-[16px] top-[355px] w-[398px]"
      data-name="SearchBar"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
      />
      <Container80 />
      <Button40 />
    </div>
  );
}

function MainContent() {
  return (
    <div
      className="h-[3460px] relative shrink-0 w-full"
      data-name="Main Content"
    >
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <WhyChooseSection />
      <Section4 />
      <HeroSlideshow />
      <NearbyMerchantsCarousel />
    </div>
  );
}

function Container() {
  return (
    <div
      className="absolute bg-white content-stretch flex flex-col h-[3604px] items-start left-0 pt-[144px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] top-0 w-[430px]"
      data-name="Container"
    >
      <MainContent />
    </div>
  );
}

function Icon43() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M2.66667 8H13.3333"
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d="M2.66667 4H13.3333"
            id="Vector_2"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d="M2.66667 12H13.3333"
            id="Vector_3"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button41() {
  return (
    <div
      className="relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Icon43 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[28px] shrink-0 w-[92.523px]" data-name="Heading 1" />
  );
}

function Icon44() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d={svgPaths.p399eca00}
            id="Vector"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d={svgPaths.pc93b400}
            id="Vector_2"
            stroke="var(--stroke-0, #0A0A0A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  );
}

function Button42() {
  return (
    <div
      className="relative rounded-[16777200px] shrink-0 size-[36px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] relative size-full">
        <Icon44 />
      </div>
    </div>
  );
}

function AnnouncementBar() {
  const messages = [
    "🌿 NOUVEAU · Trouvez des produits bio en bons plans avec Naturalia",
    "🔥 VENTES FLASH · Découvrez les meilleures offres de la semaine",
    "🥕 PROMO · -30% sur les paniers légumes de saison ce weekend",
    "📦 CLICK & COLLECT · Disponible dans 50+ commerces locaux près de chez vous",
    "⭐ TOP VENDEURS · Boulangeries, épiceries et artisans en réduction",
  ];
  const text = messages.join("     •     ");

  return (
    <>
      <style>{`
        @keyframes ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker-scroll 35s linear infinite;
          will-change: transform;
        }
        .ticker-track:hover { animation-play-state: paused; }
      `}</style>
      <div
        style={{
          height: 36,
          background:
            "linear-gradient(90deg, #007d92 0%, #009FB7 50%, #00b8d4 100%)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          width: "100%",
          flexShrink: 0,
        }}
      >
        <div
          className="ticker-track"
          style={{ display: "inline-flex", whiteSpace: "nowrap" }}
        >
          <span
            style={{
              color: "rgba(255,255,255,0.95)",
              fontSize: 11.5,
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              letterSpacing: 0.1,
              paddingRight: 80,
            }}
          >
            {text}
          </span>
          <span
            style={{
              color: "rgba(255,255,255,0.95)",
              fontSize: 11.5,
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              letterSpacing: 0.1,
              paddingRight: 80,
            }}
          >
            {text}
          </span>
        </div>
      </div>
    </>
  );
}

function Container81() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-center justify-between px-[12px] relative size-full">
        {/* ── Left : Hamburger menu ── */}
        <button
          className="relative flex items-center justify-center shrink-0 bg-transparent border-0 cursor-pointer rounded-[12px]"
          style={{ width: 44, height: 44 }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            stroke="#0a0a0a"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <line x1="2.5" y1="5.5" x2="19.5" y2="5.5" />
            <line x1="2.5" y1="11" x2="19.5" y2="11" />
            <line x1="2.5" y1="16.5" x2="19.5" y2="16.5" />
          </svg>
        </button>

        {/* ── Centre : Logo (centré absolument) ── */}
        <div
          className="absolute left-1/2 -translate-x-1/2 overflow-hidden pointer-events-none"
          style={{ width: 120, height: 32 }}
        >
          <img
            alt="ENSTOCK"
            className="h-full w-full object-contain"
            src={imgLogoTestIa01C1}
          />
        </div>

        {/* ── Right : panier + notifications ── */}
        <div className="flex items-center gap-[4px]">
          {/* Cloche notifications */}
          <button
            className="relative flex items-center justify-center shrink-0 bg-transparent border-0 cursor-pointer rounded-[12px]"
            style={{ width: 44, height: 44 }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {/* Badge rouge */}
            <span
              className="absolute bg-[#FF7E5F] rounded-full"
              style={{
                width: 8,
                height: 8,
                top: 10,
                right: 10,
                border: "1.5px solid white",
              }}
            />
          </button>

          {/* Panier */}
          <button
            className="relative flex items-center justify-center shrink-0 bg-transparent border-0 cursor-pointer rounded-[12px]"
            style={{ width: 44, height: 44 }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {/* Badge nombre articles */}
            <span
              className="absolute flex items-center justify-center bg-[#009fb8] rounded-full"
              style={{
                width: 16,
                height: 16,
                top: 6,
                right: 6,
                border: "1.5px solid white",
              }}
            >
              <span
                style={{
                  color: "white",
                  fontSize: 9,
                  fontWeight: 800,
                  fontFamily: "Inter, sans-serif",
                  lineHeight: 1,
                }}
              >
                3
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div
      className="absolute flex flex-col left-0 top-0 w-[430px]"
      data-name="Header"
      style={{
        height: 144,
        zIndex: 10,
        background: "white",
      }}
    >
      {/* ── Couche 1 : Ticker d'annonces ── */}
      <AnnouncementBar />

      {/* ── Couches 2+3 : Nav + Search ── */}
      <div
        className="flex flex-col w-full"
        style={{
          flex: 1,
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
          boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
        }}
      >
        {/* Couche 2 : Logo + nav icons (56px) */}
        <Container81 />

        {/* Couche 3 : Barre de recherche (44px) */}
        <div
          className="flex items-center w-full"
          style={{ height: 52, paddingLeft: 12, paddingRight: 12, paddingBottom: 8 }}
        >
          <div
            className="flex items-center w-full rounded-[12px] overflow-hidden"
            style={{
              height: 42,
              background: "#f0f2f5",
            }}
          >
            {/* Chip localisation */}
            <button
              className="flex items-center shrink-0 bg-transparent border-0 cursor-pointer"
              style={{ gap: 4, paddingLeft: 10, paddingRight: 8, height: "100%" }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#009fb8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span
                className="font-['Inter:Medium',sans-serif]"
                style={{
                  fontSize: 12,
                  color: "#009fb8",
                  whiteSpace: "nowrap",
                  fontWeight: 600,
                }}
              >
                Saint-Denis
              </span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#009fb8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {/* Séparateur vertical */}
            <div
              className="shrink-0 bg-[rgba(0,0,0,0.12)]"
              style={{ width: 1, height: 18 }}
            />

            {/* Zone de recherche */}
            <div
              className="flex items-center flex-1"
              style={{ gap: 6, paddingLeft: 10, paddingRight: 8 }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9ca3af"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span
                className="font-['Inter:Regular',sans-serif] truncate"
                style={{ fontSize: 13, color: "#9ca3af" }}
              >
                Rechercher un produit…
              </span>
            </div>

            {/* Bouton filtres */}
            <button
              className="flex items-center justify-center shrink-0 border-0 cursor-pointer rounded-[8px]"
              style={{
                width: 30,
                height: 30,
                marginRight: 3,
                background: "#009fb8",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="16" y2="12" />
                <line x1="4" y1="18" x2="12" y2="18" />
                <circle cx="18" cy="6" r="2.5" fill="white" stroke="white" />
                <circle cx="19" cy="12" r="2.5" fill="white" stroke="white" />
                <circle cx="16" cy="18" r="2.5" fill="white" stroke="white" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon45() {
  return (
    <div
      className="flex-[1_0_0] min-h-px min-w-px relative w-[20px]"
      data-name="Icon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div
          className="absolute bottom-[12.5%] left-[37.5%] right-[37.5%] top-1/2"
          data-name="Vector"
        >
          <div className="absolute inset-[-11.11%_-16.67%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 6.66667 9.16667"
            >
              <g id="Vector">
                <path
                  d={svgPaths.p12f93600}
                  fill="var(--fill-0, #009FB8)"
                  fillOpacity="0.2"
                />
                <path
                  d={svgPaths.p12f93600}
                  stroke="var(--stroke-0, #009FB8)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.66667"
                />
              </g>
            </svg>
          </div>
        </div>
        <div
          className="absolute inset-[8.34%_12.5%_12.5%_12.5%]"
          data-name="Vector"
        >
          <div className="absolute inset-[-5.26%_-5.56%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 16.6667 17.4996"
            >
              <path
                d={svgPaths.p29aa3400}
                fill="var(--fill-0, #009FB8)"
                fillOpacity="0.2"
                id="Vector"
                stroke="var(--stroke-0, #009FB8)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.66667"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text27() {
  return (
    <div className="h-[16px] relative shrink-0 w-[42.102px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[21.5px] not-italic text-[#009fb8] text-[12px] text-center top-px whitespace-nowrap">
          Accueil
        </p>
      </div>
    </div>
  );
}

function Button43() {
  return (
    <div
      className="h-[56px] relative rounded-[10px] shrink-0 w-[74.102px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center py-[8px] relative size-full">
        <Icon45 />
        <Text27 />
      </div>
    </div>
  );
}

function Icon46() {
  return (
    <div
      className="flex-[1_0_0] min-h-px min-w-px relative w-[20px]"
      data-name="Icon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div
          className="absolute inset-[12.5%_20.83%_20.83%_12.5%]"
          data-name="Vector"
        >
          <div className="absolute inset-[-6.25%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 15 15"
            >
              <path
                d={svgPaths.p32110270}
                id="Vector"
                stroke="var(--stroke-0, #0A0A0A)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.66667"
              />
            </svg>
          </div>
        </div>
        <div
          className="absolute inset-[69.58%_12.5%_12.5%_69.58%]"
          data-name="Vector"
        >
          <div className="absolute inset-[-23.26%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 5.25 5.25"
            >
              <path
                d={svgPaths.p2b5f6e80}
                id="Vector"
                stroke="var(--stroke-0, #0A0A0A)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.66667"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text28() {
  return (
    <div className="h-[16px] relative shrink-0 w-[66.273px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[33px] not-italic text-[#717182] text-[12px] text-center top-px whitespace-nowrap">
          Rechercher
        </p>
      </div>
    </div>
  );
}

function Button44() {
  return (
    <div
      className="h-[56px] relative rounded-[10px] shrink-0 w-[98.273px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center py-[8px] relative size-full">
        <Icon46 />
        <Text28 />
      </div>
    </div>
  );
}

function Icon47() {
  return (
    <div
      className="flex-[1_0_0] min-h-px min-w-px relative w-[20px]"
      data-name="Icon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[12.5%_8.33%]" data-name="Vector">
          <div className="absolute inset-[-5.56%_-5%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 18.3333 16.6667"
            >
              <path
                d={svgPaths.p28b04880}
                id="Vector"
                stroke="var(--stroke-0, #0A0A0A)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.66667"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text29() {
  return (
    <div className="h-[16px] relative shrink-0 w-[41.148px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[21px] not-italic text-[#717182] text-[12px] text-center top-px whitespace-nowrap">
          Favoris
        </p>
      </div>
    </div>
  );
}

function Button45() {
  return (
    <div
      className="h-[56px] relative rounded-[10px] shrink-0 w-[73.148px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center py-[8px] relative size-full">
        <Icon47 />
        <Text29 />
      </div>
    </div>
  );
}

function Icon48() {
  return (
    <div
      className="flex-[1_0_0] min-h-px min-w-px relative w-[20px]"
      data-name="Icon"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div
          className="absolute inset-[62.5%_20.83%_12.5%_20.83%]"
          data-name="Vector"
        >
          <div className="absolute inset-[-16.67%_-7.14%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 13.3333 6.66667"
            >
              <path
                d={svgPaths.p6877e0}
                id="Vector"
                stroke="var(--stroke-0, #0A0A0A)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.66667"
              />
            </svg>
          </div>
        </div>
        <div
          className="absolute inset-[12.5%_33.33%_54.17%_33.33%]"
          data-name="Vector"
        >
          <div className="absolute inset-[-12.5%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 8.33333 8.33333"
            >
              <path
                d={svgPaths.p3ffa2780}
                id="Vector"
                stroke="var(--stroke-0, #0A0A0A)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.66667"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Text30() {
  return (
    <div className="h-[16px] relative shrink-0 w-[30.461px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[15px] not-italic text-[#717182] text-[12px] text-center top-px whitespace-nowrap">
          Profil
        </p>
      </div>
    </div>
  );
}

function Button46() {
  return (
    <div
      className="h-[56px] relative rounded-[10px] shrink-0 w-[62.461px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center py-[8px] relative size-full">
        <Icon48 />
        <Text30 />
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[72px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[29.5px] pr-[29.516px] relative size-full">
          <Button43 />
          <Button44 />
          <Button45 />
          <Button46 />
        </div>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0.6)] content-stretch flex flex-col h-[73px] items-start left-0 pt-px top-[3378px] w-[430px]"
      data-name="BottomNav"
    >
      <div
        aria-hidden="true"
        className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t inset-0 pointer-events-none"
      />
      <Container82 />
    </div>
  );
}

function App() {
  return (
    <div
      className="absolute bg-white h-[1097px] left-0 top-0 w-[430px]"
      data-name="App"
    >
      <Container />
      <Header />
      <BottomNav />
    </div>
  );
}

export default function AccuelEnstock() {
  return (
    <div className="bg-white relative size-full" data-name="Accuel - Enstock">
      <App />
    </div>
  );
}
