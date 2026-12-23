import { poly, dot, glow } from './canvas.js';

const eye = (g, x, y, r) => glow(g, x, y, r, [[0, '#fff'], [0.4, '#ff5db1'], [1, 'rgba(255,40,140,0)']]);
const ring = (n, r, cx = 64, cy = 64, turn = 0) => Array.from({ length: n }, (_, i) =>
  [cx + Math.cos((i / n) * Math.PI * 2 + turn) * r, cy + Math.sin((i / n) * Math.PI * 2 + turn) * r]);

export const STAGE_ART = {
  crystal(g) {
    poly(g, ring(6, 60), '#2a5f8f', '#bfefff', 4);
    poly(g, ring(6, 34, 64, 64, 0.5), '#4f9fd0', '#e8fbff', 3);
    eye(g, 64, 64, 18);
  },
  splinter(g) { poly(g, [[64, 6], [104, 80], [64, 122], [30, 70]], '#6fc4ee', '#ffffff', 6); },
  spinner(g) {
    for (const [x, y] of ring(5, 46)) dot(g, x, y, 16, '#8a1f2f');
    poly(g, ring(10, 42), '#c33b3b', '#ffb0a0', 4);
    eye(g, 64, 64, 26);
  },
  weaver(g) {
    poly(g, [[4, 50], [40, 30], [88, 30], [124, 50], [92, 84], [64, 70], [36, 84]], '#7a4a12', '#ffd37a', 4);
    dot(g, 64, 92, 14, '#4a1030');
    eye(g, 64, 50, 20);
  },
};
export const STAGE_BOSS_ART = {
  iceCore(g) {
    poly(g, ring(8, 62), '#1d4f7a', '#bfefff', 4);
    poly(g, ring(8, 42, 64, 64, 0.4), '#10304f', '#7fd8ff', 3);
    eye(g, 64, 64, 30);
  },
  iceShard(g) { poly(g, [[64, 4], [116, 44], [96, 112], [32, 112], [12, 44]], '#3a86b8', '#e8fbff', 5); eye(g, 64, 62, 20); },
  redCore(g) {
    poly(g, [[20, 4], [50, 30], [78, 30], [108, 4], [122, 66], [96, 108], [64, 126], [32, 108], [6, 66]], '#6a0f1f', '#ff9d5c', 4);
    for (const x of [38, 90]) eye(g, x, 58, 15);
    eye(g, 64, 86, 24);
  },
  redWing(g) {
    poly(g, [[10, 10], [118, 10], [104, 74], [64, 122], [24, 74]], '#8a1f2f', '#ffb36b', 4);
    eye(g, 64, 52, 26);
  },
};
