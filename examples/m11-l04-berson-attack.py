import numpy as np
rng = np.random.default_rng(1978)
n, k, t = 1024, 524, 50                    # McEliece's original parameters
G = np.hstack([np.eye(k, dtype=np.uint8),  # the attack never uses the Goppa structure,
               rng.integers(0, 2, (k, n - k), dtype=np.uint8)])  # so a random key stands in
def encrypt(m):
    e = np.zeros(n, np.uint8); e[rng.choice(n, t, replace=False)] = 1
    return (m @ G + e) % 2, e
m = rng.integers(0, 2, k, dtype=np.uint8)
(c1, e1), (c2, e2) = encrypt(m), encrypt(m)          # the same message, sent twice
quiet = np.flatnonzero((c1 ^ c2) == 0)               # positions where the ciphertexts agree
print("weight of c1 + c2:", (c1 ^ c2).sum(), " errors shared by both:", (e1 & e2).sum())
def solve(cols):                                     # find m from k independent columns in cols
    A = np.hstack([G[:, cols], np.eye(k, dtype=np.uint8)])
    piv, r = [], 0
    for j in range(len(cols)):
        rows = np.flatnonzero(A[r:, j]) + r
        if len(rows) == 0: continue
        A[[r, rows[0]]] = A[[rows[0], r]]
        hit = np.flatnonzero(A[:, j]); hit = hit[hit != r]
        A[hit] ^= A[r]; piv.append(cols[j]); r += 1
        if r == k: break
    return c1[piv] @ A[:, len(cols):] % 2           # m = c1[pivots] * U
for attempt in range(1, 10**5):
    guess = solve(rng.permutation(quiet))
    if ((guess @ G + c1) % 2).sum() == t:           # c1 is guess*G plus t errors
        break
print("attempts:", attempt, " message recovered:", bool((guess == m).all()))
