/**
 * One room and one close detail per service, keyed by service slug.
 *
 * STAND-INS: these are crops of the hero film frames and public/images/hero.png,
 * because the generated photos could not be made (Higgsfield daily limit).
 * To swap a real one in, overwrite the file in public/images/rooms/ (same name,
 * WebP, about 2400px wide) and update its alt text here. These are never job
 * photos: do not label them as our work or pair them as before and after.
 */
import type { StaticImageData } from "next/image";
import fireRoom from "@/public/images/rooms/fire-room.webp";
import fireDetail from "@/public/images/rooms/fire-detail.webp";
import waterRoom from "@/public/images/rooms/water-room.webp";
import waterDetail from "@/public/images/rooms/water-detail.webp";
import floodRoom from "@/public/images/rooms/flood-room.webp";
import floodDetail from "@/public/images/rooms/flood-detail.webp";
import moldRoom from "@/public/images/rooms/mold-room.webp";
import moldDetail from "@/public/images/rooms/mold-detail.webp";
import asbestosRoom from "@/public/images/rooms/asbestos-room.webp";
import asbestosDetail from "@/public/images/rooms/asbestos-detail.webp";

export type Photo = { src: StaticImageData; alt: string };
export type Room = { room: Photo; detail: Photo };

export const ROOMS: Record<string, Room> = {
  "fire-damage-restoration": {
    room: { src: fireRoom, alt: "A living room with two lit lamps in front of a sunset window" },
    detail: { src: fireDetail, alt: "Stacked stone wall beside a lit wall lamp at dusk" },
  },
  "water-damage-restoration": {
    room: { src: waterRoom, alt: "A living room with a polished wood floor at sunset" },
    detail: { src: waterDetail, alt: "Lamplight reflected on wood floorboards" },
  },
  "flood-damage-recovery": {
    room: { src: floodRoom, alt: "A lamp-lit room with a wide dry wood floor at dusk" },
    detail: { src: floodDetail, alt: "Close view of wood floorboards in warm light" },
  },
  "mold-remediation": {
    room: { src: moldRoom, alt: "A bright room framed by a wide doorway at sunset" },
    detail: { src: moldDetail, alt: "A lit table lamp beside an armchair and window" },
  },
  "asbestos-abatement": {
    room: { src: asbestosRoom, alt: "Tall doors opening into a lit hall and sitting room" },
    detail: { src: asbestosDetail, alt: "Ceiling molding with a warm cove light" },
  },
};
