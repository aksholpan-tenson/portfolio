"use client";

import { useState } from "react";
import { PixelSprite } from "./PixelSprite";

// A tiny tribute to my Desktop Pet app: a pixel cat carries a file across
// the "desktop" and drops it into the matching folder, then walks back.
// The whole loop is CSS animation; React only switches the file category
// at the end of each loop.

const CAT_BODY = [
  "..........O...O.",
  ".........OPO.OPO",
  ".........OBBBBBO",
  "O........OBEBBEO",
  "OB.......OBBBBPO",
  ".OB......OBBBBBO",
  "..OBOOOOOOBBBBO.",
  "...OBBBBBBBBBBO.",
  "...OBBBBBBBBBO..",
  "...OSSSSSSSSSO..",
];
const CAT_LEGS_A = ["..OBO.....OBO...", "..OO......OO...."];
const CAT_LEGS_B = ["....OBO.OBO.....", "....OO..OO......"];

const CAT_COLORS = {
  O: "#10213f",
  B: "#ffffff",
  S: "#c9d8ee",
  E: "#10213f",
  P: "#ff8fb8",
};

const FILE = [
  "OOOOO...",
  "OWWWOO..",
  "OWWWOWO.",
  "OWWWOOOO",
  "OWWWWWWO",
  "OCCCCCWO",
  "OWWWWWWO",
  "OCCCCWWO",
  "OWWWWWWO",
  "OOOOOOOO",
];

const FOLDER = [
  ".OOOOO........",
  "OYYYYYO.......",
  "OYYYYYOOOOOOOO",
  "OYYYYYYYYYYYYO",
  "OHHHHHHHHHHHHO",
  "OYYYYYYYYYYYYO",
  "OYYYYYYYYYYYYO",
  "OYYYYYYYYYYYYO",
  "OYYYYYYYYYYYYO",
  "OSSSSSSSSSSSSO",
  "OOOOOOOOOOOOOO",
];

const FOLDER_COLORS = {
  O: "#6b4a12",
  Y: "#ffd76a",
  H: "#fff1b8",
  S: "#e0a93a",
};

// Same categories the real app sorts files into.
const CATEGORIES = [
  { name: "Documents", color: "#2f7de1" },
  { name: "Images", color: "#22b35e" },
  { name: "Archives", color: "#f08c1a" },
  { name: "Music", color: "#e5489a" },
];

export type PetSceneText = {
  windowTitle: string;
  bubble: string; // "{folder}" is replaced with the folder name
  caption: string;
  link: string;
};

export function DesktopPetScene({
  href,
  text,
}: {
  href?: string;
  text: PetSceneText;
}) {
  const [index, setIndex] = useState(0);
  const category = CATEGORIES[index];

  return (
    <figure className="aero-window">
      <div className="aero-titlebar">
        <span className="truncate">{text.windowTitle}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="aero-control">_</span>
          <span className="aero-control">□</span>
          <span className="aero-control aero-control-close">×</span>
        </span>
      </div>

      <div className="pet-scene" aria-hidden="true">
        <span className="pet-cloud pet-cloud-1" />
        <span className="pet-cloud pet-cloud-2" />
        <span className="pet-hill" />

        <div className="pet-track">
          <div
            className="pet-walker"
            onAnimationIteration={(e) => {
              if (e.animationName === "pet-walk") {
                setIndex((i) => (i + 1) % CATEGORIES.length);
              }
            }}
          >
            <div className="pet-item">
              <PixelSprite
                rows={FILE}
                colors={{ O: "#10213f", W: "#ffffff", C: category.color }}
                className="h-full w-full"
              />
            </div>
            <div className="pet-hop">
              <div className="pet-flip">
                <PixelSprite
                  rows={[...CAT_BODY, ...CAT_LEGS_A]}
                  colors={CAT_COLORS}
                  className="pet-frame pet-frame-a"
                />
                <PixelSprite
                  rows={[...CAT_BODY, ...CAT_LEGS_B]}
                  colors={CAT_COLORS}
                  className="pet-frame pet-frame-b"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pet-folder">
          <PixelSprite rows={FOLDER} colors={FOLDER_COLORS} className="h-full w-full" />
          <span className="pet-folder-label">{category.name}</span>
        </div>

        <p className="pet-bubble">{text.bubble.replace("{folder}", category.name)}</p>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-base text-muted">
        <span>{text.caption}</span>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-link font-pixel text-[10px] text-accent hover:underline"
          >
            {text.link}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
