import { lake } from "./lake";

self.onmessage = ({
  data,
}: {
  data: { w: number; h: number; night: boolean };
}) => {
  const { w, h, night } = data;
  const canvas = lake(w, h, night) as OffscreenCanvas;
  const bitmap = canvas.transferToImageBitmap();
  self.postMessage({ bitmap, night }, { transfer: [bitmap] });
};
