from math import comb
def supersingular_j(p):                       # p prime, p = 3 mod 4, so F_{p^2} = F_p[i]
    mul = lambda a, b: ((a[0]*b[0] - a[1]*b[1]) % p, (a[0]*b[1] + a[1]*b[0]) % p)
    inv = lambda a: (lambda n: (a[0]*n % p, -a[1]*n % p))(pow(a[0]**2 + a[1]**2, -1, p))
    m = (p - 1) // 2
    js = set()
    for lam in ((x, y) for x in range(p) for y in range(p)):
        if lam in ((0, 0), (1, 0)): continue
        h, power = (0, 0), (1, 0)             # Hasse invariant: sum of C(m,i)^2 lam^i
        for i in range(m + 1):
            c = comb(m, i)**2 % p
            h = ((h[0] + c*power[0]) % p, (h[1] + c*power[1]) % p)
            power = mul(power, lam)
        if h == (0, 0):                       # y^2 = x(x-1)(x-lam) is supersingular
            l2 = mul(lam, lam); t = ((l2[0] - lam[0] + 1) % p, (l2[1] - lam[1]) % p)
            num = mul(mul(t, t), t); num = (256*num[0] % p, 256*num[1] % p)
            lm1 = ((lam[0] - 1) % p, lam[1])
            js.add(mul(num, inv(mul(l2, mul(lm1, lm1)))))
    return js
for p in (83, 179):
    js = supersingular_j(p)
    print(p, "supersingular j-invariants:", len(js), " formula:", p // 12 + {1: 0, 5: 1, 7: 1, 11: 2}[p % 12])
    print("   in F_p:", sorted(a for a, b in js if b == 0))
