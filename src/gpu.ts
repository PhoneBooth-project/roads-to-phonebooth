// Which renderer draws the picture: three's WebGPU renderer when the browser really has WebGPU, else three's
// WebGLRenderer. ?gpu=webgl asks for WebGL. The WebGPU code is in webgpu.ts, a chunk of its own (the import()
// below; the build uses --splitting), so a browser without WebGPU never downloads it.
import { WebGLRenderer, type Camera, type Scene } from "three";

/** What the rest of the page needs from a renderer: both of three's renderers have it. */
export interface Painter {
  shadowMap: { enabled: boolean; type: number };
  domElement: HTMLCanvasElement;
  setPixelRatio(r: number): void;
  getPixelRatio(): number;
  setSize(w: number, h: number, style?: boolean): void;
}
export interface Gpu { renderer: Painter; draw: (scene: Scene, camera: Camera) => void; canvas: HTMLCanvasElement; kind: "webgl" | "webgpu"; why: string }

const within = <T>(p: Promise<T>, ms: number, what: string) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error(`${what} did not answer in ${ms / 1000} s`)), ms))]);

/** `why` is empty, or says why WebGPU was asked for and not used. */
export async function makeRenderer(canvas: HTMLCanvasElement, want: string | null, onError: (m: string) => void): Promise<Gpu> {
  let why = "";
  if (want !== "webgl") {
    try {
      const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;   // the cast: WebGPU is not in every lib.dom yet
      if (!gpu) throw new Error(want === "webgpu" ? "this browser has no WebGPU" : "");   // not asked for and not there: no message
      if (!(await within(gpu.requestAdapter(), 8000, "WebGPU adapter"))) throw new Error("WebGPU gave no adapter");
      const { startWebGPU } = await import("./webgpu");
      const started = await startWebGPU(canvas, onError, (p) => within(p, 8000, "WebGPU device"));
      return { renderer: started.renderer as unknown as Painter, draw: started.draw, canvas, kind: "webgpu", why: "" };   // the cast: three types its two renderers apart
    } catch (e) {
      why = String((e as Error)?.message ?? e);
      const clean = canvas.cloneNode(false) as HTMLCanvasElement; canvas.replaceWith(clean); canvas = clean;   // the first canvas may already belong to WebGPU: WebGL gets a fresh one
    }
  }
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  return { renderer, draw: (scene, camera) => renderer.render(scene, camera), canvas, kind: "webgl", why };
}
