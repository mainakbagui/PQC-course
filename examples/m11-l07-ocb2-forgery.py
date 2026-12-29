import hmac, hashlib, os
K = os.urandom(16)
E = lambda x: hmac.new(K, x, hashlib.sha256).digest()[:16]   # a PRF standing in for AES
xor = lambda a, b: bytes(i ^ j for i, j in zip(a, b))
def dbl(x):                                    # multiply by x in GF(2^128)
    v = int.from_bytes(x, "big") << 1
    if v >> 128: v ^= (1 << 128) | 0x87
    return v.to_bytes(16, "big")
LEN = (128).to_bytes(16, "big")                # len(M[m]) for a full final block

def encrypt(N, M1, M2):                        # OCB2, two full blocks, no associated data
    L = E(N); L2 = dbl(L); L4 = dbl(L2)
    C1 = xor(L2, E(xor(M1, L2)))
    pad = E(xor(LEN, L4))
    C2 = xor(M2, pad)
    tag = E(xor(xor(M1, M2), xor(dbl(L4), L4)))   # E(Sigma + 3*4L), Sigma = M1 + M2
    return C1, C2, tag

def decrypt_one_block(N, C1, tag):
    L = E(N); L2 = dbl(L)
    pad = E(xor(LEN, L2))
    ok = tag == E(xor(xor(C1, pad), xor(dbl(L2), L2)))   # E(Sigma + 3*2L)
    return ok, xor(C1, pad)

N = os.urandom(16)
C1, C2, tag = encrypt(N, LEN, os.urandom(16))   # the only chosen-plaintext query
M2 = xor(C2, E(xor(LEN, dbl(dbl(E(N))))))       # (the attacker knows M2: it chose it)
ok, P = decrypt_one_block(N, xor(C1, LEN), xor(M2, C2))
print("forgery accepted:", ok)
print("its plaintext reveals 2L:", xor(P, LEN) == dbl(E(N)))
