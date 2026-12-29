# The syllabus and the Reading Room. Writes docs/course.json, and links every lesson file that exists.
import json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
M=[]
def m(t,g,*L): M.append(dict(title=t,goal=g,lessons=[dict(title=a,objective=b) for a,b in L]))
m("Cryptography in Daily & AI Life","Separate the promises a system makes from the mathematics that keeps them.",
("Four promises in one payment","Distinguish confidentiality, integrity, authenticity and non-repudiation, and show that encryption alone supplies only the first."),
("Who can read an AI agent's traffic","Map what each network observer learns from a TLS 1.3 connection, today and after the recording is decrypted by a quantum computer."),
("Three adversaries, one claims assistant","Specify classical, AI-automated and quantum adversaries by capability, access and time horizon, and match each to a defense."),
("The hard problems under every lock","Explain which computational assumptions modern systems rest on, and why period finding removes some of them but not others."))
m("Symmetric Ciphers, Hashes & Integrity","Build secure channels and integrity checks from shared secrets.",
("Entropy: where keys really come from","Compute min-entropy for a key source and diagnose a generator whose output is long but predictable."),
("Block cipher modes: AES-GCM and ChaCha20-Poly1305","Trace an authenticated encryption call and demonstrate the damage caused by a single repeated nonce."),
("What a hash function can prove","Relate preimage, second-preimage and collision resistance to the birthday bound and to concrete uses of SHA-2 and SHA-3."),
("Message authentication codes and forged tags","Construct HMAC and polynomial MACs, bound the forgery probability and explain length-extension attacks."),
("Hash commitments: sealing a value before revealing it","Prove hiding and binding for a salted hash commitment and state the assumption each property uses."),
("Grover against symmetric keys","Derive the quadratic speedup for key search and justify the choice of AES-256 under realistic depth limits."))
m("Public-Key Cryptography Foundations","Obtain shared secrets and signatures without a prior shared key.",
("Trapdoor functions: easy one way, secret the other","Define one-way and trapdoor permutations formally and separate the existence question from the engineering use."),
("The discrete logarithm problem","Solve small instances with baby-step giant-step and index calculus, and compare the two cost curves."),
("Diffie-Hellman: agreeing in public","Derive a shared secret from public values and distinguish the DLP, CDH and DDH assumptions."),
("Elliptic curves: a group worth attacking slowly","Carry out point addition over a small field and explain why generic attacks set the 256-bit key size."),
("RSA mechanics and its padding failures","Implement textbook RSA, break it without padding, and state what OAEP and PSS add."))
m("Secure Web Connections & PKI","Follow trust from a root certificate to a protected byte on the wire.",
("The TLS 1.3 handshake, message by message","Reconstruct the one-round-trip handshake and its HKDF key schedule from the transcript."),
("Reading an X.509 certificate chain","Validate a chain by hand, covering signatures, names, validity dates, key usage and basic constraints."),
("Certificate authorities and how they fail","Analyze domain validation, mis-issuance and revocation, and explain why certificate lifetimes are shrinking."),
("Hybrid key exchange with X25519MLKEM768","Calculate the key shares and combined secret of RFC 10024 and argue why one unbroken component suffices."),
("Certificate Transparency and Merkle proofs","Verify inclusion and consistency proofs in a public log and state what a log can and cannot prevent."),
("Zero-trust transport between services","Design mutual TLS with workload identities and place a policy decision at every service boundary."),
("What the HTTPS padlock does and does not promise","Classify attacks into those HTTPS stops, those it only hinders and those it never addresses."))
m("Authentication, Identity & Sessions","Prove who is acting, and keep that proof from being stolen or replayed.",
("OAuth 2.1: delegating access without sharing passwords","Trace the authorization code flow with PKCE, as the OAuth 2.1 Internet-Draft requires it, and identify which step defeats code interception."),
("OpenID Connect: from access to identity","Validate an ID token's signature, issuer, audience and nonce, and explain the failure if each check is skipped."),
("Passkeys and WebAuthn ceremonies","Follow registration and login challenges and show why origin binding defeats a phishing proxy."),
("FIDO2 hardware keys and attestation","Evaluate what a tamper-resistant authenticator proves, and the privacy cost of attesting to it."),
("Post-quantum authentication tokens","Estimate the size and latency cost of signing tokens with ML-DSA and plan a dual-algorithm transition."))
m("Software, Supply Chain & Memory Safety","Establish that running code is the code its authors meant to ship.",
("Code signing and the update channel","Design a signing hierarchy with offline roots, key rotation and rollback protection."),
("SLSA: provenance for a build","Map a build pipeline to SLSA build levels and list the attacks that each level excludes."),
("Software bills of materials that answer questions","Generate an SBOM and use it to determine exposure to a newly disclosed library flaw."),
("Differential fuzzing of cryptographic libraries","Build a harness that compares two implementations and triage a disagreement between them."),
("Reproducible builds and independent verification","Remove sources of non-determinism from a build and compare independently produced digests."),
("Cryptographic agility without downgrade attacks","Design algorithm negotiation that permits replacement yet gives an attacker no weaker option."))
m("Financial, Blockchain & Ledger Security","Protect value where signatures are the only proof of ownership.",
("Signatures inside consensus protocols","Explain how proof-of-stake votes use aggregate signatures and what a forged quorum would allow."),
("Why ECDSA ledgers are exposed to quantum attack","Classify addresses by public-key exposure and separate at-rest attacks from attacks during confirmation."),
("Quantum-resistant transaction schemes","Compare hash-based and lattice signatures by block-space cost, verification time and migration path."),
("Wallet keys, seeds and nonce failures","Recover an ECDSA key from a repeated nonce in a toy group and specify deterministic nonce generation."),
("Integrity of a distributed ledger","Relate hash chaining, Merkle roots and finality, and state exactly what immutability means."))
m("Critical Infrastructure & Cyber-Physical Recovery","Keep physical processes safe when their digital controls are attacked.",
("ICS and SCADA: when a packet moves a valve","Model a control network in zones and conduits and locate commands that lack authentication."),
("GNSS and timing: attacks on the clock","Explain how spoofed time disrupts certificates and grid control, and design holdover and cross-checks."),
("Authenticating commands on the power grid","Select authentication for substation messages under millisecond deadlines and constrained devices."),
("Water treatment: detecting unsafe set-points","Combine authenticated commands with physical safety limits that hold even if the keys are stolen."),
("Transport networks and signaling trust","Trace a movement authority through a rail or road signaling system and define its fail-safe state."),
("Incident recovery when keys are suspect","Sequence containment, trust re-establishment and key ceremony so that recovery does not rely on compromised roots."),
("Resilience engineering over 30-year lifetimes","Plan algorithm replacement for field devices that outlive the cryptography they shipped with."))
m("AI Security & Autonomous Trust Boundaries","Constrain systems that take instructions and data through the same channel.",
("Prompt injection and the confused deputy","Model indirect injection as a confused-deputy problem and design privilege separation that contains it."),
("RAG poisoning: corrupting what a model retrieves","Measure how a few planted passages change answers, and add provenance and retrieval controls."),
("Cryptographic provenance for AI agents","Bind an agent's identity, delegated authority and actions with signed, scoped, expiring credentials."),
("Verifiable inference","Compare zero-knowledge proofs, trusted hardware and re-execution as evidence that a stated model produced an output."),
("Model extraction through an API","Estimate what query access reveals about a model and evaluate rate limits, output limits and watermarking."),
("Adversarial examples and robustness limits","Derive a gradient-based perturbation for a linear model and interpret a certified robustness radius."),
("Red-teaming and defending an autonomous agent","Run a scoped exercise in a sandboxed agent and convert each finding into a testable control."))
m("Quantum Computing & Cryptanalytic Threat Models","Judge quantum claims by their circuits, assumptions and dates.",
("Qubits, superposition and measurement","Represent one- and two-qubit states as vectors and compute measurement probabilities, including entangled pairs."),
("Quantum gates and circuits","Compose unitary gates, build a Toffoli-based adder and explain why T gates dominate fault-tolerant cost."),
("Shor's algorithm: factoring and discrete logarithms","Reduce both problems to a hidden subgroup and recover the period with the quantum Fourier transform."),
("Grover's algorithm as a rotation","Prove the square-root query count geometrically and show why the search parallelizes badly."),
("QRAM: the assumption hiding in the speedup","Identify which published attacks require quantum-accessible memory and re-cost them without it."),
("Circuit depth, error correction and physical qubits","Convert logical qubits and Toffoli counts to physical qubits and run time under a stated error rate."),
("Harvest now, decrypt later","Rank data sets by secrecy lifetime and capture likelihood to decide which key exchanges move first."),
("Reading quantum timeline estimates","Compare published resource estimates and expert surveys by assumption, and report a range in place of a date."),
("Deciding when to migrate","Apply Mosca's inequality with uncertain inputs and defend a start date to a skeptical budget holder."))
m("Mathematical Foundations of Post-Quantum Cryptography","Understand the assumptions well enough to criticize them.",
("Lattices and Learning With Errors","Define LWE, Ring-LWE and Module-LWE, encrypt a bit by hand and explain why small errors defeat linear algebra."),
("Error distributions, rounding and noise flooding","Bound decryption failure and use the smudging lemma to hide secret-dependent noise."),
("Hash-based signatures from Lamport to SPHINCS+","Build one-time, Merkle, XMSS and stateless signatures in sequence and reduce each to hash properties."),
("Code-based cryptography: McEliece and Niederreiter","Express decryption as syndrome decoding and compare Goppa-code keys with the quasi-cyclic HQC design."),
("Multivariate polynomial cryptography","Describe the MQ problem and oil-and-vinegar signatures, and study how the Rainbow scheme was broken."),
("Isogenies: from the SIDH break to its successors","Explain how torsion-point data enabled the 2022 attack on SIKE, and why CSIDH and SQIsign differ."),
("Reading a security reduction","Follow a game-based proof, compute its tightness loss and state what it does not guarantee."))
m("NIST PQC Standards & Implementation Engineering","Turn the standards into code that does not leak.",
("ML-KEM: key encapsulation from FIPS 203","Implement key generation, encapsulation and decapsulation, including implicit rejection, and check them against test vectors."),
("ML-DSA: lattice signatures from FIPS 204","Explain Fiat-Shamir with aborts and why rejection sampling keeps the secret key out of the signature."),
("SLH-DSA: stateless hash signatures from FIPS 205","Trace a signature through FORS, WOTS+ and the hypertree, and choose between the small and fast parameter sets."),
("FN-DSA: compact signatures from FALCON","Explain NTRU lattices and Gaussian sampling, and assess the floating-point risk in the still-unpublished FIPS 206."),
("Side channels and masking","Locate leakage in decapsulation, then evaluate masking and shuffling with a statistical leakage test."),
("Constant-time patterns that survive the compiler","Rewrite secret-dependent branches, divisions and lookups, and verify the resulting binary."))
m("Enterprise PQC Migration & Automated Discovery","Move an organization, not only an algorithm.",
("Building a cryptographic bill of materials","Record algorithms, keys, protocols and owners in a CBOM that supports a migration decision."),
("Scanning code for RSA and ECC dependencies","Combine static analysis, binary inspection and network observation, and measure what each one misses."),
("Hybrid deployments in production","Roll out hybrid key exchange with telemetry, fallbacks and tests for middleboxes that drop large messages."),
("A PQC service architecture","Centralize keys and policy behind a cryptographic service without creating a single point of failure."),
("Migration risk assessment","Score systems by exposure, data lifetime and replacement difficulty, and sequence the work."),
("Organizational readiness and governance","Assign ownership, supplier clauses and milestones aligned with the 2030 and 2035 dates in NIST IR 8547."))
n=[4,6,5,7,5,6,5,7,7,9,7,6,6]
assert [len(x['lessons']) for x in M]==n and sum(n)==80 and len(M)==13
assert len({l['title'] for x in M for l in x['lessons']})==80
for i in range(1,5): M[0]['lessons'][i-1]['file']=f"lessons/m01-l0{i}.md"
M[10]['lessons'][0]['file']="lessons/m11-l01.md"
B=[]
def t(name,sub,*bs): B.append(dict(track=name,sub=sub,books=[dict(title=a,by=b,edition=c,why=d,pair=e.split()) for a,b,c,d,e in bs]))
t("Start Here","Foundational classics",
("The Code Book","Simon Singh","1st edition, 1999","It gives you the historical logic by which each cipher was broken and replaced. You will be able to explain, without equations, why secrecy moved from hidden methods to hard mathematical problems.","1.1 1.4 2.2"),
("Cryptography: A Very Short Introduction","Fred Piper and Sean Murphy (1st); Sean Murphy and Rachel Player (2nd)","2nd edition, 2025; 1st edition, 2002","It supplies precise vocabulary for keys, algorithms and protocols in a single weekend. Choose the second edition, which is the current text, and you will be ready for the notation used in Module 2.","1.1 1.2 3.1"),
("The Codebreakers","David Kahn","Revised edition, 1996","It provides the most complete narrative of codebreaking before public-key cryptography dominated the field. You will learn to recognize the operational mistakes that defeat sound ciphers, a pattern that still recurs.","1.3 2.1"))
t("For Developers","Applied engineering",
("Real-World Cryptography","David Wong","1st edition, 2021","It teaches you to choose and combine modern primitives as they are used in deployed protocols. You will be able to read a TLS or secure-messaging design and name the purpose of every component.","2.2 3.3 4.1 5.3"),
("Serious Cryptography","Jean-Philippe Aumasson","2nd edition, 2024","It explains how ciphers, hashes and public-key schemes work internally and how each one fails. You will gain the judgment to reject weak constructions during a code review.","2.1 2.3 2.4 3.5 10.4"),
("Cryptography Engineering","Niels Ferguson, Bruce Schneier and Tadayoshi Kohno","1st edition, 2010","It trains you to treat a cryptographic system as an engineering whole, including randomness, key storage and failure handling. Its algorithm recommendations are dated, so pair its design discipline with the current NIST standards.","2.1 6.6 12.6"),
("Bulletproof TLS and PKI","Ivan Ristić","2nd edition, 2022","It gives you operational command of TLS configuration, certificates and the history of attacks on both. You will be able to audit a server and justify each setting you change.","4.1 4.2 4.3 4.5 13.3"))
t("Mathematical Depth","Number theory and algebra",
("An Introduction to Mathematical Cryptography","Jeffrey Hoffstein, Jill Pipher and Joseph H. Silverman","2nd edition, 2014","It develops discrete logarithms, factoring, elliptic curves and lattices with proofs at advanced undergraduate level. Its lattice chapters, by the inventors of NTRU, are the gentlest rigorous route into Module 11.","3.2 3.4 3.5 11.1"),
("Mathematics of Public Key Cryptography","Steven D. Galbraith","1st edition, 2012","It gives graduate-level command of the algorithms and proofs behind curve, lattice and isogeny computations. You will be able to read research papers on the discrete logarithm problem and lattice reduction directly.","3.2 3.4 11.1 11.6 11.7"),
("A Course in Number Theory and Cryptography","Neal Koblitz","2nd edition, 1994","It connects elementary number theory to cryptographic complexity through short, demanding exercises. You will master the arithmetic of finite fields and elliptic curves that later attacks take for granted.","3.2 3.4 3.5 10.3"))
t("PQC Specialist","Post-quantum cryptography",
("Post-Quantum Cryptography","Daniel J. Bernstein, Johannes Buchmann and Erik Dahmen (editors)","1st edition, 2009","It surveys the hash, code, lattice and multivariate families in chapters by their leading researchers. You will understand the design reasons that preceded the NIST process, although its parameters are out of date.","11.1 11.3 11.4 11.5"),
("A Decade of Lattice Cryptography","Chris Peikert","Survey monograph, 2016","It gives you the definitions, worst-case reductions and core constructions of SIS and LWE in one notation. You will be able to state precisely what a lattice security proof assumes and delivers.","11.1 11.2 11.7 12.1"),
("Quantum Computation and Quantum Information","Michael A. Nielsen and Isaac L. Chuang","10th anniversary edition, 2010","It is the standard reference for circuits, the quantum Fourier transform, search and error correction. You will be able to derive Shor's and Grover's algorithms from the postulates of quantum mechanics.","10.1 10.2 10.3 10.4 10.6"),
("Introduction to Quantum Computing","Ray LaPierre","2nd edition, 2026; 1st edition, 2021","It builds the main algorithms and the physics of real devices from undergraduate mathematics. You will gain enough hardware insight to question a headline that quotes only a qubit count.","10.1 10.2 10.3 10.8"),
("FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard","NIST","Reference specification, final, August 2024","It defines ML-KEM completely, with pseudocode, parameters and mandatory input checks. You will master the difference between an academic scheme and a conforming implementation.","4.4 11.1 12.1"),
("FIPS 204: Module-Lattice-Based Digital Signature Standard","NIST","Reference specification, final, August 2024","It defines ML-DSA, including hedged signing and context strings. You will be able to select a parameter set and explain every byte of a signature.","5.5 12.2 12.5"),
("FIPS 205: Stateless Hash-Based Digital Signature Standard","NIST","Reference specification, final, August 2024","It defines SLH-DSA, whose security rests only on properties of hash functions. You will be able to weigh its large signatures against its conservative assumption.","1.4 11.3 12.3"),
("FIPS 206: FN-DSA (derived from FALCON)","NIST","Reference specification, in development; no public draft as of December 2026","It will define compact NTRU-lattice signatures for settings where ML-DSA is too large. Until a draft appears, study the round 3 FALCON specification and treat all code as experimental.","12.4"))
t("AI & Systems Security","Systems, attacks and machine learning",
("Security Engineering","Ross Anderson","3rd edition, 2020","It teaches you to analyze whole systems, including incentives, usability and physical protection. You will learn to predict failures that no cryptographic proof covers.","1.3 7.4 8.1 8.7"),
("The Tangled Web","Michal Zalewski","1st edition, 2011","It explains the browser security model through the historical accidents that shaped it. You will understand origin isolation well enough to see what HTTPS leaves unprotected.","4.7 5.1 5.3"),
("Hacking: The Art of Exploitation","Jon Erickson","2nd edition, 2008","It shows how memory corruption turns a programming error into control of a process. You will be able to explain why memory safety matters even when the cryptography is correct.","6.4 12.6"),
("Adversarial Machine Learning: A Taxonomy (NIST AI 100-2)","NIST","Report, 2025 edition","It standardizes the terms for evasion, poisoning, privacy and misuse attacks. You will be able to write an AI threat model that other teams interpret the same way.","1.3 9.2 9.6"),
("OWASP Top 10 for LLM Applications","OWASP GenAI Security Project","2026 edition","It ranks the common failures of deployed language-model systems, with prompt injection first. You will be able to turn each entry into a review question for your own agent.","1.3 9.1 9.2 9.7"),
("Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection","Kai Greshake and co-authors","Paper, 2023","It established indirect prompt injection as an attack on applications, not only on models. You will learn to treat every retrieved document as potentially hostile input.","1.3 9.1"),
("Stealing Machine Learning Models via Prediction APIs","Florian Tramèr and co-authors","Paper, USENIX Security 2016","It shows that ordinary query access can reconstruct simple models with few requests. You will be able to reason about extraction as equation solving, which makes its limits clear.","9.5"),
("Explaining and Harnessing Adversarial Examples","Ian Goodfellow, Jonathon Shlens and Christian Szegedy","Paper, ICLR 2015","It explains adversarial examples through the linear behavior of models in high dimension. You will be able to derive the fast gradient sign method in a few lines.","9.6"))
import re
for x in B:
  for b in x['books']:
    s=re.findall(r'[.!?](?=\s+[A-Z]|$)',b['why']); assert len(s)==2,(b['title'],len(s))
    for p in b['pair']:
      a,c=map(int,p.split('.')); assert 1<=c<=n[a-1],p
SH=['The Code Book', 'A Very Short Introduction', 'The Codebreakers', 'Real-World Cryptography', 'Serious Cryptography', 'Cryptography Engineering', 'Bulletproof TLS and PKI', 'Mathematical Cryptography', 'Public Key Cryptography', 'Number Theory', 'Post-Quantum Cryptography', 'A Decade of Lattices', 'Quantum Computation', 'Intro to Quantum', 'FIPS 203', 'FIPS 204', 'FIPS 205', 'FIPS 206', 'Security Engineering', 'The Tangled Web', 'Art of Exploitation', 'NIST AI 100-2', 'OWASP LLM Top 10', 'Prompt Injection', 'Stealing Models', 'Adversarial Examples']
flat=[b for x in B for b in x['books']]; assert len(flat)==len(SH)==26
for b,z in zip(flat,SH): b['short']=z
ST=[dict(title="Foundations",modules=[1,2,3],gain="Promises, primitives and the public-key ideas that quantum computers threaten."),
    dict(title="Systems in the field",modules=[4,5,6,7,8],gain="Where cryptography is deployed, from web connections to power grids."),
    dict(title="New adversaries",modules=[9,10],gain="AI systems as targets and tools, and quantum computers as a threat with a cost."),
    dict(title="Post-quantum depth",modules=[11,12,13],gain="The mathematics, the standards and the migration.")]
assert [m for t in ST for m in t['modules']]==list(range(1,14))
URL=[("https://www.penguinrandomhouse.com/books/168002",""),("https://india.oup.com/product/cryptography-9780192882233",""),("https://www.simonandschuster.com/books/The-Codebreakers/David-Kahn/9781439103555",""),
("https://www.manning.com/books/real-world-cryptography",""),("https://nostarch.com/serious-cryptography-2nd-edition",""),("https://www.schneier.com/books/cryptography-engineering",'Author page'),("https://www.feistyduck.com/books/bulletproof-tls-and-pki/",""),
("https://www.math.brown.edu/johsilve/MathCryptoHome.html","Author page"),("https://math.auckland.ac.nz/~sgal018/crypto-book/crypto-book.html","Author page"),("https://link.springer.com/book/9780387942933",""),
("https://link.springer.com/10.1007/978-3-540-88702-7",""),("https://eprint.iacr.org/2015/939.pdf","Read the PDF"),("https://www.cambridge.org/9781107002173",""),("https://link.springer.com/978-3-031-90730-2",""),
("https://csrc.nist.gov/pubs/fips/203/final","Read the standard"),("https://csrc.nist.gov/pubs/fips/204/final","Read the standard"),("https://csrc.nist.gov/pubs/fips/205/final","Read the standard"),("https://csrc.nist.gov/projects/post-quantum-cryptography/pqc-standards","NIST status page"),
("https://www.cl.cam.ac.uk/~rja14/book.html","Author page"),("https://www.nostarch.com/tangledweb",""),("https://www.nostarch.com/hacking2.htm",""),("https://csrc.nist.gov/pubs/ai/100/2/e2025/final","Read the report"),("https://genai.owasp.org/2026/08/03/owasp-genai-llm-top-10-2026","Read the list"),
("https://arxiv.org/abs/2302.12173","Read the paper"),("https://www.usenix.org/conference/usenixsecurity16/technical-sessions/presentation/tramer","Read the paper"),("https://arxiv.org/abs/1412.6572","Read the paper")]
assert len(URL)==26
for b,(u,a) in zip(flat,URL):
  b['url']=u
  if a: b['act']=a
FIRST=[["The Code Book","For the story"],["Real-World Cryptography","For building systems"],["Mathematical Cryptography","For the mathematics"]]
PATHS=[dict(goal="New to cryptography",why="Ideas first, machinery later. Read beside Modules 1 to 4.",order=["The Code Book","Cryptography: A Very Short Introduction","Real-World Cryptography"]),
dict(goal="Building or running systems",why="Correct use first, then the ways systems fail. Read beside Modules 4 to 9 and 13.",order=["Real-World Cryptography","Bulletproof TLS and PKI","Security Engineering","FIPS 203 and FIPS 204, as references"]),
dict(goal="Coming from pure mathematics",why="Algebra you already know becomes a source of hard problems. Read beside Modules 3, 11 and 12.",order=["An Introduction to Mathematical Cryptography","A Decade of Lattice Cryptography","Mathematics of Public Key Cryptography","FIPS 203, then FIPS 204"])]
for i,x in enumerate(M,1):
  for j,l in enumerate(x['lessons'],1):
    f=f'lessons/m{i:02}-l{j:02}.md'; l.pop('file',None)
    if os.path.exists('docs/'+f): l['file']=f
json.dump(dict(stages=ST,title="Post-Quantum Cryptography & AI-Era Cybersecurity: From Fundamentals to Research Depth",updated="29 December 2026",modules=M,reading=B,first=FIRST,paths=PATHS),open('docs/course.json','w',encoding='utf8',newline='\n'),ensure_ascii=False,indent=1)
print(len(flat),'books,',sum('file' in l for x in M for l in x['lessons']),'full lessons')
