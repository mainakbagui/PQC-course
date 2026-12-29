# Scenes for Lessons 11.2 to 11.7, in the same format as scenes1.py. Running this file writes each scene into its lesson.
from scenes1 import st, inject
S={}
S['m11-l02']=dict(min=70,level="Advanced",hud=[["lock","Patient records"],["eye","Released value"],["key","Broker learns"]],
nodes={"hA":["Hospital A","hospital",95,165,{"k":.85}],"hB":["Hospital B","hospital",165,400,{"k":.85}],"cloud":["Analytics cloud","server",355,270],
"kh":["Decryption service","hsm",530,165],"dash":["Public dashboard","board",875,175],"adv":["Data broker","hood",700,408,{"k":1.1,"in":[5,6,7,10]}],
"bell":["Flooding noise","bell",880,405,{"k":.8,"in":[8,9]}]},
edges=[["hA","cloud"],["hB","cloud"],["cloud","kh"],["kh","dash"],["adv","dash"],["adv","cloud"]],
steps=[
st("Pool","Three hospitals send encrypted lab values to an analytics cloud.",["Encrypted","–","Nothing"],"enc enc off off off off",[[0,"enc"],[1,"enc"]],{"hA":"on","hB":"on"},{"hA":"HbA1c, encrypted"}),
st("State","Only the decryption service holds the secret key s. The cloud sees ciphertexts.",["Encrypted","–","Nothing"],"off off off off off off",None,{"kh":"on"},{"kh":"I alone hold s","cloud":"ciphertexts only"}),
st("Decrypt","Decryption yields the statistic plus an error ε that depends on s.",["Encrypted","m + ε","Nothing"],"enc enc enc plain off off",[[2,"enc"],[3,"res"]],{"kh":"on","dash":"on"},{"kh":"c₀ + c₁s = m + ε"}),
st("Boundary","Ciphertexts are protected by Ring-LWE. The published number crosses the boundary unprotected.",["Encrypted","!m + ε","Nothing"],"enc enc enc bad off off",[[3,"res"]],{"kh":"bad"},{"kh":"ε depends on s","dash":"15 digits"}),
st("Broker","A data broker submits analyses and reads every published result.",["Encrypted","!m + ε","c₀, c₁ and m + ε"],"off off enc plain plain plain",[[5,"msg"],[4,"res",1]],{"adv":"bad"},{"adv":"one release will do"}),
st("Solve","One equation, c₁s = m′ − c₀, gives the secret key.",["!Exposed","!m + ε","!Secret key s"],"off off off off bad bad",[[4,"key",1]],{"adv":"bad"},{"adv":"s = c₁⁻¹(m′ − c₀)"}),
st("Exposed","Every record encrypted under the key can now be read.",["!Exposed","!m + ε","!Every record"],"bad bad off off off bad",[[5,"enc",1]],{"hA":"bad","hB":"bad","adv":"bad"},{"adv":"every record","hA":"all patients"}),
st("Smudge","Fresh noise, sized from a worst-case bound, is added before release.",["Encrypted","+m + ε + E","Nothing"],"enc enc enc pq off off",[[2,"enc"],[3,"noise"],[3,"res"]],{"kh":"safe","bell":"on"},{"kh":"m + ε + E"}),
st("Budget","The service counts every decryption and stops at a fixed budget.",["Encrypted","+Smudged","+Nothing useful"],"enc enc enc pq off off",[[3,"res"]],{"kh":"safe","dash":"safe"},{"kh":"τ = 1,024 releases"}),
st("Check","Narrow uniform noise and unlimited requests: the edges of the noise give it away.",["!At risk","!Edges show","!m + ε"],"off off enc bad plain plain",[[5,"msg"],[4,"res",1]],{"adv":"bad","kh":"bad"},{"adv":"max − R = m + ε"})])
S['m11-l03']=dict(min=75,level="Advanced",hud=[["key","Next index"],["pen","Who can sign"],["alert","Reused indices"]],
nodes={"hsm":["Signing module","hsm",105,170],"dish":["Ground station","dish",390,255],"sat":["Satellite","sat",680,160,{"k":1.1}],
"adv":["Listening post","hood",560,408,{"k":1.1,"in":[5,6,7,10]}],"disc":["Snapshot","disc",205,405,{"in":[6,10]}],"tree":["Merkle tree","tree",880,330,{"k":.95,"in":[8,9,10]}]},
edges=[["hsm","dish"],["dish","sat"],["dish","adv"],["adv","sat"],["disc","hsm"],["tree","sat"]],
steps=[
st("Command","A signed telecommand travels from the mission center to a satellite.",["51,440","Operator only","0"],"plain plain off off off off",[[0,"sig"],[1,"sig"],[1,"msg"]],{"hsm":"on"},{"hsm":"raise orbit 2 km"}),
st("State","The module holds 2²⁰ one-time keys and the next index. The satellite holds the root.",["51,440","Operator only","0"],"off off off off off off",None,{"hsm":"on","sat":"on"},{"hsm":"2²⁰ one-time keys","sat":"root in ROM"}),
st("Sign","Each signature reveals 67 chain values and 20 hashes of a path to the root.",["51,440","Operator only","0"],"plain plain off off off off",[[0,"sig"],[1,"sig"]],{"hsm":"on","sat":"on"},{"hsm":"67 chains, 20 nodes","sat":"climb to the root"}),
st("Trust","The uplink is public. Security requires that no index is ever used twice.",["51,440","Operator only","0"],"plain plain off off off off",[[1,"sig"]],{"dish":"on"},{"dish":"anyone can listen","sat":"index used once?"}),
st("Listener","A listening post records every command and its signature.",["51,440","Operator only","0"],"plain plain plain off off off",[[2,"sig"]],{"adv":"bad"},{"adv":"record everything"}),
st("Restore","A restored snapshot sets the index back. 240 indices are used again.",["!51,200 again","Operator only","!240"],"plain plain plain off bad off",[[4,"key"],[0,"sig"],[2,"sig"]],{"disc":"bad","hsm":"bad"},{"hsm":"next index 51,200"}),
st("Forgery","Two signatures per index let the forger sign a new command.",["!51,200 again","!Listening post","!240"],"off off off bad off off",[[3,"sig"],[3,"bad"]],{"adv":"bad","sat":"bad"},{"sat":"signature valid","adv":"fire thrusters"}),
st("Chains","Hash chains, a checksum and a Merkle tree, each with its own proof.",["51,440","Operator only","0"],"off off off off off pq",[[5,"hash"]],{"tree":"on","sat":"on"},{"tree":"root = public key"}),
st("Stateful","Write the index before signing, never restore it, or remove the state with SLH-DSA.",["+Written ahead","+Operator only","+0"],"pq pq off off off pq",[[0,"sig"],[1,"sig"],[5,"hash"]],{"hsm":"safe","sat":"safe"},{"hsm":"write index first","sat":"index must grow"}),
st("Check","A nightly backup of the signing state. What happens after a restore?",["!Rolled back","!At risk","!Up to 500"],"plain plain plain off bad off",[[4,"key"]],{"disc":"bad","hsm":"bad"},{"disc":"nightly tape"})])
S['m11-l04']=dict(min=75,level="Advanced",hud=[["lock","Cable block"],["stack","Interceptor holds"],["eye","Interceptor reads"]],
nodes={"emb":["Embassy","ministry",100,175,{"k":.9}],"sat":["Relay satellite","sat",470,160],"fo":["Foreign ministry","ministry",880,180,{"k":.9}],
"adv":["Interceptor","hood",600,408,{"k":1.1,"in":[5,6,7,10]}],"code":["Goppa code","code",870,405,{"k":.9,"in":[8,9,10]}],"dice":["Fresh error","dice",250,405,{"k":.9,"in":[9]}]},
edges=[["emb","sat"],["sat","fo"],["sat","adv"],["code","fo"],["dice","emb"]],
steps=[
st("Cable","A 340-byte block of a cable leaves the embassy as a McEliece ciphertext.",["Encrypted","–","–"],"enc enc off off off",[[0,"enc"],[1,"enc"]],{"emb":"on"},{"emb":"block 17 of 40"}),
st("Keys","The embassy holds a 261 KB public matrix. Only the ministry can decode.",["Encrypted","–","–"],"off off off off off",None,{"emb":"on","fo":"on"},{"emb":"public G′, 261 KB","fo":"secret decoder"}),
st("Encrypt","64 random bit flips hide the codeword. The ministry corrects them.",["Encrypted","–","–"],"enc enc off off off",[[0,"enc"],[1,"enc"]],{"fo":"on"},{"emb":"c = mG′ + e","fo":"corrects 64 errors"}),
st("Resend","The scheme is only one-way, and a lost packet triggers a fresh encryption of the same block.",["One-way only","–","–"],"enc enc off off off",[[0,"enc"],[0,"enc"]],{"emb":"on"},{"emb":"timeout: resend"}),
st("Interceptor","A dish in the satellite's footprint records both transmissions.",["One-way only","Two copies","Nothing yet"],"enc enc enc off off",[[2,"enc"],[2,"enc"]],{"adv":"bad"},{"adv":"both copies kept"}),
st("Berson","The sum of the two ciphertexts marks almost every error position.",["!Broken","Two copies","!Block 17"],"enc enc bad off off",[[2,"err"]],{"adv":"bad"},{"adv":"c + c′ = e + e′"}),
st("Exposed","Every resent block is readable within seconds.",["!Broken","Every resend","!All resent blocks"],"enc enc bad off off",[[2,"msg"]],{"adv":"bad","fo":"bad"},{"adv":"cable text","fo":"no alarm"}),
st("Codes","Decoding a random code is hard. The secret Goppa code is the trapdoor.",["Encrypted","Two copies","Nothing"],"off off off pq off",[[3,"bits"]],{"code":"on","fo":"on"},{"fo":"syndrome He"}),
st("KEM","The KEM hashes a fresh random error into the key. An AEAD carries the cable.",["+KEM and AEAD","Useless copies","+Nothing"],"pq pq pq pq pq",[[4,"err"],[0,"pq"],[1,"pq"]],{"emb":"safe","fo":"safe"},{"dice":"new e every time","fo":"key = H(e, C)"}),
st("Check","A counter now makes every transmission differ. Is that enough?",["!Still broken","Two copies","!Block 17"],"enc enc bad off off",[[0,"enc"],[2,"enc"]],{"adv":"bad"},{"adv":"c + c′ + δG′"})])
S['m11-l05']=dict(min=70,level="Advanced",hud=[["pen","Who can sign"],["sum","Equations to solve"],["coin","Forged passes"]],
nodes={"office":["Ticket office","kiosk",100,170],"rider":["Rider","passenger",330,260],"gate":["Offline gate","gate",600,170],"srv":["Fare server","server",880,265],
"adv":["Ticket forger","laptop",480,408,{"in":[5,6,7,10]}],"mat":["Oil subspace","matrix",740,408,{"k":.9,"in":[8,9,10]}]},
edges=[["office","rider"],["rider","gate"],["gate","srv"],["adv","rider"],["adv","gate"],["mat","gate"]],
steps=[
st("Pass","The ticket office signs a monthly pass. The signature fits in a small QR code.",["Ticket office","64 in 96 unknowns","0"],"plain plain off off off off",[[0,"qr"],[0,"sig"]],{"office":"on"},{"office":"64-byte signature"}),
st("Keys","Gates store the public map. The office keeps the hidden layers.",["Ticket office","64 in 96 unknowns","0"],"off off off off off off",None,{"office":"on","gate":"on"},{"office":"S, F, T secret","gate":"P = S∘F∘T"}),
st("Verify","A gate checks the quadratic equations offline, in microseconds.",["Ticket office","64 in 96 unknowns","0"],"plain plain off off off off",[[1,"qr"]],{"gate":"on"},{"gate":"P(x) = t ?","rider":"monthly pass"}),
st("Offline","Gates cannot ask anyone. A valid signature is the whole decision.",["Ticket office","64 in 96 unknowns","0"],"plain plain plain off off off",[[1,"qr"],[2,"doc"]],{"gate":"on","srv":"on"},{"srv":"logs come at night"}),
st("Forger","A fraud ring copies the public key from a gate's firmware.",["Ticket office","64 in 96 unknowns","0"],"off off off off plain off",[[4,"key",1]],{"adv":"bad"},{"adv":"one weekend"}),
st("Kernel","About one random point in 16 leaves a kernel inside the hidden oil space.",["!Ticket forger","!64 in 32 unknowns","0"],"off off off off plain off",None,{"adv":"bad"},{"adv":"Dₓ(o) = 0"}),
st("Fraud","With the private key, the ring sells passes that every gate accepts.",["!Ticket forger","!64 in 32 unknowns","!Unlimited"],"off bad off bad off off",[[3,"qr"],[1,"qr"]],{"adv":"bad","gate":"bad"},{"gate":"valid"}),
st("Oil","Fix the vinegar and the oil appears linearly. The secret is a subspace where P vanishes.",["Ticket office","64 in 96 unknowns","0"],"off off off off off pq",[[5,"eq"]],{"mat":"on"},{"gate":"P vanishes on O"}),
st("Replace","ML-DSA-44 in a larger QR code now. UOV and MAYO await standards.",["+Ticket office","+Module-LWE","0"],"pq pq pq off off pq",[[0,"pq"],[1,"pq"]],{"office":"safe","gate":"safe"},{"gate":"ML-DSA-44, 2,420 B"}),
st("Check","A proposal to balance oil and vinegar would halve the signature.",["!Anyone","Balanced OV","!Unlimited"],"off off off off plain off",[[4,"key",1]],{"adv":"bad"},{"adv":"Kipnis–Shamir"})])
S['m11-l06']=dict(min=75,level="Advanced",hud=[["lock","Session key"],["stack","Recorded since 2019"],["eye","Analyst reads"]],
nodes={"user":["User's phone","person",100,170],"isp":["Backbone","isp",470,255],"srv":["Messaging server","server",870,175],
"tap":["Recorder","tape",200,405,{"in":[5,6,7,10]}],"ana":["Analyst, 2022","analyst",640,408,{"in":[6,7]}],
"graph":["Isogeny graph","graph",720,405,{"k":.9,"in":[8,9]}],"qc":["Quantum computer","quantum",700,405,{"k":.8,"in":[10]}]},
edges=[["user","isp"],["isp","srv"],["isp","tap"],["tap","ana"],["tap","qc"],["graph","srv"]],
steps=[
st("Hybrid","In 2019 the app protects each chat with X25519 and SIKE combined.",["Hybrid","–","–"],"enc enc off off off off",[[0,"key"],[1,"key"]],{"user":"on","srv":"on"},{"user":"X25519 + SIKE"}),
st("Keys","A SIKE public key is a curve and the images of two torsion points.",["Hybrid","–","–"],"off off off off off off",None,{"user":"on","srv":"on"},{"user":"curve + 2 points","srv":"330-byte key"}),
st("Exchange","Both sides walk secret isogenies and meet at one j-invariant.",["Hybrid","–","–"],"plain plain off off off off",[[0,"curve"],[1,"curve"],[1,"curve",1],[0,"curve",1]],{"user":"on","srv":"on"},{"srv":"same j-invariant"}),
st("Promise","The session key stays secret if either X25519 or SIKE holds.",["Hybrid","–","–"],"enc enc off off off off",[[0,"enc"],[1,"enc"]],{"user":"on","srv":"on"},{"user":"either one suffices"}),
st("Recorder","A backbone tap stores the encrypted chats from 2019 on.",["Hybrid","!Every chat","Nothing"],"enc enc enc off off off",[[0,"enc"],[2,"enc"]],{"tap":"bad"},{"tap":"store everything"}),
st("2022","Castryck and Decru recover SIKE secrets from the torsion images, classically, in minutes.",["!X25519 only","!Every chat","SIKE half only"],"off off off bad off off",[[3,"curve"]],{"ana":"bad","tap":"bad"},{"ana":"Kani's criterion"}),
st("Held","X25519 still protects every session against classical computers.",["+X25519 holds","!Every chat","+Nothing"],"off off off plain off off",[[3,"enc"]],{"user":"safe","srv":"safe","ana":"on"},{"ana":"still need ECDLP"}),
st("Graph","Supersingular isogeny graphs are regular, connected and mix rapidly.",["X25519 holds","Every chat","Nothing"],"off off off off off plain",[[5,"curve"]],{"graph":"on"},{"graph":"p/12 vertices"}),
st("Today","X25519MLKEM768 replaces the 2019 pair. SQIsign continues the isogeny line.",["+ML-KEM hybrid","Old chats only","+Nothing"],"pq pq off off off off",[[0,"pq"],[1,"pq"]],{"user":"safe","srv":"safe"},{"srv":"X25519MLKEM768"}),
st("Check","Are the 2019 recordings safe? Classically yes. Against Shor's algorithm, no.",["!Classical only","!Every chat","!Later, all"],"off off enc off bad off",[[4,"wave",1]],{"qc":"bad","tap":"bad"},{"qc":"X25519 falls too"})])
S['m11-l07']=dict(min=65,level="Advanced",hud=[["lock","Stored messages"],["pen","Who can forge"],["sum","Proof covers"]],
nodes={"team":["Product team","engineer",100,170],"paper":["Security proof","paper",330,265],"std":["Standard, 2009","board",600,255],"srv":["Message store","server",875,175],
"adv":["Forger","hood",740,408,{"k":1.1,"in":[5,6,7]}],"dice":["Game hops","dice",220,405,{"k":.9,"in":[8,9,10]}],"scale":["Tightness","scale",620,405,{"k":.9,"in":[8,9,10]}]},
edges=[["team","paper"],["paper","std"],["std","srv"],["adv","srv"],["dice","paper"],["scale","std"]],
steps=[
st("Choice","A product team picks OCB2: one pass, a proof and an ISO standard.",["Encrypted","Nobody","OCB2"],"plain plain enc off off off",[[0,"doc"],[1,"doc"],[2,"enc"]],{"team":"on"},{"team":"provably secure"}),
st("State","One key per conversation and a fresh nonce for every message.",["Encrypted","Nobody","OCB2"],"off off off off off off",None,{"srv":"on"},{"srv":"key K, fresh nonce"}),
st("Encrypt","Each block is masked with multiples of L. A checksum yields the tag.",["Encrypted","Nobody","OCB2"],"off off enc off off off",[[2,"enc"],[2,"tag"]],{"srv":"on"},{"srv":"masks 2L, 4L, 6L"}),
st("Theorem","The 2004 theorem bounds every forger by the strength of AES.",["Encrypted","Nobody","OCB2"],"plain plain off off off off",[[0,"doc"]],{"paper":"on","std":"on"},{"paper":"theorem, 2004","std":"ISO/IEC 19772"}),
st("Forger","An attacker who can send one chosen message and one forgery.",["Encrypted","!One query away","OCB2"],"off off off plain off off",[[3,"msg"]],{"adv":"bad"},{"adv":"one query"}),
st("Forgery","A one-block forgery verifies, and its plaintext reveals the mask 2L.",["!Leaks 2L","!Anyone","!A misapplied lemma"],"off off off bad off off",[[3,"tag"],[3,"bad"]],{"adv":"bad","srv":"bad"},{"srv":"tag valid","adv":"C₁ ⊕ len"}),
st("Fallout","Universal forgeries and decryption follow. The proof had a gap for 14 years.",["!Readable","!Anyone","!A misapplied lemma"],"off bad bad bad off off",[[2,"bad"]],{"paper":"bad","std":"bad"},{"paper":"14-year-old gap"}),
st("Games","Game hops, the difference lemma and the loss: how to check a proof.",["Encrypted","Nobody","Each hop checked"],"off off off off plain off",[[4,"eq"]],{"dice":"on","paper":"on"},{"dice":"Pr[F] bounds a hop"}),
st("Standards","GCM or OCB3 today. ML-KEM's proof is machine-checked.",["+GCM or OCB3","+Nobody","+Machine-checked"],"pq pq pq off off plain",[[1,"doc"],[2,"pq"]],{"std":"safe","srv":"safe"},{"std":"OCB2 removed, 2020"}),
st("Check","A vendor cites a QROM proof for ML-KEM-512 at 2⁶⁴ hash queries.",["Encrypted","Unknown","!Almost nothing"],"off off off off off bad",[[5,"sum"]],{"scale":"bad"},{"scale":"8q²δ = 2⁻⁷·⁸"})])
if __name__=='__main__':
    inject(S)
    for k,d in S.items():
        for i,s in enumerate(d['steps']):
            for n,txt in s.get('say',{}).items():
                if len(txt)>19: print('long bubble',k,i+1,n,txt,len(txt))
        for n,v in d['nodes'].items():
            if len(v[0])>18: print('long label',k,n,v[0])
    print('scenes:',len(S))
