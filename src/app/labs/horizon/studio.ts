import {
  Renderer,
  Mesh,
  Color,
  Program,
  Triangle,
  Camera,
  Geometry,
  RenderTarget,
  Texture,
  Vec2,
  type OGLRenderingContext,
} from "ogl";
import { lensVertex, lensFragment, shipVertex, shipFragment } from "./optics";

export type Panel = {
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  positions: number[];
  indices: number[];
  normals: number[];
};
function yacht(gl: OGLRenderingContext, parts: Panel[]) {
  const position: number[] = [],
    normal: number[] = [],
    dye: number[] = [],
    finish: number[] = [],
    indices: number[] = [];
  for (const part of parts) {
    const start = position.length / 3;
    const rgb = new Color(part.color);
    const cloth = part.name.startsWith("sail-") ? 1 : 0;
    for (let i = 0; i < part.positions.length; i += 3) {
      dye.push(rgb.r, rgb.g, rgb.b);
      finish.push(part.metalness, part.roughness, cloth);
    }
    position.push(...part.positions);
    normal.push(...part.normals);
    indices.push(...part.indices.map((i) => start + i));
  }
  const attribute = (array: number[]) => ({
    size: 3,
    data: new Float32Array(array),
  });
  return new Geometry(gl, {
    position: attribute(position),
    normal: attribute(normal),
    dye: attribute(dye),
    finish: attribute(finish),
    index: { data: new Uint16Array(indices) },
  });
}

export function studio(
  canvas: HTMLCanvasElement,
  panels: Panel[],
  day: HTMLCanvasElement,
  dusk: HTMLCanvasElement,
) {
  const renderer = new Renderer({
    canvas,
    alpha: true,
    depth: true,
    dpr: 1,
    premultipliedAlpha: false,
    powerPreference: "low-power",
  });
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  const { gl } = renderer;
  const camera = new Camera(gl, {
    near: 0.1,
    far: 14,
    left: -1.97,
    right: 1.97,
    top: 1.97,
    bottom: -1.97,
  });
  camera.position.z = 6;
  const time = { value: 0 };
  const night = { value: 0 };
  const boat = new Mesh(gl, {
    geometry: yacht(gl, panels),
    program: new Program(gl, {
      vertex: shipVertex,
      fragment: shipFragment,
      cullFace: null,
      uniforms: { time, night },
    }),
  });
  boat.scale.set(0.897, 0.853, 0.9);
  boat.rotation.order = "XYZ";
  const target = new RenderTarget(gl, { width: 2, height: 2, depth: true });
  const dayMap = new Texture(gl, { image: day });
  const duskMap = new Texture(gl, { image: dusk });
  const look = { value: new Vec2(0, 0) };
  const waterline = { value: 0.34 };
  const texel = { value: 0 };
  const azimuth = { value: 0 };
  const lens = new Mesh(gl, {
    geometry: new Triangle(gl),
    program: new Program(gl, {
      vertex: lensVertex,
      fragment: lensFragment,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        dayMap: { value: dayMap },
        duskMap: { value: duskMap },
        vessel: { value: target.texture },
        time,
        night,
        look,
        waterline,
        azimuth,
        texel,
      },
    }),
  });
  function resize() {
    const width = Math.min(
      1100,
      Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)),
    );
    const oversampled = Math.min(1920, Math.max(968, width * 2));
    // The render target supersamples fine rigging independently of the water.
    if (!width || (renderer.width === width && target.width === oversampled))
      return;
    renderer.setSize(width, width);
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    target.setSize(oversampled, oversampled);
    texel.value = 0.5 / oversampled;
  }
  resize();
  return {
    resize,
    draw(
      seconds: number,
      moon: number,
      horizontal: number,
      vertical: number,
      yaw: number,
    ) {
      time.value = seconds;
      night.value = moon;
      const pitch = 0.16 + 0.1 * vertical + 0.013 * Math.sin(seconds * 1.45);
      look.value.set(horizontal, vertical);
      const heave =
        0.013 * Math.sin(seconds * 1.8) + 0.004 * Math.sin(seconds * 3.9);
      const sea = -0.67 + heave;
      waterline.value = 0.5 + sea / 3.94;
      azimuth.value = yaw;
      boat.position.set(-0.063, sea, 0);
      boat.rotation.set(pitch, yaw, 0.019 * Math.cos(seconds * 1.62) - 0.03);
      // A common clear policy keeps the transparent boat layer isolated.
      renderer.render({ scene: boat, camera, target, frustumCull: false });
      renderer.render({ scene: lens, frustumCull: false });
    },
    dispose() {
      for (const mesh of [boat, lens]) {
        mesh.program.remove();
        mesh.geometry.remove();
      }
      for (const tex of [dayMap, duskMap, target.texture])
        gl.deleteTexture(tex.texture);
      gl.deleteRenderbuffer(target.depthBuffer);
      gl.deleteFramebuffer(target.buffer);
    },
  };
}
