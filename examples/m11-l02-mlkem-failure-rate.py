import numpy as np, math
q = 3329
def cbd(eta):                       # centered binomial: (probabilities, lowest value)
    return np.array([math.comb(2*eta, eta+k) for k in range(-eta, eta+1)]) / 4**eta, -eta
def rounding(d):                    # error of Decompress_d(Compress_d(x)) - x, x uniform mod q
    r = lambda t: math.floor(t + 0.5)
    errs = [((r(q * (r(2**d * x / q) % 2**d) / 2**d) - x + q//2) % q) - q//2 for x in range(q)]
    lo = min(errs); p = np.zeros(max(errs) - lo + 1)
    for v in errs: p[v - lo] += 1 / q
    return p, lo
def add(a, b): return np.convolve(a[0], b[0]), a[1] + b[1]          # law of X + Y
def mul(a, b):                                                       # law of X * Y
    out = {}
    for i, x in enumerate(a[0]):
        for j, y in enumerate(b[0]):
            k = (i + a[1]) * (j + b[1]); out[k] = out.get(k, 0) + x * y
    lo = min(out); p = np.zeros(max(out) - lo + 1)
    for k, v in out.items(): p[k - lo] += v
    return p, lo
def repeat(a, n):                                                    # law of a sum of n copies
    r = None
    while n:
        if n & 1: r = a if r is None else add(r, a)
        n >>= 1
        if n: a = add(a, a)
    return r
for name, k, eta1, eta2, du, dv in [("ML-KEM-512", 2, 3, 2, 10, 4),
                                    ("ML-KEM-768", 3, 2, 2, 10, 4),
                                    ("ML-KEM-1024", 4, 2, 2, 11, 5)]:
    er = repeat(mul(cbd(eta1), cbd(eta1)), 256 * k)                    # e^T r
    se = repeat(mul(cbd(eta1), add(cbd(eta2), rounding(du))), 256 * k) # s^T (e1 + du)
    p, lo = add(add(er, se), add(cbd(eta2), rounding(dv)))           # + e2 + dv
    x = np.arange(len(p)) + lo
    fail = 256 * p[np.abs(x) >= 832].sum()                           # union bound over 256 coefficients
    print(f"{name}: sd of d = {math.sqrt((p * x**2).sum()):.1f}, failure <= 2^{math.log2(fail):.1f}")
