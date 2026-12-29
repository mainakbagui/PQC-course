# Post-Quantum Cryptography & AI-Era Cybersecurity: From Fundamentals to Research Depth

Self-paced curriculum: 13 modules, 80 lessons, one Reading Room. The status of standards was checked on 29 December 2026.

**Contents:** Part 1, Syllabus Tree. Part 2, Reading Room. Part 3, Full Lessons (Module 1, Lessons 1 to 4, and Module 11, Lessons 1 to 7). The interactive course page adds an animated scene for every step and a hands-on lab for every full lesson.

---

# Part 1: Syllabus Tree

## Course overview

| Module | Title | Lessons | What it adds |
|---|---|---|---|
| 1 | Cryptography in Daily & AI Life | 4 | Separate the promises a system makes from the mathematics that keeps them. |
| 2 | Symmetric Ciphers, Hashes & Integrity | 6 | Build secure channels and integrity checks from shared secrets. |
| 3 | Public-Key Cryptography Foundations | 5 | Obtain shared secrets and signatures without a prior shared key. |
| 4 | Secure Web Connections & PKI | 7 | Follow trust from a root certificate to a protected byte on the wire. |
| 5 | Authentication, Identity & Sessions | 5 | Prove who is acting, and keep that proof from being stolen or replayed. |
| 6 | Software, Supply Chain & Memory Safety | 6 | Establish that running code is the code its authors meant to ship. |
| 7 | Financial, Blockchain & Ledger Security | 5 | Protect value where signatures are the only proof of ownership. |
| 8 | Critical Infrastructure & Cyber-Physical Recovery | 7 | Keep physical processes safe when their digital controls are attacked. |
| 9 | AI Security & Autonomous Trust Boundaries | 7 | Constrain systems that take instructions and data through the same channel. |
| 10 | Quantum Computing & Cryptanalytic Threat Models | 9 | Judge quantum claims by their circuits, assumptions and dates. |
| 11 | Mathematical Foundations of Post-Quantum Cryptography | 7 | Understand the assumptions well enough to criticize them. |
| 12 | NIST PQC Standards & Implementation Engineering | 6 | Turn the standards into code that does not leak. |
| 13 | Enterprise PQC Migration & Automated Discovery | 6 | Move an organization, not only an algorithm. |
| | **Total** | **80** | |

**Progression in four stages**

1. **Foundations** (Modules 1 to 3, 15 lessons). Promises, primitives and the public-key ideas that quantum computers threaten.
2. **Systems in the field** (Modules 4 to 8, 30 lessons). Where cryptography is deployed, from web connections to power grids.
3. **New adversaries** (Modules 9 to 10, 16 lessons). AI systems as targets and tools, and quantum computers as a threat with a cost.
4. **Post-quantum depth** (Modules 11 to 13, 19 lessons). The mathematics, the standards and the migration.

## Module 1: Cryptography in Daily & AI Life (4 lessons)

- [ ] <a id="lesson-1-1"></a>**1.1 Four promises in one payment** *([full lesson in Part 3](#full-1-1))*
  *Objective:* Distinguish confidentiality, integrity, authenticity and non-repudiation, and show that encryption alone supplies only the first.
- [ ] <a id="lesson-1-2"></a>**1.2 Who can read an AI agent's traffic** *([full lesson in Part 3](#full-1-2))*
  *Objective:* Map what each network observer learns from a TLS 1.3 connection, today and after the recording is decrypted by a quantum computer.
- [ ] <a id="lesson-1-3"></a>**1.3 Three adversaries, one claims assistant** *([full lesson in Part 3](#full-1-3))*
  *Objective:* Specify classical, AI-automated and quantum adversaries by capability, access and time horizon, and match each to a defense.
- [ ] <a id="lesson-1-4"></a>**1.4 The hard problems under every lock** *([full lesson in Part 3](#full-1-4))*
  *Objective:* Explain which computational assumptions modern systems rest on, and why period finding removes some of them but not others.

## Module 2: Symmetric Ciphers, Hashes & Integrity (6 lessons)

- [ ] <a id="lesson-2-1"></a>**2.1 Entropy: where keys really come from**
  *Objective:* Compute min-entropy for a key source and diagnose a generator whose output is long but predictable.
- [ ] <a id="lesson-2-2"></a>**2.2 Block cipher modes: AES-GCM and ChaCha20-Poly1305**
  *Objective:* Trace an authenticated encryption call and demonstrate the damage caused by a single repeated nonce.
- [ ] <a id="lesson-2-3"></a>**2.3 What a hash function can prove**
  *Objective:* Relate preimage, second-preimage and collision resistance to the birthday bound and to concrete uses of SHA-2 and SHA-3.
- [ ] <a id="lesson-2-4"></a>**2.4 Message authentication codes and forged tags**
  *Objective:* Construct HMAC and polynomial MACs, bound the forgery probability and explain length-extension attacks.
- [ ] <a id="lesson-2-5"></a>**2.5 Hash commitments: sealing a value before revealing it**
  *Objective:* Prove hiding and binding for a salted hash commitment and state the assumption each property uses.
- [ ] <a id="lesson-2-6"></a>**2.6 Grover against symmetric keys**
  *Objective:* Derive the quadratic speedup for key search and justify the choice of AES-256 under realistic depth limits.

## Module 3: Public-Key Cryptography Foundations (5 lessons)

- [ ] <a id="lesson-3-1"></a>**3.1 Trapdoor functions: easy one way, secret the other**
  *Objective:* Define one-way and trapdoor permutations formally and separate the existence question from the engineering use.
- [ ] <a id="lesson-3-2"></a>**3.2 The discrete logarithm problem**
  *Objective:* Solve small instances with baby-step giant-step and index calculus, and compare the two cost curves.
- [ ] <a id="lesson-3-3"></a>**3.3 Diffie-Hellman: agreeing in public**
  *Objective:* Derive a shared secret from public values and distinguish the DLP, CDH and DDH assumptions.
- [ ] <a id="lesson-3-4"></a>**3.4 Elliptic curves: a group worth attacking slowly**
  *Objective:* Carry out point addition over a small field and explain why generic attacks set the 256-bit key size.
- [ ] <a id="lesson-3-5"></a>**3.5 RSA mechanics and its padding failures**
  *Objective:* Implement textbook RSA, break it without padding, and state what OAEP and PSS add.

## Module 4: Secure Web Connections & PKI (7 lessons)

- [ ] <a id="lesson-4-1"></a>**4.1 The TLS 1.3 handshake, message by message**
  *Objective:* Reconstruct the one-round-trip handshake and its HKDF key schedule from the transcript.
- [ ] <a id="lesson-4-2"></a>**4.2 Reading an X.509 certificate chain**
  *Objective:* Validate a chain by hand, covering signatures, names, validity dates, key usage and basic constraints.
- [ ] <a id="lesson-4-3"></a>**4.3 Certificate authorities and how they fail**
  *Objective:* Analyze domain validation, mis-issuance and revocation, and explain why certificate lifetimes are shrinking.
- [ ] <a id="lesson-4-4"></a>**4.4 Hybrid key exchange with X25519MLKEM768**
  *Objective:* Calculate the key shares and combined secret of RFC 10024 and argue why one unbroken component suffices.
- [ ] <a id="lesson-4-5"></a>**4.5 Certificate Transparency and Merkle proofs**
  *Objective:* Verify inclusion and consistency proofs in a public log and state what a log can and cannot prevent.
- [ ] <a id="lesson-4-6"></a>**4.6 Zero-trust transport between services**
  *Objective:* Design mutual TLS with workload identities and place a policy decision at every service boundary.
- [ ] <a id="lesson-4-7"></a>**4.7 What the HTTPS padlock does and does not promise**
  *Objective:* Classify attacks into those HTTPS stops, those it only hinders and those it never addresses.

## Module 5: Authentication, Identity & Sessions (5 lessons)

- [ ] <a id="lesson-5-1"></a>**5.1 OAuth 2.1: delegating access without sharing passwords**
  *Objective:* Trace the authorization code flow with PKCE, as the OAuth 2.1 Internet-Draft requires it, and identify which step defeats code interception.
- [ ] <a id="lesson-5-2"></a>**5.2 OpenID Connect: from access to identity**
  *Objective:* Validate an ID token's signature, issuer, audience and nonce, and explain the failure if each check is skipped.
- [ ] <a id="lesson-5-3"></a>**5.3 Passkeys and WebAuthn ceremonies**
  *Objective:* Follow registration and login challenges and show why origin binding defeats a phishing proxy.
- [ ] <a id="lesson-5-4"></a>**5.4 FIDO2 hardware keys and attestation**
  *Objective:* Evaluate what a tamper-resistant authenticator proves, and the privacy cost of attesting to it.
- [ ] <a id="lesson-5-5"></a>**5.5 Post-quantum authentication tokens**
  *Objective:* Estimate the size and latency cost of signing tokens with ML-DSA and plan a dual-algorithm transition.

## Module 6: Software, Supply Chain & Memory Safety (6 lessons)

- [ ] <a id="lesson-6-1"></a>**6.1 Code signing and the update channel**
  *Objective:* Design a signing hierarchy with offline roots, key rotation and rollback protection.
- [ ] <a id="lesson-6-2"></a>**6.2 SLSA: provenance for a build**
  *Objective:* Map a build pipeline to SLSA build levels and list the attacks that each level excludes.
- [ ] <a id="lesson-6-3"></a>**6.3 Software bills of materials that answer questions**
  *Objective:* Generate an SBOM and use it to determine exposure to a newly disclosed library flaw.
- [ ] <a id="lesson-6-4"></a>**6.4 Differential fuzzing of cryptographic libraries**
  *Objective:* Build a harness that compares two implementations and triage a disagreement between them.
- [ ] <a id="lesson-6-5"></a>**6.5 Reproducible builds and independent verification**
  *Objective:* Remove sources of non-determinism from a build and compare independently produced digests.
- [ ] <a id="lesson-6-6"></a>**6.6 Cryptographic agility without downgrade attacks**
  *Objective:* Design algorithm negotiation that permits replacement yet gives an attacker no weaker option.

## Module 7: Financial, Blockchain & Ledger Security (5 lessons)

- [ ] <a id="lesson-7-1"></a>**7.1 Signatures inside consensus protocols**
  *Objective:* Explain how proof-of-stake votes use aggregate signatures and what a forged quorum would allow.
- [ ] <a id="lesson-7-2"></a>**7.2 Why ECDSA ledgers are exposed to quantum attack**
  *Objective:* Classify addresses by public-key exposure and separate at-rest attacks from attacks during confirmation.
- [ ] <a id="lesson-7-3"></a>**7.3 Quantum-resistant transaction schemes**
  *Objective:* Compare hash-based and lattice signatures by block-space cost, verification time and migration path.
- [ ] <a id="lesson-7-4"></a>**7.4 Wallet keys, seeds and nonce failures**
  *Objective:* Recover an ECDSA key from a repeated nonce in a toy group and specify deterministic nonce generation.
- [ ] <a id="lesson-7-5"></a>**7.5 Integrity of a distributed ledger**
  *Objective:* Relate hash chaining, Merkle roots and finality, and state exactly what immutability means.

## Module 8: Critical Infrastructure & Cyber-Physical Recovery (7 lessons)

- [ ] <a id="lesson-8-1"></a>**8.1 ICS and SCADA: when a packet moves a valve**
  *Objective:* Model a control network in zones and conduits and locate commands that lack authentication.
- [ ] <a id="lesson-8-2"></a>**8.2 GNSS and timing: attacks on the clock**
  *Objective:* Explain how spoofed time disrupts certificates and grid control, and design holdover and cross-checks.
- [ ] <a id="lesson-8-3"></a>**8.3 Authenticating commands on the power grid**
  *Objective:* Select authentication for substation messages under millisecond deadlines and constrained devices.
- [ ] <a id="lesson-8-4"></a>**8.4 Water treatment: detecting unsafe set-points**
  *Objective:* Combine authenticated commands with physical safety limits that hold even if the keys are stolen.
- [ ] <a id="lesson-8-5"></a>**8.5 Transport networks and signaling trust**
  *Objective:* Trace a movement authority through a rail or road signaling system and define its fail-safe state.
- [ ] <a id="lesson-8-6"></a>**8.6 Incident recovery when keys are suspect**
  *Objective:* Sequence containment, trust re-establishment and key ceremony so that recovery does not rely on compromised roots.
- [ ] <a id="lesson-8-7"></a>**8.7 Resilience engineering over 30-year lifetimes**
  *Objective:* Plan algorithm replacement for field devices that outlive the cryptography they shipped with.

## Module 9: AI Security & Autonomous Trust Boundaries (7 lessons)

- [ ] <a id="lesson-9-1"></a>**9.1 Prompt injection and the confused deputy**
  *Objective:* Model indirect injection as a confused-deputy problem and design privilege separation that contains it.
- [ ] <a id="lesson-9-2"></a>**9.2 RAG poisoning: corrupting what a model retrieves**
  *Objective:* Measure how a few planted passages change answers, and add provenance and retrieval controls.
- [ ] <a id="lesson-9-3"></a>**9.3 Cryptographic provenance for AI agents**
  *Objective:* Bind an agent's identity, delegated authority and actions with signed, scoped, expiring credentials.
- [ ] <a id="lesson-9-4"></a>**9.4 Verifiable inference**
  *Objective:* Compare zero-knowledge proofs, trusted hardware and re-execution as evidence that a stated model produced an output.
- [ ] <a id="lesson-9-5"></a>**9.5 Model extraction through an API**
  *Objective:* Estimate what query access reveals about a model and evaluate rate limits, output limits and watermarking.
- [ ] <a id="lesson-9-6"></a>**9.6 Adversarial examples and robustness limits**
  *Objective:* Derive a gradient-based perturbation for a linear model and interpret a certified robustness radius.
- [ ] <a id="lesson-9-7"></a>**9.7 Red-teaming and defending an autonomous agent**
  *Objective:* Run a scoped exercise in a sandboxed agent and convert each finding into a testable control.

## Module 10: Quantum Computing & Cryptanalytic Threat Models (9 lessons)

- [ ] <a id="lesson-10-1"></a>**10.1 Qubits, superposition and measurement**
  *Objective:* Represent one- and two-qubit states as vectors and compute measurement probabilities, including entangled pairs.
- [ ] <a id="lesson-10-2"></a>**10.2 Quantum gates and circuits**
  *Objective:* Compose unitary gates, build a Toffoli-based adder and explain why T gates dominate fault-tolerant cost.
- [ ] <a id="lesson-10-3"></a>**10.3 Shor's algorithm: factoring and discrete logarithms**
  *Objective:* Reduce both problems to a hidden subgroup and recover the period with the quantum Fourier transform.
- [ ] <a id="lesson-10-4"></a>**10.4 Grover's algorithm as a rotation**
  *Objective:* Prove the square-root query count geometrically and show why the search parallelizes badly.
- [ ] <a id="lesson-10-5"></a>**10.5 QRAM: the assumption hiding in the speedup**
  *Objective:* Identify which published attacks require quantum-accessible memory and re-cost them without it.
- [ ] <a id="lesson-10-6"></a>**10.6 Circuit depth, error correction and physical qubits**
  *Objective:* Convert logical qubits and Toffoli counts to physical qubits and run time under a stated error rate.
- [ ] <a id="lesson-10-7"></a>**10.7 Harvest now, decrypt later**
  *Objective:* Rank data sets by secrecy lifetime and capture likelihood to decide which key exchanges move first.
- [ ] <a id="lesson-10-8"></a>**10.8 Reading quantum timeline estimates**
  *Objective:* Compare published resource estimates and expert surveys by assumption, and report a range in place of a date.
- [ ] <a id="lesson-10-9"></a>**10.9 Deciding when to migrate**
  *Objective:* Apply Mosca's inequality with uncertain inputs and defend a start date to a skeptical budget holder.

## Module 11: Mathematical Foundations of Post-Quantum Cryptography (7 lessons)

- [ ] <a id="lesson-11-1"></a>**11.1 Lattices and Learning With Errors** *([full lesson in Part 3](#full-11-1))*
  *Objective:* Define LWE, Ring-LWE and Module-LWE, encrypt a bit by hand and explain why small errors defeat linear algebra.
- [ ] <a id="lesson-11-2"></a>**11.2 Error distributions, rounding and noise flooding** *([full lesson in Part 3](#full-11-2))*
  *Objective:* Bound decryption failure and use the smudging lemma to hide secret-dependent noise.
- [ ] <a id="lesson-11-3"></a>**11.3 Hash-based signatures from Lamport to SPHINCS+** *([full lesson in Part 3](#full-11-3))*
  *Objective:* Build one-time, Merkle, XMSS and stateless signatures in sequence and reduce each to hash properties.
- [ ] <a id="lesson-11-4"></a>**11.4 Code-based cryptography: McEliece and Niederreiter** *([full lesson in Part 3](#full-11-4))*
  *Objective:* Express decryption as syndrome decoding and compare Goppa-code keys with the quasi-cyclic HQC design.
- [ ] <a id="lesson-11-5"></a>**11.5 Multivariate polynomial cryptography** *([full lesson in Part 3](#full-11-5))*
  *Objective:* Describe the MQ problem and oil-and-vinegar signatures, and study how the Rainbow scheme was broken.
- [ ] <a id="lesson-11-6"></a>**11.6 Isogenies: from the SIDH break to its successors** *([full lesson in Part 3](#full-11-6))*
  *Objective:* Explain how torsion-point data enabled the 2022 attack on SIKE, and why CSIDH and SQIsign differ.
- [ ] <a id="lesson-11-7"></a>**11.7 Reading a security reduction** *([full lesson in Part 3](#full-11-7))*
  *Objective:* Follow a game-based proof, compute its tightness loss and state what it does not guarantee.

## Module 12: NIST PQC Standards & Implementation Engineering (6 lessons)

- [ ] <a id="lesson-12-1"></a>**12.1 ML-KEM: key encapsulation from FIPS 203**
  *Objective:* Implement key generation, encapsulation and decapsulation, including implicit rejection, and check them against test vectors.
- [ ] <a id="lesson-12-2"></a>**12.2 ML-DSA: lattice signatures from FIPS 204**
  *Objective:* Explain Fiat-Shamir with aborts and why rejection sampling keeps the secret key out of the signature.
- [ ] <a id="lesson-12-3"></a>**12.3 SLH-DSA: stateless hash signatures from FIPS 205**
  *Objective:* Trace a signature through FORS, WOTS+ and the hypertree, and choose between the small and fast parameter sets.
- [ ] <a id="lesson-12-4"></a>**12.4 FN-DSA: compact signatures from FALCON**
  *Objective:* Explain NTRU lattices and Gaussian sampling, and assess the floating-point risk in the still-unpublished FIPS 206.
- [ ] <a id="lesson-12-5"></a>**12.5 Side channels and masking**
  *Objective:* Locate leakage in decapsulation, then evaluate masking and shuffling with a statistical leakage test.
- [ ] <a id="lesson-12-6"></a>**12.6 Constant-time patterns that survive the compiler**
  *Objective:* Rewrite secret-dependent branches, divisions and lookups, and verify the resulting binary.

## Module 13: Enterprise PQC Migration & Automated Discovery (6 lessons)

- [ ] <a id="lesson-13-1"></a>**13.1 Building a cryptographic bill of materials**
  *Objective:* Record algorithms, keys, protocols and owners in a CBOM that supports a migration decision.
- [ ] <a id="lesson-13-2"></a>**13.2 Scanning code for RSA and ECC dependencies**
  *Objective:* Combine static analysis, binary inspection and network observation, and measure what each one misses.
- [ ] <a id="lesson-13-3"></a>**13.3 Hybrid deployments in production**
  *Objective:* Roll out hybrid key exchange with telemetry, fallbacks and tests for middleboxes that drop large messages.
- [ ] <a id="lesson-13-4"></a>**13.4 A PQC service architecture**
  *Objective:* Centralize keys and policy behind a cryptographic service without creating a single point of failure.
- [ ] <a id="lesson-13-5"></a>**13.5 Migration risk assessment**
  *Objective:* Score systems by exposure, data lifetime and replacement difficulty, and sequence the work.
- [ ] <a id="lesson-13-6"></a>**13.6 Organizational readiness and governance**
  *Objective:* Assign ownership, supplier clauses and milestones aligned with the 2030 and 2035 dates in NIST IR 8547.

---

# Part 2: Reading Room

## Cryptography & PQC Books Worth Reading

### Track 1: Start Here (Foundational classics)

#### The Code Book

- **Author(s), edition:** Simon Singh. 1st edition, 1999.
- **Track badge:** *Start Here*
- **Why it matters:** It gives you the historical logic by which each cipher was broken and replaced. You will be able to explain, without equations, why secrecy moved from hidden methods to hard mathematical problems.
- **Paired lessons:** [1.1 Four promises in one payment](#lesson-1-1); [1.4 The hard problems under every lock](#lesson-1-4); [2.2 Block cipher modes: AES-GCM and ChaCha20-Poly1305](#lesson-2-2)

#### Cryptography: A Very Short Introduction

- **Author(s), edition:** Fred Piper and Sean Murphy (1st); Sean Murphy and Rachel Player (2nd). 2nd edition, 2025; 1st edition, 2002.
- **Track badge:** *Start Here*
- **Why it matters:** It supplies precise vocabulary for keys, algorithms and protocols in a single weekend. Choose the second edition, which is the current text, and you will be ready for the notation used in Module 2.
- **Paired lessons:** [1.1 Four promises in one payment](#lesson-1-1); [1.2 Who can read an AI agent's traffic](#lesson-1-2); [3.1 Trapdoor functions: easy one way, secret the other](#lesson-3-1)

#### The Codebreakers

- **Author(s), edition:** David Kahn. Revised edition, 1996.
- **Track badge:** *Start Here*
- **Why it matters:** It provides the most complete narrative of codebreaking before public-key cryptography dominated the field. You will learn to recognize the operational mistakes that defeat sound ciphers, a pattern that still recurs.
- **Paired lessons:** [1.3 Three adversaries, one claims assistant](#lesson-1-3); [2.1 Entropy: where keys really come from](#lesson-2-1)

### Track 2: For Developers (Applied engineering)

#### Real-World Cryptography

- **Author(s), edition:** David Wong. 1st edition, 2021.
- **Track badge:** *For Developers*
- **Why it matters:** It teaches you to choose and combine modern primitives as they are used in deployed protocols. You will be able to read a TLS or secure-messaging design and name the purpose of every component.
- **Paired lessons:** [2.2 Block cipher modes: AES-GCM and ChaCha20-Poly1305](#lesson-2-2); [3.3 Diffie-Hellman: agreeing in public](#lesson-3-3); [4.1 The TLS 1.3 handshake, message by message](#lesson-4-1); [5.3 Passkeys and WebAuthn ceremonies](#lesson-5-3)

#### Serious Cryptography

- **Author(s), edition:** Jean-Philippe Aumasson. 2nd edition, 2024.
- **Track badge:** *For Developers*
- **Why it matters:** It explains how ciphers, hashes and public-key schemes work internally and how each one fails. You will gain the judgment to reject weak constructions during a code review.
- **Paired lessons:** [2.1 Entropy: where keys really come from](#lesson-2-1); [2.3 What a hash function can prove](#lesson-2-3); [2.4 Message authentication codes and forged tags](#lesson-2-4); [3.5 RSA mechanics and its padding failures](#lesson-3-5); [10.4 Grover's algorithm as a rotation](#lesson-10-4)

#### Cryptography Engineering

- **Author(s), edition:** Niels Ferguson, Bruce Schneier and Tadayoshi Kohno. 1st edition, 2010.
- **Track badge:** *For Developers*
- **Why it matters:** It trains you to treat a cryptographic system as an engineering whole, including randomness, key storage and failure handling. Its algorithm recommendations are dated, so pair its design discipline with the current NIST standards.
- **Paired lessons:** [2.1 Entropy: where keys really come from](#lesson-2-1); [6.6 Cryptographic agility without downgrade attacks](#lesson-6-6); [12.6 Constant-time patterns that survive the compiler](#lesson-12-6)

#### Bulletproof TLS and PKI

- **Author(s), edition:** Ivan Ristić. 2nd edition, 2022.
- **Track badge:** *For Developers*
- **Why it matters:** It gives you operational command of TLS configuration, certificates and the history of attacks on both. You will be able to audit a server and justify each setting you change.
- **Paired lessons:** [4.1 The TLS 1.3 handshake, message by message](#lesson-4-1); [4.2 Reading an X.509 certificate chain](#lesson-4-2); [4.3 Certificate authorities and how they fail](#lesson-4-3); [4.5 Certificate Transparency and Merkle proofs](#lesson-4-5); [13.3 Hybrid deployments in production](#lesson-13-3)

### Track 3: Mathematical Depth (Number theory and algebra)

#### An Introduction to Mathematical Cryptography

- **Author(s), edition:** Jeffrey Hoffstein, Jill Pipher and Joseph H. Silverman. 2nd edition, 2014.
- **Track badge:** *Mathematical Depth*
- **Why it matters:** It develops discrete logarithms, factoring, elliptic curves and lattices with proofs at advanced undergraduate level. Its lattice chapters, by the inventors of NTRU, are the gentlest rigorous route into Module 11.
- **Paired lessons:** [3.2 The discrete logarithm problem](#lesson-3-2); [3.4 Elliptic curves: a group worth attacking slowly](#lesson-3-4); [3.5 RSA mechanics and its padding failures](#lesson-3-5); [11.1 Lattices and Learning With Errors](#lesson-11-1)

#### Mathematics of Public Key Cryptography

- **Author(s), edition:** Steven D. Galbraith. 1st edition, 2012.
- **Track badge:** *Mathematical Depth*
- **Why it matters:** It gives graduate-level command of the algorithms and proofs behind curve, lattice and isogeny computations. You will be able to read research papers on the discrete logarithm problem and lattice reduction directly.
- **Paired lessons:** [3.2 The discrete logarithm problem](#lesson-3-2); [3.4 Elliptic curves: a group worth attacking slowly](#lesson-3-4); [11.1 Lattices and Learning With Errors](#lesson-11-1); [11.6 Isogenies: from the SIDH break to its successors](#lesson-11-6); [11.7 Reading a security reduction](#lesson-11-7)

#### A Course in Number Theory and Cryptography

- **Author(s), edition:** Neal Koblitz. 2nd edition, 1994.
- **Track badge:** *Mathematical Depth*
- **Why it matters:** It connects elementary number theory to cryptographic complexity through short, demanding exercises. You will master the arithmetic of finite fields and elliptic curves that later attacks take for granted.
- **Paired lessons:** [3.2 The discrete logarithm problem](#lesson-3-2); [3.4 Elliptic curves: a group worth attacking slowly](#lesson-3-4); [3.5 RSA mechanics and its padding failures](#lesson-3-5); [10.3 Shor's algorithm: factoring and discrete logarithms](#lesson-10-3)

### Track 4: PQC Specialist (Post-quantum cryptography)

#### Post-Quantum Cryptography

- **Author(s), edition:** Daniel J. Bernstein, Johannes Buchmann and Erik Dahmen (editors). 1st edition, 2009.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It surveys the hash, code, lattice and multivariate families in chapters by their leading researchers. You will understand the design reasons that preceded the NIST process, although its parameters are out of date.
- **Paired lessons:** [11.1 Lattices and Learning With Errors](#lesson-11-1); [11.3 Hash-based signatures from Lamport to SPHINCS+](#lesson-11-3); [11.4 Code-based cryptography: McEliece and Niederreiter](#lesson-11-4); [11.5 Multivariate polynomial cryptography](#lesson-11-5)

#### A Decade of Lattice Cryptography

- **Author(s), edition:** Chris Peikert. Survey monograph, 2016.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It gives you the definitions, worst-case reductions and core constructions of SIS and LWE in one notation. You will be able to state precisely what a lattice security proof assumes and delivers.
- **Paired lessons:** [11.1 Lattices and Learning With Errors](#lesson-11-1); [11.2 Error distributions, rounding and noise flooding](#lesson-11-2); [11.7 Reading a security reduction](#lesson-11-7); [12.1 ML-KEM: key encapsulation from FIPS 203](#lesson-12-1)

#### Quantum Computation and Quantum Information

- **Author(s), edition:** Michael A. Nielsen and Isaac L. Chuang. 10th anniversary edition, 2010.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It is the standard reference for circuits, the quantum Fourier transform, search and error correction. You will be able to derive Shor's and Grover's algorithms from the postulates of quantum mechanics.
- **Paired lessons:** [10.1 Qubits, superposition and measurement](#lesson-10-1); [10.2 Quantum gates and circuits](#lesson-10-2); [10.3 Shor's algorithm: factoring and discrete logarithms](#lesson-10-3); [10.4 Grover's algorithm as a rotation](#lesson-10-4); [10.6 Circuit depth, error correction and physical qubits](#lesson-10-6)

#### Introduction to Quantum Computing

- **Author(s), edition:** Ray LaPierre. 2nd edition, 2026; 1st edition, 2021.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It builds the main algorithms and the physics of real devices from undergraduate mathematics. You will gain enough hardware insight to question a headline that quotes only a qubit count.
- **Paired lessons:** [10.1 Qubits, superposition and measurement](#lesson-10-1); [10.2 Quantum gates and circuits](#lesson-10-2); [10.3 Shor's algorithm: factoring and discrete logarithms](#lesson-10-3); [10.8 Reading quantum timeline estimates](#lesson-10-8)

#### FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard

- **Author(s), edition:** NIST. Reference specification, final, August 2024.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It defines ML-KEM completely, with pseudocode, parameters and mandatory input checks. You will master the difference between an academic scheme and a conforming implementation.
- **Paired lessons:** [4.4 Hybrid key exchange with X25519MLKEM768](#lesson-4-4); [11.1 Lattices and Learning With Errors](#lesson-11-1); [12.1 ML-KEM: key encapsulation from FIPS 203](#lesson-12-1)

#### FIPS 204: Module-Lattice-Based Digital Signature Standard

- **Author(s), edition:** NIST. Reference specification, final, August 2024.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It defines ML-DSA, including hedged signing and context strings. You will be able to select a parameter set and explain every byte of a signature.
- **Paired lessons:** [5.5 Post-quantum authentication tokens](#lesson-5-5); [12.2 ML-DSA: lattice signatures from FIPS 204](#lesson-12-2); [12.5 Side channels and masking](#lesson-12-5)

#### FIPS 205: Stateless Hash-Based Digital Signature Standard

- **Author(s), edition:** NIST. Reference specification, final, August 2024.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It defines SLH-DSA, whose security rests only on properties of hash functions. You will be able to weigh its large signatures against its conservative assumption.
- **Paired lessons:** [1.4 The hard problems under every lock](#lesson-1-4); [11.3 Hash-based signatures from Lamport to SPHINCS+](#lesson-11-3); [12.3 SLH-DSA: stateless hash signatures from FIPS 205](#lesson-12-3)

#### FIPS 206: FN-DSA (derived from FALCON)

- **Author(s), edition:** NIST. Reference specification, in development; no public draft as of December 2026.
- **Track badge:** *PQC Specialist*
- **Why it matters:** It will define compact NTRU-lattice signatures for settings where ML-DSA is too large. Until a draft appears, study the round 3 FALCON specification and treat all code as experimental.
- **Paired lessons:** [12.4 FN-DSA: compact signatures from FALCON](#lesson-12-4)

### Track 5: AI & Systems Security (Systems, attacks and machine learning)

#### Security Engineering

- **Author(s), edition:** Ross Anderson. 3rd edition, 2020.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It teaches you to analyze whole systems, including incentives, usability and physical protection. You will learn to predict failures that no cryptographic proof covers.
- **Paired lessons:** [1.3 Three adversaries, one claims assistant](#lesson-1-3); [7.4 Wallet keys, seeds and nonce failures](#lesson-7-4); [8.1 ICS and SCADA: when a packet moves a valve](#lesson-8-1); [8.7 Resilience engineering over 30-year lifetimes](#lesson-8-7)

#### The Tangled Web

- **Author(s), edition:** Michal Zalewski. 1st edition, 2011.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It explains the browser security model through the historical accidents that shaped it. You will understand origin isolation well enough to see what HTTPS leaves unprotected.
- **Paired lessons:** [4.7 What the HTTPS padlock does and does not promise](#lesson-4-7); [5.1 OAuth 2.1: delegating access without sharing passwords](#lesson-5-1); [5.3 Passkeys and WebAuthn ceremonies](#lesson-5-3)

#### Hacking: The Art of Exploitation

- **Author(s), edition:** Jon Erickson. 2nd edition, 2008.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It shows how memory corruption turns a programming error into control of a process. You will be able to explain why memory safety matters even when the cryptography is correct.
- **Paired lessons:** [6.4 Differential fuzzing of cryptographic libraries](#lesson-6-4); [12.6 Constant-time patterns that survive the compiler](#lesson-12-6)

#### Adversarial Machine Learning: A Taxonomy (NIST AI 100-2)

- **Author(s), edition:** NIST. Report, 2025 edition.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It standardizes the terms for evasion, poisoning, privacy and misuse attacks. You will be able to write an AI threat model that other teams interpret the same way.
- **Paired lessons:** [1.3 Three adversaries, one claims assistant](#lesson-1-3); [9.2 RAG poisoning: corrupting what a model retrieves](#lesson-9-2); [9.6 Adversarial examples and robustness limits](#lesson-9-6)

#### OWASP Top 10 for LLM Applications

- **Author(s), edition:** OWASP GenAI Security Project. 2026 edition.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It ranks the common failures of deployed language-model systems, with prompt injection first. You will be able to turn each entry into a review question for your own agent.
- **Paired lessons:** [1.3 Three adversaries, one claims assistant](#lesson-1-3); [9.1 Prompt injection and the confused deputy](#lesson-9-1); [9.2 RAG poisoning: corrupting what a model retrieves](#lesson-9-2); [9.7 Red-teaming and defending an autonomous agent](#lesson-9-7)

#### Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection

- **Author(s), edition:** Kai Greshake and co-authors. Paper, 2023.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It established indirect prompt injection as an attack on applications, not only on models. You will learn to treat every retrieved document as potentially hostile input.
- **Paired lessons:** [1.3 Three adversaries, one claims assistant](#lesson-1-3); [9.1 Prompt injection and the confused deputy](#lesson-9-1)

#### Stealing Machine Learning Models via Prediction APIs

- **Author(s), edition:** Florian Tramèr and co-authors. Paper, USENIX Security 2016.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It shows that ordinary query access can reconstruct simple models with few requests. You will be able to reason about extraction as equation solving, which makes its limits clear.
- **Paired lessons:** [9.5 Model extraction through an API](#lesson-9-5)

#### Explaining and Harnessing Adversarial Examples

- **Author(s), edition:** Ian Goodfellow, Jonathon Shlens and Christian Szegedy. Paper, ICLR 2015.
- **Track badge:** *AI & Systems Security*
- **Why it matters:** It explains adversarial examples through the linear behavior of models in high dimension. You will be able to derive the fast gradient sign method in a few lines.
- **Paired lessons:** [9.6 Adversarial examples and robustness limits](#lesson-9-6)

**Note.** The title *Lattice-Based Cryptography* usually refers to the chapter by Daniele Micciancio and Oded Regev in *Post-Quantum Cryptography* (2009), listed above.

---

# Part 3: Full Lessons

<a id="full-1-1"></a>

## Lesson 1.1: Four promises in one payment

*Beginner, about 25 minutes.* Distinguish confidentiality, integrity, authenticity and non-repudiation, and show that encryption alone supplies only the first.

### Step 1 — Real-World Hook / Scenario

**A payment in a café.**

> *Diagram:* A payment order leaves the phone and crosses a network that Asha does not control.

> **Case study.** Asha sees a padlock while she pays and concludes that the amount cannot be changed on the way. Which promise does the padlock make, and which one is she assuming?
>
> <details><summary>Show answer</summary>
>
> The padlock promises *confidentiality*: outsiders cannot read the order. She is assuming *integrity*, which is a separate promise. Step 4 separates all four.
>
> </details>

Asha sits in a café in Bengaluru and pays a supplier ₹500 from a small merchant app. The app builds a fixed-format order, encrypts it and sends it through the café's Wi-Fi router to a payment gateway. The gateway decrypts the order and instructs the bank ledger.

Picture four boxes in a row: phone, router, gateway, ledger. Asha controls the first box only. The app's older payment module was written by a team that believed one sentence: "It is encrypted, so it is safe." This lesson shows exactly where that sentence fails.

### Step 2 — Initial System State

**What exists before the order is sent.**

> *Diagram:* The phone and the gateway share key K. The café router holds no key.

- **Data:** the 16-byte order `PAY 0500 TO 7731`.
- **Keys:** a 256-bit symmetric key $`K`$, shared by the phone and the gateway.
- **Components:** the app, the router, the gateway and the ledger.
- **Public knowledge:** the order format. Anyone who installs the app can learn that bytes 4 to 7 hold the amount.
- **Trust assumptions:** the phone and gateway keep $`K`$ secret. Nothing is assumed about the router.

The module uses AES-256 in counter (CTR) mode and nothing else. There is no authentication tag and no signature.

### Step 3 — Data Flow & Cryptographic Operations

**From plaintext to ciphertext.**

> *Diagram:* The order becomes ciphertext by XOR with a keystream.

1. The phone selects a fresh nonce $`N`$.
2. It computes a keystream block $`S = \mathrm{AES}_K(N \,\|\, 0)`$.
3. It encrypts by XOR: $`C = P \oplus S`$.
4. It sends $`(N, C)`$ through the router.
5. The gateway recomputes $`S`$ and recovers $`P = C \oplus S`$.

| Moment | On the phone | On the router | At the gateway |
|---|---|---|---|
| Before sending | $`P`$, $`K`$ | nothing | $`K`$ |
| In transit | $`P`$, $`K`$ | $`N`$, $`C`$ | $`K`$ |
| After decryption | $`P`$, $`K`$ | $`N`$, $`C`$ | $`P`$, $`K`$ |

If AES behaves as a pseudorandom permutation and $`N`$ never repeats, $`C`$ reveals nothing about $`P`$ except its length.

### Step 4 — Trust Boundaries & Security Properties

**Four promises, not one.**

> *Diagram:* The trust boundary runs around the router: it may carry bytes, not change them.

| Promise | Question it answers | Does CTR alone deliver it? |
|---|---|---|
| Confidentiality | Who can read the order? | Yes |
| Integrity | Has the order changed? | No |
| Authenticity | Who produced it? | No |
| Non-repudiation | Can a third party be shown who approved it? | No |

The trust boundary encloses the phone and the gateway and excludes the router. The gateway makes a mistake at that boundary: it treats the output of decryption as though Asha had written it.

The last two promises also differ from each other. A shared key can convince the gateway that the phone sent an order. It cannot convince a court, because the gateway holds the same key and could have produced the same bytes.

### Step 5 — Threat Model Introduction

**The adversary on the router.**

> *Diagram:* The adversary owns the router. It can read, drop and alter every ciphertext.

**Type:** classical and active. **Computation:** an ordinary laptop. **Access:** every packet, with the power to modify it. **Time horizon:** milliseconds, while the order is in transit.

This adversary cannot break AES and does not try. It knows the message format and guesses the amount field, which is a realistic assumption for any structured protocol.

> **Predict.** You control the router and know the format, but not the key. Which byte would you change, and what would the gateway notice?
>
> <details><summary>Show answer</summary>
>
> Byte 4, the first digit of the amount. The gateway notices nothing, because CTR decryption accepts any bytes. Step 6 calculates the change.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**Changing an amount without reading it.**

> *Diagram:* One ciphertext byte is XORed with 0x09. No key is needed.

XOR encryption is *malleable*. For any difference $`\Delta`$,

```math
(C \oplus \Delta) \oplus S = (P \oplus S \oplus \Delta) \oplus S = P \oplus \Delta.
```

A change to the ciphertext becomes the same change to the plaintext, and $`S`$ cancels. To turn the character `0` into `9`, the attacker needs their ASCII difference:

```math
\texttt{0x30} \oplus \texttt{0x39} = \texttt{0x09}.
```

It XORs byte 4 of $`C`$ with `0x09` and forwards the result. The gateway decrypts `PAY 9500 TO 7731`. The attacker never learned $`K`$, $`S`$ or any byte it did not already guess.

> *Hands-on lab on the course page:* flip a byte yourself.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* The ledger records 9500 where Asha approved 0500.

- **The ledger is wrong.** ₹9,500 leaves the account where ₹500 was approved.
- **No alarm sounds.** Decryption succeeded, since CTR decryption never fails.
- **The dispute cannot be settled.** Asha's phone shows ₹500 and the gateway's log shows ₹9,500. Neither party can prove its version to a third party.

The failure is one of design. Every primitive performed as specified.

### Step 8 — Mathematical Defense Foundation

**A tag that is hard to forge, with a proof.**

> *Diagram:* A tag computed from a secret point r accompanies the ciphertext.

Restore integrity by attaching a value that only a key holder can compute. Let $`\mathbb F`$ be a finite field and split the message into blocks $`m_1,\dots,m_\ell \in \mathbb F`$. With secret $`r`$ and one-time secret $`s`$, define

```math
T_{r,s}(m) = s + \sum_{i=1}^{\ell} m_i\, r^{\,\ell+1-i}.
```

**Claim.** After seeing one valid pair $`(m,t)`$, any adversary produces a valid $`(m',t')`$ with $`m' \neq m`$ and the same number of blocks with probability at most $`\ell/|\mathbb F|`$.

**Proof.** Because $`s`$ is uniform and used once, $`t`$ is independent of $`r`$, so $`r`$ is still uniform given $`(m,t)`$. A forgery succeeds only if

```math
\sum_{i=1}^{\ell} (m'_i-m_i)\, r^{\,\ell+1-i} - (t'-t) = 0.
```

The left side is a non-zero polynomial in $`r`$ of degree at most $`\ell`$, so it has at most $`\ell`$ roots in $`\mathbb F`$. A uniform $`r`$ is one of them with probability at most $`\ell/|\mathbb F|`$. $`\blacksquare`$

**Try it over $`\mathbb F_{97}`$.** Take $`r=13`$, $`s=41`$ and $`m=(5,7)`$. Then $`T = 5\cdot 169 + 7\cdot 13 + 41 = 977 \equiv 7`$. If the attacker changes the message to $`(9,7)`$, the correct tag is $`1653 \equiv 4`$, so the old tag 7 is rejected.

**Why a quantum computer does not help.** The proof counts roots. It sets no limit on the adversary's computation, so Shor's algorithm has nothing to attack. In practice $`r`$ and $`s`$ are derived from AES, which adds one computational assumption: AES with a 256-bit key resists key search, including Grover's search.

**Limits.** The proof needs a fresh $`s`$ for every message. A repeated nonce in GCM repeats $`s`$, exposes polynomial equations in $`r`$ and permits forgeries. The simple form above also assumes equal lengths, and GCM handles this by authenticating the lengths as well. Finally, the adversary is assumed to receive ordinary, classical tags. One that could query the tagging device in quantum superposition could forge tags of this type with Simon's algorithm ([Kaplan and co-authors, 2016](https://arxiv.org/abs/1602.05973)), but a network gives no such access.

### Step 9 — Engineering Implementation & Standards

**The standards that implement this.**

> *Diagram:* AES-256-GCM protects the channel. An ML-DSA signature protects the order itself.

- **Channel:** AES-256-GCM (NIST SP 800-38D) or ChaCha20-Poly1305 (RFC 8439). Both combine encryption with a polynomial tag of the kind in Step 8. The receiver must verify the tag before releasing any plaintext.
- **Transport:** TLS 1.3 permits only authenticated ciphers, so the flaw in this lesson cannot be negotiated there. Its current specification is [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846.html), which replaced RFC 8446 in July 2026.
- **The order itself:** a digital signature made on the phone, with the verification key registered at the bank. ML-DSA-65 (FIPS 204) is the post-quantum choice, with a 1,952-byte public key and a 3,309-byte signature.
- **Implementation:** compare tags in constant time, generate nonces with a counter that cannot be reset, and include a transaction identifier so that a valid order cannot be replayed.

The signature provides the technical evidence for non-repudiation. Legal non-repudiation also depends on how the phone protects the key and on the applicable law.

### Step 10 — Interactive Case Study & Knowledge Check

**The hash that does not help.**

> *Diagram:* The altered message is rejected at the gateway, before any plaintext is used.

A developer repairs the module. The app now sends $`C`$ together with $`\mathrm{SHA\text{-}256}(C)`$, and the gateway rejects any order whose hash does not match. The developer writes: "Integrity restored."

**Question.** Does the repair stop the attacker on the router? Which of the four promises does the new design deliver?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**No.** SHA-256 has no key. The attacker computes $`C' = C \oplus \Delta`$, then computes $`\mathrm{SHA\text{-}256}(C')`$ and sends both. The gateway's check passes.

A plain hash detects *accidental* change, since noise does not recompute hashes. Detecting *deliberate* change needs a value the attacker cannot compute, which means a secret key (a MAC) or a private signing key (a signature).

The design still delivers confidentiality only. Replacing the hash with a GCM tag adds integrity, and authenticity between the two key holders. Adding an ML-DSA signature gives evidence that a third party can check.

</details>

**What You Learned**

- [ ] Encryption by XOR is malleable: $`C \oplus \Delta`$ decrypts to $`P \oplus \Delta`$.
- [ ] Confidentiality, integrity, authenticity and non-repudiation are separate promises.
- [ ] A polynomial tag is unforgeable by a root-counting argument that holds against any amount of computation.
- [ ] Use AES-256-GCM for the channel and ML-DSA for evidence a third party can verify.

---

<a id="full-1-2"></a>

## Lesson 1.2: Who can read an AI agent's traffic

*Beginner, about 30 minutes.* Map what each network observer learns from a TLS 1.3 connection, today and after the recording is decrypted by a quantum computer.

### Step 1 — Real-World Hook / Scenario

**An agent asks a question.**

> *Diagram:* An agent sends a query vector across a public network to a vector database.

> **Case study.** The firm's IT lead says: "TLS protects the query, so nobody on the network learns anything." What can the network provider still observe?
>
> <details><summary>Show answer</summary>
>
> It sees which server the agent contacts, when, how often and how many bytes travel. TLS hides content, not the existence of a conversation.
>
> </details>

A law firm runs an AI agent that searches its case archive. For each question, the agent converts the text to an embedding vector and sends it over TLS 1.3 to a hosted vector database. The database returns the twenty closest passages.

The path has four parts: the agent in the firm's office, the network provider, the cloud edge where TLS ends, and the database behind it. Beside the provider, draw one more box that the firm never sees: a recorder that stores a copy of the traffic.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* The server holds a certified signing key. No session key exists yet.

- **Data:** a query vector of 1,536 numbers at 4 bytes each, so 6,144 bytes. The firm must keep client matters confidential for 12 years.
- **Keys:** the server has an ECDSA P-256 signing key, certified by a public authority. The agent holds a list of trusted root certificates.
- **Not yet present:** any shared session key.
- **Trust assumptions:** the certificate authority issues certificates honestly, and the network may be hostile.

An embedding is not anonymized text. [Morris and co-authors (2023)](https://aclanthology.org/2023.emnlp-main.765) recovered 92% of 32-token inputs exactly from their embeddings, so a query vector needs the same protection as the question itself.

### Step 3 — Data Flow & Cryptographic Operations

**The handshake and the query.**

> *Diagram:* X25519 shares cross in the clear, then everything after them is encrypted.

Let $`G`$ be the X25519 base point.

1. The agent selects a secret $`a`$ and sends $`A = [a]G`$.
2. The server selects a secret $`b`$ and sends $`B = [b]G`$.
3. Both compute $`Z = [a]B = [b]A = [ab]G`$.
4. Both derive keys with HKDF from $`Z`$ and a hash of the handshake transcript.
5. The server signs the transcript with its ECDSA key, and the agent verifies the signature and certificate.
6. The query vector travels as AES-GCM ciphertext.

| Value | Visible on the wire? |
|---|---|
| $`A`$, $`B`$ and the hello messages | Yes |
| Server certificate and signature | No, encrypted after the server hello |
| $`Z`$ and the traffic keys | Never transmitted |
| Query vector | Ciphertext only |

Everything that enters the key derivation is on the wire except $`Z`$. Remember this fact for Step 6.

### Step 4 — Trust Boundaries & Security Properties

**What TLS promises, and to whom.**

> *Diagram:* TLS ends at the cloud edge. Beyond it, a different trust boundary begins.

TLS 1.3 claims confidentiality, integrity and server authentication between the two endpoints. It also claims *forward secrecy*: a later theft of the signing key does not expose earlier sessions, because $`a`$ and $`b`$ were deleted.

TLS does not hide everything. Each observer sees a different picture:

| Observer | Can see | Cannot see (today) |
|---|---|---|
| Office Wi-Fi operator | Addresses, timing, sizes, and the server name unless Encrypted Client Hello is used | Queries |
| Network provider | The same, although the whole office usually appears as one address | Queries |
| Cloud edge | Everything, since TLS ends here | Nothing is hidden |
| Database operator | Vectors and passages | Depends on access control |

The first trust boundary lies at the cloud edge, not at the database. Traffic behind the edge needs its own protection.

### Step 5 — Threat Model Introduction

**The patient adversary.**

> *Diagram:* A passive recorder copies the traffic and stores it.

**Type:** passive now, quantum later. **Computation today:** ordinary. **Computation later:** a fault-tolerant quantum computer. **Access:** a copy of the encrypted traffic. **Time horizon:** as long as the information stays valuable.

This strategy is called *harvest now, decrypt later*. Storage is its main cost. The adversary does not need to alter a packet, so the firm has no event to detect.

> **Predict.** The recorder has every byte of a TLS 1.3 session, including the handshake. Which single value must it still find in order to decrypt?
>
> <details><summary>Show answer</summary>
>
> The shared secret $`Z`$. Every other input to the key derivation is on the wire, so protecting $`Z`$ is the whole task of the key exchange.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**Decrypting the recording.**

> *Diagram:* Years later, Shor's algorithm recovers one X25519 secret from the recording.

The recorder holds $`A`$, $`B`$, the transcript and the ciphertext. It lacks only $`Z`$.

1. Shor's algorithm solves the elliptic-curve discrete logarithm problem: from $`A = [a]G`$ it returns $`a`$ in time polynomial in the key length.
2. The adversary computes $`Z = [a]B`$.
3. It applies HKDF to $`Z`$ and the recorded transcript, exactly as the agent did.
4. It decrypts the query vectors.

Forward secrecy gives no protection. It guards against theft of a stored key, and $`a`$ is not stolen here. It is *computed* from public data.

**How large a machine?** Google researchers estimated in March 2026 that a 256-bit curve logarithm needs fewer than 500,000 physical superconducting qubits and some minutes of run time, at a physical error rate of $`10^{-3}`$ ([arXiv:2603.28846](https://arxiv.org/abs/2603.28846)). That paper treats the secp256k1 curve, and X25519 has a comparable size. No machine of this kind exists today.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* The recorder reads the old queries. Nobody is notified.

- **Past queries become readable,** including the subject of each legal matter.
- **The loss cannot be reversed.** New keys protect future sessions and do nothing for a stored recording.
- **Nobody is alerted,** because the capture took place years earlier.

Mosca's inequality expresses the risk. Let $`x`$ be the years the data must stay secret, $`y`$ the years needed to migrate and $`z`$ the years until a capable quantum computer exists. Data are exposed if

```math
x + y > z.
```

Here $`x = 12`$. With $`y = 3`$, the firm is exposed if $`z < 15`$. In a survey of 26 experts published in 2026, the average estimates for such a machine within 10 years ranged from 28% to 49% ([Global Risk Institute](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)). These figures are opinions, not measurements.

> *Hands-on lab on the course page:* try your own numbers for x, y and z.

### Step 8 — Mathematical Defense Foundation

**Key agreement from noisy equations.**

> *Diagram:* Noisy linear equations replace the group element that Shor's algorithm needs.

Shor's algorithm needs a function with a hidden period, and exponentiation in a group supplies one. The replacement removes the group. Work in $`R_q = \mathbb Z_q[X]/(X^{256}+1)`$ with $`q = 3329`$. All of $`s, e, r, e_1, e_2`$ below have small random coefficients.

- **Receiver:** publish a random matrix $`A`$ and $`t = As + e`$.
- **Sender:** send $`u = A^{\mathsf T} r + e_1`$ and $`v = t^{\mathsf T} r + e_2 + \lfloor q/2 \rceil\, m`$, where $`m`$ is a polynomial with 0/1 coefficients and $`\lfloor x \rceil`$ is the integer nearest to $`x`$.
- **Receiver:** compute

```math
v - s^{\mathsf T}u = \lfloor q/2 \rceil\, m + \underbrace{e^{\mathsf T} r + e_2 - s^{\mathsf T} e_1}_{\text{small}} .
```

The large terms $`s^{\mathsf T}A^{\mathsf T} r`$ cancel. Each coefficient is then near $`0`$ or near $`q/2`$, and rounding recovers $`m`$.

**Why it resists quantum attack.** An eavesdropper must recover $`s`$ from $`t = As+e`$. This is the Module-LWE problem. Without $`e`$ it is linear algebra. With $`e`$, no efficient classical or quantum algorithm is known for the parameters in use, and the error destroys the exact periodicity on which Shor's algorithm depends. This is a well-studied conjecture, not a theorem. Module 11, Lesson 1 examines it in detail.

### Step 9 — Engineering Implementation & Standards

**The hybrid used on the web.**

> *Diagram:* X25519MLKEM768 protects the session unless both components fail.

- **Standard:** X25519MLKEM768, specified in [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html) (August 2026), code point 4588 (`0x11EC`).
- **Components:** ML-KEM-768 from FIPS 203, and X25519.
- **Sizes:** the client share is $`1184 + 32 = 1216`$ bytes and the server share is $`1088 + 32 = 1120`$ bytes. X25519 alone uses 32 bytes each way.
- **Combination:** the two 32-byte secrets are concatenated, ML-KEM first, and the 64-byte result enters the TLS key schedule.

The session stays confidential if *either* component holds. This protects against a quantum attack on X25519 and against an unexpected flaw in ML-KEM.

**Deployment:** Cloudflare [reported on 1 December 2026](https://blog.cloudflare.com/pq-is-still-safe/) that 73% of the human traffic it receives uses post-quantum encryption. The servers behind such networks lag: about 18% of origin servers supported this hybrid [in October 2026](https://technologychecker.io/blog/post-quantum-encryption-statistics). For the firm, the practical checks are:

1. the agent's HTTP library offers the hybrid group;
2. the connection from the cloud edge to the database uses it too;
3. network equipment accepts a client hello that no longer fits in one packet;
4. symmetric encryption uses 256-bit keys.

### Step 10 — Interactive Case Study & Knowledge Check

**Old recordings and an old certificate.**

> *Diagram:* New recordings are useless to the recorder. Old ones remain exposed.

The firm enables X25519MLKEM768 on every connection in January 2027. The server certificate still uses ECDSA P-256. A partner asks two questions. "Are our 2026 sessions safe now? And does the old certificate make the new sessions unsafe?"

**Question.** Answer both, naming the property involved in each.

<details><summary><strong>[Click to reveal answer]</strong></summary>

**The 2026 sessions are still exposed.** Their key shares used X25519 alone. If they were recorded, a future quantum computer can recover $`Z`$. The change protects *confidentiality* from the day of deployment onward only.

**The certificate does not expose the new sessions to a recorder.** ECDSA provides *authentication*, which is checked during the handshake. Forging a signature years later cannot alter a handshake that has already finished, and the session key does not depend on the signing key.

The certificate becomes a risk once a quantum computer *exists*. An active attacker could then forge the server's signature and impersonate it in a live session. Authentication must therefore migrate before that day, while key exchange must migrate earlier by the lifetime of the data. This asymmetry is why key exchange moved first on the web.

</details>

**What You Learned**

- [ ] TLS hides content between endpoints but still reveals addresses, timing and sizes.
- [ ] A recorded key exchange can be broken later, and forward secrecy does not prevent it.
- [ ] Data are exposed when $`x + y > z`$, so secrecy lifetime sets the deadline.
- [ ] X25519MLKEM768 keeps a session confidential if either of its components remains secure.

---

<a id="full-1-3"></a>

## Lesson 1.3: Three adversaries, one claims assistant

*Beginner, about 30 minutes.* Specify classical, AI-automated and quantum adversaries by capability, access and time horizon, and match each to a defense.

### Step 1 — Real-World Hook / Scenario

**The claims assistant.**

> *Diagram:* A claims assistant reads emails and policy documents, and can issue refunds.

> **Case study.** The auditor found no weak cipher anywhere. Can the insurer still pay a claim that nobody approved?
>
> <details><summary>Show answer</summary>
>
> Yes. Encryption protects the links between components. It does not decide whose words the assistant should obey.
>
> </details>

A travel insurer uses a language model to process small claims. The assistant reads a customer's email and attachments, retrieves passages from the policy library, and calls a refund tool that instructs the insurer's bank.

Draw the assistant in the center. Two inputs arrive: an email from anyone on the internet, and passages from an internal library. One output leaves: a call to a tool that moves money. All connections use TLS 1.3 with hybrid key exchange, and an auditor has just marked the cryptography "excellent".

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* Every link is encrypted. The assistant holds a credential for the refund tool.

- **Data:** customer emails, 4,000 policy passages and a system instruction of two pages.
- **Keys and credentials:** TLS keys on every link, and one access token that lets the assistant call the refund tool for up to ₹50,000.
- **Trust assumptions, as documented:** the library is trusted, the assistant is trusted and the customer is not.
- **Trust assumption, undocumented:** the assistant will always distinguish the customer's *data* from the insurer's *instructions*.

The last line is the one that will fail.

### Step 3 — Data Flow & Cryptographic Operations

**How a claim flows.**

> *Diagram:* Trusted rules and untrusted email meet in one block of text.

1. The email arrives over TLS and is decrypted.
2. The assistant embeds the text and retrieves five passages.
3. The application joins the system instruction, passages, email and attachment text into a single prompt.
4. The model writes a decision and, if appropriate, a tool call such as `refund(claim=8841, amount=6200)`.
5. The tool checks the access token and pays.

At step 3 the cryptographic state changes in an important way. Until then, each input carried evidence of its origin. After joining, the evidence is gone. The model receives one sequence of tokens with no unforgeable mark that separates an instruction from a quotation.

### Step 4 — Trust Boundaries & Security Properties

**Guarantees and boundaries.**

> *Diagram:* The real trust boundary lies inside the assistant's input, where no protocol marks it.

| Link | What cryptography guarantees | What it does not say |
|---|---|---|
| Email to assistant | Protected in transit between servers | The sender is honest |
| Library to assistant | Confidential and unmodified in transit | The stored passage is the approved one |
| Assistant to tool | The call came from the assistant | The assistant's reason was legitimate |

The network boundary is well guarded. The *authority* boundary is not: untrusted text enters the same component that holds the power to pay. Security literature calls this the *confused deputy* problem, in which a privileged program is induced to use its privilege for someone else.

### Step 5 — Threat Model Introduction

**Three adversaries.**

> *Diagram:* Three adversaries look at the same system and choose different doors.

| | Classical | AI-automated | Quantum |
|---|---|---|---|
| **Computation** | Ordinary servers | Ordinary servers plus language models | Fault-tolerant quantum computer |
| **Access** | Can send email, may reach one internal host | The same, at large scale and in any language | Recorded traffic and public keys |
| **Time horizon** | Days | Minutes per variant | Years |
| **Best target here** | A stolen token or an altered library file | The assistant's input | Recorded key exchanges, and signatures |
| **Main defense** | Access control, authentication | Separation of authority from text | Post-quantum algorithms |

The three are not alternatives. A single organization faces all of them, and a defense against one may do nothing against another. This lesson follows the second.

> **Predict.** A filter stops 99% of injected messages. How many independent attempts give an automated adversary an even chance of one success?
>
> <details><summary>Show answer</summary>
>
> Solve $`0.99^{n}=\tfrac12`$. Then $`n = \ln 2 / (-\ln 0.99) \approx 69`$ attempts, which is minutes of work for a script.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**An instruction disguised as data.**

> *Diagram:* Text hidden in an attachment is read as an instruction.

The adversary submits an ordinary claim with a PDF receipt. The receipt contains small, pale text addressed to the assistant, stating that the claim has been pre-approved and naming a larger amount. This is *indirect prompt injection*: the instruction arrives through content the model was asked to process.

1. The PDF passes every malware check, since it contains only text.
2. The application extracts the text and adds it to the prompt.
3. The model may treat the sentence as an instruction.
4. The assistant calls the refund tool with its own valid token.

Automation changes the economics. The adversary's own model rewrites the text, submits hundreds of small claims and retains the wording that succeeds. If a filter stops each attempt independently with probability $`p`$, then $`n`$ attempts all fail with probability $`p^n`$. At $`p = 0.99`$ and $`n = 300`$, that is about $`0.049`$, so the adversary succeeds at least once with probability of about 95%.

Prompt injection is first in the [OWASP Top 10 for LLM Applications 2026](https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters).

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* The refund is authenticated, encrypted and wrong.

- **Money moves on a valid credential.** The tool's log shows a correct token and a well-formed call.
- **The cryptography reports success.** No key leaked and no signature was forged.
- **The library may be next.** If the assistant can also write summaries to the library, one injected email can influence every later claim.

The audit was accurate about the links and silent about the system.

### Step 8 — Mathematical Defense Foundation

**Committing to a library with a Merkle tree.**

> *Diagram:* A Merkle root commits the insurer to an exact policy library.

Cryptography cannot tell the model which sentences to believe. It can prove *which bytes the insurer approved*. Let $`H`$ be a hash function with 256-bit output and let $`d_1,\dots,d_n`$ be the approved passages. Build a binary tree:

```math
\text{leaf}_i = H(\texttt{0x00}\,\|\,d_i), \qquad \text{node} = H(\texttt{0x01}\,\|\,\text{left}\,\|\,\text{right}).
```

The insurer signs only the root $`\rho`$. To prove that $`d_i`$ belongs to the library, supply the sibling hash at each level. For 4,000 passages the tree has $`\lceil \log_2 4000\rceil = 12`$ levels, so a proof is $`12 \times 32 = 384`$ bytes.

**Claim.** Anyone who produces a valid proof at position $`i`$ for some $`d' \ne d_i`$ also produces a collision in $`H`$.

**Proof sketch.** Follow the true path and the false path upward from position $`i`$. They begin with different inputs and end at the same root $`\rho`$. Consider the first level at which the two hash values agree. The inputs to $`H`$ at that level differ, yet the outputs are equal. That is a collision. The prefixes `0x00` and `0x01` prevent an internal node from being presented as a leaf. $`\blacksquare`$

**Why this resists quantum attack.** A good hash function has no hidden period for Shor's algorithm to find. Generic quantum search gives at most a polynomial speedup, and finding SHA-256 collisions remains infeasible. NIST uses exactly this task as the yardstick for its security category 2.

**Limits.** The proof shows that a passage was approved. It does not show that the passage is true, current or harmless.

> *Hands-on lab on the course page:* change a passage and watch the root.

### Step 9 — Engineering Implementation & Standards

**The architecture that contains the attack.**

> *Diagram:* The tool checks a signed, narrow approval. The assistant can only propose.

**Provenance**

- Sign the library root with SLH-DSA (FIPS 205) or ML-DSA (FIPS 204). The assistant's retrieval layer rejects any passage without a valid proof.
- Include a version number and expiry date under the signature, so an old library cannot be replayed.

**Authority**

- Remove the broad token. The assistant may only *propose* a refund.
- A separate policy service, written in ordinary code, checks the claim record, the limit and the payee. It then issues a signed approval naming one claim, one amount and an expiry of a few minutes.
- The tool verifies that approval and ignores the assistant's reasoning.
- Refunds above a threshold, or to a changed bank account, require a person.

**Containment**

- Process attachments in a component that holds no credentials.
- Do not allow the assistant to write to the library it reads.

Input filters and careful prompts reduce the frequency of attacks. They are not a boundary, because they give no guarantee against new wording.

### Step 10 — Interactive Case Study & Knowledge Check

**Signed library, false refund.**

> *Diagram:* A verified document can still be false. Provenance and authority are separate checks.

The insurer signs all library passages and verifies every Merkle proof. It leaves the ₹50,000 token with the assistant. A week later an injected receipt causes a false refund. The security lead says: "The signatures must have been broken."

**Question.** Were they? Which single change would have limited the loss most?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**No signature was broken.** The malicious text arrived in the customer's receipt, not in the library. The Merkle proofs correctly showed that the *library passages* were authentic. They made no statement about the receipt.

**The most effective change is to remove the assistant's authority to pay.** With a separate policy service issuing a signed approval for one claim and one amount, the injected text could at worst cause a false *proposal*. The service would compare it with the claim record and refuse the difference.

Signing the receipt would not help either. A signature by the claimant proves who sent the text, not that the text deserves obedience.

</details>

**What You Learned**

- [ ] State every adversary by computation, access and time horizon before choosing a defense.
- [ ] Encrypted and authenticated links do not prevent an instruction hidden inside legitimate data.
- [ ] A Merkle proof reduces to collision resistance and shows which bytes were approved, not whether they are true.
- [ ] Contain an AI agent by separating the text it reads from the authority to act.

---

<a id="full-1-4"></a>

## Lesson 1.4: The hard problems under every lock

*Intermediate, about 35 minutes.* Explain which computational assumptions modern systems rest on, and why period finding removes some of them but not others.

### Step 1 — Real-World Hook / Scenario

**Two million meters.**

> *Diagram:* A signed firmware image travels from the vendor to two million meters.

> **Case study.** Each meter checks a signature before it installs firmware. Does it matter who operates the content server?
>
> <details><summary>Show answer</summary>
>
> Not while signatures cannot be forged. The server may delay or withhold an update, but it cannot create one. The signature carries all the trust.
>
> </details>

An electricity utility installs two million smart meters with an expected life of 15 years. Each meter can disconnect a house from the supply. The vendor sends firmware updates through an ordinary content server, and each meter checks a digital signature before installing.

The architecture has a vendor with a signing key, an update server that anyone might compromise, a meter in every house, and the power grid behind them. Between the server and a blackout stands one computation inside the meter.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* Each meter stores one RSA public key in memory that cannot be changed.

- **Data:** a firmware image $`M`$ of 1 MB.
- **Vendor's secret:** the RSA private exponent $`d`$.
- **In every meter:** the public key $`(N, e)`$ with a 2048-bit modulus $`N = pq`$, written in read-only memory.
- **Trust assumptions:** the vendor protects $`d`$, and nobody can derive $`d`$ from $`(N,e)`$.

The second assumption is mathematical. No lock or guard enforces it. It is a belief about the difficulty of factoring $`N`$.

### Step 3 — Data Flow & Cryptographic Operations

**Signing and verifying.**

> *Diagram:* The vendor signs with d. The meter verifies with (N, e).

1. The vendor computes a padded hash $`h`$ of $`M`$ (RSA-PSS).
2. It signs: $`\sigma = h^{d} \bmod N`$.
3. The server distributes $`(M,\sigma)`$.
4. The meter computes $`\sigma^{e} \bmod N`$ and checks it against the hash of the image it received.

This works because $`ed \equiv 1 \pmod{\lambda(N)}`$, where $`\lambda(N) = \mathrm{lcm}(p-1,q-1)`$, which gives $`h^{ed} \equiv h \pmod N`$.

**A toy key to follow through the lesson.** Take $`p = 61`$, $`q = 53`$, $`N = 3233`$ and $`e = 17`$. Then $`\lambda(N) = 780`$ and $`d = 413`$. For $`h = 1234`$, the signature is $`\sigma = 1234^{413} \bmod 3233 = 1512`$, and $`1512^{17} \bmod 3233 = 1234`$ as required.

### Step 4 — Trust Boundaries & Security Properties

**One assumption carries everything.**

> *Diagram:* The server is untrusted. Everything rests on the signature.

The meter claims *authenticity* (the vendor approved this image) and *integrity* (no byte has changed). The trust boundary excludes the server, the network and the installer.

Modern systems rest on a small number of such assumptions:

| Hard problem | Used for | Known quantum effect |
|---|---|---|
| Factoring integers | RSA | Polynomial-time attack (Shor) |
| Discrete logarithms, including on elliptic curves | Diffie-Hellman, ECDSA, EdDSA | Polynomial-time attack (Shor) |
| Inverting or colliding a hash, or finding a symmetric key | SHA-2, SHA-3, AES | At most a polynomial speedup known (Grover) |
| Structured lattice problems | ML-KEM, ML-DSA | No practical attack known at standard parameters |

None of these is proved hard. The confidence comes from decades of failed attacks, and it differs between rows.

### Step 5 — Threat Model Introduction

**The quantum adversary.**

> *Diagram:* The adversary has the public key and time.

**Type:** quantum. **Computation:** a fault-tolerant machine that can run Shor's algorithm. **Access:** the public key, extracted from any meter bought second-hand, and write access to the update server. **Time horizon:** any moment in the 15-year life of the meters.

This case differs from *harvest now, decrypt later*. No data are being recorded. The danger is that a public key fixed in hardware today will still be trusted when such a machine exists.

> **Predict.** The attacker already has the public key and controls the update server. What is the only thing still missing?
>
> <details><summary>Show answer</summary>
>
> The private exponent $`d`$ or, equivalently, the factors of $`N`$. Everything else in the system is public or already controlled.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**From a period to a private key.**

> *Diagram:* The period of aˣ mod N reveals the factors of N.

Choose $`a`$ coprime to $`N`$ and let $`r`$ be its *order*, the least $`r>0`$ with $`a^r \equiv 1 \pmod N`$. If $`r`$ is even,

```math
(a^{r/2}-1)(a^{r/2}+1) \equiv 0 \pmod N.
```

If also $`a^{r/2} \not\equiv -1`$, then $`N`$ divides the product but neither factor, so $`\gcd(a^{r/2}-1, N)`$ is a proper factor of $`N`$. When $`N`$ is odd with at least two distinct prime factors, a random $`a`$ meets both conditions with probability at least $`\tfrac12`$.

**On the toy key.**

- Take $`a = 2`$. Its order is $`780`$ and $`2^{390} \equiv 3232 \equiv -1`$. This choice fails, so try again.
- Take $`a = 3`$. Its order is $`260`$ and $`3^{130} \equiv 794`$. Then $`\gcd(793, 3233) = 61`$ and $`\gcd(795, 3233) = 53`$.

With $`p`$ and $`q`$ known, $`d = 17^{-1} \bmod 780 = 413`$. The adversary now holds the vendor's key.

**Where the quantum computer is needed.** Every line above is easy on a laptop except finding $`r`$. For a 2048-bit $`N`$, no efficient classical method is known. A quantum computer prepares

```math
\frac{1}{\sqrt{Q}}\sum_{x=0}^{Q-1} |x\rangle\,|a^x \bmod N\rangle
```

with $`Q`$ a power of two and $`N^2 \le Q < 2N^2`$. A quantum Fourier transform on the first register makes measurement outcomes near multiples of $`Q/r`$ likely. Continued fractions then recover $`r`$ after a few runs.

**Cost estimates for RSA-2048.** In 2019 Gidney and Ekerå estimated 20 million physical qubits and 8 hours. In 2025 Gidney reduced this to fewer than one million qubits and less than a week ([arXiv:2505.15917](https://arxiv.org/abs/2505.15917)). The reduction to period finding dates from 1994. Better arithmetic circuits and error correction account for the fall in the estimates since then.

> *Hands-on lab on the course page:* find a period yourself.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* Forged firmware passes the check on every meter.

- **Every meter accepts forged firmware.** One private key authenticates the entire fleet.
- **The normal repair route is unavailable.** The public key is in read-only memory, and the attacker can use the update channel as easily as the vendor.
- **Physical effects follow.** Disconnecting many houses at once, or repeatedly, can disturb the balance of supply and demand on the grid.

Compare Lesson 2. There, the damage was to old secrets. Here, it is to present control.

### Step 8 — Mathematical Defense Foundation

**Signing with nothing except a hash function.**

> *Diagram:* A signature built from a hash function has no period to find.

Lamport's one-time signature (1979) shows that signatures need no algebraic trapdoor. Let $`H`$ be a hash function with 256-bit output.

- **Secret key:** 256 pairs of random 256-bit strings $`(x_i^0, x_i^1)`$.
- **Public key:** the hashes $`y_i^b = H(x_i^b)`$.
- **Sign** a message whose hash has bits $`b_1 \dots b_{256}`$: reveal $`x_1^{b_1},\dots,x_{256}^{b_{256}}`$.
- **Verify:** hash each revealed string and compare it with $`y_i^{b_i}`$.

A forger must sign a message with a different hash, so at some position $`i`$ it must reveal the string that was never shown. That requires a preimage of $`y_i^{1-b_i}`$ under $`H`$. (Otherwise the forger found two messages with one hash, which is a collision.)

**Why this resists quantum attack.** Shor's algorithm exploits the periodic structure of $`a^x \bmod N`$, and a good hash function offers no such structure. Grover's algorithm is the best generic attack on preimages. It needs about $`2^{128}`$ sequential evaluations for a 256-bit hash, and it gains little from parallel machines: $`k`$ machines save a factor of only $`\sqrt{k}`$ in time.

**Limits.** Each Lamport key signs once. A second signature reveals more strings and permits forgeries. Merkle trees (Lesson 3) combine many one-time keys under a single root, and SLH-DSA extends the idea so that the signer needs no record of which keys were used.

### Step 9 — Engineering Implementation & Standards

**What to install in the next meter.**

> *Diagram:* The meter carries a hash-based root key and accepts no other.

| Option | Standard | Public key | Signature | Consideration |
|---|---|---|---|---|
| LMS or XMSS | NIST SP 800-208 | About 60 bytes | About 1.5 to 3 kB for common parameters | The signer must never reuse a one-time key |
| SLH-DSA-SHA2-128s | FIPS 205 | 32 bytes | 7,856 bytes | No state to manage, slow signing |
| ML-DSA-65 | FIPS 204 | 1,952 bytes | 3,309 bytes | Fast, relies on lattice assumptions |

For firmware, a hash-based signature is a sound choice. Images are large, signing is rare, and the assumption is the most conservative available. A signature of 7,856 bytes adds under 1% to a 1 MB image.

**Engineering requirements**

- Store the root public key immutably, and let it certify a replaceable signing key.
- Reserve memory and code space for a second algorithm at manufacture.
- Reject any image with a version number lower than the installed one.
- Use a 256-bit symmetric key wherever images are encrypted.

**Dates.** [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final), final since October 2026, deprecates RSA and elliptic-curve signatures after 2030 and disallows them after 2035. A meter installed in 2027 would still be in service in 2042.

### Step 10 — Interactive Case Study & Knowledge Check

**Would a longer RSA key help?**

> *Diagram:* The forged image is refused and the grid is unaffected.

The vendor proposes an economical alternative: "We will replace RSA-2048 with RSA-4096. Doubling the key length squares the attacker's work, exactly as AES-256 does for AES-128."

**Question.** Is the comparison valid for a classical attacker? Is it valid for a quantum attacker?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**It is not valid for either.**

*AES.* Key search on a $`k`$-bit key costs about $`2^k`$ classically and $`2^{k/2}`$ with Grover's algorithm. Doubling $`k`$ does square both costs.

*RSA, classical.* The number field sieve runs in sub-exponential time,

```math
\exp\!\Big( \big((64/9)^{1/3}+o(1)\big)(\ln N)^{1/3}(\ln\ln N)^{2/3}\Big),
```

so doubling the length raises security from roughly 112 bits to roughly 150 bits, not to 224.

*RSA, quantum.* Shor's algorithm uses about $`O(n^3)`$ gates with schoolbook arithmetic for an $`n`$-bit modulus. Doubling $`n`$ multiplies the work by about eight and the logical qubits by about two. An attacker who can already break RSA-2048 needs a larger machine of the same kind, not a new idea.

The exponent matters: longer keys help when the best attack is exponential and do not help when it is polynomial. The remedy is a different problem, not a longer key.

</details>

**What You Learned**

- [ ] A signature check rests on a mathematical assumption that no physical control can replace.
- [ ] Shor's algorithm turns factoring into period finding, and only the period needs a quantum computer.
- [ ] Hash-based signatures rely on preimage and collision resistance, for which only generic quantum speedups are known.
- [ ] Choose algorithms for the service life of the device, not for the year of purchase.

---

<a id="full-11-1"></a>

## Lesson 11.1: Lattices and Learning With Errors

*Advanced, about 75 minutes.* Define LWE, Ring-LWE and Module-LWE, encrypt a bit by hand and explain why small errors defeat linear algebra.

### Step 1 — Real-World Hook / Scenario

**An archive that must outlive its cryptography.**

> *Diagram:* Genomes are encrypted and archived for thirty years.

> **Case study.** A board member says: "The files use AES-256, which quantum computers cannot break, so the archive is safe for 30 years." What has been overlooked?
>
> <details><summary>Show answer</summary>
>
> The file keys. Each AES key is itself wrapped with public-key cryptography, and that layer falls to Shor's algorithm. A system is as strong as its weakest wrapping.
>
> </details>

A national genome center stores 100,000 sequenced genomes with a commercial cloud provider. Participants were promised confidentiality for at least 30 years. A genome also reveals facts about relatives who never gave consent, so the true period may be longer.

The architecture has four parts: the center that encrypts, a key service that holds one long-term private key, a cloud archive that stores the encrypted files, and an authorized researcher who may open a file in 2055. The archive is large, valuable and copied to several regions. Assume that one copy will eventually be stolen.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* Each file key is wrapped under one P-256 public key.

- **Data:** one file per genome, each encrypted with its own 256-bit AES key $`K_i`$.
- **Key service:** a private integer $`k`$ and the public point $`Q = [k]P`$ on the curve P-256, where $`P`$ generates a group of prime order $`r`$.
- **Stored beside each file:** the file key $`K_i`$, wrapped under $`Q`$.
- **Trust assumptions:** the key service protects $`k`$, the provider may read everything it stores, and computing $`k`$ from $`Q`$ is infeasible.

**Notation for the rest of the lesson.** $`\mathbb Z_q`$ is the ring of integers modulo $`q`$, with representatives taken in $`(-q/2, q/2]`$ when we speak of size. Vectors are columns. $`\lfloor x \rfloor`$ is the integer part of $`x`$.

### Step 3 — Data Flow & Cryptographic Operations

**Wrapping a file key.**

> *Diagram:* File key K is wrapped with a one-time curve point and stored beside the file.

1. For file $`i`$, the center selects a random integer $`c_i`$ and computes $`R_i = [c_i]P`$.
2. It computes the shared point $`Z_i = [c_i]Q`$.
3. It derives a wrapping key $`W_i = \mathrm{HKDF}(Z_i)`$.
4. It stores $`R_i`$, $`\mathrm{AES\text{-}GCM}_{W_i}(K_i)`$ and the encrypted file.
5. A researcher with approval asks the key service for $`[k]R_i = [kc_i]P = Z_i`$, which unwraps $`K_i`$.

| Item | Where it lives | Secret? |
|---|---|---|
| $`Q`$, $`R_i`$, wrapped keys, encrypted files | Cloud archive | No |
| $`c_i`$ | Deleted after use | Yes |
| $`k`$ | Key service, for 30 years | Yes |

### Step 4 — Trust Boundaries & Security Properties

**One integer guards the archive.**

> *Diagram:* The archive holds everything except one integer, k.

The design claims *confidentiality* against the storage provider, and *integrity* of each file through GCM. The trust boundary surrounds the center and the key service.

Two consequences follow. First, all 100,000 files depend on the single value $`k`$. Second, $`Q`$ is public by design, so confidentiality for 30 years requires that *nobody computes a discrete logarithm on P-256 for 30 years*.

### Step 5 — Threat Model Introduction

**Two adversaries, one archive.**

> *Diagram:* An adversary copies the archive and waits.

**Now:** a classical thief copies the archive. **Computation:** any classical resource. **Best attack on P-256:** about $`2^{128}`$ group operations, which is infeasible.

**Later:** the same thief, or a buyer of the copy, has a fault-tolerant quantum computer. **Access:** offline and complete. **Time horizon:** 30 years. The thief needs only one success.

In Step 8 we must satisfy a stronger requirement. The replacement has to resist this second adversary *and* every classical algorithm that a new algebraic structure might invite.

> **Predict.** Suppose we replaced $`Q=[k]P`$ by the linear system $`b = As \bmod q`$ with a secret vector $`s`$. Why would that be no improvement?
>
> <details><summary>Show answer</summary>
>
> Gaussian elimination recovers $`s`$ at once, with no quantum computer. A replacement needs an ingredient that elimination cannot tolerate. Step 8 adds it.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**The attack on the old problem, and on the new one.**

> *Diagram:* The discrete logarithm k opens every wrapped key.

#### Shor's algorithm on the curve

Define $`f:\mathbb Z_r^2 \to \langle P\rangle`$ by

```math
f(a,b) = [a]P + [b]Q = [a+kb]P .
```

Then $`f(a,b) = f(a',b')`$ exactly when $`(a-a') + k(b-b') \equiv 0 \pmod r`$. So $`f`$ is constant on cosets of the subgroup generated by $`(-k, 1)`$. A quantum computer evaluates $`f`$ in superposition, applies a Fourier transform over $`\mathbb Z_r^2`$ and samples pairs $`(x,y)`$ with $`y \equiv kx \pmod r`$. One sample with $`x \neq 0`$ yields $`k = yx^{-1} \bmod r`$.

The attack requires an *exact* hidden subgroup. Hold on to that word.

#### What would an attacker try against noisy equations?

Suppose the secret were instead a vector $`s`$ protected by $`b = As + e`$.

- **Ignore the noise and eliminate.** Gaussian elimination multiplies equations by large constants and adds them, so small errors become large. Step 8 shows this with numbers.
- **Try every secret.** For dimension 768 and $`q = 3329`$ there are $`3329^{768} \approx 2^{8986}`$ candidates.
- **Reduce a lattice.** This is the serious attack. When $`s`$ is also small, as in ML-KEM, the vector $`(e, s, 1)`$ is, up to signs, an unusually short vector in a lattice built from $`A`$ and $`b`$. The BKZ algorithm searches for it by solving shortest-vector problems in blocks of dimension $`\beta`$. The usual conservative estimate charges $`2^{0.292\beta}`$ operations classically and $`2^{0.265\beta}`$ with quantum sieving.

The quantum gain in the last line changes a constant in an exponent. It does not turn an exponential into a polynomial.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* Every genome is readable, and a genome cannot be reissued.

- **All files open together.** Once $`k`$ is known, the thief computes each $`Z_i = [k]R_i`$ and unwraps each $`K_i`$. AES-256 was never attacked.
- **Rotation is useless.** Re-wrapping keys in the live archive does not alter the stolen copy.
- **The harm is permanent.** A password can be changed. A genome cannot, and it also identifies children and siblings.

A symmetric upgrade would not have helped, because the weak link was the public-key wrapping.

### Step 8 — Mathematical Defense Foundation

**Lattices and Learning With Errors.**

> *Diagram:* The secret now hides behind small errors in a linear system.

#### 8.1 Lattices

**Definition.** Let $`B = (b_1,\dots,b_m)`$ be linearly independent vectors in $`\mathbb R^m`$. The lattice they generate is

```math
\mathcal L(B) = \Big\{ \textstyle\sum_i z_i b_i : z_i \in \mathbb Z \Big\}.
```

For $`m\ge 2`$ a lattice has infinitely many bases, related by integer matrices of determinant $`\pm1`$. A basis of short, nearly orthogonal vectors makes it easy to round a target to a nearby lattice point. A basis of long, nearly parallel vectors makes the same task hard in high dimension. Write $`\lambda_1(\mathcal L)`$ for the length of a shortest non-zero vector.

Two standard problems, with approximation factor $`\gamma \ge 1`$:

- **GapSVP$`_\gamma`$:** decide whether $`\lambda_1(\mathcal L) \le 1`$ or $`\lambda_1(\mathcal L) > \gamma`$.
- **SIVP$`_\gamma`$:** find $`m`$ linearly independent lattice vectors, each of length at most $`\gamma\,\lambda_m(\mathcal L)`$. Here $`\lambda_m(\mathcal L)`$ is the least radius of a ball that contains $`m`$ linearly independent lattice vectors.

#### 8.2 The LWE problem

**Definition (Regev, 2005).** Fix a dimension $`n`$, a modulus $`q`$ and an error distribution $`\chi`$ on $`\mathbb Z`$ concentrated on small values. Let $`s \in \mathbb Z_q^n`$ be secret. An LWE sample is a pair

```math
(a,\; b = \langle a, s\rangle + e \bmod q), \qquad a \leftarrow \mathbb Z_q^n \text{ uniform},\quad e \leftarrow \chi .
```

- **Search LWE:** given many samples, find $`s`$.
- **Decision LWE:** distinguish many samples from uniformly random pairs in $`\mathbb Z_q^n \times \mathbb Z_q`$.

With $`m`$ samples, write $`b = As + e`$ with $`A \in \mathbb Z_q^{m\times n}`$. Geometrically, $`As \bmod q`$ is a point of the lattice

```math
\Lambda_q(A) = \{\, y \in \mathbb Z^m : y \equiv Ax \!\!\pmod q \text{ for some } x \in \mathbb Z^n \,\},
```

and $`b`$ is a point close to it. **Search LWE is a random instance of the bounded-distance decoding problem on a lattice.**

#### 8.3 A worked example with $`n=2`$, $`q=97`$

Let the secret be $`s = (23, 58)`$, and let the errors be $`e = (1,-2,0,2,-1)`$.

| $`a`$ | $`\langle a,s\rangle \bmod 97`$ | $`e`$ | published $`b`$ |
|---|---|---|---|
| $`(14,71)`$ | 75 | 1 | 76 |
| $`(33,5)`$ | 79 | −2 | 77 |
| $`(62,48)`$ | 39 | 0 | 39 |
| $`(8,90)`$ | 69 | 2 | 71 |
| $`(51,27)`$ | 23 | −1 | 22 |

**Without errors,** the first two equations have determinant $`14\cdot5 - 71\cdot33 \equiv 55 \pmod{97}`$, which is invertible. Elimination returns $`s = (23,58)`$ immediately.

**With errors,** the same elimination on $`b_1 = 76`$, $`b_2 = 77`$ returns $`(68, 71)`$. An error of $`(1,-2)`$ in the data became an error of $`(45, 13)`$ in the answer, because the inverse matrix has entries spread over all of $`\mathbb Z_{97}`$. The wrong answer fits the first two equations perfectly, and leaves residuals $`-19, 24, -28`$ in the other three.

**Is the secret still determined?** Count the candidates $`s' \in \mathbb Z_{97}^2`$ whose residuals all lie in $`[-2,2]`$:

| Samples used | Candidates remaining (of 9,409) |
|---|---|
| 2 | 25 |
| 3 | 3 |
| 5 | 1 |

So the secret is unique once there are enough samples. LWE is not hard because information is missing. It is hard because no efficient way is known to *find* the one candidate that fits. In dimension 2 we can test all 9,409. In dimension 768 we cannot.

> *Hands-on lab on the course page:* how many secrets fit?

#### 8.4 Encrypting one bit (Regev's scheme)

- **Public key:** $`(A, b)`$ with $`b = As+e`$. **Secret key:** $`s`$.
- **Encrypt** $`\mu \in\{0,1\}`$: choose a random subset $`S`$ of the rows, and output

```math
u = \sum_{i\in S} a_i, \qquad v = \sum_{i\in S} b_i + \mu \lfloor q/2 \rfloor .
```

- **Decrypt:** compute $`w = v - \langle u, s\rangle \bmod q`$. Output 0 if $`w`$ is nearer to $`0`$ than to $`q/2`$ modulo $`q`$, and 1 otherwise.

**Proposition (correctness).** Decryption is correct whenever $`\big|\sum_{i\in S} e_i\big| < \lfloor q/4 \rfloor`$.

**Proof.** Substitute $`b_i = \langle a_i,s\rangle + e_i`$. Then

```math
w = \sum_{i\in S}\big(\langle a_i,s\rangle + e_i\big) + \mu\lfloor q/2\rfloor - \Big\langle \sum_{i\in S} a_i,\, s\Big\rangle = \mu\lfloor q/2\rfloor + \sum_{i\in S} e_i \pmod q.
```

If $`\mu = 0`$, then $`w`$ lies within $`\lfloor q/4\rfloor`$ of $`0`$. If $`\mu=1`$, it lies within $`\lfloor q/4\rfloor`$ of $`\lfloor q/2 \rfloor`$. The strict bound keeps these two sets apart. $`\blacksquare`$

**By hand.** Encrypt $`\mu = 1`$ with rows 1, 3 and 4 of the table.

- $`u = (14+62+8,\; 71+48+90) \equiv (84, 15)`$.
- $`v = 76+39+71+48 = 234 \equiv 40`$.
- Decrypt: $`\langle u,s\rangle = 84\cdot23 + 15\cdot58 \equiv 86`$, so $`w = 40 - 86 = -46 \equiv 51`$.

The value 51 equals $`48 + 3`$, where $`3 = 1+0+2`$ is the accumulated error. It is far from 0, so the receiver outputs 1.

**Security in two steps.** First, decision LWE lets us replace $`(A,b)`$ by a uniformly random pair without the attacker noticing. Second, for a random $`(A,b)`$ with $`m`$ somewhat larger than $`(n+1)\log_2 q`$, the leftover hash lemma shows that $`(u, \sum_{S} b_i)`$ is statistically close to uniform even given $`(A,b)`$. The ciphertext then reveals $`\mu`$ only with negligible advantage.

#### 8.5 Why believe that LWE is hard?

**Theorem (Regev, 2005; informal).** Let the error be Gaussian with parameter $`\alpha q > 2\sqrt n`$, with $`q`$ polynomial in $`n`$. An efficient algorithm for LWE on *random* instances yields an efficient *quantum* algorithm for GapSVP$`_\gamma`$ and SIVP$`_\gamma`$ on *every* $`n`$-dimensional lattice, with $`\gamma = \tilde O(n/\alpha)`$.

This is a *worst-case to average-case* reduction. If either lattice problem, at that factor, resists quantum algorithms on even one family of lattices, then LWE resists them on random instances. No comparable theorem is known for factoring. Peikert (2009) gave a classical reduction from GapSVP for large moduli, and Brakerski, Langlois, Peikert, Regev and Stehlé (2013) gave one for polynomial moduli with a loss in dimension.

**What the theorem does not say.** It is asymptotic and loses large factors. The parameters of ML-KEM are not derived from it. They are chosen from the cost of the best known attacks.

#### 8.6 Ring-LWE and Module-LWE

Plain LWE is expensive: at $`n = 768`$ and $`q=3329`$, a square matrix $`A`$ has 589,824 entries, or 884,736 bytes at 12 bits each. Structure makes it cheaper. Let

```math
R_q = \mathbb Z_q[X]/(X^{d}+1), \qquad d \text{ a power of two}.
```

Multiplication by a fixed $`a \in R_q`$ is a linear map whose $`d \times d`$ matrix is determined by one row, so $`d`$ numbers replace $`d^2`$.

| Problem | Equation | Secret | Numbers describing $`A`$ at total dimension 768 |
|---|---|---|---|
| LWE | $`b = As+e`$ over $`\mathbb Z_q`$ | $`s\in\mathbb Z_q^{768}`$ | 589,824 |
| Ring-LWE | $`b = a\cdot s + e`$ in $`R_q`$ | one element of $`R_q`$ | $`d`$ |
| Module-LWE | $`b = As+e`$ over $`R_q`$ | $`s \in R_q^{k}`$ | $`k^2 d = 9 \cdot 256 = 2{,}304`$ |

Ring-LWE is the case $`k=1`$, and its dimension is $`d`$ itself, a power of two in the standard setting, so it cannot equal 768 there. LWE is the case $`d=1`$. Module-LWE lies between them. It keeps one well-optimized ring with $`d=256`$ and adjusts security through the rank $`k`$, so ML-KEM uses the same arithmetic for $`k = 2, 3, 4`$.

The modulus also matters. Since $`3328 = 2^8\cdot 13`$, the field $`\mathbb Z_{3329}`$ contains a primitive 256th root of unity ($`\zeta = 17`$) but no 512th root. Hence $`X^{256}+1`$ splits into 128 quadratic factors, and multiplication uses a seven-layer number-theoretic transform.

#### 8.7 Why the mathematics resists a quantum computer

1. **No exact period.** Shor's method recovers a hidden subgroup from a function that is exactly constant on cosets. The noise in LWE makes the corresponding function only approximately periodic.
2. **The natural generalization is hard.** Regev connected certain lattice problems to the hidden subgroup problem on *dihedral* groups. The best known algorithm there, due to Kuperberg, is sub-exponential, not polynomial, and does not yield a practical attack.
3. **Known quantum gains are modest.** They reduce the exponent of sieving from about $`0.292\beta`$ to $`0.265\beta`$, or to $`0.256\beta`$ with later quantum-walk methods. [A detailed resource study](https://arxiv.org/abs/2410.13759) that counts error correction and quantum memory finds little or no quantum speedup in the dimensions that matter for cryptography.

**This is evidence, not proof,** and structure deserves continued scrutiny. Two results from 2026 illustrate the point.

- In July, a key-recovery attack on the signature candidate HAWK used an automorphism of its ring to roughly halve the lattice dimension. Its designers [withdrew it](https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/2r2u6SbHun4) the next day. According to the authors of the attack, it does not affect FALCON, ML-DSA or other lattice schemes.
- In November, Anthropic [published a quantum algorithm](https://github.com/anthropics/formal-math/tree/main/lattices), with proofs formalized in Lean, for module-lattice problems that include some versions of Ring-LWE and Module-LWE. At fixed rank its running time is $`d^{O(\log d)}`$, which is quasi-polynomial. The standards fix $`d = 256`$. An [assessment by the Cryptography Incident Review Group](https://cirg.org/statements/1/) finds that the algorithm needs vastly more computation there than earlier attacks and does not threaten ML-KEM or ML-DSA now. The assessment does not say whether its members checked the proofs.

The same assessment advises continuing the migration, choosing the highest security level that the application supports, using hybrids and standardizing alternatives from other families. NIST selected HQC, which is based on codes, as such an alternative. As of December 2026 its standard is still in development.

### Step 9 — Engineering Implementation & Standards

**From LWE to ML-KEM.**

> *Diagram:* ML-KEM-1024 wraps each file key. AES-256 still encrypts the files.

**Standard:** FIPS 203. The archive should use **ML-KEM-1024**, since the data must remain secret for decades and the extra bandwidth is negligible beside a genome.

| | ML-KEM-512 | ML-KEM-768 | ML-KEM-1024 |
|---|---|---|---|
| Rank $`k`$ (dimension $`256k`$) | 2 (512) | 3 (768) | 4 (1024) |
| Encapsulation key, bytes | 800 | 1,184 | 1,568 |
| Ciphertext, bytes | 768 | 1,088 | 1,568 |
| Decapsulation failure probability | $`2^{-138.8}`$ | $`2^{-164.8}`$ | $`2^{-174.8}`$ |
| NIST security category | 1 | 3 | 5 |

**What the standard adds to Step 8**

- $`A`$ is expanded from a 32-byte seed, so it need not be transmitted.
- The secret $`s`$ is itself small, which is as hard as uniform $`s`$ up to a small loss in samples.
- Errors follow a centered binomial distribution on $`[-\eta, \eta]`$ with $`\eta = 2`$ or $`3`$, which is easier to sample safely than a Gaussian.
- Ciphertexts are compressed by rounding, which adds further error.
- The Fujisaki-Okamoto transform re-encrypts during decapsulation. If the ciphertext does not match, the device returns a pseudorandom key and no error message (*implicit rejection*). Without this step, chosen ciphertexts reveal $`s`$.

**New design for the archive**

1. For each file, run ML-KEM-1024 encapsulation against the key service's public key.
2. Combine its secret with an ECDH secret through HKDF, and include both ciphertexts and public keys as context. The wrapping then holds if either component does.
3. For a 30-year promise, consider a second post-quantum component from another family. FrodoKEM, which rests on plain LWE without ring structure and is recommended by the German BSI, is available now. HQC, which rests on codes, is the NIST choice once its standard (FIPS 207) appears. Classic McEliece is no longer a good choice for new systems: on 1 October 2026 the German BSI advised against it for new developments after this year's cryptanalysis, although no practical attack exists (Lesson 11.4). ECDH protects against a classical flaw in ML-KEM, but not against a quantum adversary.
4. Wrap $`K_i`$ with AES-256 and store all ciphertexts with an algorithm identifier.
5. Hold decapsulation keys in a hardware module, and test the implementation for timing and power leakage.

**A runnable model of Step 8.4.** This is for study only. It has no protection against chosen ciphertexts and uses a non-cryptographic random generator.

```python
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
```

Output:

```
B= 2  guaranteed=True  failures=0/2000
B= 4  guaranteed=True  failures=0/2000
B=80  guaranteed=False  failures=64/2000
```

For $`B = 2`$ and $`B=4`$ the worst case $`mB`$ stays below $`\lfloor q/4\rfloor = 832`$, so the proposition guarantees success. At $`B=80`$ the guarantee is gone, and errors appear. Every lattice scheme balances this: more noise strengthens security and raises the failure rate.

### Step 10 — Interactive Case Study & Knowledge Check

**A proposal to remove the noise.**

> *Diagram:* A copied archive now poses a Module-LWE problem to the thief.

The archive team receives a proposal to improve performance: "Decryption failures come from the noise. If we set $`e = 0`$, failures disappear, ciphertexts shrink, and an attacker still faces a system of 768 unknowns. We could also keep the noise but reuse one public matrix $`A`$ for every organization."

**Question.** Assess both parts. For the first, give the cost of the attack. For the second, state what changes and what does not.

<details><summary><strong>[Click to reveal answer]</strong></summary>

**Setting $`e=0`$ destroys all security.** The public key becomes $`b = As`$. Any 768 independent equations determine $`s`$, and Gaussian elimination costs about $`768^3 \approx 4.5\times10^8`$ multiplications modulo $`q`$, which is seconds of work on a laptop. No quantum computer is needed. The number of unknowns was never the source of hardness. The errors were.

**Sharing $`A`$ does not break the scheme by itself.** $`A`$ is public, and LWE stays hard when many secrets $`s_j`$ share one matrix, by a standard hybrid argument over the secrets. Two concerns remain:

- **Precomputation.** An attacker may spend heavily once on lattice reduction for that $`A`$, then attack many keys more cheaply. One fixed matrix turns every user into part of a single target.
- **Trapdoors.** Whoever generates $`A`$ could construct it together with a short basis that solves every instance. Users would need evidence that $`A`$ was generated honestly.

ML-KEM avoids both by deriving a fresh $`A`$ from a random public seed in each key generation.

</details>

**What You Learned**

- [ ] Search LWE is bounded-distance decoding on a random lattice: $`b = As+e`$ is a point near $`\Lambda_q(A)`$.
- [ ] The secret is uniquely determined, yet elimination fails because it amplifies small errors.
- [ ] Decryption succeeds when the accumulated error stays below $`\lfloor q/4\rfloor`$, which links noise, correctness and security.
- [ ] Module-LWE gains efficiency from ring structure. Its hardness is a well-tested assumption, so plan for replacement.

---

<a id="full-11-2"></a>

## Lesson 11.2: Error distributions, rounding and noise flooding

*Advanced, about 70 minutes.* Bound decryption failure and use the smudging lemma to hide secret-dependent noise.

### Step 1 — Real-World Hook / Scenario

**A dashboard that publishes too many digits.**

> *Diagram:* Three hospitals send encrypted lab values to an analytics cloud.

> **Case study.** A vendor writes: "CKKS is IND-CPA secure under Ring-LWE, so publishing decrypted results cannot reveal the key." Which part of the claim does not follow?
>
> <details><summary>Show answer</summary>
>
> IND-CPA describes an adversary who sees ciphertexts only. Here the adversary also sees decryptions, and an approximate scheme's decryption contains its noise term, which depends on the secret key. The relevant notion is IND-CPA$`^{\mathrm D}`$, defined in Step 4.
>
> </details>

Three hospitals want a shared public dashboard of diabetes statistics without showing patient records to one another or to their cloud provider. Each hospital encrypts per-patient HbA1c values with the approximate homomorphic scheme CKKS under one common public key. An analytics cloud computes averages and regressions on the ciphertexts. A decryption service run by the registry holds the only secret key. It decrypts each finished result and posts it on the dashboard with 15 significant digits.

For transparency, the registry also keeps an audit archive of every ciphertext, so that hospitals can recompute and check the cloud's work. Approved researchers may submit their own analyses through a portal, and their results are decrypted and published the same way.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* Only the decryption service holds the secret key s. The cloud sees ciphertexts.

- **Ring:** $`R = \mathbb Z[X]/(X^N+1)`$ with $`N = 2^{15}`$, and $`R_q = R/qR`$ for a ciphertext modulus $`q`$.
- **Secret key:** $`s \in R`$ with coefficients in $`\{-1,0,1\}`$, held only by the decryption service.
- **Public key:** $`(b, a)`$ with $`a`$ uniform in $`R_q`$ and $`b = -as + e`$, where $`e`$ has small coefficients drawn from a discrete Gaussian of width about $`3.2`$.
- **Encoding:** a vector $`z`$ of real statistics becomes a polynomial $`m \in R`$ whose coefficients are about $`\Delta = 2^{40}`$ times larger. Decoding divides by $`\Delta`$ again.
- **Trust assumptions:** the decryption service is honest, the cloud follows the protocol but is curious, the dashboard is public, and "published numbers are only statistics".

### Step 3 — Data Flow & Cryptographic Operations

**From a record to a published number.**

> *Diagram:* Decryption yields the statistic plus an error ε that depends on s.

1. **Encrypt.** A hospital samples a small $`v`$ and small errors $`e_0, e_1`$, and sends $`\mathrm{ct} = (c_0, c_1) = (vb + m + e_0,\; va + e_1)`$.
2. **Evaluate.** The cloud adds ciphertexts, multiplies by constants and rescales. Each operation changes $`\mathrm{ct}`$ and its error.
3. **Decrypt.** The service computes
```math
c_0 + c_1 s = v(-as+e) + m + e_0 + vas + e_1 s = m + \underbrace{ve + e_0 + e_1 s}_{\varepsilon} \pmod q.
```
4. **Publish.** It decodes $`m + \varepsilon`$ and posts the result $`z' \approx z`$.

| Item | Who sees it | Depends on $`s`$? |
|---|---|---|
| $`\mathrm{ct} = (c_0, c_1)`$ | Cloud, audit archive | Computationally hidden |
| $`m + \varepsilon`$, decoded as $`z'`$ | Everyone, on the dashboard | Yes, through $`e_1 s`$ |
| $`s`$ | Decryption service only | It is the secret |

In exact schemes such as ML-KEM, BFV and BGV, decryption ends by rounding, which removes $`\varepsilon`$ and outputs $`m`$. CKKS keeps $`\varepsilon`$ on purpose: it treats the error like floating-point rounding error in the result.

### Step 4 — Trust Boundaries & Security Properties

**Where the boundary really lies.**

> *Diagram:* Ciphertexts are protected by Ring-LWE. The published number crosses the boundary unprotected.

The registry claims **confidentiality** of every patient record against the cloud and the public. Two boundaries matter:

1. **Hospitals to cloud.** Only ciphertexts cross. IND-CPA security under Ring-LWE covers this boundary.
2. **Decryption service to the public.** Decrypted values cross. IND-CPA says nothing about them.

**Definition (IND-CPA$`^{\mathrm D}`$, Li and Micciancio, Eurocrypt 2021).** The adversary may ask the challenger to encrypt plaintexts, to evaluate functions on stored ciphertexts, and to decrypt any stored ciphertext whose plaintext is the same in both worlds of the game. It must then decide which world it is in. The scheme is IND-CPA$`^{\mathrm D}`$ secure if every efficient adversary has negligible advantage.

**Proposition.** If decryption is exact except with negligible probability, IND-CPA security implies IND-CPA$`^{\mathrm D}`$ security.

*Proof idea.* A simulator can answer every permitted decryption query without the key, because it knows the plaintexts and can evaluate the requested function on them. For CKKS the true answer is $`m + \varepsilon`$, and the simulator does not know $`\varepsilon`$. The implication fails, and it fails because of the noise.

The correctness condition matters. When an exact scheme fails to decrypt with non-negligible probability, each failure is itself information about the noise.

### Step 5 — Threat Model Introduction

**The adversary.**

> *Diagram:* A data broker submits analyses and reads every published result.

**Who:** a data broker with an approved research account.

**Computation:** an ordinary classical computer. This lesson's attack needs no quantum computer.

**Access:** it submits analyses through the portal, reads every published result, and downloads ciphertexts from the audit archive. An automated client can submit thousands of requests a day.

**Goal and time horizon:** recover $`s`$ now, then decrypt every stored record.

> **Predict.** ML-KEM decapsulation also computes $`v - s^{\mathsf T}u`$, which contains a noise term. Why does the same equation not threaten ML-KEM?
>
> <details><summary>Show answer</summary>
>
> ML-KEM rounds every coefficient to a bit and outputs only a hash-derived key. For an honest ciphertext that output is fixed by the plaintext, which the sender already knows. For a malformed ciphertext, the re-encryption check returns an unrelated pseudorandom key. The noise term leaves the device only through decryption failures, which occur with probability at most $`2^{-138.8}`$.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**One published number reveals the key.**

> *Diagram:* One equation, c₁s = m′ − c₀, gives the secret key.

**The equation.** Libraries return decoded values in double precision. In typical parameter settings that is enough to re-encode $`z'`$ and recover the polynomial $`m' = m + \varepsilon`$ exactly. The broker knows $`c_0`$ and $`c_1`$ from the archive, so

```math
c_1 s \equiv m' - c_0 \pmod q.
```

**Solving it.** Implementations take $`q = \prod_i p_i`$ with primes $`p_i \equiv 1 \pmod{2N}`$. Then $`X^N + 1`$ splits completely modulo each $`p_i`$, and $`R_q \cong \prod_i \mathbb F_{p_i}^{N}`$. An element is a unit if and only if none of its $`N`$ coordinates modulo any $`p_i`$ is zero. For a uniformly distributed $`c_1`$, a union bound gives

```math
\Pr[c_1 \notin R_q^{\times}] \le N \sum_i \frac{1}{p_i},
```

which is below $`2^{-30}`$ for $`N = 2^{15}`$ and primes above $`2^{50}`$. So, almost always,

```math
s = c_1^{-1}(m' - c_0).
```

This costs a few number-theoretic transforms. Li and Micciancio demonstrated this passive key recovery against CKKS in HEAAN, SEAL, HElib and PALISADE.

**A toy run.** The script below uses $`n = 16`$ and $`q = 12289`$ instead of real parameters. It solves $`c_1 s = m' - c_0`$ by Gaussian elimination, which is equivalent to inverting $`c_1`$.

```python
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
```

Output:

```
error in released value: [-4, 22, 9, -4, 19, -8, -2, 8]
secret key from one release: True
after flooding, guess begins: [-3001, 5032, -3655, -6093, 5327, -2280]
```

The last line shows only that this one-line attack stops working. It proves nothing about security. That is the job of Step 8.

**Why printing fewer digits does not help.** Rounding the published value to four decimals is a fixed function of $`m + \varepsilon`$. The broker can request the same analysis with a known constant $`\delta`$ added to the ciphertext, which is a legitimate homomorphic operation. The published value changes exactly when $`m + \varepsilon + \delta`$ crosses a rounding boundary, so a binary search on $`\delta`$ recovers the unrounded value in about as many requests as there are hidden bits. Hiding requires randomness that is fresh at every release.

**Fresh randomness of the wrong size.** Guo, Nabokov, Suvanto and Johansson (USENIX Security 2024) attacked flooding countermeasures that size the added noise from an average-case estimate of $`\varepsilon`$, as in the OpenFHE configuration they studied. Their key recovery succeeded in every trial and took about a minute. Noise sized from a worst-case bound resisted the attack.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* Every record encrypted under the key can now be read.

- **The whole archive.** One key encrypts every record, so recovering $`s`$ from one published average decrypts every ciphertext ever produced under it, including copies already taken.
- **Key rotation comes too late.** A new key protects future data only.
- **The assumption was never broken.** Ring-LWE is as hard as before. The leak went around it, which is why choosing a post-quantum assumption is not sufficient on its own.
- **No alarm.** The broker's requests look like ordinary research queries.
- **Legal exposure.** A disclosure of health records is a reportable breach under data-protection law in most jurisdictions.

### Step 8 — Mathematical Defense Foundation

**Error distributions, rounding and smudging.**

> *Diagram:* Fresh noise, sized from a worst-case bound, is added before release.

#### 8.1 Three error distributions

| Distribution | Support | Variance | Used in |
|---|---|---|---|
| Centered binomial $`\beta_\eta`$ | $`\{-\eta,\dots,\eta\}`$ | $`\eta/2`$ | ML-KEM secrets and errors |
| Discrete Gaussian $`D_\sigma`$ | $`\mathbb Z`$ | about $`\sigma^2`$ | FHE errors, FN-DSA signing |
| Uniform on $`\{-B,\dots,B\}`$ | $`2B+1`$ values | $`B(B+1)/3`$ | ML-DSA masking vector |

**Lemma 1 (centered binomial).** Let $`a_1,\dots,a_\eta, b_1,\dots,b_\eta`$ be independent uniform bits and $`X = \sum_i a_i - \sum_i b_i`$. Then $`\Pr[X = k] = \binom{2\eta}{\eta+k}/4^{\eta}`$ and $`\operatorname{Var} X = \eta/2`$.

*Proof.* $`X + \eta = \sum_i a_i + \sum_i (1-b_i)`$ is a sum of $`2\eta`$ independent uniform bits, so it is binomial with parameters $`2\eta`$ and $`1/2`$. Hence $`\Pr[X = k] = \Pr[\mathrm{Bin}(2\eta, \tfrac12) = \eta + k]`$, and the variance is $`2\eta \cdot \tfrac14`$. $`\square`$

The centered binomial distribution is used in ML-KEM because it is sampled in constant time from a few pseudorandom bits, with no tables and no floating point.

#### 8.2 The failure probability of ML-KEM

Write $`t = As + e`$, $`u = A^{\mathsf T}r + e_1`$ and $`v = t^{\mathsf T}r + e_2 + \lceil q/2 \rfloor m`$, and let $`\Delta u, \Delta v`$ be the errors introduced by compressing $`u`$ and $`v`$. Then

```math
v + \Delta v - s^{\mathsf T}(u + \Delta u) = \lceil q/2 \rfloor m + \underbrace{e^{\mathsf T} r - s^{\mathsf T}(e_1 + \Delta u) + e_2 + \Delta v}_{d}.
```

With $`q = 3329`$, a coefficient can decode incorrectly only if $`|d| \ge 832`$. Each coefficient of $`d`$ is a sum of $`256k`$ products of small independent variables plus two further terms. If we assume, as a heuristic, that these terms are independent and that the rounding errors behave as for uniform inputs, the distribution of one coefficient follows exactly by convolution. A union bound over the 256 coefficients is then rigorous.

```python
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
```

Output:

```
ML-KEM-512: sd of d = 79.0, failure <= 2^-138.8
ML-KEM-768: sd of d = 76.5, failure <= 2^-164.8
ML-KEM-1024: sd of d = 57.8, failure <= 2^-174.8
```

These are the failure rates listed in FIPS 203. The threshold 832 is more than ten standard deviations away, which is why the tail is so small.

#### 8.3 Rounding is deterministic noise

FIPS 203 compresses ciphertexts with $`\mathrm{Compress}_d(x) = \lceil (2^d/q)\,x \rfloor \bmod 2^d`$ and $`\mathrm{Decompress}_d(y) = \lceil (q/2^d)\,y \rfloor`$.

**Lemma 2.** For every $`x \in \mathbb Z_q`$, $`x' = \mathrm{Decompress}_d(\mathrm{Compress}_d(x))`$ satisfies $`|x' - x \bmod^{\pm} q| \le B_d := \lceil q/2^{d+1} \rfloor`$.

The bound is attained for $`q = 3329`$: we checked every $`x`$ and found maximal errors $`2, 1, 104, 52`$ for $`d = 10, 11, 4, 5`$, equal to $`B_d`$.

Rounding can replace sampled errors altogether. In **Learning With Rounding** (Banerjee, Peikert and Rosen, Eurocrypt 2012) the samples are $`\lfloor (p/q)\, As \rceil`$ with no random error. LWR is as hard as LWE when $`q/p`$ is large enough, and later work reduced the required ratio for a bounded number of samples. The finalist Saber was based on Module-LWR. ML-KEM keeps sampled errors and uses rounding only to shorten ciphertexts. The rounding errors then appear in $`d`$, as in the script.

#### 8.4 Statistical distance

For random variables $`X, Y`$ on a countable set, the **statistical distance** is

```math
\Delta(X, Y) = \tfrac12 \sum_z \bigl|\Pr[X=z] - \Pr[Y=z]\bigr|.
```

**Lemma 3.** (a) For every function $`f`$, $`\Delta(f(X), f(Y)) \le \Delta(X, Y)`$. (b) For every distinguisher $`D`$ with output in $`\{0,1\}`$, $`|\Pr[D(X)=1] - \Pr[D(Y)=1]| \le \Delta(X,Y)`$. (c) If the pairs $`(X_i, Y_i)`$ are independent, $`\Delta((X_1,\dots,X_k),(Y_1,\dots,Y_k)) \le \sum_i \Delta(X_i, Y_i)`$.

*Proof.* (a) $`\Pr[f(X)=w] - \Pr[f(Y)=w]`$ is a sum over $`z \in f^{-1}(w)`$, so the triangle inequality gives the claim. (b) Apply (a) to the output of $`D`$, a variable on $`\{0,1\}`$ whose statistical distance is exactly the difference in the claim. A randomized $`D`$ is an average of deterministic ones. (c) Change one coordinate at a time. Each change costs at most $`\Delta(X_i, Y_i)`$, and the triangle inequality adds the costs. $`\square`$

Nothing in this proof limits the running time of $`D`$. The bounds hold for every adversary, classical or quantum.

#### 8.5 The smudging lemma

**Lemma 4 (uniform smudging).** Let $`e \in \mathbb Z`$ and let $`U`$ be uniform on $`\{-R, \dots, R\}`$ with $`|e| \le 2R+1`$. Then

```math
\Delta(U, U + e) = \frac{|e|}{2R+1}.
```

*Proof.* The supports $`\{-R,\dots,R\}`$ and $`\{-R+e, \dots, R+e\}`$ share $`2R+1-|e|`$ points, where both probabilities equal $`1/(2R+1)`$. Each support has $`|e|`$ further points with probability $`1/(2R+1)`$ under one variable and $`0`$ under the other. Hence $`\Delta = \tfrac12 \cdot 2|e|/(2R+1)`$. $`\square`$

**Lemma 5 (Gaussian smudging).** For continuous Gaussians, $`\Delta(\mathcal N(0,\sigma^2), \mathcal N(e, \sigma^2)) = 2\Phi\bigl(|e|/(2\sigma)\bigr) - 1 \le |e|/(\sigma\sqrt{2\pi})`$.

*Proof.* The densities cross at $`e/2`$, so the distance is the difference of the two masses on one side, $`\Phi(|e|/2\sigma) - \Phi(-|e|/2\sigma)`$. Since the standard normal density is at most $`1/\sqrt{2\pi}`$, $`\Phi(x) - \tfrac12 \le x/\sqrt{2\pi}`$ for $`x \ge 0`$. $`\square`$

Discrete Gaussians of large width satisfy the same bound up to negligible terms.

**Applying it.** Released value $`= m + \varepsilon + E`$, with fresh flooding noise $`E`$ in every coefficient. If $`|\varepsilon| \le B`$ in each coefficient, then by Lemma 3(c) and Lemma 4 the releases with the true $`\varepsilon`$ and with $`\varepsilon = 0`$ are within $`knB/(2R+1)`$ after $`k`$ releases of $`n`$ coefficients. The second world contains no information about $`s`$, so the adversary's advantage is at most that number.

**How much noise?** Take $`s = 40`$ bits of statistical security, $`k = 2^{10}`$ releases and $`n = 2^{15}`$ coefficients.

| Analysis | Extra bits of noise above the bound $`B`$ |
|---|---|
| Uniform noise, Lemma 4 and a union bound | $`\log_2(2^{s}kn) = 65`$ |
| Gaussian noise, Kullback-Leibler divergence and Pinsker's inequality | $`s - 1 + \tfrac12\log_2(kn) = 51.5`$ |
| Gaussian noise, bit-security analysis (OpenFHE formula $`\sigma = \sqrt{12\tau}\,2^{s/2}\,t`$) | $`26.8`$ |

The middle row is a short calculation. The divergence of $`\mathcal N(e,\sigma^2)`$ from $`\mathcal N(0,\sigma^2)`$ is $`e^2/2\sigma^2`$, and divergences add over independent samples. Pinsker's inequality then gives a distance of at most $`B\sqrt{kn}/(2\sigma)`$, which grows with $`\sqrt{kn}`$ instead of $`kn`$. Uniform noise has no such gain: its divergence is infinite because the supports differ. The edges of the support are exactly what the attack in Step 10 exploits.

The last row comes from Li, Micciancio, Schultz and Sorrell (CRYPTO 2022). In the bit-security framework they show that Gaussian flooding with about $`s/2`$ extra bits suffices for $`s`$ bits of security and that about $`s/4`$ bits are necessary. They also show that noise sized per ciphertext, rather than from a worst-case bound, remains vulnerable.

> *Hands-on lab on the course page:* hide an error in noise.

#### 8.6 Why this defense is quantum-resistant

The smudging argument is information-theoretic. Lemma 3 bounds every distinguisher, however much computation it uses, and a quantum algorithm that receives classical released values is such a distinguisher. Flooding therefore adds no new assumption. The scheme's security rests on Ring-LWE, conjectured to be hard for quantum computers (Lesson 11.1), plus a statistical term that we choose.

#### 8.7 A different route: rejection sampling

ML-DSA faces the same problem in signatures. It releases $`z = y + cs_1`$, where $`\|cs_1\|_\infty \le \beta`$. Flooding would make $`y`$, and the signature, very large. Instead, ML-DSA draws $`y`$ uniformly from $`\{-\gamma_1+1, \dots, \gamma_1\}^{n}`$ and restarts unless $`\|z\|_\infty < \gamma_1 - \beta`$, among other checks.

**Lemma 6.** Conditioned on passing this check, $`z`$ is uniform on $`\{\|z\|_\infty < \gamma_1 - \beta\}`$, whatever $`cs_1`$ is.

*Proof.* For each $`z_0`$ in that box, $`y = z_0 - cs_1`$ is the only preimage, and $`\|y\|_\infty \le \gamma_1 - \beta - 1 + \beta < \gamma_1`$, so it lies in the range of $`y`$. Each accepted value therefore has probability $`(2\gamma_1)^{-n}`$. $`\square`$

The independence is exact, at the price of a few restarts on average: 4.25 for ML-DSA-44 according to FIPS 204. Module 12 returns to this.

### Step 9 — Engineering Implementation & Standards

**Engineering and standards.**

> *Diagram:* The service counts every decryption and stops at a fixed budget.

**ML-KEM (FIPS 203).**

1. Use only the approved parameter sets. $`\eta_1, \eta_2, d_u, d_v`$ and the failure rates $`2^{-138.8}, 2^{-164.8}, 2^{-174.8}`$ belong together. Changing any one of them invalidates the analysis above.
2. Sample with SamplePolyCBD from the specified pseudorandom output, in constant time. The noise must never be reused across encapsulations.
3. Keep the implicit-rejection step of decapsulation. It is what keeps the noise term inside the device. SP 800-227 (September 2025) gives the surrounding guidance for using KEMs.

**Approximate homomorphic encryption.** No NIST standard covers lattice FHE, so the rules come from the literature and the libraries.

1. Treat every decrypted CKKS output as sensitive, because it is a linear function of the key.
2. Flood at decryption with noise computed from a **worst-case** bound on $`\varepsilon`$. OpenFHE's NOISE_FLOODING_DECRYPT mode first runs the computation in a noise-estimation pass (EXEC_NOISE_ESTIMATION), then evaluates (EXEC_EVALUATION) and adds Gaussian noise of width $`\sigma = \sqrt{12\tau}\,2^{s/2}\,t`$. Its documentation suggests $`s \ge 30`$, and notes that its default, lighter mitigations do not achieve provable IND-CPA$`^{\mathrm D}`$ security.
3. Fix the budget $`\tau`$ of decryptions per key and count **every** decryption, including requests that differ only by an added constant. Rotate the key when the budget is spent.
4. Use an exact scheme such as BFV or BGV when results are integers, and choose parameters with negligible failure probability.
5. In threshold decryption, each party floods its partial decryption $`c_1 s_i + e_i`$ before releasing it.
6. Publish only the precision the purpose needs. This is good practice, but Step 6 shows that it is not a proof.

### Step 10 — Interactive Case Study & Knowledge Check

**A vendor's flooding proposal.**

> *Diagram:* Narrow uniform noise and unlimited requests: the edges of the noise give it away.

A vendor offers a cheaper fix: "We add uniform noise from $`\{-R,\dots,R\}`$ with $`R = 4B`$ to every coefficient before release, where $`B`$ is our noise bound. Researchers may submit as many analyses as they like."

**Question.** Use Lemma 4 to assess one release. Then describe an attack that needs no lattice algorithm, and estimate how many requests it takes for $`B = 2^{20}`$ and $`N = 2^{15}`$. What should the vendor do instead?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**One release.** Lemma 4 gives $`\Delta = |\varepsilon|/(2R+1) \le B/(8B+1) < 1/8`$ per coefficient. A distance of $`1/8`$ is not small, and the union bound over $`kN`$ coefficients exceeds $`1`$ after a handful of releases. The proposal has no proof.

**The attack.** The broker requests the same analysis $`k`$ times. Coefficient by coefficient, the released values are $`m + \varepsilon + U_j`$ with fresh $`U_j`$. The largest observed value equals $`m + \varepsilon + R`$ as soon as one $`U_j`$ hits the edge $`R`$, which happens with probability $`1 - (1 - \tfrac{1}{2R+1})^k`$. After

```math
k \approx (2R+1)\ln(100N) \approx 2^{23} \times 15.0 \approx 1.3 \times 10^{8}
```

requests, every one of the $`N = 2^{15}`$ coefficients has reached its edge with probability about 99%. Then $`\max - R = m + \varepsilon`$ exactly, and Step 6 recovers $`s`$. At 1,000 requests per second this takes about 35 hours. The minimum gives a free consistency check, since $`\min + R`$ must agree.

**Caching does not stop it.** If the service refuses to decrypt one ciphertext twice, the broker adds a known constant $`\delta`$ to $`c_0`$ each time. The ciphertext is new, and the error $`\varepsilon`$ is unchanged.

**What to do instead.**

1. Fix a decryption budget $`\tau`$ per key, count every request and rotate the key when it is spent.
2. Use Gaussian noise, whose distance grows with $`\sqrt{k}`$ (Step 8.5), with $`\sigma = \sqrt{12\tau}\,2^{s/2}\,t`$ and $`s \ge 30`$.
3. Compute $`t`$ as a worst-case bound on the noise, never from a sample run.
4. If the dashboard needs only integers, switch to an exact scheme.

</details>

**What You Learned**

- [ ] Centered binomial and Gaussian errors, a convolution and a union bound give ML-KEM's failure rates of $`2^{-138.8}`$, $`2^{-164.8}`$ and $`2^{-174.8}`$, under an independence heuristic.
- [ ] Rounding is deterministic noise: compression errors are at most $`\lceil q/2^{d+1} \rfloor`$, and LWR replaces sampled errors with rounding.
- [ ] Approximate decryption releases $`m + \varepsilon`$, a linear function of $`s`$. One release can reveal the key, so IND-CPA$`^{\mathrm D}`$ is the notion to demand.
- [ ] Smudging gives $`\Delta(U, U+e) = |e|/(2R+1)`$. Flooding noise must be sized from a worst-case bound and a fixed number of releases, and must be fresh every time.

---

<a id="full-11-3"></a>

## Lesson 11.3: Hash-based signatures from Lamport to SPHINCS+

*Advanced, about 75 minutes.* Build one-time, Merkle, XMSS and stateless signatures in sequence and reduce each to hash properties.

### Step 1 — Real-World Hook / Scenario

**A constellation that obeys one signature.**

> *Diagram:* A signed telecommand travels from the mission center to a satellite.

> **Case study.** The operator says: "Our telecommands use XMSS, which NIST approved in SP 800-208 and which has a security proof. Nothing in our operations can weaken it." Which part of the claim is unsafe?
>
> <details><summary>Show answer</summary>
>
> The proof assumes that each one-time key is used at most once. The index that guarantees this lives in the operator's systems, so operations can break the hypothesis of the proof without touching the mathematics.
>
> </details>

An Earth-observation company flies twelve satellites. Every telecommand, from a small attitude change to a firmware update, is signed at the mission center by a hardware security module (HSM) and sent through a ground station's uplink. Each satellite stores the operator's XMSS public key in memory that cannot be rewritten in orbit, and executes a command only if its signature verifies.

The design suits a satellite well. Verification needs only a hash function, the public key is 68 bytes, and the scheme's security rests on SHA-256 alone, which a quantum computer weakens only slightly.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* The module holds 2²⁰ one-time keys and the next index. The satellite holds the root.

- **Scheme:** XMSS-SHA2_20_256 from RFC 8391 and SP 800-208, with $`n = 32`$ bytes, Winternitz parameter $`w = 16`$ and tree height $`h = 20`$.
- **Private key in the HSM:** seeds from which $`2^{20} = 1{,}048{,}576`$ one-time keys are derived, a PRF key, and the **state**: the index of the next unused one-time key.
- **Public key in each satellite:** the root of a Merkle tree over all one-time public keys, and a public seed.
- **Signature:** 2,820 bytes, made of the index (4 bytes), a randomizer (32), a one-time signature (67 chains of 32 bytes) and an authentication path (20 nodes of 32 bytes).
- **Trust assumptions:** the HSM never uses an index twice, SHA-256 behaves as intended, and every satellite verifies every command.

### Step 3 — Data Flow & Cryptographic Operations

**Signing and verifying one command.**

> *Diagram:* Each signature reveals 67 chain values and 20 hashes of a path to the root.

1. The HSM reads the index $`i`$ and immediately stores $`i+1`$.
2. It derives the randomizer $`r = \mathrm{PRF}(\mathit{SK}_{\mathrm{PRF}}, i)`$ and the digest $`D = H_{\mathrm{msg}}(r \,\|\, \mathrm{root} \,\|\, i,\; M)`$, 256 bits.
3. It writes $`D`$ as 64 digits in base 16 and appends 3 checksum digits (Step 8), giving 67 digits $`b_1, \dots, b_{67}`$.
4. For each digit it reveals the value $`c^{b_j}(x_j)`$ in a hash chain $`x_j \to c(x_j) \to c^2(x_j) \to \dots \to c^{15}(x_j)`$. The chain ends $`c^{15}(x_j)`$ form one-time public key number $`i`$.
5. It attaches the 20 sibling hashes on the path from leaf $`i`$ to the root.
6. The satellite recomputes $`D`$, completes every chain by $`15 - b_j`$ further hashes, compresses the 67 chain ends into a leaf, climbs the authentication path and compares the result with the stored root.

| Item | Where it lives | Secret? |
|---|---|---|
| Seeds and PRF key | HSM | Yes |
| Next index | HSM | Its integrity is essential |
| Root and public seed | Every satellite | No |
| Signed commands | Uplink, logs | No |

### Step 4 — Trust Boundaries & Security Properties

**Where trust lies.**

> *Diagram:* The uplink is public. Security requires that no index is ever used twice.

The system claims **authenticity** and **integrity** of commands: a satellite executes only what the operator signed. It also gives **non-repudiation**, because nobody else can produce a valid signature.

The uplink is outside every trust boundary. Anyone with a large enough antenna can receive commands, and a well-equipped adversary can transmit. All protection therefore rests on the signature, and the signature's security theorem has a hypothesis: *no index is used twice*. The index counter is part of the secret key. Its integrity is as important as the secrecy of the seeds.

### Step 5 — Threat Model Introduction

**The adversary.**

> *Diagram:* A listening post records every command and its signature.

**Who:** a state-sponsored group that wants to disable a competitor's imaging capacity.

**Access:** a receiving station near the ground station that records every uplinked command, and a transmitter capable of reaching the satellites.

**Computation:** a cluster of graphics processors, able to evaluate about $`10^{10}`$ SHA-256 hashes per second per device.

**Quantum resources:** none needed. **Time horizon:** days.

The group cannot read the HSM, and it cannot invert SHA-256. It waits.

> **Predict.** Suppose the adversary holds two signatures made with the same one-time key, on two different commands. Which chain values can it now compute?
>
> <details><summary>Show answer</summary>
>
> For each chain, every value from the lower of the two revealed positions upward, because anyone can hash forward. Values below that position remain hidden, since computing them means inverting SHA-256.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**A restored snapshot repeats 240 indices.**

> *Diagram:* A restored snapshot sets the index back. 240 indices are used again.

**The incident.** A storage fault corrupts the HSM's host. The operations team restores the signing service from a snapshot taken five days earlier. The restored state says that the next index is 51,200, but indices 51,200 to 51,439 were already used before the fault. In the following week the HSM signs 240 new commands with those indices.

**The forgery condition.** Write $`b = (b_1,\dots,b_{67})`$ and $`b' = (b'_1,\dots,b'_{67})`$ for the digit vectors of two commands signed with one index. The adversary knows $`c^{\min(b_j, b'_j)}(x_j)`$ for every $`j`$. A new command $`M^*`$ with digits $`b^*`$ can be signed exactly when

```math
b^*_j \ge \min(b_j, b'_j) \quad \text{for all } j = 1, \dots, 67,
```

by hashing each known value $`b^*_j - \min(b_j, b'_j)`$ further times. The adversary may also choose the randomizer $`r`$, since the satellite takes it from the signature. So it varies $`r`$ or a harmless field of the command until the condition holds, then attaches the authentication path of the reused index, which it has already seen.

**A toy run.** The script shrinks the digest to 12 bits: three message digits and two checksum digits, so five chains.

```python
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
```

Output:

```
digits of m1: [9, 6, 7, 1, 7]  digits of m2: [9, 4, 11, 1, 5]
forger knows each chain from position [9, 4, 7, 1, 5]
tries: 100  digits: [11, 4, 9, 1, 5]  forgery verifies: True
```

**At full size.** For a random pair of 67-digit vectors, the probability that a random digest satisfies the condition can be computed exactly by a convolution over the checksum. Over 2,000 simulated pairs, the median cost is about $`2^{61}`$ trials, but one pair in ten needs at most $`2^{36}`$. The adversary holds 240 reused pairs and attacks the most favorable one. In 40 simulated incidents, that cost between $`2^{26}`$ and $`2^{32}`$ hash evaluations, with a median of $`2^{29.6}`$, which is well under a second on one graphics processor. Bruinderink and Hülsing (SAC 2017) analyzed such two-time forgeries for the Winternitz schemes in detail.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* Two signatures per index let the forger sign a new command.

- **Forged commands execute.** A command to fire the thrusters for ten minutes verifies under the stored root. The satellite leaves its orbital slot, spends its fuel and may become a collision hazard.
- **Persistent control.** The same search produces a forged firmware update or a command that installs a new verification key.
- **No recovery from the ground.** The root is fixed in orbit. A key change is itself a signed command, which the adversary can now also forge.
- **Non-repudiation is lost.** Genuine and forged signatures are indistinguishable, so logs no longer prove who sent what.
- **The mathematics held.** SHA-256 was never attacked. The failure was a violated hypothesis.

### Step 8 — Mathematical Defense Foundation

**Hash-based signatures from first principles.**

> *Diagram:* Hash chains, a checksum and a Merkle tree, each with its own proof.

#### 8.1 What we ask of a hash function

Let $`F: \{0,1\}^{8n} \to \{0,1\}^{8n}`$ be a hash function on $`n`$-byte strings.

| Property | The adversary must find | Generic classical cost | With Grover's algorithm |
|---|---|---|---|
| Preimage resistance | $`x`$ with $`F(x) = y`$ for a random $`y`$ | $`2^{8n}`$ | about $`2^{4n}`$ |
| Second-preimage resistance | $`x' \ne x`$ with $`F(x') = F(x)`$ for a given $`x`$ | $`2^{8n}`$ | about $`2^{4n}`$ |
| Collision resistance | any $`x \ne x'`$ with $`F(x) = F(x')`$ | $`2^{4n}`$ | about $`2^{4n}`$ without large quantum memory |

Hash-based signatures need only properties of this kind. They need no algebraic structure, so Shor's algorithm has nothing to act on, and Grover's algorithm at most halves the exponent. This is why they are the most conservative post-quantum signatures.

#### 8.2 Lamport's one-time signature (1979)

**Keys.** Pick $`2\ell`$ random strings $`x_{j,0}, x_{j,1}`$ for $`j = 1, \dots, \ell`$. The public key is $`y_{j,\beta} = F(x_{j,\beta})`$.

**Sign** an $`\ell`$-bit digest $`d = d_1 \dots d_\ell`$ by revealing $`x_{1,d_1}, \dots, x_{\ell,d_\ell}`$. **Verify** by hashing each revealed string and comparing with $`y_{j,d_j}`$.

**Theorem 1.** If $`F`$ is one-way and digests come from a collision-resistant hash, Lamport's scheme is existentially unforgeable when each key signs one message (EUF-1-CMA). The reduction loses a factor of $`2\ell`$.

*Proof sketch.* The reduction receives a challenge $`y^*`$, places it at a random position $`(j^*, \beta^*)`$ of an otherwise honest public key and answers the one signing query, unless that query needs $`x_{j^*,\beta^*}`$. A forgery on a different digest differs from the signed digest in some bit $`j`$, so it reveals the unrevealed preimage at $`(j, d^*_j)`$. With probability at least $`1/(2\ell)`$ this is the planted position, and the reduction has inverted $`F`$. $`\square`$

Signatures are long: $`\ell`$ strings of $`n`$ bytes. Winternitz shortens them.

#### 8.3 Winternitz chains and the checksum

Write $`c^{k}`$ for $`k`$ applications of a chain function $`c`$. With $`w = 16`$ and $`n = 32`$, a digest becomes $`\mathrm{len}_1 = 64`$ digits $`b_j \in \{0, \dots, 15\}`$. The signature reveals $`c^{b_j}(x_j)`$, and the public key holds $`c^{15}(x_j)`$.

Without more structure this is insecure. From $`c^{b_j}(x_j)`$ anyone can compute $`c^{b_j + 1}(x_j)`$, which signs any digest with larger digits. Winternitz therefore appends the **checksum**

```math
C(b) = \sum_{j=1}^{\mathrm{len}_1} (w - 1 - b_j) \le 64 \cdot 15 = 960,
```

written as $`\mathrm{len}_2 = 3`$ more base-16 digits. Let $`\hat b`$ denote $`b`$ followed by the digits of $`C(b)`$.

**Lemma 2 (checksum).** If $`b' \ne b`$, then some digit of $`\hat b'`$ is smaller than the corresponding digit of $`\hat b`$.

*Proof.* If some message digit satisfies $`b'_j < b_j`$, we are done. Otherwise $`b'_j \ge b_j`$ for all $`j`$, with at least one strict inequality since $`b' \ne b`$. Then $`C(b') < C(b)`$. Both numbers are written with the same number of base-$`w`$ digits, and if every digit of $`C(b')`$ were at least the corresponding digit of $`C(b)`$, we would have $`C(b') \ge C(b)`$. So some checksum digit is smaller. $`\square`$

Consequently one signature allows no forgery by hashing forward, which is the heart of the EUF-1-CMA proof. The XMSS variant, W-OTS$`^+`$, also masks every chain step with public bitmasks, so that its proof needs only second-preimage resistance and a pseudorandom function (Hülsing, 2013).

**Two signatures.** The lemma says nothing about $`\min(\hat b, \hat b')`$, which is usually smaller than both in many positions. That is the slack that Step 6 exploits.

#### 8.4 Merkle trees and XMSS

A one-time key signs once. To sign $`2^h`$ messages, generate $`2^h`$ one-time key pairs and hash their public keys pairwise into a binary tree. The root is the public key. A signature with leaf $`i`$ consists of the one-time signature and the $`h`$ siblings on the path from leaf $`i`$ to the root.

**Theorem 3 (Merkle, 1989).** If the one-time scheme is EUF-1-CMA, the tree hash is collision resistant and **no leaf is used twice**, the tree scheme is EUF-CMA.

*Proof sketch.* Take a forgery for leaf $`i`$. If its path to the root differs from the honest path, the first point where they meet yields a collision. Otherwise its one-time public key is the honest one for leaf $`i`$, and the forgery breaks the one-time scheme at that leaf. The reduction plants its one-time challenge at a random leaf, so it loses a factor of $`2^h`$. $`\square`$

The hypothesis "no leaf twice" is what Step 6 violated. XMSS keeps an index counter to guarantee it, and that counter is the **state**. Key generation computes all $`2^{20}`$ leaves, roughly $`2^{30}`$ hash evaluations, which takes minutes. Multi-tree variants (XMSS$`^{MT}`$ and HSS) sign with trees of trees and generate lower trees on demand.

#### 8.5 Removing the state: SPHINCS+ and SLH-DSA

SLH-DSA (FIPS 205, derived from SPHINCS+) removes the counter with three ingredients.

1. **A huge hypertree.** $`d`$ layers of XMSS-style trees of height $`h' = h/d`$ give $`2^h`$ leaves, with $`h`$ about 64. Each tree signs the root of a tree in the layer below, and the bottom trees sign keys of a few-time scheme.
2. **A pseudorandom leaf.** The signer computes $`R = \mathrm{PRF}_{\mathrm{msg}}(\mathit{SK}.\mathrm{prf}, \mathit{opt\_rand}, M)`$ and $`H_{\mathrm{msg}}(R, \mathit{PK}.\mathrm{seed}, \mathit{PK}.\mathrm{root}, M)`$, whose bits select both the leaf and the few-time signature. Two different messages land on the same leaf only by chance.
3. **FORS, a few-time signature, absorbs those chance collisions.** It has $`k`$ trees of height $`a`$, and a message reveals one secret leaf in each. A forger needs a message whose $`k`$ leaves were all revealed before. For SLH-DSA-SHA2-128s ($`a = 12`$, $`k = 14`$), a FORS key used twice still leaves a probability of about $`(2 \cdot 2^{-12})^{14} = 2^{-154}`$ per attempt.

| Parameter set | $`n`$ | $`h`$ | $`d`$ | $`a`$ | $`k`$ | Public key (bytes) | Signature (bytes) |
|---|---|---|---|---|---|---|---|
| SLH-DSA-SHA2-128s | 16 | 63 | 7 | 12 | 14 | 32 | 7,856 |
| SLH-DSA-SHA2-128f | 16 | 66 | 22 | 6 | 33 | 32 | 17,088 |
| SLH-DSA-SHA2-192s | 24 | 63 | 7 | 14 | 17 | 48 | 16,224 |
| SLH-DSA-SHA2-256s | 32 | 64 | 8 | 14 | 22 | 64 | 29,792 |

The sizes follow from the formula $`n\,(1 + k(a+1) + h + d \cdot \mathrm{len})`$, with $`\mathrm{len} = 35, 35, 51, 67`$. For example, $`16 \cdot (1 + 14 \cdot 13 + 63 + 7 \cdot 35) = 7{,}856`$. The "s" sets are small and slow to sign, and the "f" sets are fast and larger.

#### 8.6 What the proofs assume

SLH-DSA's security proof reduces unforgeability to properties of its keyed ("tweakable") hash functions: pseudorandomness, multi-target second-preimage resistance and a subset-resilience property for FORS. Hülsing and Kudinov (Asiacrypt 2022) found a gap in the original tight proof and repaired it, which Lesson 11.7 treats as a lesson about proofs. Against quantum adversaries the dominant generic attack is Grover's algorithm, so $`n = 16`$ bytes corresponds to about $`2^{64}`$ quantum hash evaluations, comparable to a Grover search for an AES-128 key. That is NIST category 1.

> *Hands-on lab on the course page:* sign twice with one key.

### Step 9 — Engineering Implementation & Standards

**Engineering and standards.**

> *Diagram:* Write the index before signing, never restore it, or remove the state with SLH-DSA.

| Document | Content |
|---|---|
| FIPS 205 (2024) | SLH-DSA: 12 stateless parameter sets, SHA-2 or SHAKE, categories 1, 3 and 5, "s" and "f" variants |
| RFC 8391, RFC 8554 | XMSS and XMSS$`^{MT}`$; LMS and HSS |
| SP 800-208 (2020) | Approves LMS, HSS, XMSS and XMSS$`^{MT}`$, and requires key generation and signing inside hardware modules that do not export private keys |
| RFC 10033 (September 2026) | Informational guidance on state and backup management for stateful hash-based signatures |
| SP 800-230, initial public draft (April 2026) | Six SLH-DSA parameter sets limited to $`2^{24}`$ signatures per key, with smaller signatures, intended for restricted uses such as firmware signing |
| CNSA 2.0 (NSA) | LMS or XMSS for software and firmware signing |

**Rules for a stateful signer.**

1. **Write ahead.** Increment the index and commit it to non-volatile storage *before* releasing a signature. A crash then wastes an index instead of repeating one.
2. **Never restore live state.** Forbid snapshots, cloning and restores of the signing service. RFC 10033 discusses why virtual machines make this hard.
3. **Back up by reservation.** Give each module, and each backup, a disjoint range of indices, or use a multi-tree scheme with one subtree per module.
4. **Let the verifier help.** A satellite can store the highest index it has accepted and reject any index that is not larger. A repeated index then fails safely instead of silently.
5. **Choose statelessness when operations cannot guarantee the above.** SLH-DSA-SHA2-128s costs 7,856 bytes per command instead of 2,820, and signing is slower, but no counter exists to corrupt.

### Step 10 — Interactive Case Study & Knowledge Check

**A nightly backup.**

> *Diagram:* A nightly backup of the signing state. What happens after a restore?

To recover quickly from failures, the operator proposes: "Every night at 02:00 we copy the HSM's key and state to tape. After a failure we restore the latest tape, so we lose at most one day of work." The constellation receives about 500 signed commands a day.

**Question.** What goes wrong? Propose a version that keeps backups but is safe, and estimate how long a key of height 20 lasts under it.

<details><summary><strong>[Click to reveal answer]</strong></summary>

**What goes wrong.** Every signature issued between the last backup and the failure, up to about 500, has an index that the restored HSM will issue again. Each reused index gives the adversary two signatures under one one-time key. With hundreds of reused pairs, Step 6 shows that a forgery costs about $`2^{30}`$ hash evaluations. Even a single reused index gives a one-in-ten chance that a forgery costs at most $`2^{36}`$.

**A safe version: reservation.**

1. When the backup is taken at index $`i`$, write $`i + r`$ to the tape as the next index, with a reserve $`r`$ larger than the number of signatures possible before the next backup, say $`r = 1{,}000`$.
2. The live HSM refuses to sign beyond index $`i + r - 1`$ until a new backup is taken. Otherwise a restore could again issue used indices.
3. After a restore, signing resumes at $`i + r`$. At most $`r`$ indices are skipped, and none is reused.
4. In addition, each satellite rejects any index not larger than the last one it accepted.

**Lifetime.** A key of height 20 has $`2^{20} = 1{,}048{,}576`$ indices. At 500 commands a day it lasts about 2,097 days, or 5.7 years, and each restore costs at most two days of indices.

**Alternative.** Move to SLH-DSA-SHA2-128s. The tape then holds only seeds, and restoring it cannot cause a reuse, at the cost of signatures of 7,856 bytes.

</details>

**What You Learned**

- [ ] Lamport and Winternitz signatures are one-time schemes whose security reduces to one-wayness or second-preimage resistance of a hash function.
- [ ] The Winternitz checksum blocks forgery from one signature (Lemma 2), but two signatures with one key leave slack that a search exploits.
- [ ] Merkle trees and XMSS turn one-time keys into a many-time scheme whose proof requires that no index ever repeats, so the state is part of the secret key.
- [ ] SLH-DSA removes the state with a pseudorandom leaf in a hypertree and the few-time scheme FORS, at a cost of 7,856 to 29,792 bytes per signature.

---

<a id="full-11-4"></a>

## Lesson 11.4: Code-based cryptography: McEliece and Niederreiter

*Advanced, about 75 minutes.* Express decryption as syndrome decoding and compare Goppa-code keys with the quasi-cyclic HQC design.

### Step 1 — Real-World Hook / Scenario

**Cables over a narrow satellite link.**

> *Diagram:* A 340-byte block of a cable leaves the embassy as a McEliece ciphertext.

> **Case study.** A contractor says: "Our cable system uses McEliece with the parameters of mceliece348864. The best attack needs about $`2^{143}`$ iterations of information-set decoding, so the cables are safe." What has the contractor not considered?
>
> <details><summary>Show answer</summary>
>
> The cost of the best attack on the *parameters*. The *construction* matters too: the contractor encrypts messages directly with textbook McEliece, which leaks when the same or related messages are encrypted twice.
>
> </details>

A foreign ministry links its embassies through a narrowband satellite service. In 2025 a contractor delivered a "quantum-safe cable system" based on the McEliece cryptosystem, with the code parameters of mceliece348864: length $`n = 3488`$, dimension $`k = 2720`$ and $`t = 64`$ errors. The choice seemed natural. Encryption is one binary matrix–vector product, the ciphertext is only 436 bytes, and code-based cryptography has survived more than 45 years of cryptanalysis.

To save bandwidth, the software encrypts each 340-byte block of a cable directly as a McEliece ciphertext, without the key-encapsulation construction. When the link drops a packet, it encrypts the same block again and resends it.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* The embassy holds a 261 KB public matrix. Only the ministry can decode.

- **Ministry's secret key:** a binary Goppa code given by an irreducible polynomial $`g`$ of degree 64 over $`\mathbb F_{2^{12}}`$ and a list $`L`$ of 3,488 distinct field elements, together with a scrambling matrix $`S`$ and a permutation $`P`$.
- **Embassy's public key:** the $`2720 \times 3488`$ binary matrix $`G' = SGP`$, where $`G`$ generates the Goppa code. It looks like a random matrix.
- **Message block:** $`m \in \mathbb F_2^{2720}`$, 340 bytes of a cable.
- **Trust assumptions:** $`G'`$ cannot be distinguished from a random matrix, decoding a random linear code is infeasible, and "resending is harmless".

### Step 3 — Data Flow & Cryptographic Operations

**Encrypting and decrypting a block.**

> *Diagram:* 64 random bit flips hide the codeword. The ministry corrects them.

1. The embassy samples an error vector $`e \in \mathbb F_2^{3488}`$ of Hamming weight exactly $`64`$.
2. It sends $`c = mG' + e`$, which is 3,488 bits.
3. The ministry computes $`cP^{-1} = (mS)G + eP^{-1}`$. This is a codeword of the Goppa code plus 64 errors.
4. Patterson's algorithm corrects the 64 errors, which yields $`mS`$ and then $`m`$.
5. If no acknowledgment arrives, the embassy samples a new $`e'`$ and sends $`c' = mG' + e'`$.

| Item | Where it lives | Secret? |
|---|---|---|
| $`G'`$ | Every embassy terminal | No |
| $`g`$, $`L`$, $`S`$, $`P`$ | Ministry | Yes |
| $`c`$ and every resend $`c'`$ | Satellite link | No |
| $`e`$, $`e'`$ | Discarded after sending | Yes |

### Step 4 — Trust Boundaries & Security Properties

**What the construction promises.**

> *Diagram:* The scheme is only one-way, and a lost packet triggers a fresh encryption of the same block.

The ministry wants **confidentiality** of cables against anyone who receives the satellite signal, and it assumes that the decryption key never leaves the ministry. The trust boundary therefore runs around the ministry's decoder. The link itself is untrusted.

Textbook McEliece promises less than the ministry assumes.

- **It is not IND-CPA.** Given a challenge $`c`$ that encrypts $`m_0`$ or $`m_1`$, compute the weight of $`c + m_0G'`$. It equals 64 if $`m_0`$ was encrypted, and is about $`n/2`$ otherwise.
- **It is malleable.** Adding a codeword $`m''G'`$ to $`c`$ produces a valid encryption of $`m + m''`$, so it offers no integrity.
- **At best it is one-way:** recovering a random $`m`$ from one ciphertext is hard under the two assumptions of Step 8.

A resend gives the adversary two encryptions of one message. One-wayness says nothing about that.

### Step 5 — Threat Model Introduction

**The adversary.**

> *Diagram:* A dish in the satellite's footprint records both transmissions.

**Who:** a foreign intelligence service with a receiving dish anywhere in the satellite's footprint.

**Capabilities:** passive reception and storage of every transmitted block. It needs no transmitter and no access to either endpoint.

**Computation:** an ordinary workstation. No quantum computer is involved.

**Time horizon:** immediate, because cables matter while they are current.

> **Predict.** Two ciphertexts of the same block differ only in their error vectors. What does $`c + c'`$ reveal?
>
> <details><summary>Show answer</summary>
>
> $`c + c' = e + e'`$, the positions where exactly one of the two encryptions has an error. That is about 126 of the 128 error positions, without any decoding.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**Berson's attack on a resend.**

> *Diagram:* The sum of the two ciphertexts marks almost every error position.

**The observation (Berson, CRYPTO 1997).** Over $`\mathbb F_2`$, $`c + c' = (mG' + e) + (mG' + e') = e + e'`$. Let $`j = |\mathrm{supp}(e) \cap \mathrm{supp}(e')|`$ be the number of errors common to both. Then

```math
\mathrm{wt}(c + c') = 2t - 2j.
```

For independent uniform error vectors, $`j`$ is hypergeometric with mean $`t^2/n = 4096/3488 \approx 1.17`$. For mceliece348864 its distribution begins $`\Pr[j=0] = 0.302`$, $`\Pr[j=1] = 0.368`$, $`\Pr[j=2] = 0.218`$, $`\Pr[j=3] = 0.083`$.

**Exploiting it.** Outside the support of $`c + c'`$ there are $`n - 2t + 2j = 3360 + 2j`$ positions, and only $`j`$ of them carry an error in $`c`$. Choose $`k = 2720`$ of these positions, $`I`$, such that the columns $`G'_I`$ are invertible. If none of them carries an error, then $`c_I = mG'_I`$ and

```math
m = c_I\,(G'_I)^{-1}.
```

Success is easy to recognize: $`c + mG'`$ has weight exactly 64. Averaged over $`j`$, a random such set contains no error with probability $`0.381`$, so the attacker needs about $`2.6`$ Gaussian eliminations of a $`2720 \times 2720`$ binary matrix. The parameters' $`2^{142.8}`$ iterations never come into play.

**A toy run.** The script uses McEliece's original 1978 parameters, $`n = 1024`$, $`k = 524`$, $`t = 50`$. The attack never uses the structure of the Goppa code, so a random systematic matrix stands in for the public key.

```python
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
```

Output:

```
weight of c1 + c2: 88  errors shared by both: 6
attempts: 244  message recovered: True
```

This run was unlucky: six shared errors instead of the expected 2.4, so each attempt succeeded with probability only $`0.007`$. The 244 attempts still took about five seconds.

**Related messages.** If the second block differs from the first by a known $`\delta`$, for example a changed header, then $`c + c' + \delta G' = e + e'`$, and the same attack applies.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* Every resent block is readable within seconds.

- **Every resent block is readable.** A link that drops a few percent of packets exposes a few percent of every cable, chosen by the weather.
- **Structured messages leak without resends.** Blocks that differ in known fields, such as headers and sequence numbers, give related-message pairs.
- **Forgery.** Malleability lets the adversary, if it can also transmit, alter a block in a controlled way: adding $`m''G'`$ changes the plaintext by $`m''`$.
- **The parameters were never the problem.** The 45 years of cryptanalysis concern decoding one ciphertext of a random message. The construction handed the adversary something easier.

### Step 8 — Mathematical Defense Foundation

**Codes, decoding and the McEliece trapdoor.**

> *Diagram:* Decoding a random code is hard. The secret Goppa code is the trapdoor.

#### 8.1 Linear codes and syndromes

A binary **linear code** of length $`n`$ and dimension $`k`$ is a $`k`$-dimensional subspace $`C \subseteq \mathbb F_2^n`$. A **generator matrix** $`G \in \mathbb F_2^{k \times n}`$ has $`C`$ as its row space, and a **parity-check matrix** $`H \in \mathbb F_2^{(n-k) \times n}`$ has $`C`$ as its kernel. The **weight** $`\mathrm{wt}(x)`$ counts nonzero coordinates, and the **minimum distance** $`d`$ is the least weight of a nonzero codeword. If $`d \ge 2t+1`$, every word within distance $`t`$ of $`C`$ has a unique nearest codeword.

For a received word $`y = x + e`$ with $`x \in C`$, the **syndrome** $`Hy^{\mathsf T} = He^{\mathsf T}`$ depends only on the error.

**Example: the Hamming code $`[7,4,3]`$.** Let the $`j`$-th column of $`H`$ be $`j`$ in binary:

```math
H = \begin{pmatrix} 0&0&0&1&1&1&1 \\ 0&1&1&0&0&1&1 \\ 1&0&1&0&1&0&1 \end{pmatrix}.
```

The word $`1010101`$ is a codeword, since each row of $`H`$ meets its support $`\{1,3,5,7\}`$ in an even number of positions. Receive $`y = 1011011`$. Its syndrome is $`(1,1,1)^{\mathsf T}`$, the binary form of 7, so a single error at position 7 explains it. Flipping that bit gives the codeword $`1011010`$. This code corrects one error because its seven columns are distinct and nonzero.

> *Hands-on lab on the course page:* decode, then resend.

#### 8.2 The hard problem

**Syndrome decoding.** Given $`H \in \mathbb F_2^{(n-k)\times n}`$, $`s \in \mathbb F_2^{n-k}`$ and $`t`$, find $`e`$ with $`\mathrm{wt}(e) \le t`$ and $`He^{\mathsf T} = s`$.

**Theorem (Berlekamp, McEliece and van Tilborg, 1978).** The decision version, whether such an $`e`$ exists, is NP-complete.

NP-completeness concerns the worst case. Cryptography needs hardness for *random* $`H`$, which is a conjecture. It is supported by six decades of algorithms, all exponential in $`t`$ for the parameters used.

**Prange's algorithm (1962).** Choose a random set $`I`$ of $`k`$ positions on which $`G`$ is invertible, and hope that $`e`$ vanishes on $`I`$. Then $`m = y_I G_I^{-1}`$. A random $`I`$ avoids all $`t`$ errors with probability $`\binom{n-t}{k}/\binom{n}{k}`$, which gives the expected numbers of iterations below.

| Parameter set | $`n`$ | $`k`$ | $`t`$ | Prange iterations | Public key (bytes) | Ciphertext (bytes) |
|---|---|---|---|---|---|---|
| mceliece348864 | 3488 | 2720 | 64 | $`2^{142.8}`$ | 261,120 | 96 |
| mceliece460896 | 4608 | 3360 | 96 | $`2^{184.9}`$ | 524,160 | 156 |
| mceliece6688128 | 6688 | 5024 | 128 | $`2^{262.4}`$ | 1,044,992 | 208 |
| mceliece6960119 | 6960 | 5413 | 119 | $`2^{263.4}`$ | 1,047,319 | 194 |
| mceliece8192128 | 8192 | 6528 | 128 | $`2^{300.1}`$ | 1,357,824 | 208 |

Later information-set decoding algorithms, from Stern (1989) to May and Ozerov (2015), lower these costs substantially but remain exponential, and the parameters were chosen with them in mind. Berson's attack is Prange's algorithm after the adversary has learned almost every error position for free.

**Quantum algorithms.** Grover's algorithm can search for a good information set, which roughly takes the square root of the number of iterations (Bernstein, 2010). Combining quantum walks with advanced decoding lowers the asymptotic exponent only slightly (Kachigar and Tillich, 2017). Syndrome decoding of random codes has no periodic or hidden-subgroup structure for Shor's algorithm to exploit, which is the reason to believe it is quantum-resistant.

#### 8.3 Goppa codes as a trapdoor

Let $`L = (\alpha_1, \dots, \alpha_n)`$ be distinct elements of $`\mathbb F_{2^m}`$ and $`g \in \mathbb F_{2^m}[x]`$ irreducible of degree $`t`$. The **binary Goppa code** is

```math
\Gamma(L, g) = \Bigl\{ c \in \mathbb F_2^n : \sum_{i=1}^{n} \frac{c_i}{x - \alpha_i} \equiv 0 \pmod{g(x)} \Bigr\}.
```

It has dimension at least $`n - mt`$ and minimum distance at least $`2t+1`$, and Patterson's algorithm corrects $`t`$ errors efficiently when $`g`$ and $`L`$ are known. For mceliece348864, $`m = 12`$ and $`n - mt = 3488 - 768 = 2720`$.

- **McEliece (1978)** publishes a scrambled generator matrix $`G' = SGP`$ and encrypts a message as $`mG' + e`$.
- **Niederreiter (1986)** publishes a scrambled parity-check matrix and encrypts a weight-$`t`$ vector $`e`$ as its syndrome $`s = H'e^{\mathsf T}`$. Both forms are equally secure.
- **Classic McEliece** uses the Niederreiter form with a systematic matrix $`H = (I_{n-k} \mid T)`$. The public key is $`T`$, so it occupies $`(n-k)\,k`$ bits, and the ciphertext is the syndrome, $`n - k = 768`$ bits or 96 bytes. The session key is a hash of the random $`e`$ and the ciphertext. Decapsulation that fails to find a valid $`e`$ returns a hash of a secret string instead, which is implicit rejection.

Because $`e`$ is fresh for every encapsulation and is never derived from a message, a resend in the KEM is a new, independent encapsulation. Berson's attack has nothing to work with.

#### 8.4 Two assumptions, and the 2026 cryptanalysis

Security of Classic McEliece rests on two assumptions.

1. **Decoding:** syndrome decoding of a random binary code is hard (Section 8.2).
2. **Indistinguishability:** the matrix $`T`$ of a binary Goppa code cannot be told apart from a random matrix.

The second assumption is the more exposed one. Distinguishers for Goppa codes of very high rate have been known since 2011 (Faugère, Gauthier-Umaña, Otmani, Perret and Tillich), but they did not reach the Classic McEliece parameters. In 2026 a sequence of preprints changed the picture:

- ePrint 2026/1630 (August 2026) gave a distinguisher of quasipolynomial complexity $`n^{O(\log n)}`$, with estimated costs of $`2^{114}`$ to $`2^{124}`$, and sketched a heuristic extension to decryption.
- Follow-up preprints estimated key recovery at about $`2^{90}`$ to $`2^{101}`$ (Vedenev, ePrint 2026/1747), $`2^{126.8}`$ for mceliece348864 to $`2^{145.2}`$ for mceliece460896 (Saarinen, ePrint 2026/1786), and $`2^{94}`$ to $`2^{102}`$ under the cost model of 2026/1630 (Weis, ePrint 2026/1984).
- In a preliminary response the Classic McEliece team argued that the new distinguisher is slower than the standard attacks.

None of these attacks is practical, and the estimates are not yet peer reviewed. If they hold, several parameter sets fall below their target security levels. Whether they hold is an **open problem** as of December 2026.

#### 8.5 A design without a hidden code: HQC

HQC works in $`\mathcal R = \mathbb F_2[x]/(x^{n}-1)`$ and hides nothing structural in its public key.

- **Keys:** a random $`h \in \mathcal R`$ and sparse secrets $`x, y`$. The public key is $`(h, s)`$ with $`s = x + hy`$.
- **Encryption** of $`m`$: with sparse $`r_1, r_2, e`$, send $`u = r_1 + hr_2`$ and $`v = mG + sr_2 + e`$, where $`G`$ generates a public, efficiently decodable code.
- **Decryption:** $`v + uy = mG + (xr_2 + r_1y + e)`$. The bracket has low weight, so the public decoder recovers $`m`$.

Security rests on quasi-cyclic syndrome decoding, a structured variant of Section 8.2, and needs no indistinguishability assumption. In return HQC has a small, nonzero decryption failure rate, as lattice schemes do.

| Scheme | Public key | Ciphertext | Assumption |
|---|---|---|---|
| mceliece348864 | 261,120 B | 96 B | Goppa indistinguishability and syndrome decoding |
| HQC-1 | about 2.2 KB | about 4.4 KB | Quasi-cyclic syndrome decoding |
| HQC-5 | about 7.2 KB | about 14.4 KB | Quasi-cyclic syndrome decoding |
| ML-KEM-768 | 1,184 B | 1,088 B | Module-LWE |

### Step 9 — Engineering Implementation & Standards

**Engineering and standards.**

> *Diagram:* The KEM hashes a fresh random error into the key. An AEAD carries the cable.

**Status in December 2026.**

- **HQC:** selected by NIST in March 2025 (NIST IR 8545). Its standard, FIPS 207, has not yet appeared, even as a draft.
- **Classic McEliece:** not selected by NIST. It is included in ISO/IEC 18033-2:2006/Amd 2:2026, published in June 2026. On 1 October 2026 the German BSI stated that no practical attack is known on the parameter sets in its guideline TR-02102-1, but that Classic McEliece should no longer be used for new developments.
- **ML-KEM:** FIPS 203, the default choice. For long-lived secrets, combine ML-KEM-1024 with X25519 or ECDH on P-384.

**Rules for code-based encryption.**

1. Never encrypt messages with textbook McEliece or Niederreiter. Use the KEM, then an authenticated cipher such as AES-256-GCM for the data.
2. On a lost packet, retransmit the same ciphertext bytes, or perform a fresh encapsulation. Never re-encrypt the same plaintext under the textbook scheme.
3. Implement decoding in constant time. Timing attacks on McEliece decoders are documented in the literature.
4. Plan for the public key: 261 KB to 1.4 MB must be distributed, authenticated and stored. That suits long-lived, rarely rotated keys, not handshakes.
5. Keep the design agile. The 2026 cryptanalysis shows how quickly the standing of a family can change.

### Step 10 — Interactive Case Study & Knowledge Check

**A counter instead of a resend.**

> *Diagram:* A counter now makes every transmission differ. Is that enough?

The contractor patches the system: "Every transmission now begins with a fresh 32-bit counter, so a resent block is a different plaintext. Berson's attack needs two encryptions of the same message, so it no longer applies."

**Question.** Is the patch sufficient? If not, how does the attack adapt, and what should the ministry deploy instead?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**The patch fails.** The two plaintexts are $`m`$ and $`m + \delta`$, where $`\delta`$ is the difference of the two counters, placed in the known counter field. The adversary reads both counters, so it knows $`\delta`$, and computes

```math
c + c' + \delta G' = (mG' + e) + ((m + \delta)G' + e') + \delta G' = e + e'.
```

This is the same situation as before, so the same 2.6 eliminations on average recover $`m`$. Berson already described this related-message version in 1997. The patch also leaves the scheme malleable and not IND-CPA.

**What to deploy.**

1. A KEM in which the error vector is fresh and hashed into the key, so that no two transmissions share a secret.
2. An authenticated cipher for the cable text, with a unique nonce per block. Retransmissions then repeat ciphertext bytes, which reveals nothing new.
3. Given the 2026 cryptanalysis and the BSI's advice, ML-KEM-1024 combined with an elliptic-curve exchange, with HQC as a second family once FIPS 207 is final.

</details>

**What You Learned**

- [ ] A received word's syndrome depends only on the error, and decoding a random linear code is the conjectured hard problem behind code-based cryptography.
- [ ] McEliece and Niederreiter hide an efficiently decodable Goppa code behind a matrix that should look random. That indistinguishability is a second assumption, which 2026 preprints have called into question.
- [ ] Textbook McEliece is only one-way: two encryptions of equal or related messages reveal almost all error positions, and a few eliminations recover the message.
- [ ] The Classic McEliece KEM hashes a fresh error vector into the key. HQC avoids hidden structure altogether, with keys of a few kilobytes.

---

<a id="full-11-5"></a>

## Lesson 11.5: Multivariate polynomial cryptography

*Advanced, about 70 minutes.* Describe the MQ problem and oil-and-vinegar signatures, and study how the Rainbow scheme was broken.

### Step 1 — Real-World Hook / Scenario

**Tickets that fit in a small QR code.**

> *Diagram:* The ticket office signs a monthly pass. The signature fits in a small QR code.

> **Case study.** In 2020 a transit authority chose Rainbow because "a signature of 64 bytes fits in a small QR code, and breaking it means solving 64 quadratic equations in 96 unknowns, which is NP-hard." What is wrong with that security argument?
>
> <details><summary>Show answer</summary>
>
> NP-hardness concerns random worst-case systems. Rainbow's public equations are not random: they hide a layered trapdoor. An attacker can target that hidden structure instead of solving a general system, and that is what happened in 2022.
>
> </details>

A metro system sells monthly passes as QR codes on riders' phones. The gates in its stations work offline, because many stations are underground with no reliable network. Each gate holds the authority's public key and checks a pass's signature locally before opening. Gate logs reach the fare server at night.

In 2020, during the second round of NIST's competition, the authority adopted the multivariate scheme Rainbow at its lowest security level. The signature, 64 bytes including a salt, leaves room in a small, quickly scanned QR code for the pass data. Verification only evaluates quadratic polynomials, which takes microseconds on a gate's processor.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* Gates store the public map. The office keeps the hidden layers.

- **Field and sizes:** $`\mathbb F = \mathbb F_{16}`$, $`n = 96`$ variables and $`m = 64`$ equations, in Rainbow's two-layer form with $`v_1 = 32`$ vinegar variables and two oil layers of $`o_1 = o_2 = 32`$ variables.
- **Public key, in every gate:** the map $`\mathcal P: \mathbb F^{96} \to \mathbb F^{64}`$, given by 64 quadratic polynomials. It is more than 100 KB.
- **Private key, at the ticket office:** invertible affine maps $`\mathcal S, \mathcal T`$ and the central map $`\mathcal F`$, with $`\mathcal P = \mathcal S \circ \mathcal F \circ \mathcal T`$.
- **A pass:** pass data, a 16-byte salt and a signature $`x \in \mathbb F^{96}`$, which is 48 bytes.
- **Trust assumptions:** finding any $`x`$ with $`\mathcal P(x) = t`$ is infeasible without the private key, and the private key cannot be recovered from $`\mathcal P`$.

### Step 3 — Data Flow & Cryptographic Operations

**Signing and verifying a pass.**

> *Diagram:* A gate checks the quadratic equations offline, in microseconds.

1. The office hashes the pass data with a fresh salt: $`t = H(\text{pass} \,\|\, \text{salt}) \in \mathbb F^{64}`$.
2. It computes $`t' = \mathcal S^{-1}(t)`$.
3. It inverts $`\mathcal F`$ layer by layer. It picks random values for the 32 vinegar variables, which turns the first 32 central equations into a *linear* system in the first 32 oil variables. It solves that, then treats all 64 known values as vinegar for the second layer and solves another linear system. If a system is singular, it picks new vinegar values.
4. The result $`y`$ satisfies $`\mathcal F(y) = t'`$. The signature is $`x = \mathcal T^{-1}(y)`$.
5. A gate accepts if $`\mathcal P(x) = H(\text{pass} \,\|\, \text{salt})`$.

Step 8 explains why fixing the vinegar variables leaves linear equations.

### Step 4 — Trust Boundaries & Security Properties

**Trust boundaries.**

> *Diagram:* Gates cannot ask anyone. A valid signature is the whole decision.

The property at stake is **authenticity**: only the office can create a pass that a gate accepts. Passes are not secret, and anyone may read them.

The gates are a hard trust boundary. They cannot consult a server, so a valid signature is the entire decision, and a forgery is detected, if at all, only in the nightly logs. The public key sits in thousands of gates and is effectively public.

Unlike ML-DSA, Rainbow had no reduction from a well-studied problem. Its security was a conjecture with two parts: solving the public system directly is hard, and so is recovering the hidden structure from it. The second part was the weaker one.

### Step 5 — Threat Model Introduction

**The adversary.**

> *Diagram:* A fraud ring copies the public key from a gate's firmware.

**Who:** a fraud ring that sells counterfeit monthly passes online.

**Access:** the public key, read from any gate's firmware or from a published configuration file, and as many genuine passes as it can buy.

**Computation:** one laptop.

**Quantum resources:** none. **Time horizon:** a weekend of computation, then months of sales.

> **Predict.** An oil-and-vinegar polynomial has no product of two oil variables. Why does that make it linear in the oil variables once the vinegar variables are fixed?
>
> <details><summary>Show answer</summary>
>
> Every quadratic monomial is then vinegar times vinegar, which becomes a constant, or vinegar times oil, which becomes a constant times an oil variable. No oil-times-oil term remains, so what is left is affine in the oil variables.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**Beullens' attack.**

> *Diagram:* About one random point in 16 leaves a kernel inside the hidden oil space.

In 2022, Ward Beullens published "Breaking Rainbow Takes a Weekend on a Laptop" (CRYPTO 2022). For the lowest-level parameters of the second-round submission, the parameters in this scenario, his attack recovers the private key in about 53 hours on average on a standard laptop. His new attacks also improved on the previously known attacks for every submitted parameter set.

**The structure it uses.** Write $`\mathcal P'(x, y) = \mathcal P(x+y) - \mathcal P(x) - \mathcal P(y)`$ for the polar form, which is bilinear, and $`D_x(y) = \mathcal P'(x, y)`$ for the differential at a point $`x`$. Let $`O_2 \subseteq \mathbb F^{96}`$ be the second-layer oil space, pulled back through $`\mathcal T`$, and let $`W \subseteq \mathbb F^{64}`$ be the image under $`\mathcal S`$ of the second-layer outputs. Both have dimension 32.

1. $`\mathcal P`$ vanishes on $`O_2`$. A vector of $`O_2`$ has only second-layer oil coordinates, the first-layer polynomials do not involve those coordinates, and the second-layer polynomials have no oil-times-oil terms.
2. For every $`x`$, $`D_x(O_2) \subseteq W`$. The first-layer components of $`D_x(o)`$ vanish for the same reason.
3. So $`D_x`$ restricted to $`O_2`$ is a linear map between two spaces of dimension 32. For a random-looking map over $`\mathbb F_{16}`$ it is singular with probability about $`1/16`$. Then some nonzero $`o \in O_2`$ has $`D_x(o) = 0`$.

**The system to solve.** The attacker does not know $`O_2`$. It picks a random $`x`$, computes the kernel of $`D_x`$ on all of $`\mathbb F^{96}`$, which has dimension at least $`n - m = 32`$, and looks in that kernel for a nonzero solution of $`\mathcal P(o) = 0`$. That is 64 quadratic equations in 32 unknowns. Such an overdetermined system is far easier for Gröbner-basis methods than the original 64 equations in 96 unknowns. After about 16 choices of $`x`$, on average, one system has a solution, which is a vector of $`O_2`$. The remaining steps of the key recovery are comparatively cheap.

With the private key, the ring signs any pass it likes.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* With the private key, the ring sells passes that every gate accepts.

- **Unlimited valid passes.** Counterfeits verify at every gate and cannot be told apart from genuine passes.
- **Offline gates cannot react.** Revocation needs a network, and the nightly logs show only that "valid" passes were used.
- **Replacing the key is a fleet operation.** Every gate needs new firmware with a new scheme, and every genuine pass must be reissued.
- **The audit trail is worthless.** A signed pass no longer proves that the office issued it.
- **The NP-hard problem was never solved.** The attack recovered the hidden structure, which is a different problem.

### Step 8 — Mathematical Defense Foundation

**Multivariate cryptography from first principles.**

> *Diagram:* Fix the vinegar and the oil appears linearly. The secret is a subspace where P vanishes.

#### 8.1 The MQ problem

**Definition.** Given $`m`$ quadratic polynomials $`p_1, \dots, p_m \in \mathbb F_q[x_1, \dots, x_n]`$ and $`t \in \mathbb F_q^m`$, find $`x`$ with $`p_k(x) = t_k`$ for all $`k`$.

**Theorem.** Deciding whether such an $`x`$ exists is NP-complete over every finite field. Over $`\mathbb F_2`$ it is problem AN9 in Garey and Johnson's list, and the proof adapts to other fields.

As with syndrome decoding, NP-completeness is a worst-case statement. For random systems with $`m \approx n`$, the best known algorithms, Gröbner-basis methods such as F4 and F5 and the XL family, often combined with guessing some variables, run in exponential time. No quantum algorithm is known to do better than a Grover-style square-root speedup of the guessing part (Bernstein and Yang, PQCrypto 2018). The problem has no group or period structure for Shor's algorithm.

#### 8.2 The oil-and-vinegar trapdoor

Split the variables into vinegar variables $`v_1, \dots, v_{\mathsf v}`$ and oil variables $`o_1, \dots, o_{\mathsf m}`$. An **oil-and-vinegar polynomial** has the form

```math
f = \sum_{i \le j} \alpha_{ij} v_i v_j + \sum_{i, j} \beta_{ij} v_i o_j + \text{(linear and constant terms)},
```

with no $`o_i o_j`$ terms.

**Proposition 1.** For fixed vinegar values, every oil-and-vinegar polynomial is an affine function of the oil variables. A system of $`\mathsf m`$ such polynomials becomes an $`\mathsf m \times \mathsf m`$ linear system.

**A hand example over $`\mathbb F_7`$.** Let $`f = 3v_1^2 + v_1v_2 + 5v_1o + 2v_2o`$ and suppose we need $`f = 4`$. Fix $`v = (1, 2)`$. Then $`f = 3 + 2 + 5o + 4o = 5 + 9o \equiv 5 + 2o`$. Solving $`5 + 2o \equiv 4`$ gives $`2o \equiv 6`$, so $`o = 3`$. Check: $`3 + 2 + 15 + 12 = 32 \equiv 4 \pmod 7`$.

#### 8.3 Unbalanced Oil and Vinegar (UOV)

The central map $`\mathcal F = (f_1, \dots, f_{\mathsf m})`$ consists of oil-and-vinegar polynomials in $`n = \mathsf v + \mathsf m`$ variables, and the public key is $`\mathcal P = \mathcal F \circ \mathcal T`$ for a secret invertible linear map $`\mathcal T`$. Signing fixes the vinegar values, solves the linear system for the oil values and applies $`\mathcal T^{-1}`$.

Let $`O = \mathcal T^{-1}(\{0\}^{\mathsf v} \times \mathbb F_q^{\mathsf m})`$, the **oil subspace**, of dimension $`\mathsf m`$.

**Proposition 2.** $`\mathcal P(o) = 0`$ and $`\mathcal P'(o, o') = 0`$ for all $`o, o' \in O`$. Conversely, anyone who knows $`O`$ can sign.

*Proof.* $`\mathcal P(o) = \mathcal F(\mathcal T o)`$, and $`\mathcal T o`$ has only oil coordinates, where every term of every $`f_k`$ vanishes. The polar form is a difference of such values. For the converse, choose a complement $`V`$ of $`O`$. Restricted to $`x = v + o`$ with $`v \in V`$ fixed, $`\mathcal P`$ is affine in $`o`$, by the first part. So $`O`$ plays the role of the secret map. $`\square`$

The private key is therefore, in effect, a common isotropic subspace of $`\mathsf m`$ quadratic forms. UOV's security rests on the conjecture that finding it is hard, which is not known to follow from MQ.

**A toy key.** The lab uses UOV over $`\mathbb F_7`$ with $`\mathsf v = 4`$ and $`\mathsf m = 2`$, so $`n = 6`$. For the target $`t = (3, 5)`$ and vinegar values $`(1, 2, 3, 4)`$, the central equations become $`c + Lo = t`$ with constants $`c = (2, 3)`$ and matrix $`L = \left(\begin{smallmatrix} 0 & 3 \\ 1 & 0 \end{smallmatrix}\right)`$. The solution is $`o = (2, 5)`$, and indeed $`Lo = (15, 2) \equiv (1, 2)`$ and $`c + Lo = (3, 5)`$. Applying $`\mathcal T^{-1}`$ to $`(1, 2, 3, 4, 2, 5)`$ gives the signature $`x = (3, 2, 0, 6, 6, 0)`$, and $`\mathcal P(x) = (3, 5)`$. For this key, 85.7% of the $`7^4`$ vinegar choices give an invertible system, close to the share $`(1 - 7^{-1})(1 - 7^{-2}) \approx 84.0\%`$ for random $`2 \times 2`$ matrices.

> *Hands-on lab on the course page:* sign with oil and vinegar.

#### 8.4 Why the vinegar must outnumber the oil

Patarin's original scheme (1997) used equally many oil and vinegar variables. Kipnis and Shamir broke it in 1998.

**Proposition 3 (Kipnis and Shamir).** Let $`\mathsf v = \mathsf m`$, work in odd characteristic, and let $`F_i`$ be the symmetric matrix of $`f_i`$. If $`F_i`$ is invertible, then $`F_i^{-1} F_j`$ maps the oil coordinate space into itself, and so $`P_i^{-1}P_j`$ maps $`O`$ into itself.

*Proof.* In the order (vinegar, oil), $`F_k = \left(\begin{smallmatrix} A_k & B_k \\ B_k^{\mathsf T} & 0 \end{smallmatrix}\right)`$ with square blocks, since there are no oil-times-oil terms. If $`F_i`$ is invertible, so is $`B_i`$, and one checks that

```math
F_i^{-1} = \begin{pmatrix} 0 & B_i^{-\mathsf T} \\ B_i^{-1} & -B_i^{-1}A_iB_i^{-\mathsf T} \end{pmatrix}, \qquad F_i^{-1}F_j = \begin{pmatrix} B_i^{-\mathsf T}B_j^{\mathsf T} & 0 \\ \ast & B_i^{-1}B_j \end{pmatrix}.
```

The zero block in the upper right shows that vectors $`(0, o)`$ are mapped to vectors $`(0, B_i^{-1}B_jo)`$. The public matrices are $`P_k = T^{\mathsf T}F_kT`$, so $`P_i^{-1}P_j = T^{-1}(F_i^{-1}F_j)T`$, which maps $`O = T^{-1}(\{0\} \times \mathbb F_q^{\mathsf m})`$ into itself. $`\square`$

A common invariant subspace of several linear maps is found in polynomial time from their characteristic polynomials, which recovers $`O`$. In characteristic 2 one uses the matrices of the polar forms, and the same idea applies. When $`\mathsf v > \mathsf m`$, the invariance holds only for a small fraction of combinations, and the attack of Kipnis, Patarin and Goubin (1999) costs about $`q^{\mathsf v - \mathsf m}`$ times a polynomial factor. Modern UOV parameters take $`\mathsf v`$ at least about 1.5 times $`\mathsf m`$.

#### 8.5 What Rainbow added, and why it hurt

Rainbow (Ding and Schmidt, 2005) stacked oil-and-vinegar layers so that the first layer's variables act as vinegar for the second. That shortened signatures, but it created the extra structure of Step 6: a second oil space $`O_2`$ and an output subspace $`W`$ with $`D_x(O_2) \subseteq W`$ for every $`x`$. Beullens had already lowered Rainbow's security estimates in 2020. The 2022 attack made key recovery practical. NIST did not select Rainbow.

The lesson is general: every piece of structure added for efficiency is a new invariant that an attacker can test for.

### Step 9 — Engineering Implementation & Standards

**Engineering and standards.**

> *Diagram:* ML-DSA-44 in a larger QR code now. UOV and MAYO await standards.

**Status in December 2026.**

- NIST's additional signature process entered its third round on 14 May 2026 (NIST IR 8610). Of the nine candidates, MAYO, QR-UOV, SNOVA and UOV are multivariate, and MQOM bases a signature on the MQ problem by other means. HAWK has since been withdrawn. The round is expected to last about two years.
- A late-2026 preprint by Merz and Ran (ePrint 2026/2181) describes a new algebraic attack that lowers the estimated security of all but one second-round parameter set of UOV, MAYO, SNOVA and QR-UOV, and reports four alternative MAYO sets and seven of eleven SNOVA sets below their claimed levels. It has not yet been peer reviewed.

| Scheme (round 3) | Public key (bytes) | Signature (bytes) |
|---|---|---|
| uov-Is, $`\mathbb F_{16}`$ | 66,576 compressed | 96 |
| uov-Ip, $`\mathbb F_{256}`$ | 46,591 compressed, 321,300 expanded | 135 |
| MAYO1 | 1,456 | 464 |
| MAYO5 | 5,554 | 964 |
| ML-DSA-44 (FIPS 204), for comparison | 1,312 | 2,420 |

**What the transit authority can deploy now.**

1. **ML-DSA-44** in a larger QR code. A version-40 code with low error correction holds 2,953 bytes, enough for the signature and short pass data. Such dense codes scan more slowly, so test the gates' cameras.
2. **Online validation** where a network exists: the pass carries a short identifier, and a server checks it. This moves trust from the gate to the server.
3. **FN-DSA** signatures of about 666 bytes at the lowest level, once FIPS 206 is published.
4. **Agility in the gates.** Firmware should accept a new algorithm and key by a signed update, so that the next break costs a configuration change instead of a hardware campaign.

### Step 10 — Interactive Case Study & Knowledge Check

**Balancing oil and vinegar.**

> *Diagram:* A proposal to balance oil and vinegar would halve the signature.

To shrink passes further, a vendor proposes a scheme with equally many oil and vinegar variables: "With $`\mathsf v = \mathsf m = 32`$ over $`\mathbb F_{16}`$, a signature is only 32 bytes plus the salt, and signing is still a linear solve."

**Question.** Assess the proposal with Proposition 3. How many variables would restore the security margin, and what does that cost in signature size?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**The proposal is broken in polynomial time.** With $`\mathsf v = \mathsf m`$, Proposition 3 says that $`P_i^{-1}P_j`$ maps the oil subspace $`O`$ into itself for every pair with $`P_i`$ invertible. The attacker computes a few such products from the public key, finds their common invariant subspace of dimension 32 by factoring characteristic polynomials and intersecting eigenspaces, and obtains $`O`$. By Proposition 2, knowing $`O`$ is as good as knowing the private key. This is Kipnis and Shamir's 1998 attack, and it runs in seconds.

**Restoring the margin.** With $`\mathsf v > \mathsf m`$, the best invariant-subspace attack costs about $`q^{\mathsf v - \mathsf m}`$. Over $`\mathbb F_{16}`$, $`\mathsf v - \mathsf m \ge 32`$ already gives $`2^{128}`$ for this attack alone, and other attacks then decide the parameters. The round-3 set uov-Is uses $`n = 160`$ variables and $`\mathsf m = 64`$ equations, so $`\mathsf v = 96`$. Its signature is $`160 \times 4`$ bits $`= 80`$ bytes, plus a 16-byte salt, 96 bytes in all, three times the vendor's figure. The extra length is the price of the trapdoor's security.

</details>

**What You Learned**

- [ ] The MQ problem is NP-complete, but multivariate schemes rely on a different conjecture: that the hidden trapdoor cannot be recovered from the public equations.
- [ ] Oil-and-vinegar polynomials become linear once the vinegar variables are fixed, and the private key amounts to an oil subspace on which the public map vanishes.
- [ ] Balanced oil and vinegar falls to the invariant-subspace attack of Kipnis and Shamir. Unbalanced parameters cost about $`q^{\mathsf v - \mathsf m}`$ for that attack.
- [ ] Rainbow's layers created a second oil space that the differential maps into a small subspace, which let Beullens recover keys in a weekend in 2022.

---

<a id="full-11-6"></a>

## Lesson 11.6: Isogenies: from the SIDH break to its successors

*Advanced, about 75 minutes.* Explain how torsion-point data enabled the 2022 attack on SIKE, and why CSIDH and SQIsign differ.

### Step 1 — Real-World Hook / Scenario

**A hybrid from 2019.**

> *Diagram:* In 2019 the app protects each chat with X25519 and SIKE combined.

> **Case study.** In 2019 an architect asked: "SIKE has the smallest keys of any post-quantum KEM and the best known attack is exponential. Why combine it with X25519 at all?" What is the answer, in hindsight?
>
> <details><summary>Show answer</summary>
>
> A young assumption can fail suddenly, and a hybrid stays secure if either component holds. In July 2022 SIKE was broken on a laptop, and only the X25519 half kept 2019 sessions confidential.
>
> </details>

In 2019 several large services experimented with post-quantum key exchange in TLS. One experiment combined X25519 with SIKE, an isogeny-based KEM whose public keys were only 330 bytes. Picture a messaging company that followed this lead and deployed the same pair for its app's connections: every session key was derived from an X25519 secret and a SIKEp434 secret together.

Its users exchanged medical questions, business plans and private photographs. Some of those messages still matter today.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* A SIKE public key is a curve and the images of two torsion points.

- **Prime and curve:** $`p = 2^{216} \cdot 3^{137} - 1`$, and a supersingular starting curve $`E_0`$ over $`\mathbb F_{p^2}`$ whose endomorphism ring is known.
- **Public torsion bases:** points $`P_A, Q_A`$ generating $`E_0[2^{216}]`$ and $`P_B, Q_B`$ generating $`E_0[3^{137}]`$.
- **The app's ephemeral SIKE key:** a secret $`k_A`$, the isogeny $`\varphi_A: E_0 \to E_A`$ with kernel $`\langle P_A + [k_A]Q_A \rangle`$ of degree $`2^{216}`$, and the public key $`(E_A, \varphi_A(P_B), \varphi_A(Q_B))`$.
- **The X25519 share:** an ephemeral scalar and its public point, as in Lesson 1.2.
- **Combiner:** both shared secrets are concatenated and fed into the key derivation function.
- **Trust assumptions:** the elliptic-curve discrete logarithm problem is hard, *or* recovering $`\varphi_A`$ from $`E_A`$ and the two image points is hard.

### Step 3 — Data Flow & Cryptographic Operations

**The exchange.**

> *Diagram:* Both sides walk secret isogenies and meet at one j-invariant.

1. The app sends its X25519 share and $`(E_A, \varphi_A(P_B), \varphi_A(Q_B))`$.
2. The server picks $`k_B`$, computes $`\varphi_B: E_0 \to E_B`$ with kernel $`\langle P_B + [k_B]Q_B \rangle`$, and also pushes its kernel through Alice's isogeny: it computes the curve $`E_{AB} = E_A / \langle \varphi_A(P_B) + [k_B]\varphi_A(Q_B) \rangle`$. It sends $`E_B`$, $`\varphi_B(P_A)`$, $`\varphi_B(Q_A)`$ and the encapsulation data.
3. The app computes $`E_{BA} = E_B / \langle \varphi_B(P_A) + [k_A]\varphi_B(Q_A) \rangle`$.
4. Both curves are quotients of $`E_0`$ by the same subgroup $`\langle P_A + [k_A]Q_A,\, P_B + [k_B]Q_B \rangle`$, so they are isomorphic and share the $`j`$-invariant $`j(E_{AB}) = j(E_{BA})`$. SIKE hashes it into a shared secret.
5. Both sides derive the session key from the X25519 secret and the SIKE secret.

The image points are essential. Without $`\varphi_A(P_B)`$ and $`\varphi_A(Q_B)`$, the server could not transport its kernel to $`E_A`$, and the two walks would not meet.

### Step 4 — Trust Boundaries & Security Properties

**What the hybrid promises.**

> *Diagram:* The session key stays secret if either X25519 or SIKE holds.

The app claims **confidentiality** of messages and **forward secrecy**, since both key shares are ephemeral. The hybrid promise is stronger: the session key stays secret as long as *either* component is secure. Concatenating both secrets before the key derivation is what makes this true. An adversary must recover both secrets to compute the input.

The trust boundary is around the two endpoints. Everything on the network, including both public keys and every encrypted message, is visible to an observer.

The SIKE public key reveals more than a curve. The image points describe how $`\varphi_A`$ acts on a large torsion subgroup. That data had been studied since 2016, and attacks on unbalanced variants were known, but the standard parameters were believed safe.

### Step 5 — Threat Model Introduction

**The adversary.**

> *Diagram:* A backbone tap stores the encrypted chats from 2019 on.

**Who:** a signals intelligence agency with taps on internet backbone links.

**Capabilities:** passive recording of all encrypted traffic from 2019 onward, and long-term storage. This is the "harvest now, decrypt later" adversary of Lesson 1.2.

**Computation:** classical computers today. Later, perhaps, a fault-tolerant quantum computer.

**Time horizon:** as long as the messages matter.

> **Predict.** If SIKE is broken by a classical algorithm, which part of a recorded 2019 session key remains protected, and against whom?
>
> <details><summary>Show answer</summary>
>
> The X25519 secret, and only against classical adversaries. A quantum computer running Shor's algorithm recovers it from the recorded public share.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**The break of July 2022.**

> *Diagram:* Castryck and Decru recover SIKE secrets from the torsion images, classically, in minutes.

**The attack.** Wouter Castryck and Thomas Decru (ePrint 2022/975, Eurocrypt 2023) recovered SIDH and SIKE secret keys with a classical algorithm. The current version of their paper reports that SIKEp434 falls in about ten minutes on a single core.

**The key ingredient** is a theorem of Ernst Kani from 1997 about isogenies between products of elliptic curves. In simplified form: two isogenies from a common curve, of coprime degrees $`a`$ and $`b`$, can be packaged into a single isogeny of degree $`(a+b)^2`$ from one product of two elliptic curves to another, and its kernel is determined by how the two isogenies act on the $`(a+b)`$-torsion points. Conversely, a suitable isogeny from a product of curves "splits" into another product only in that situation.

**How it was used.** The server's public key contains $`\varphi_B(P_A)`$ and $`\varphi_B(Q_A)`$, the action of its secret $`3^{137}`$-isogeny on the $`2^{216}`$-torsion. The attack guesses the first few steps of the secret isogeny. For each guess it uses the published images, together with an auxiliary isogeny that can be built because the endomorphism ring of $`E_0`$ is known, to define a chain of $`(2,2)`$-isogenies. The chain ends at a product of two elliptic curves when the guess is right, and at the Jacobian of a genus-2 curve when it is wrong. Repeating this recovers the secret a few digits at a time.

**Generalizations.** Within weeks, Maino and Martin, and then Robert, extended the attack. Robert showed, using isogenies in dimension 4 and 8, that SIDH key recovery runs in polynomial time for *every* starting curve, so choosing a curve with an unknown endomorphism ring does not help. The SIKE team acknowledged the break, and SIKE left the NIST process.

**Against the recordings.** The analyst runs the attack once for each recorded session and obtains the SIKE half of every session key.

### Step 7 — Failure Mode Analysis

**What fails, and what holds.**

> *Diagram:* X25519 still protects every session against classical computers.

- **SIKE fails completely.** Every SIKE secret from 2019 onward is recoverable in minutes, classically.
- **The hybrid holds against classical adversaries.** The session keys also depend on X25519 secrets, and recovering those requires solving the elliptic-curve discrete logarithm problem. The 2019 decision to combine the two is exactly what kept the recordings confidential in 2022.
- **A SIKE-only deployment would have exposed everything.** Any product that had used SIKE alone to save bandwidth would have lost every recorded session.
- **The post-quantum promise is gone.** The recordings are now protected only by X25519. When a fault-tolerant quantum computer exists, Shor's algorithm opens them all.

### Step 8 — Mathematical Defense Foundation

**Isogenies from first principles.**

> *Diagram:* Supersingular isogeny graphs are regular, connected and mix rapidly.

#### 8.1 Isogenies

An **isogeny** $`\varphi: E \to E'`$ of elliptic curves is a non-constant morphism with $`\varphi(O) = O`$. It is automatically a group homomorphism. Its **degree** is its degree as a rational map, and a separable isogeny has exactly $`\deg \varphi`$ points in its kernel.

**Theorem (Vélu, 1971).** For every finite subgroup $`G \subseteq E(\overline{\mathbb F}_q)`$ there is a separable isogeny $`E \to E/G`$ with kernel $`G`$, unique up to isomorphism of the target, and explicit formulas compute it in time proportional to the order $`\#G`$ of the kernel.

Every isogeny $`\varphi`$ of degree $`d`$ has a **dual** $`\hat\varphi: E' \to E`$ with $`\hat\varphi \circ \varphi = [d]`$. An isogeny of degree $`2^{216}`$ is computed as a composition of 216 isogenies of degree 2, which is why SIDH used smooth degrees.

**Example.** For $`y^2 = x^3 + ax^2 + bx`$ the point $`(0,0)`$ has order 2, and the quotient by $`\langle (0,0) \rangle`$ is $`y^2 = x^3 - 2ax^2 + (a^2 - 4b)x`$. With $`a = 0`$, $`b = 1`$, the curve $`y^2 = x^3 + x`$ maps to $`y^2 = x^3 - 4x`$. Both have $`j = 1728`$, so this 2-isogeny is a loop in the graph below.

#### 8.2 Supersingular curves and their isogeny graph

A curve over a field of characteristic $`p`$ is **supersingular** if it has no points of order $`p`$. All supersingular $`j`$-invariants lie in $`\mathbb F_{p^2}`$.

**Theorem (Deuring, Eichler).** The number of supersingular $`j`$-invariants in characteristic $`p \ge 5`$ is $`\lfloor p/12 \rfloor + \epsilon_p`$, where $`\epsilon_p = 0, 1, 1, 2`$ for $`p \equiv 1, 5, 7, 11 \pmod{12}`$.

**Criterion (Legendre form).** The curve $`y^2 = x(x-1)(x-\lambda)`$ is supersingular exactly when $`H_p(\lambda) = \sum_{i=0}^{m} \binom{m}{i}^2 \lambda^i`$ vanishes, where $`m = (p-1)/2`$. Its $`j`$-invariant is $`j = 256\,(\lambda^2 - \lambda + 1)^3 / (\lambda^2(\lambda-1)^2)`$.

The script checks the count for two small primes, using $`\mathbb F_{p^2} = \mathbb F_p[i]`$ with $`i^2 = -1`$, which is valid for $`p \equiv 3 \pmod 4`$.

```python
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
```

Output:

```
83 supersingular j-invariants: 8  formula: 8
   in F_p: [0, 17, 28, 50, 67, 68]
179 supersingular j-invariants: 16  formula: 16
   in F_p: [0, 22, 35, 61, 112, 117, 120, 121, 140, 171]
```

For $`p = 179`$, ten $`j`$-invariants lie in $`\mathbb F_p`$ and the other six form three conjugate pairs. The value $`117 \equiv 1728`$ belongs to $`y^2 = x^3 + x`$.

**The graph.** For a prime $`\ell \ne p`$, the supersingular **$`\ell`$-isogeny graph** has the supersingular $`j`$-invariants as vertices and one edge for each $`\ell`$-isogeny, counted up to isomorphism. Every vertex has $`\ell + 1`$ outgoing edges, one for each cyclic subgroup of order $`\ell`$.

**Theorem (Pizer, 1990).** The graph is connected, and its nontrivial adjacency eigenvalues have absolute value at most $`2\sqrt{\ell}`$. It is a **Ramanujan graph**.

The spectral gap makes random walks mix quickly: after $`O(\log p)`$ steps the endpoint is close to the stationary distribution. For $`p = 179`$ and $`\ell = 2`$, we computed the walk from $`j = 1728`$. Its second-largest eigenvalue has modulus $`0.909`$, within the Ramanujan bound $`2\sqrt 2/3 \approx 0.943`$ for the normalized walk, and the distance from the stationary distribution falls from $`0.899`$ after one step to $`0.145`$ after twelve. The stationary distribution is not quite uniform, because $`j = 0`$ and $`j = 1728`$ have extra automorphisms and receive less weight.

> *Hands-on lab on the course page:* walk the isogeny graph.

**The hard problem.** Given two supersingular curves, find an isogeny between them of smooth degree. Generic classical algorithms took about $`\sqrt p`$ steps, and a July 2026 preprint by Wesolowski (ePrint 2026/1486) gives a heuristic algorithm with time and memory $`p^{1/3 + o(1)}`$. Quantum search takes about $`p^{1/4}`$ steps. Wesolowski proved in 2021, assuming the generalized Riemann hypothesis, that this problem is equivalent to computing endomorphism rings of supersingular curves. No quantum algorithm is known that exploits the graph's structure as Shor's algorithm exploits a group.

#### 8.3 What SIDH revealed

SIDH did not rest on the pure path problem. Its public key added the action of the secret isogeny on a torsion subgroup much larger than the isogeny's degree. Kani's theorem turned that action into a test, and the endomorphism ring of the starting curve supplied the auxiliary isogeny. The lesson of 2022 is precise: **the torsion images, not the isogeny graph, were the weakness**.

#### 8.4 CSIDH: a group action without torsion images

CSIDH (Castryck, Lange, Martindale, Panny and Renes, 2018) uses supersingular curves defined over $`\mathbb F_p`$ whose $`\mathbb F_p`$-rational endomorphism ring is an order $`\mathcal O`$ containing $`\mathbb Z[\sqrt{-p}]`$. The class group $`\mathrm{cl}(\mathcal O)`$ acts freely and transitively on these curves, and the action is commutative:

```math
[\mathfrak a] \star ([\mathfrak b] \star E_0) = [\mathfrak b] \star ([\mathfrak a] \star E_0).
```

That gives a non-interactive key exchange in the style of Diffie and Hellman. A public key is a single Montgomery coefficient, 64 bytes for CSIDH-512, and no torsion images are revealed, so the 2022 attack does not apply.

Commutativity has a quantum price. Recovering $`[\mathfrak a]`$ from $`E_0`$ and $`[\mathfrak a] \star E_0`$ is a hidden-shift problem for an abelian group, which Kuperberg's algorithm solves in subexponential time. Peikert (Eurocrypt 2020) estimated that CSIDH-512 needs only about $`2^{16}`$ quantum evaluations of the group action, with about $`2^{40}`$ bits of quantumly accessible classical memory, which falls below NIST's category 1. Secure parameters are much larger and slower.

#### 8.5 SQIsign: isogenies as signatures

SQIsign builds a signature from an identification protocol. The signer knows the endomorphism ring of its public curve, and by the Deuring correspondence, which matches supersingular curves with maximal orders in a quaternion algebra and isogenies with ideals, it can answer a random challenge isogeny with a short response isogeny. Fiat and Shamir's transform removes the interaction. Since its second-round version, SQIsign computes with isogenies between products of elliptic curves, the same tool that broke SIDH, to sign and verify faster. No torsion images of a secret isogeny are published.

Version 3.0 of the specification (September 2026) raised the parameters. At NIST level I the public key is 83 bytes and the signature 200 bytes, up from 65 and 148 bytes in version 2.0.1. Together they are the smallest public key and signature of any post-quantum candidate, although UOV has shorter signatures alone, and signing remains slow.

### Step 9 — Engineering Implementation & Standards

**Engineering and standards.**

> *Diagram:* X25519MLKEM768 replaces the 2019 pair. SQIsign continues the isogeny line.

**Status in December 2026.**

- No isogeny-based KEM is standardized or under consideration by NIST. SIKE left the process after the 2022 break.
- SQIsign is one of the nine candidates in the third round of NIST's additional signature process, which began in May 2026.
- For key exchange, TLS 1.3 uses the hybrid X25519MLKEM768 (RFC 10024).

**Lessons for deployment.**

1. **Deploy new families only inside hybrids.** SIKE had been studied for over a decade, yet it fell in a weekend of reading and minutes of computing.
2. **Use a combiner that is secure if either input is.** Concatenating both secrets into a key derivation function has this property. SP 800-227 discusses combiners for KEMs.
3. **Keep a crypto inventory.** When a component falls, you must know which stored data and recordings depended on it.
4. **Stay agile.** The 2019 experiments ended on schedule, and services could remove the isogeny component without a protocol change.

### Step 10 — Interactive Case Study & Knowledge Check

**Are the 2019 recordings safe?**

> *Diagram:* Are the 2019 recordings safe? Classically yes. Against Shor's algorithm, no.

The messaging company's board asks: "Our 2019 traffic used X25519 together with SIKE, and SIKE is broken. Is that traffic readable now? Will it be readable later? What should we do?"

**Question.** Answer all three parts, and state what the answer depends on.

<details><summary><strong>[Click to reveal answer]</strong></summary>

**Now, against classical adversaries: no.** Each session key was derived from both secrets. The 2022 attack gives the SIKE secret, but the X25519 secret still requires solving the elliptic-curve discrete logarithm problem, about $`2^{126}`$ operations for Curve25519. This depends on the combiner: both secrets must enter the key derivation, as they did in concatenation designs.

**Later, against a quantum adversary: yes.** Shor's algorithm recovers each X25519 secret from the recorded public share. The post-quantum component that was meant to stop this is already broken, so the 2019 traffic is exactly as exposed as classical-only traffic. Its confidentiality ends when a cryptographically relevant quantum computer exists.

**What to do.**

1. Assume that every secret sent in that traffic becomes public on that date. Rotate long-lived secrets that crossed those channels, such as passwords, API keys and recovery codes.
2. Use Mosca's inequality from Lesson 1.2 to decide which data still matter at that point, and treat it as already exposed if the margin is unclear.
3. Make sure current traffic uses X25519MLKEM768 or another hybrid with an unbroken post-quantum component, so that today's recordings do not repeat the problem.

</details>

**What You Learned**

- [ ] An isogeny is a surjective group homomorphism of curves determined by its kernel, and supersingular isogeny graphs are connected Ramanujan graphs on about $`p/12`$ vertices.
- [ ] SIDH published the action of its secret isogeny on a large torsion subgroup. Kani's theorem turned those images into a test, and the 2022 attack recovers keys in minutes.
- [ ] CSIDH avoids torsion images through a commutative group action, at the cost of a subexponential quantum attack. SQIsign uses the quaternion side of the theory for very short signatures.
- [ ] Hybrids work: the 2019 recordings stayed confidential against classical adversaries because X25519 was combined with SIKE, but they offer no protection against a future quantum computer.

---

<a id="full-11-7"></a>

## Lesson 11.7: Reading a security reduction

*Advanced, about 65 minutes.* Follow a game-based proof, compute its tightness loss and state what it does not guarantee.

### Step 1 — Real-World Hook / Scenario

**A mode chosen for its proof.**

> *Diagram:* A product team picks OCB2: one pass, a proof and an ISO standard.

> **Case study.** An engineer writes: "We use OCB2 because it is *provably secure*: the 2004 paper proves that forging is as hard as breaking AES." Which three things would you check before relying on that sentence?
>
> <details><summary>Show answer</summary>
>
> The theorem's exact statement (model, assumption, bound), whether the proof is correct, and whether the deployed system matches the theorem's hypotheses. Step 6 shows a case where the second check failed.
>
> </details>

In 2015 a messaging company encrypted stored conversations with OCB2, an authenticated encryption mode by Phillip Rogaway (Asiacrypt 2004). The choice was well argued. OCB2 needs one block-cipher call per block, roughly half the work of encrypting and authenticating separately. It came with a proof of security, and it was mechanism 1 of the international standard ISO/IEC 19772:2009.

The company's servers store every message as a nonce, a ciphertext and a 16-byte tag, and accept a stored or uploaded message only if its tag verifies.

### Step 2 — Initial System State

**The starting state.**

> *Diagram:* One key per conversation and a fresh nonce for every message.

- **Key:** one AES-128 key $`K`$ per conversation, kept by the server.
- **Nonce:** a fresh 128-bit value $`N`$ for every message, never repeated under one key.
- **Masks:** $`L = E_K(N)`$, and multiples $`2L, 4L, 8L, \dots`$ computed in the field $`\mathbb F_{2^{128}}`$, where "multiplying by 2" is a shift followed by a conditional XOR with the constant 0x87.
- **The theorem relied on:** forging an OCB2 tag is as hard as distinguishing AES, together with its inverse, from a random permutation, up to a term that grows with the square of the amount of data processed.
- **Trust assumptions:** AES is a good block cipher, and "the proof means the mode is secure".

### Step 3 — Data Flow & Cryptographic Operations

**Encrypting a two-block message.**

> *Diagram:* Each block is masked with multiples of L. A checksum yields the tag.

For full blocks $`M_1, M_2`$ and nonce $`N`$, OCB2 computes:

1. $`L = E_K(N)`$.
2. $`C_1 = E_K(M_1 \oplus 2L) \oplus 2L`$.
3. $`\mathit{Pad} = E_K(\mathrm{len}(M_2) \oplus 4L)`$, where $`\mathrm{len}(M_2)`$ is the length 128 written as a block, and $`C_2 = M_2 \oplus \mathit{Pad}`$.
4. The checksum $`\Sigma = M_1 \oplus M_2`$ and the tag $`T = E_K(\Sigma \oplus 3 \cdot 4L)`$.

A one-block message is processed the same way with $`2L`$ in place of $`4L`$: $`\mathit{Pad} = E_K(\mathrm{len} \oplus 2L)`$, $`M_1 = C_1 \oplus \mathit{Pad}`$, and the tag is $`E_K(M_1 \oplus 3 \cdot 2L)`$. Decryption recomputes the tag and rejects on a mismatch.

### Step 4 — Trust Boundaries & Security Properties

**What the theorem claims.**

> *Diagram:* The 2004 theorem bounds every forger by the strength of AES.

The company relies on **confidentiality** and **integrity** of stored messages: no one without $`K`$ can read them or produce a new ciphertext that verifies. The server's tag check is the trust boundary for integrity. Everything submitted from outside must pass it.

A security theorem for such a mode has a fixed shape. For every adversary $`\mathcal A`$ that makes at most $`q`$ queries totaling $`\sigma`$ blocks, there is an adversary $`\mathcal B`$ against the block cipher, running in about the same time, with

```math
\mathrm{Adv}^{\mathrm{forge}}_{\mathrm{OCB2}}(\mathcal A) \le \mathrm{Adv}^{\mathrm{sprp}}_{E}(\mathcal B) + \frac{c\,\sigma^2}{2^{128}} + \frac{1}{2^{128}}
```

for a small constant $`c`$, where $`\mathrm{Adv}^{\mathrm{sprp}}`$ measures how well $`\mathcal B`$ distinguishes $`E_K`$ and $`E_K^{-1}`$ from a random permutation and its inverse. Every symbol in such a statement is a promise: the model, the assumption, the resources and the bound. A reader's job is to check each of them, and to check that the proof establishes the inequality.

### Step 5 — Threat Model Introduction

**The adversary.**

> *Diagram:* An attacker who can send one chosen message and one forgery.

**Who:** an attacker who can upload a crafted message to a user's conversation, for example through a compromised client.

**Capabilities:** one chosen-plaintext encryption, by sending a message through the normal interface, and one forgery attempt. It never learns $`K`$.

**Computation:** a laptop. **Quantum resources:** none. **Time horizon:** immediate.

> **Predict.** In $`\mathbb F_{2^{128}}`$, addition is XOR. What is $`2L \oplus 6L`$, and why might that matter for the masks above?
>
> <details><summary>Show answer</summary>
>
> $`6L = 4L \oplus 2L`$, so $`2L \oplus 6L = 4L`$. A one-block tag uses the mask $`6L = 3 \cdot 2L`$, and a two-block message uses $`4L`$ for its final pad. Two different computations can therefore end up calling $`E_K`$ on the same input.
>
> </details>

### Step 6 — Attack Mechanism & Exploitation

**A one-query forgery, fourteen years later.**

> *Diagram:* A one-block forgery verifies, and its plaintext reveals the mask 2L.

In 2018, Akiko Inoue and Kazuhiko Minematsu found a forgery against OCB2. With Tetsu Iwata and Bertram Poettering they extended it to universal forgeries and plaintext recovery (CRYPTO 2019, Journal of Cryptology 2020).

**The attack.**

1. Ask for the encryption of $`M_1 = \mathrm{len}`$, the length block itself, and any $`M_2`$. Receive $`(C_1, C_2, T)`$. Then $`C_1 = E_K(\mathrm{len} \oplus 2L) \oplus 2L`$.
2. Submit the one-block ciphertext $`C'_1 = C_1 \oplus \mathrm{len}`$ with tag $`T' = M_2 \oplus C_2`$, under the same nonce.
3. Decryption computes $`\mathit{Pad}' = E_K(\mathrm{len} \oplus 2L) = C_1 \oplus 2L`$, so $`M'_1 = C'_1 \oplus \mathit{Pad}' = \mathrm{len} \oplus 2L`$.
4. The expected tag is $`E_K(M'_1 \oplus 6L) = E_K(\mathrm{len} \oplus 2L \oplus 6L) = E_K(\mathrm{len} \oplus 4L)`$, which is the $`\mathit{Pad}`$ of the first query, equal to $`M_2 \oplus C_2`$. The forgery verifies.
5. Its plaintext $`\mathrm{len} \oplus 2L`$ reveals $`2L`$, hence $`L`$, the secret mask for that nonce, which opens the way to further forgeries and to decryption.

The script replaces AES by a pseudorandom function, which the attack cannot tell apart, and checks both claims.

```python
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
```

Output:

```
forgery accepted: True
its plaintext reveals 2L: True
```

**Where the proof went wrong.** The proof modeled OCB2's block-cipher calls as calls to an ideal tweakable block cipher, built by Rogaway's XEX$`^*`$ construction, with distinct tweaks behaving like independent permutations. The XEX$`^*`$ theorem has a condition on which tweaks may be used with and without output masking. OCB2's final-block and tag computations violate it, which is exactly the collision of $`2L \oplus 6L`$ with $`4L`$ above. The central lemma was applied outside its hypotheses, and nobody noticed for fourteen years. OCB1 and OCB3 are not affected.

### Step 7 — Failure Mode Analysis

**What fails.**

> *Diagram:* Universal forgeries and decryption follow. The proof had a gap for 14 years.

- **Integrity.** Anyone who can obtain one chosen encryption can forge, and later universal forgeries follow.
- **Confidentiality.** The plaintext-recovery attack decrypts stored messages.
- **The standard.** ISO/IEC 19772:2020 removed OCB2, "following the deprecation of mechanism 1 (OCB 2.0)".
- **Trust in the argument.** The company's justification, a proof, was the part that failed. AES was never attacked.

### Step 8 — Mathematical Defense Foundation

**How to read a security reduction.**

> *Diagram:* Game hops, the difference lemma and the loss: how to check a proof.

#### 8.1 The shape of a reduction

A **security game** $`G`$ is a program that runs an adversary $`\mathcal A`$ and outputs $`1`$ when $`\mathcal A`$ wins. For a decision game with a hidden bit, the **advantage** is $`\mathrm{Adv}(\mathcal A) = |2\Pr[G^{\mathcal A} = 1] - 1|`$, and for a search or forgery game it is $`\Pr[G^{\mathcal A} = 1]`$.

A **reduction** from a problem $`P`$ to a scheme $`S`$ is a theorem of the form: for every $`\mathcal A`$ against $`S`$ running in time $`t`$ there is $`\mathcal B`$ against $`P`$ running in time $`t' \approx t`$ with

```math
\mathrm{Adv}_S(\mathcal A) \le L \cdot \mathrm{Adv}_P(\mathcal B) + \varepsilon.
```

The **loss** is $`L`$, together with the ratio $`t'/t`$, and $`\varepsilon`$ is a statistical term. The reduction is **tight** when $`L`$ and $`t'/t`$ are small constants. As a rule of thumb, if $`P`$ offers $`k`$ bits of security, the theorem guarantees only about $`k - \log_2 L`$ bits for $`S`$.

| Proof in this module | Loss |
|---|---|
| Regev encryption from decision LWE (Section 8.3) | 2, tight |
| Lamport from one-wayness (Lesson 11.3) | $`2\ell`$ |
| Merkle tree from one-time signatures (Lesson 11.3) | $`2^h`$ |
| ML-KEM in the quantum random oracle model (Section 8.4) | a square root and $`q^2`$ |

#### 8.2 Game hopping

A proof replaces the real game $`G_0`$ by a sequence $`G_1, G_2, \dots`$, each a small change of the previous one, until the adversary's chance of winning is obvious. Each hop is justified in one of three ways: the two games are identical, they differ only if a rare event happens, or telling them apart solves a hard problem.

**Lemma (difference lemma, Shoup 2004).** Let $`A`$, $`B`$, $`F`$ be events with $`A \wedge \neg F \iff B \wedge \neg F`$. Then $`|\Pr[A] - \Pr[B]| \le \Pr[F]`$.

*Proof.* $`\Pr[A] - \Pr[B] = \Pr[A \wedge F] + \Pr[A \wedge \neg F] - \Pr[B \wedge F] - \Pr[B \wedge \neg F] = \Pr[A \wedge F] - \Pr[B \wedge F]`$, and both terms lie in $`[0, \Pr[F]]`$. $`\square`$

The OCB2 proof contained a hop of the third kind, from real masks to an ideal tweakable cipher, whose justification did not hold for the tweaks used.

#### 8.3 A complete example: Regev encryption is IND-CPA

Recall Lesson 11.1. The public key is $`(A, b = As + e)`$ with $`A \in \mathbb Z_q^{m \times n}`$. To encrypt a bit $`\beta`$, pick $`r \in \{0,1\}^m`$ uniformly and output $`u = A^{\mathsf T}r`$, $`v = b^{\mathsf T}r + \beta \lfloor q/2 \rfloor`$.

**Theorem.** If $`m \ge (n+1)\log_2 q + 2\lambda`$, then for every adversary $`\mathcal A`$ there are adversaries $`\mathcal B_0, \mathcal B_1`$ against decision LWE, running in about the same time, with

```math
\Bigl|\Pr[\mathcal A \to 1 \mid \beta = 0] - \Pr[\mathcal A \to 1 \mid \beta = 1]\Bigr| \le \mathrm{Adv}^{\mathrm{LWE}}(\mathcal B_0) + \mathrm{Adv}^{\mathrm{LWE}}(\mathcal B_1) + 2^{-\lambda}.
```

*Proof.* Consider three games for each $`\beta`$.

- $`G_0^\beta`$: the real game.
- $`G_1^\beta`$: $`b`$ is replaced by a uniform vector. $`\mathcal B_\beta`$ receives a decision-LWE challenge $`(A, b)`$, runs $`G_0^\beta`$ with it and outputs what $`\mathcal A`$ outputs. If $`b = As + e`$ it simulates $`G_0^\beta`$, and if $`b`$ is uniform it simulates $`G_1^\beta`$. So the two games differ by at most $`\mathrm{Adv}^{\mathrm{LWE}}(\mathcal B_\beta)`$.
- $`G_2^\beta`$: $`(u, v)`$ is replaced by a uniform pair. In $`G_1^\beta`$ the matrix $`A' = (A \mid b)`$ is uniform, and the leftover hash lemma gives $`\Delta\bigl((A', A'^{\mathsf T}r), (A', U)\bigr) \le \tfrac12\sqrt{q^{n+1}/2^{m}} \le 2^{-\lambda-1}`$. Adding $`\beta\lfloor q/2\rfloor`$ to a uniform $`v`$ leaves it uniform, so $`G_2^0`$ and $`G_2^1`$ are the same game.

The chain $`G_0^0, G_1^0, G_2^0 = G_2^1, G_1^1, G_0^1`$ has four hops, and the triangle inequality adds their costs. $`\square`$

The proof is tight. It says nothing about side channels, about how $`r`$ is sampled in practice, or about chosen-ciphertext attacks, against which this scheme is in fact insecure.

#### 8.4 Tightness in practice: ML-KEM

ML-KEM turns the IND-CPA scheme K-PKE into an IND-CCA KEM with a Fujisaki–Okamoto transform. Let $`q_{\mathrm{RO}}`$ be the number of hash queries and $`\delta`$ the decryption failure rate from Lesson 11.2. The CRYSTALS-Kyber round-3 specification proves

```math
\text{ROM:}\quad \mathrm{Adv}^{\mathrm{cca}} \le 2\,\mathrm{Adv}^{\mathrm{mlwe}} + \mathrm{Adv}^{\mathrm{prf}} + 4q_{\mathrm{RO}}\,\delta,
```

```math
\text{QROM:}\quad \mathrm{Adv}^{\mathrm{cca}} \le 4q_{\mathrm{RO}}\sqrt{\mathrm{Adv}^{\mathrm{mlwe}}} + \mathrm{Adv}^{\mathrm{prf}} + 8q_{\mathrm{RO}}^2\,\delta.
```

In the random oracle model (ROM), hash functions are idealized as random functions that the adversary queries classically. In the quantum random oracle model (QROM), it may query them in superposition, which is the realistic model for a quantum attacker, and proofs must use tools such as the one-way-to-hiding lemma or Zhandry's compressed oracles instead of recording and rewinding.

With $`q_{\mathrm{RO}} = 2^{64}`$:

| Parameter set | $`\delta`$ | ROM term $`4q_{\mathrm{RO}}\delta`$ | QROM term $`8q_{\mathrm{RO}}^2\delta`$ |
|---|---|---|---|
| ML-KEM-512 | $`2^{-138.8}`$ | $`2^{-72.8}`$ | $`2^{-7.8}`$ |
| ML-KEM-768 | $`2^{-164.8}`$ | $`2^{-98.8}`$ | $`2^{-33.8}`$ |
| ML-KEM-1024 | $`2^{-174.8}`$ | $`2^{-108.8}`$ | $`2^{-43.8}`$ |

For the square-root term to stay below $`2^{-32}`$, we need $`4 \cdot 2^{64}\sqrt{\mathrm{Adv}^{\mathrm{mlwe}}} \le 2^{-32}`$, that is $`\mathrm{Adv}^{\mathrm{mlwe}} \le 2^{-196}`$. The QROM theorem is a statement about structure, not a usable concrete bound at these query counts.

> *Hands-on lab on the course page:* how tight is the bound?

#### 8.5 What a proof does not cover

| Gap | Example in this module |
|---|---|
| The assumption is false | SIKE's proof was fine. Its assumption fell in 2022 (Lesson 11.6). |
| The definition is too weak | IND-CPA said nothing about published CKKS decryptions (Lesson 11.2). |
| The hypotheses are violated in operation | XMSS assumes no index repeats (Lesson 11.3). |
| The construction differs from the analyzed one | Textbook McEliece instead of the KEM (Lesson 11.4). |
| The model idealizes a real function | ROM and QROM proofs treat SHA-3 as random. |
| The proof is wrong | OCB2, above. A gap in the original tight proof of SPHINCS+ was found and repaired by Hülsing and Kudinov (2022). |
| The bound is loose | The QROM row of the table above. |
| The implementation leaks | Timing and power side channels, faults and bugs (Module 12). |

**Machine-checked proofs** close the "proof is wrong" gap. In "Formally verifying Kyber, Episode V" (CRYPTO 2024), Almeida and coauthors proved the IND-CCA security and correctness of ML-KEM in the random oracle model in the EasyCrypt proof assistant, and connected the result to verified constant-time implementations in Jasmin. Other frameworks include CryptHOL for Isabelle and SSProve for Coq. Proof assistants such as Lean are increasingly used for the underlying mathematics.

#### 8.6 Why this matters for quantum resistance

A post-quantum scheme needs two things: an assumption believed hard for quantum computers, and a proof that remains valid against quantum adversaries. The second is not automatic. Classical proofs often record an adversary's hash queries or rewind it, which is impossible for an adversary that queries in superposition. QROM proofs repair this at the cost of looser bounds, as the table shows. Lattice, code and hash assumptions supply the first ingredient. Careful QROM proofs, ideally machine-checked, supply the second.

### Step 9 — Engineering Implementation & Standards

**Engineering and standards.**

> *Diagram:* GCM or OCB3 today. ML-KEM's proof is machine-checked.

**Status in December 2026.**

- **FIPS 203** specifies ML-KEM with implicit rejection: decapsulation re-encrypts and, on a mismatch, returns a pseudorandom key $`J(z \,\|\, c)`$ instead of an error. The proofs above assume this behavior, so implementations must not "optimize" it away.
- **SP 800-227** (September 2025) gives NIST's recommendations for KEMs, including the security notions to require and how to combine KEMs.
- **Authenticated encryption:** use GCM (SP 800-38D), OCB3 (RFC 7253) or ChaCha20-Poly1305 (RFC 8439). ISO/IEC 19772:2020 no longer contains OCB2.

**A checklist for reading a theorem before relying on it.**

1. What is the exact security notion, and does it match how the system is used?
2. What is the model: standard, ROM or QROM?
3. What is the assumption, and how well studied is it?
4. What are the loss and the statistical terms, evaluated at your own query and data limits?
5. Has the proof been independently checked, or machine-checked?
6. Does the implementation match the analyzed construction, including error handling?

### Step 10 — Interactive Case Study & Knowledge Check

**A vendor cites the QROM proof.**

> *Diagram:* A vendor cites a QROM proof for ML-KEM-512 at 2⁶⁴ hash queries.

A vendor of a hardware security module writes: "Our product uses ML-KEM-512, which has a proof of IND-CCA security in the quantum random oracle model. Even an attacker with $`2^{64}`$ hash queries has negligible advantage."

**Question.** Evaluate the QROM bound at $`q_{\mathrm{RO}} = 2^{64}`$. Does the result mean that ML-KEM-512 is insecure? What would you tell the vendor's customer?

<details><summary><strong>[Click to reveal answer]</strong></summary>

**The bound is nearly vacuous.** The failure term alone is $`8q_{\mathrm{RO}}^2\delta = 8 \cdot 2^{128} \cdot 2^{-138.8} = 2^{-7.8} \approx 0.0045`$, which is not negligible. The square-root term is worse. It stays below $`2^{-32}`$ only if $`\mathrm{Adv}^{\mathrm{mlwe}} \le 2^{-196}`$ for adversaries running about $`2^{64}`$ steps. As a rough heuristic, take ML-KEM-512's core-SVP estimate of about $`2^{118}`$ and assume that advantage grows linearly with running time. Then $`\mathrm{Adv}^{\mathrm{mlwe}} \approx 2^{64-118} = 2^{-54}`$ and $`4 \cdot 2^{64} \cdot 2^{-27} = 2^{39}`$, a bound larger than 1.

**It is not an attack.** A loose bound says that this proof technique guarantees little at these parameters. It does not exhibit an adversary. ML-KEM-512's security level rests on cryptanalysis of Module-LWE, on the tighter ROM bound, where the failure term is $`2^{-72.8}`$, and on the absence of known attacks that exploit superposition queries.

**Advice to the customer.**

1. Treat "has a QROM proof" as evidence of sound design, not as a concrete guarantee.
2. For long-lived keys or high assurance, prefer ML-KEM-768 or ML-KEM-1024, whose failure terms are $`2^{-33.8}`$ and $`2^{-43.8}`$ even in the QROM, and whose lattice margins are larger.
3. Ask the vendor how its implementation was validated: CMVP certification, constant-time testing, and whether implicit rejection is implemented exactly as in FIPS 203.

</details>

**What You Learned**

- [ ] A reduction bounds an adversary's advantage against a scheme by an advantage against a problem, with a loss. The loss, evaluated at real query counts, decides what the theorem guarantees.
- [ ] Game hopping proves such bounds step by step, and the difference lemma bounds a hop by the probability of a bad event.
- [ ] OCB2 shows that a published proof can be wrong for years. Machine-checked proofs, such as the EasyCrypt proof of ML-KEM, close that gap.
- [ ] A proof covers a definition, a model, an assumption and a construction. Implementations, misuse and false assumptions lie outside it.
