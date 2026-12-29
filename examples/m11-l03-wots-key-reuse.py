import hashlib
w, L1, L2 = 16, 3, 2                      # 12-bit toy digests: 3 message digits, 2 checksum digits
H = lambda b: hashlib.sha256(b).digest()
def chain(x, steps):
    for _ in range(steps): x = H(x)
    return x
def digits(msg):
    d = int.from_bytes(H(msg), "big") >> 244                 # first 12 bits of SHA-256
    m = [(d >> 8) & 15, (d >> 4) & 15, d & 15]
    c = sum(w - 1 - x for x in m)                            # checksum, at most 45
    return m + [c >> 4, c & 15]
sk = [H(b"toy seed, not secure" + bytes([i])) for i in range(L1 + L2)]
pk = [chain(x, w - 1) for x in sk]
sign = lambda msg: [chain(x, b) for x, b in zip(sk, digits(msg))]
verify = lambda msg, sig: all(chain(s, w - 1 - b) == p for s, b, p in zip(sig, digits(msg), pk))

m1, m2 = b"Raise orbit by 2 km", b"Rotate panel 3 degrees"   # two commands, one index
s1, s2 = sign(m1), sign(m2)
low = [min((b1, x1), (b2, x2)) for b1, x1, b2, x2 in zip(digits(m1), s1, digits(m2), s2)]
print("digits of m1:", digits(m1), " digits of m2:", digits(m2))
print("forger knows each chain from position", [b for b, _ in low])
for i in range(1, 10**6):                                    # search for a command it can sign
    m3 = b"Fire thrusters for 600 s #%d" % i
    if all(b >= lo for b, (lo, _) in zip(digits(m3), low)):
        break
forged = [chain(x, b - lo) for b, (lo, x) in zip(digits(m3), low)]
print("tries:", i, " digits:", digits(m3), " forgery verifies:", verify(m3, forged))
