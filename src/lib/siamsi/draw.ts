import { SIAMSI_COUNT } from "@/content/types";
import { cryptoRandom } from "@/lib/tarot/draw";

export function drawStickNumber(random = cryptoRandom): number {
  return Math.floor(random() * SIAMSI_COUNT) + 1;
}
