/** Zwei Modelle eines Duells und ihre Zahlen im Text (nichts von Hand geschrieben). */
import type { Helpers } from '../../lib/guide-types';
import { akkuMax } from '../../lib/engine/modelle';
import { frei } from '../../lib/duell';
export const paar = (H: Helpers, a: string, b: string) => {
  const A = H.M.modell(a)!, B = H.M.modell(b)!;
  const w = (m: typeof A) => ({ m, p: H.eur(m.preis_ab), pb: H.eur(m.preis_bis), wh: `${H.num(akkuMax(m))} Wh`, whk: `${H.num(Math.min(...m.wh))} Wh`, kg: `${H.num(m.gewicht, 1)} kg`, nm: `${H.num(m.nm)} Nm`, zgg: `${H.num(m.zgg)} kg`, frei: `${H.num(frei(m))} kg`, km: `${H.num(m.reichweite ?? 0)} km` });
  return { a: w(A), b: w(B), dp: H.eur(Math.abs(A.preis_ab - B.preis_ab)), dkg: `${H.num(Math.abs(A.gewicht - B.gewicht), 1)} kg` };
};
