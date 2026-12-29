import random
n, q, B = 16, 12289, 4
rng = random.Random(2)

def mul(a, b):                      # product in Z_q[X]/(X^n + 1)
    c = [0] * n
    for i in range(n):
        for j in range(n):
            k, v = i + j, a[i] * b[j]
            if k < n: c[k] += v
            else:     c[k - n] -= v
    return [x % q for x in c]

def solve(c1, r):                   # Gaussian elimination: find s with c1*s = r
    cols = [mul(c1, [int(i == j) for i in range(n)]) for j in range(n)]
    M = [[cols[j][i] for j in range(n)] + [r[i]] for i in range(n)]
    for c in range(n):
        p = next(i for i in range(c, n) if M[i][c])
        M[c], M[p] = M[p], M[c]
        inv = pow(M[c][c], -1, q)
        M[c] = [x * inv % q for x in M[c]]
        for i in range(n):
            if i != c and M[i][c]:
                f = M[i][c]
                M[i] = [(x - f * y) % q for x, y in zip(M[i], M[c])]
    return [row[n] for row in M]

center = lambda v: [x - q if x > q // 2 else x for x in v]
small = lambda b: [rng.randint(-b, b) % q for _ in range(n)]
add = lambda *vs: [sum(t) % q for t in zip(*vs)]

s = small(1)                                    # secret key
a = [rng.randrange(q) for _ in range(n)]
b = add([-x for x in mul(a, s)], small(B))      # public key b = -a*s + e
m = [rng.randrange(100) for _ in range(n)]      # encoded statistics
v = small(1)
c0, c1 = add(mul(v, b), m, small(B)), add(mul(v, a), small(B))
out = add(c0, mul(c1, s))                       # released: m + small error
print("error in released value:", [x - y for x, y in zip(center(out), m)][:8])
guess = solve(c1, add(out, [-x for x in c0]))
print("secret key from one release:", center(guess) == center(s))
R = 2**10                                       # flood before release
flooded = add(out, [rng.randint(-R, R) for _ in range(n)])
guess = solve(c1, add(flooded, [-x for x in c0]))
print("after flooding, guess begins:", center(guess)[:6])
