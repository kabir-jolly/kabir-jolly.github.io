
import numpy as np, os
from PIL import Image
# Full-width band from the Lofoten painting, no squeeze: the painting (minus the cut-off house
# at its left edge and the rigging at its right) sits in the middle at 90px tall; the sides are
# open fjord: the painting's own clouds and mountains, mirrored and gradually lowered toward
# the edges, over open water. No houses or masts are added.
src = Image.open("public/assets/img/harbour/harbour.webp").convert("RGB")
P = np.array(src.resize((160, 90), Image.LANCZOS)).astype(np.float32)
W, H = 640, 90
x0, x1 = 28, 148                 # painting columns kept
core = P[:, x0:x1]
cw = core.shape[1]
cl = (W - cw) // 2
HOR = 58                         # where mountains meet water in the sides
WS, WE = 73, 90                  # painting rows with open water

sky_col = np.median(P[:, 95:140], axis=1)   # per-row sky colour (top rows are pure sky)

def pingpong(lo, hi, n, start_at_lo=True):
    seg = list(range(lo, hi)); out = []
    fwd = start_at_lo
    while len(out) < n:
        out += seg if fwd else seg[::-1]
        fwd = not fwd
    return out[:n]

# Open water: horizontal ripples in the painting's own water colours, no boats or reflections.
rng = np.random.default_rng(5)
wpx = P[80:90, 60:86].reshape(-1, 3)
lum = wpx.mean(1)
NAVY = np.median(wpx[lum < np.percentile(lum, 40)], 0)
MID = np.median(wpx[(lum > np.percentile(lum, 55)) & (lum < np.percentile(lum, 80))], 0)
PALE = np.median(wpx[lum > np.percentile(lum, 92)], 0)
grid = rng.random((40, 200))
def vnoise(x, y):
    xi, yi = int(x) % 199, int(y) % 39
    fx, fy = x - int(x), y - int(y)
    a = grid[yi, xi] * (1 - fx) + grid[yi, xi + 1] * fx
    b = grid[yi + 1, xi] * (1 - fx) + grid[yi + 1, xi + 1] * fx
    return a * (1 - fy) + b * fy
def water(j, y):
    t = (y - HOR) / (H - HOR)                   # 0 at the shore, 1 at the bottom
    v = vnoise(j / 9.0 + y * 3.1, y * 0.5) * 0.8 + rng.random() * 0.2
    if v > 0.86 - 0.06 * (1 - t):
        return PALE
    if v > 0.62:
        return MID
    return NAVY

def side(cols_src, n):
    # cols_src: painting columns for each side column, nearest-to-painting first
    out = np.zeros((H, n, 3), np.float32)
    for j, c in enumerate(cols_src):
        d = j / max(n - 1, 1)
        s = 1 - 0.5 * d ** 1.3          # mountains get lower toward the edge
        for y in range(H):
            if y < HOR:
                yy = HOR - (HOR - y) / s
                if yy < 0:
                    out[y, j] = sky_col[0]
                else:
                    out[y, j] = P[int(yy), c]
            else:
                out[y, j] = water(j, y)
    return out

cols_water = pingpong(40, 86, 400)
left_cols = pingpong(x0, 86, cl)                 # mirror outward from the painting's left
right_cols = pingpong(92, x1, W - cl - cw, start_at_lo=False)[::-1][::-1]
right_cols = [x1 - 1 - (i % (x1 - 92)) if (i // (x1 - 92)) % 2 == 0 else 92 + (i % (x1 - 92)) for i in range(W - cl - cw)]
L = side(left_cols, cl)[:, ::-1]
R = side(right_cols, W - cl - cw)
band = np.concatenate([L, core, R], 1)

# Ease the town out into the water at both seams so no house is cut by a hard edge.
E = 14
for k in range(E):
    w = (1 - k / E) ** 1.2          # 1 at the seam, 0 inside
    for xi, sidecol in ((cl + k, L[:, -1]), (cl + cw - 1 - k, R[:, 0])):
        for y in range(52, H):
            tgt = sidecol[y]
            band[y, xi] = band[y, xi] * (1 - w) + tgt * w
# More open water under everything, so the dissolve at the bottom eats water, not the town.
EXTRA = 22
extra = np.zeros((EXTRA, W, 3), np.float32)
for y in range(EXTRA):
    for xx in range(W):
        extra[y, xx] = water(xx, H - 4 + y)
for y in range(6):                       # ease the painting's boats into open water
    w = (y + 1) / 7
    for xx in range(cl, cl + cw):
        band[H - 6 + y, xx] = band[H - 6 + y, xx] * (1 - w) + water(xx, H - 10 + y) * w
band = np.concatenate([band, extra], 0)
H = band.shape[0]
im = Image.fromarray(np.clip(band, 0, 255).astype(np.uint8))
# Palette from the painting itself, so the town keeps its colours.
pal = Image.fromarray(P.astype(np.uint8)).quantize(colors=14, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
q = im.quantize(palette=pal, dither=Image.Dither.FLOYDSTEINBERG).convert("RGB")
q.save("public/assets/img/harbour/harbour-pixel-band.png", optimize=True)

