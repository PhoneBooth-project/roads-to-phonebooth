// The page around the picture: its icons, a short way to find an element, and the list of page errors.
import { createIcons, PersonWalking, PersonRunning, PersonCycling, Eye, Bus, Map as MapIcon, Video, Play, Pause, MapPin, Landmark, Store, Trees, ArrowUp, CornerUpLeft, CornerUpRight, Undo2, Flag, Drone, Waves, FolderGit2, ChevronLeft } from "lucide";

export const ICONS = { icons: { PersonWalking, PersonRunning, PersonCycling, Eye, Bus, Map: MapIcon, Video, Play, Pause, MapPin, Landmark, Store, Trees, ArrowUp, CornerUpLeft, CornerUpRight, Undo2, Flag, Drone, Waves, FolderGit2, ChevronLeft } };
createIcons(ICONS);
// Every id asked for is in index.html, so the answer is taken as found; the caller says which kind of element it is
export const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
export const errors: string[] = [];
addEventListener("error", (e) => errors.push(e.message));
addEventListener("unhandledrejection", (e) => errors.push(String(e.reason)));
export const loading = $("#loading");
