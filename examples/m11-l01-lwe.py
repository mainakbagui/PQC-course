import random

def keygen(n, m, q, B, rng):
    s = [rng.randrange(q) for _ in range(n)]
    A = [[rng.randrange(q) for _ in range(n)] for _ in range(m)]
    e = [rng.randint(-B, B) for _ in range(m)]
    b = [(sum(x*y for x, y in zip(row, s)) + ei) % q
         for row, ei in zip(A, e)]
    return (A, b), s

def encrypt(pk, bit, q, rng):
    A, b = pk
    S = [i for i in range(len(b)) if rng.random() < 0.5]
    u = [sum(A[i][j] for i in S) % q for j in range(len(A[0]))]
    v = (sum(b[i] for i in S) + bit * (q // 2)) % q
    return u, v

def decrypt(sk, ct, q):
    u, v = ct
    w = (v - sum(x*y for x, y in zip(u, sk))) % q
    return int(min(w, q - w) > q // 4)

rng = random.Random(1)          # reproducible, not secure
q, n, m = 3329, 16, 200
for B in (2, 4, 80):            # 200*2 and 200*4 stay below q/4
    pk, sk = keygen(n, m, q, B, rng)
    bad = 0
    for t in range(2000):
        bit = t % 2
        bad += decrypt(sk, encrypt(pk, bit, q, rng), q) != bit
    print(f"B={B:2d}  guaranteed={m*B < q//4}  failures={bad}/2000")
