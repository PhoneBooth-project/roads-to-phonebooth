// The WebGPU side of gpu.ts. A file of its own: the build (--splitting) puts it and three's WebGPU code in one chunk
// that only gpu.ts asks for, and only when the browser has WebGPU.
import type { Camera, Fog, Scene } from "three";
import { WebGPURenderer, DirectRenderPipeline, type Node } from "three/webgpu";
import { Fn, output, vec4, mix, select, reference, renderGroup, rangeFogFactor, sRGBTransferOETF as toSRGB, sRGBTransferEOTF as toLinear } from "three/tsl";

// Fog the WebGL way: mixed into the finished sRGB colour. three's own fog node mixes in linear light, before the
// conversion, and far dark things (roads, cars) come out paler than in the WebGL picture.
const srgb = (n: Node) => toSRGB(n) as unknown as Node<"vec3">;   // the cast: three types its colour helpers as plain nodes
const fogLikeWebGL = (fog: Fog) => {
  // the casts: reference() reads a field by name, so three cannot know its type; these three are the fog's own near, far and color
  const num = (name: "near" | "far") => reference(name, "float", fog).setGroup(renderGroup) as unknown as Node<"float">;
  const color = reference("color", "color", fog).setGroup(renderGroup) as unknown as Node<"color">;
  return Fn(() => {
    const k = rangeFogFactor(num("near"), num("far")).toVar();
    const fogged = toLinear(mix(srgb(output.rgb), srgb(color), k)) as unknown as Node<"vec3">;   // the cast: as in srgb above
    return vec4(select(k.greaterThan(0), fogged, output.rgb) as unknown as Node<"vec3">, output.a);
  })();
};

/** Starts three's WebGPU renderer on the canvas, or throws. `ready` puts a time limit on the device request. */
export async function startWebGPU(canvas: HTMLCanvasElement, onError: (m: string) => void, ready: <T>(p: Promise<T>) => Promise<T>) {
  const r = new WebGPURenderer({ canvas, antialias: true });
  (r as unknown as { _getFallback: null })._getFallback = null;   // the cast: a private field. three would start its own WebGL2 backend when WebGPU does not come up; gpu.ts goes to WebGLRenderer instead
  try {
    await ready(r.init());
    if ((r.backend as { isWebGPUBackend?: boolean }).isWebGPUBackend !== true) throw new Error("three.js did not start its WebGPU backend");
  } catch (e) { r.dispose(); throw e; }
  const direct = new DirectRenderPipeline(r);   // writes sRGB straight from each material, as WebGLRenderer does, so see-through layers blend to the same colours
  const draw = (scene: Scene, camera: Camera) => { if (scene.fog && !scene.fogNode) scene.fogNode = fogLikeWebGL(scene.fog as Fog); direct.render(scene, camera); };
  r.onDeviceLost = (e) => onError("WebGPU device lost: " + e.message);
  return { renderer: r, draw };
}
