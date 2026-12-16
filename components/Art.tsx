// Original SVG illustrations, so the sites need no stock photos or image licences.
import type { ReactNode } from "react";
import Photo from "./Photo";

const Svg = ({ w = 400, h = 260, label, children }: { w?: number; h?: number; label: string; children: ReactNode }) =>
  <svg className="art" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">{children}</svg>;

const R = (x: number, y: number, w: number, h: number, fill: string, rx = 0) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />;
const C = (x: number, y: number, r: number, fill: string) => <circle cx={x} cy={y} r={r} fill={fill} />;
const P = (d: string, fill: string) => <path d={d} fill={fill} />;
const L = (d: string, stroke: string, width = 5) => <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;

/* ---------- shop ---------- */
const goods: Record<string, ReactNode> = {
  bag: <>{R(52, 56, 96, 114, "#2438d8", 14)}{R(46, 40, 108, 26, "#0c1a5b", 8)}{L("M76 40V26H124V40", "#0c1a5b", 8)}{R(68, 104, 64, 46, "#3f55ee", 8)}{L("M68 90H132", "#ffe45c", 7)}</>,
  light: <>{R(40, 72, 92, 58, "#0c1a5b", 16)}{P("M128 66L150 58V144L128 136Z", "#39457f")}{C(146, 101, 16, "#ffe45c")}{L("M164 82L188 70M168 101H194M164 120L188 132", "#f2b705", 7)}{R(68, 130, 30, 26, "#39457f", 5)}{C(68, 101, 8, "#4ad17c")}</>,
  lock: <>{L("M56 112V78Q100 20 144 78V112", "#9aa3bd", 16)}{R(42, 104, 116, 62, "#0c1a5b", 12)}{C(100, 130, 11, "#ffe45c")}{R(96, 134, 8, 18, "#ffe45c", 3)}</>,
  bell: <>{P("M46 140Q46 56 100 56Q154 56 154 140Z", "#e2a82c")}{P("M62 130Q64 78 96 68Q76 92 78 130Z", "#f7d77e")}{R(36, 138, 128, 14, "#a8741a", 7)}{C(100, 50, 11, "#a8741a")}{R(86, 152, 28, 18, "#0c1a5b", 4)}{L("M28 76L14 66M172 76L186 66", "#2438d8", 6)}</>,
  cape: <>{P("M100 34Q124 34 128 62L174 164Q100 184 26 164L72 62Q76 34 100 34Z", "#f2b705")}{P("M100 46Q116 46 116 66Q100 82 84 66Q84 46 100 46Z", "#0c1a5b")}{L("M100 82V172", "#b98800", 3)}{L("M42 148Q100 164 158 148", "#eef2ff", 8)}</>,
  bottle: <>{R(66, 62, 68, 112, "#1f9e89", 18)}{R(80, 34, 40, 32, "#1f9e89")}{R(76, 22, 48, 22, "#0c1a5b", 6)}{R(66, 100, 68, 36, "#eef2ff")}{L("M82 118H118", "#1f9e89", 6)}{L("M80 72V92", "#8be0d1", 6)}</>,
};
const ProductArt = ({ id, name }: { id: string; name: string }) => <Svg w={200} h={190} label={`Illustration of ${name}`}>{C(100, 100, 82, "#e7ebff")}{goods[id]}</Svg>;
const RiderArt = () => (
  <Svg w={520} h={340} label="A commuter bicycle with a pannier in the rain">
    {R(0, 0, 520, 340, "#dfe5ff", 18)}{L("M60 40L44 76M150 24L134 60M260 46L244 82M380 28L364 64M470 60L454 96M90 120L80 142M430 130L420 152", "#8d9be8", 5)}
    {[130, 392].map(x => <g key={x}><circle cx={x} cy={236} r={70} fill="none" stroke="#0c1a5b" strokeWidth={13} />{C(x, 236, 9, "#0c1a5b")}</g>)}
    {L("M130 236L210 236L268 140L190 140L130 236M210 236L180 118M268 140L350 130L210 236M350 130L392 236M350 130L336 96H372", "#2438d8", 11)}
    {L("M154 116H204", "#0c1a5b", 12)}{L("M130 236V150H186", "#0c1a5b", 6)}{R(80, 148, 76, 84, "#f2b705", 12)}{R(80, 148, 76, 18, "#c99200", 8)}{L("M94 196H142", "#fff", 7)}
    {C(384, 108, 11, "#ffe45c")}{L("M400 104L440 94M402 112H446", "#f2b705", 5)}{R(0, 308, 520, 32, "#9aa8ee")}
  </Svg>
);

/* ---------- photos, with the drawings as backup ---------- */
export const Rider = () => <Photo name="hero-shop" alt="Cyclist riding in heavy rain" ratio="26/17"><RiderArt /></Photo>;
export const Product = ({ id, name }: { id: string; name: string }) => <Photo name={id} alt={name} ratio="4/3"><ProductArt id={id} name={name} /></Photo>;
