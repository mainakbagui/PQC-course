# Recomputes the worked numbers of the lessons, checks that the text states them, and runs every Python block.
import glob, itertools, math, os, random, re, subprocess, sys

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = {
    n: open(f"docs/lessons/{n}.md", encoding="utf8").read()
    for n in ("m01-l01", "m01-l02", "m01-l03", "m01-l04", "m11-l01")
}
ok = 0


def has(n, *subs):
    global ok
    for s in subs:
        assert s in T[n], (n, s)
        ok += 1


def eq(a, b):
    global ok
    assert a == b, (a, b)
    ok += 1


# 1.1
P = b"PAY 0500 TO 7731"
eq(len(P), 16)
K = bytes(random.randrange(256) for _ in P)
C = bytes(a ^ b for a, b in zip(P, K))
D = bytearray(C)
D[4] ^= 9
eq(bytes(a ^ b for a, b in zip(D, K)), b"PAY 9500 TO 7731")
eq(0x30 ^ 0x39, 9)
has("m01-l01", "bytes 4 to 7 hold the amount", "PAY 9500 TO 7731")
eq(P[4:8], b"0500")
eq(5 * 169 + 7 * 13 + 41, 977)
eq(977 % 97, 7)
eq(9 * 169 + 7 * 13 + 41, 1653)
eq(1653 % 97, 4)
has("m01-l01", "= 977 \\equiv 7", "$1653 \\equiv 4$")
# exhaustive check of the forgery bound in F_97 for l=2: every (m',t') differing from (m,t) works for at most 2 values of r
p = 97
m = (5, 7)
worst = 0
for d1 in range(p):
    for d2 in range(p):
        if d1 == d2 == 0:
            continue
        cnt = {}
        for r in range(p):
            v = (d1 * r * r + d2 * r) % p
            cnt[v] = cnt.get(v, 0) + 1
        worst = max(worst, max(cnt.values()))
eq(worst, 2)
# 1.2
eq(1536 * 4, 6144)
eq(1184 + 32, 1216)
eq(1088 + 32, 1120)
eq(0x11EC, 4588)
has("m01-l02", "6,144", "$1184 + 32 = 1216$", "$1088 + 32 = 1120$", "4588 (`0x11EC`)")
eq(12 + 3 > 14.9, True)
# 1.3
eq(round(0.99**300, 3), 0.049)
eq(math.ceil(math.log2(4000)), 12)
eq(12 * 32, 384)
has("m01-l03", "$0.049$", "= 12$", "= 384$")
# Merkle tree: every proof verifies, and a changed leaf fails
import hashlib

H = lambda b: hashlib.sha256(b).digest()
docs = [f"passage {i}".encode() for i in range(4000)]
lv = [[H(b"\0" + d) for d in docs] + [H(b"\0")] * (4096 - 4000)]
while len(lv[-1]) > 1:
    q = lv[-1]
    lv.append([H(b"\1" + q[i] + q[i + 1]) for i in range(0, len(q), 2)])


def path(i):
    o = []
    for L in lv[:-1]:
        o.append(L[i ^ 1])
        i //= 2
    return o


def ver(d, i, pr):
    h = H(b"\0" + d)
    for s in pr:
        h = H(b"\1" + (s + h if i & 1 else h + s))
        i //= 2
    return h == lv[-1][0]


eq(len(path(8)), 12)
eq(all(ver(docs[i], i, path(i)) for i in range(0, 4000, 97)), True)
eq(ver(b"forged", 8, path(8)), False)
# 1.4
N, e = 3233, 17
lam = math.lcm(60, 52)
d = pow(e, -1, lam)
eq((lam, d), (780, 413))
eq(pow(1234, d, N), 1512)
eq(pow(1512, e, N), 1234)


def order(a):
    r, x = 1, a
    while x != 1:
        x = x * a % N
        r += 1
    return r


eq((order(2), pow(2, 390, N)), (780, 3232))
eq((order(3), pow(3, 130, N)), (260, 794))
eq((math.gcd(793, N), math.gcd(795, N)), (61, 53))
good = tot = 0
for a in range(1, N):
    if math.gcd(a, N) == 1:
        r = order(a) if a < 400 else None
        if r:
            tot += 1
            good += r % 2 == 0 and pow(a, r // 2, N) != N - 1
print("fraction of good a (sample):", good / tot)
assert good / tot >= 0.5
eq(7856 / 1e6 < 0.01, True)
g = lambda b: (64 / 9) ** (1 / 3) * (b * math.log(2)) ** (1 / 3) * math.log(b * math.log(2)) ** (2 / 3) / math.log(2)
f = lambda b: (1.923 * (b * math.log(2)) ** (1 / 3) * math.log(b * math.log(2)) ** (2 / 3) - 4.69) / math.log(2)
print("NIST GNFS formula: 2048 ->", round(f(2048)), " 4096 ->", round(f(4096)))
eq(2027 + 15, 2042)
# 11.1
q = 97
A = [(14, 71), (33, 5), (62, 48), (8, 90), (51, 27)]
s = (23, 58)
E = [1, -2, 0, 2, -1]
c = lambda x: (x + 48) % 97 - 48
cl = [(a * s[0] + b * s[1]) % q for a, b in A]
eq(cl, [75, 79, 39, 69, 23])
b = [(x + y) % q for x, y in zip(cl, E)]
eq(b, [76, 77, 39, 71, 22])
eq((14 * 5 - 71 * 33) % 97, 55)
i = pow(55, -1, 97)
sol = ((b[0] * 5 - b[1] * 71) * i % 97, (14 * b[1] - 33 * b[0]) * i % 97)
eq(sol, (68, 71))
eq((68 - 23, 71 - 58), (45, 13))
eq([c(b[k] - A[k][0] * 68 - A[k][1] * 71) for k in range(5)], [0, 0, -19, 24, -28])
cnt = lambda m, B=2: sum(
    all(abs(c(b[k] - A[k][0] * x - A[k][1] * y)) <= B for k in range(m)) for x in range(97) for y in range(97)
)
eq([cnt(2), cnt(3), cnt(5)], [25, 3, 1])
eq(97**2, 9409)
u = ((14 + 62 + 8) % 97, (71 + 48 + 90) % 97)
eq(u, (84, 15))
eq(76 + 39 + 71 + 48, 234)
eq(234 % 97, 40)
eq((84 * 23 + 15 * 58) % 97, 86)
eq((40 - 86) % 97, 51)
eq(round(768 * math.log2(3329)), 8986)
eq(768**2, 589824)
eq(589824 * 12 // 8, 884736)
eq(9 * 256, 2304)
eq(3328, 2**8 * 13)
eq(pow(17, 128, 3329), 3328)
eq(any(pow(z, 256, 3329) == 3328 for z in range(1, 3329)), False)
eq(round(768**3 / 1e8, 1), 4.5)
eq(3329 // 4, 832)
has(
    "m11-l01",
    "2^{8986}",
    "589,824",
    "884,736",
    "2{,}304",
    "4.5\\times10^8",
    "= 832",
    "$(68, 71)$",
    "$(45, 13)$",
    "$-19, 24, -28$",
)
# sizes from FIPS 203 formulas: ek=384k+32, ct=32(du k+dv)
for k, du, dv, ek, ct in ((2, 10, 4, 800, 768), (3, 10, 4, 1184, 1088), (4, 11, 5, 1568, 1568)):
    eq((384 * k + 32, 32 * (du * k + dv)), (ek, ct))
# LMS / XMSS signature sizes (RFC 8554, RFC 8391), n=32
lms = lambda P, h: 4 + (4 + 32 + 32 * P) + 4 + 32 * h
xm = lambda h: 4 + 32 + (67 + h) * 32
print("LMS W8 h10,W4 h20:", lms(34, 10), lms(67, 20), " XMSS h10,h20:", xm(10), xm(20))
# Lessons 11.2 to 11.7: numbers stated in the text (the scripts in examples/ reproduce the larger computations)
from math import comb, log, log2

for n in ("m11-l02", "m11-l03", "m11-l04", "m11-l05", "m11-l06", "m11-l07"):
    T[n] = open(f"docs/lessons/{n}.md", encoding="utf8").read()
# 11.2: extreme-value attack on narrow uniform noise, R = 4B with 2R + 1 about 2^23, N = 2^15 coefficients
k = 2**23 * log(100 * 2**15)
eq(round(log(100 * 2**15), 1), 15.0)
eq(round(k / 1e8, 1), 1.3)
eq(round(k / 1000 / 3600), 35)
has(
    "m11-l02",
    "\\ln(100N) \\approx 2^{23} \\times 15.0 \\approx 1.3 \\times 10^{8}",
    "35 hours",
    "2^{-138.8}",
    "2^{-164.8}",
    "2^{-174.8}",
)
# 11.3: XMSS-SHA2_20_256 signature size and the SLH-DSA size table
n, w, h = 32, 16, 20
l1 = 8 * n // 4
l2 = int(log2(l1 * (w - 1))) // 4 + 1
eq((l1, l2), (64, 3))
eq(n * (l1 + l2 + h) + 4 + n, 2820)
eq(round(2**20 / 500), 2097)
has("m11-l03", "2,820 bytes", "2,097 days")
for nm, (n, hh, d, a, kk) in {
    "128s": (16, 63, 7, 12, 14),
    "128f": (16, 66, 22, 6, 33),
    "192s": (24, 63, 7, 14, 17),
    "256s": (32, 64, 8, 14, 22),
}.items():
    has("m11-l03", f"| SLH-DSA-SHA2-{nm} | {n} | {hh} | {d} | {a} | {kk} | {2*n} | {n*(1+kk*(a+1)+hh+d*(2*n+3)):,} |")
# 11.4: Classic McEliece sizes, and Berson's attack on mceliece348864
for m, n, t in ((12, 3488, 64), (13, 4608, 96), (13, 6688, 128), (13, 6960, 119), (13, 8192, 128)):
    r = m * t
    has("m11-l04", f"{r*((n-r+7)//8):,}")
n, t, kk = 3488, 64, 2720
P = [comb(t, j) * comb(n - t, t - j) / comb(n, t) for j in range(t + 1)]
eq([round(x, 3) for x in P[:4]], [0.302, 0.368, 0.218, 0.083])
eq(round(t * t / n, 2), 1.17)
win = sum(P[j] * (comb(n - 2 * t + j, kk) / comb(n - 2 * t + 2 * j, kk)) for j in range(t + 1))
eq(round(win, 3), 0.381)
eq(round(1 / win, 1), 2.6)
has(
    "m11-l04",
    "= 0.302$",
    "= 0.368$",
    "= 0.218$",
    "= 0.083$",
    "\\approx 1.17",
    "probability $0.381$",
    "about $2.6$ Gaussian",
)
# Prange iteration counts, C(n,t)/C(n-k,t)
for m, n, t, x in (
    (12, 3488, 64, 142.8),
    (13, 4608, 96, 184.9),
    (13, 6688, 128, 262.4),
    (13, 6960, 119, 263.4),
    (13, 8192, 128, 300.1),
):
    eq(round(log2(comb(n, t)) - log2(comb(m * t, t)), 1), x)
    has("m11-l04", "2^{%s}" % x)
# 11.6: number of supersingular j-invariants, floor(p/12) + (0, 1, 1, 2) for p = 1, 5, 7, 11 mod 12
ss = lambda p: p // 12 + {1: 0, 5: 1, 7: 1, 11: 2}[p % 12]
eq((ss(83), ss(179)), (8, 16))
# 11.7: QROM terms for ML-KEM-512 at 2^64 queries
eq(round(3 + 2 * 64 - 138.8, 1), -7.8)
eq(round(2**-7.8, 4), 0.0045)
eq(2 + 64 - 54 / 2, 39)
has("m11-l07", "2^{-7.8}", "0.0045", "2^{39}")
# every Python block in a lesson is also a file in examples/, and it prints the output that the lesson states
files = {f: open(f, encoding="utf8").read().strip() for f in glob.glob("examples/*.py")}
for n, t in T.items():
    for code, out in re.findall(r"```python\n(.*?)```\s+Output:\s+```\n(.*?)```", t, re.S):
        f = [f for f in files if files[f] == code.strip()]
        assert len(f) == 1, (n, "block without its file in examples/")
        r = subprocess.run([sys.executable, "-X", "utf8", f[0]], capture_output=True, text=True, encoding="utf8")
        eq(r.stdout.strip(), out.strip())
        print(n, "runs", f[0])
    eq(t.count("```python"), len(re.findall(r"```python\n.*?```\s+Output:", t, re.S)))
print(ok, "checks passed")
