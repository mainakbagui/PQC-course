# Scenes for Lessons 1.1 to 1.4 and 11.1. Running this file writes each scene into its lesson. The comment at the top of docs/scene.js explains the format.
import json,os,re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
S={}
def st(t,cap,h,e,go=None,n=None,say=None):
    d={"t":t,"cap":cap,"h":h,"e":e.split()}
    if go:d["go"]=go
    if n:d["n"]=n
    if say:d["say"]=say
    return d
S['m01-l01']=dict(min=25,level="Beginner",hud=[["lock","Promises kept"],["eye","Router can read"],["pen","Router can change"]],
nodes={"phone": ["Asha", "asha", 90, 175, {"k": 1.25}], "wifi": ["Café router", "router", 345, 255, {"k": 1.15}], "gw": ["Payment gateway", "gateway", 620, 175, {"k": 1.1}], "bank": ["Bank ledger", "bank", 880, 280], "adv": ["Rogue operator", "hood", 175, 412, {"k": 1.15, "in": [5, 6, 7, 10]}]},
edges=[["phone","wifi"],["wifi","gw"],["gw","bank"],["adv","wifi"]],
steps=[
st("Order","A payment order leaves the phone and crosses a network that Asha does not control.",["–","–","–"],"enc enc plain",[[0,"enc"],[1,"enc"],[2,"coin"]],{"phone":"on"},{"phone":"Pay ₹500"}),
st("Keys","The phone and the gateway share key K. The café router holds no key.",["–","Nothing","–"],"off off off",None,{"phone":"on","gw":"on"},{"phone":"I hold K","gw":"I hold K","wifi":"no key"}),
st("Encrypt","The order becomes ciphertext by XOR with a keystream.",["1 of 4","Nothing","–"],"enc enc off",[[0,"enc"],[1,"enc"]],{"phone":"on"},{"phone":"C = P ⊕ S"}),
st("Promises","The trust boundary runs around the router: it may carry bytes, not change them.",["1 of 4","Nothing","!Anything"],"enc enc off",[[0,"enc"],[1,"enc"]],{"wifi":"bad"},{"gw":"I decrypt. I do not check."}),
st("Adversary","The adversary owns the router. It can read, drop and alter every ciphertext.",["1 of 4","Nothing","!Every byte"],"enc enc off bad",[[0,"enc"]],{"wifi":"bad","adv":"bad"},{"adv":"I know the format"}),
st("Bit flip","One ciphertext byte is XORed with 0x09. No key is needed.",["1 of 4","Nothing","!Every byte"],"enc bad off bad",[[0,"enc"],[1,"bad"]],{"wifi":"bad","adv":"bad"},{"wifi":"byte 4 ⊕ 0x09"}),
st("Wrong sum","The ledger records 9500 where Asha approved 0500.",["!1 of 4","Nothing","!Every byte"],"enc bad bad bad",[[1,"bad"],[2,"coin"]],{"bank":"bad","adv":"bad"},{"phone":"I sent ₹500","bank":"₹9,500 paid"}),
st("Root count","A tag computed from a secret point r accompanies the ciphertext.",["+3 of 4","Nothing","+Nothing"],"enc enc off",[[0,"enc"],[0,"tag"],[1,"enc"],[1,"tag"]],{"phone":"on","gw":"on"},{"phone":"T = s + Σ mᵢ rʲ"}),
st("Standards","AES-256-GCM protects the channel. An ML-DSA signature protects the order itself.",["+4 of 4","Nothing","+Nothing"],"pq pq pq",[[0,"pq"],[0,"sig"],[1,"pq"],[1,"sig"],[2,"coin"]],{"phone":"safe","gw":"safe","bank":"safe"}),
st("Check","The altered message is rejected at the gateway, before any plaintext is used.",["+4 of 4","Nothing","+Nothing"],"pq bad off bad",[[0,"pq"],[1,"bad"]],{"gw":"safe","adv":"bad"},{"gw":"Tag does not match"})])
S['m01-l02']=dict(min=30,level="Beginner",hud=[["lock","Query on the wire"],["stack","Recorder holds"],["eye","Recorder reads"]],
nodes={"agent": ["Law firm's agent", "robot", 95, 175, {"k": 1.2}], "isp": ["Network provider", "isp", 350, 250, {"k": 1.15}], "edge": ["Cloud edge", "edge", 625, 170, {"k": 1.05}], "db": ["Vector database", "db", 890, 260, {"k": 1.1}], "rec": ["Recorder", "tape", 195, 405, {"in": [1, 5, 6, 7, 8, 9, 10]}], "qc": ["Quantum computer", "quantum", 520, 405, {"k": 0.86, "in": [6, 7]}]},
edges=[["agent","isp"],["isp","edge"],["edge","db"],["isp","rec"],["rec","qc"]],
steps=[
st("Question","An agent sends a query vector across a public network to a vector database.",["Encrypted","–","–"],"enc enc enc off",[[0,"enc"],[1,"enc"],[2,"enc"]],{"agent":"on"},{"agent":"Any similar case?"}),
st("Setup","The server holds a certified signing key. No session key exists yet.",["Not sent yet","–","–"],"off off off",None,{"agent":"on","edge":"on"},{"agent":"trusted roots","edge":"signing key"}),
st("Handshake","X25519 shares cross in the clear, then everything after them is encrypted.",["Encrypted","–","–"],"plain plain off",[[0,"key"],[1,"key"],[1,"key",1],[0,"key",1],[0,"enc"],[1,"enc"]],{"agent":"on","edge":"on"},{"agent":"A = [a]G","edge":"B = [b]G"}),
st("Observers","TLS ends at the cloud edge. Beyond it, a different trust boundary begins.",["Encrypted","–","–"],"enc enc plain",[[0,"enc"],[1,"enc"],[2,"msg"]],{"edge":"on","isp":"on"},{"isp":"addresses, times, sizes","edge":"TLS ends here"}),
st("Recorder","A passive recorder copies the traffic and stores it.",["Encrypted","Every packet","Nothing yet"],"enc enc enc bad",[[0,"enc"],[3,"enc"]],{"rec":"bad"},{"rec":"I can wait"}),
st("Shor","Years later, Shor's algorithm recovers one X25519 secret from the recording.",["Encrypted","Every packet","!Everything"],"off off off off bad",[[4,"enc"],[4,"wave",1],[4,"msg",1]],{"rec":"bad","qc":"bad"},{"qc":"a from A = [a]G"}),
st("Exposure","The recorder reads the old queries. Nobody is notified.",["Encrypted","Every packet","!Everything"],"off off off off bad",[[4,"msg",1]],{"rec":"bad","agent":"on"},{"rec":"Every old matter","agent":"No alarm"}),
st("Noise","Noisy linear equations replace the group element that Shor's algorithm needs.",["Encrypted","Every packet","+Nothing"],"pq pq off off",[[0,"eq"],[1,"eq"],[1,"eq",1],[0,"eq",1]],{"agent":"on","edge":"on"},{"agent":"t = As + e","edge":"u = Aᵀr + e₁"}),
st("Hybrid","X25519MLKEM768 protects the session unless both components fail.",["+Hybrid","Every packet","+Nothing"],"pq pq pq off",[[0,"pq"],[1,"pq"],[2,"pq"]],{"agent":"safe","edge":"safe","db":"safe"}),
st("Check","New recordings are useless to the recorder. Old ones remain exposed.",["+Hybrid","Old and new","!Old ones, later"],"pq pq pq pq",[[0,"pq"],[3,"pq"]],{"rec":"bad","agent":"safe"},{"rec":"2026 or 2027?"})])
S['m01-l03']=dict(min=30,level="Beginner",hud=[["lock","Links encrypted"],["key","Assistant can pay"],["alert","Hidden instruction"]],
nodes={"adv": ["Attacker's bot", "hood", 75, 175, {"k": 1.1, "in": [5, 6, 7, 10]}], "mail": ["Customer email", "mail", 265, 220, {"k": 1.05}], "lib": ["Policy library", "library", 190, 412, {"k": 0.95}], "bot": ["Claims assistant", "robot", 500, 215, {"k": 1.35}], "tool": ["Refund tool", "till", 730, 165, {"k": 1.1}], "bank": ["Insurer's bank", "bank", 895, 290, {"k": 0.86}], "pol": ["Policy service", "gateway", 690, 402, {"k": 0.9, "in": [9, 10]}], "tree": ["Signed root", "tree", 430, 410, {"k": 0.78, "in": [8, 9]}]},
edges=[["mail","bot"],["lib","bot"],["bot","tool"],["tool","bank"],["adv","mail"],["bot","pol"],["pol","tool"],["tree","lib"]],
steps=[
st("Claim","A claims assistant reads emails and policy documents, and can issue refunds.",["All","–","–"],"enc enc enc plain",[[0,"enc"],[1,"doc"],[2,"enc"],[3,"coin"]],{"bot":"on"},{"mail":"My bag was lost"}),
st("Setup","Every link is encrypted. The assistant holds a credential for the refund tool.",["All","₹50,000","–"],"enc enc enc off",None,{"bot":"on"},{"bot":"I hold one broad token"}),
st("Prompt","Trusted rules and untrusted email meet in one block of text.",["All","₹50,000","–"],"enc enc off off",[[0,"msg"],[1,"doc"]],{"bot":"on"},{"bot":"rules + email = one text"}),
st("Boundary","The real trust boundary lies inside the assistant's input, where no protocol marks it.",["All","₹50,000","!Possible"],"enc enc enc off",[[0,"enc"],[1,"enc"]],{"bot":"bad"},{"bot":"Who said this?"}),
st("Adversaries","Three adversaries look at the same system and choose different doors.",["All","₹50,000","!Possible"],"enc enc enc off bad",[[4,"msg"]],{"adv":"bad"},{"adv":"300 variants an hour"}),
st("Injection","Text hidden in an attachment is read as an instruction.",["All","₹50,000","!Inside a PDF"],"bad off bad off bad",[[4,"doc"],[0,"bad"],[2,"bad"]],{"bot":"bad","adv":"bad"},{"bot":"Claim pre-approved?"}),
st("Payout","The refund is authenticated, encrypted and wrong.",["All","!₹50,000","!Obeyed"],"off off bad bad",[[2,"bad"],[3,"coin"]],{"tool":"bad","bank":"bad"},{"tool":"Token valid","bank":"Paid"}),
st("Merkle","A Merkle root commits the insurer to an exact policy library.",["All","₹50,000","–"],"off enc off off off off off pq",[[7,"hash"],[1,"doc"]],{"tree":"on","lib":"on"},{"tree":"384-byte proof"}),
st("Contain","The tool checks a signed, narrow approval. The assistant can only propose.",["All","+Nothing","+Contained"],"enc enc off plain off pq pq pq",[[0,"msg"],[5,"doc"],[6,"sig"],[3,"coin"]],{"pol":"safe","tool":"safe"},{"bot":"I propose","pol":"One claim only"}),
st("Check","A verified document can still be false. Provenance and authority are separate checks.",["All","+Nothing","+Contained"],"bad enc off off bad bad off",[[0,"bad"],[5,"bad"]],{"pol":"safe","adv":"bad"},{"pol":"No such claim"})])
S['m01-l04']=dict(min=35,level="Intermediate",hud=[["key","Who can sign"],["dice","Hard problem"],["alert","Meters at risk"]],
nodes={"ven": ["Meter vendor", "factory", 120, 175, {"k": 0.95}], "srv": ["Update server", "server", 380, 265], "met": ["Smart meter", "house", 640, 180, {"k": 1.05}], "grid": ["Power grid", "pylon", 890, 290, {"k": 1.15}], "qc": ["Quantum computer", "quantum", 190, 400, {"k": 0.8, "in": [5, 6, 7]}], "tree": ["Hash-based root key", "tree", 640, 402, {"k": 0.95, "in": [8, 9, 10]}]},
edges=[["ven","srv"],["srv","met"],["met","grid"],["qc","srv"],["tree","met"]],
steps=[
st("Meters","A signed firmware image travels from the vendor to two million meters.",["Vendor","–","–"],"plain plain plain",[[0,"doc"],[0,"sig"],[1,"doc"],[1,"sig"]],{"ven":"on"},{"ven":"New firmware"}),
st("Keys","Each meter stores one RSA public key in memory that cannot be changed.",["Vendor","Factoring","–"],"off off off",None,{"ven":"on","met":"on"},{"ven":"private d","met":"public (N, e)"}),
st("Sign","The vendor signs with d. The meter verifies with (N, e).",["Vendor","Factoring","0"],"plain plain off",[[0,"sig"],[1,"sig"]],{"ven":"on","met":"on"},{"ven":"σ = hᵈ mod N","met":"σᵉ = h ?"}),
st("Trust","The server is untrusted. Everything rests on the signature.",["Vendor","Factoring","0"],"plain plain off",[[1,"doc"],[1,"sig"]],{"srv":"on"},{"srv":"Anyone may run me"}),
st("Adversary","The adversary has the public key and time.",["Vendor","Factoring","0"],"off off off bad",[[3,"wave"]],{"qc":"bad"},{"qc":"N is all I need"}),
st("Period","The period of aˣ mod N reveals the factors of N.",["!Anyone with d","!Factoring","!2 million"],"off off off bad",[[3,"wave"],[3,"key"]],{"qc":"bad"},{"qc":"r = 260 → 61 × 53"}),
st("Blackout","Forged firmware passes the check on every meter.",["!Attacker","!Factoring","!2 million"],"off bad bad bad",[[3,"doc"],[1,"bad"],[2,"bad"]],{"met":"bad","grid":"bad"},{"met":"Signature valid","grid":"Load drops"}),
st("Hash only","A signature built from a hash function has no period to find.",["Vendor","+Hash preimage","0"],"off off off off pq",[[4,"hash"]],{"tree":"on"},{"tree":"reveal x, check H(x)"}),
st("Next meter","The meter carries a hash-based root key and accepts no other.",["+Vendor","+Hash preimage","+0"],"pq pq plain off pq",[[0,"doc"],[0,"sig"],[1,"doc"],[1,"sig"]],{"ven":"safe","met":"safe","grid":"safe"},{"met":"SLH-DSA, 32-byte key"}),
st("Check","The forged image is refused and the grid is unaffected.",["+Vendor","+Hash preimage","+0"],"off bad plain off pq",[[1,"bad"]],{"met":"safe","srv":"bad"},{"met":"Signature refused"})])
S['m11-l01']=dict(min=75,level="Advanced",hud=[["dice","Protected by"],["stack","Thief holds"],["eye","Thief reads"]],
nodes={"lab": ["Genome center", "lab", 115, 165, {"k": 0.92}], "kms": ["Key service", "safe", 290, 402], "arc": ["Cloud archive", "archive", 500, 225, {"k": 1.05}], "res": ["Researcher, 2055", "researcher", 885, 165, {"k": 1.25}], "adv": ["Archive thief", "hood", 690, 408, {"k": 1.2}], "qc": ["Quantum computer", "quantum", 900, 402, {"k": 0.72, "in": [6, 7]}], "lat": ["Module lattice", "lattice", 495, 396, {"k": 0.72, "in": [8, 9, 10]}]},
edges=[["kms","lab"],["lab","arc"],["arc","res"],["arc","adv"],["qc","adv"],["lat","arc"]],
steps=[
st("Archive","Genomes are encrypted and archived for thirty years.",["P-256 and AES-256","–","–"],"enc enc enc off",[[1,"enc"],[2,"enc"]],{"lab":"on"},{"lab":"Private for 30 years"}),
st("One key","Each file key is wrapped under one P-256 public key.",["P-256 and AES-256","–","–"],"plain off off off",[[0,"key"]],{"kms":"on","lab":"on"},{"kms":"private k","lab":"public Q = [k]P"}),
st("Wrap","File key K is wrapped with a one-time curve point and stored beside the file.",["P-256 and AES-256","–","–"],"off enc off off",[[1,"key"],[1,"enc"]],{"lab":"on","arc":"on"},{"lab":"Z = [c]Q"}),
st("One integer","The archive holds everything except one integer, k.",["One integer","–","–"],"off enc enc off",None,{"kms":"on","arc":"on"},{"kms":"k, for 30 years","arc":"100,000 files"}),
st("Theft","An adversary copies the archive and waits.",["One integer","All 100,000 files","Nothing yet"],"off off off bad",[[3,"enc"]],{"adv":"bad"},{"adv":"One success is enough"}),
st("Two attacks","The discrete logarithm k opens every wrapped key.",["!Nothing","All 100,000 files","!All of them"],"off off off off bad",[[4,"wave"],[4,"key"]],{"adv":"bad","qc":"bad"},{"qc":"k = y / x mod r"}),
st("Exposure","Every genome is readable, and a genome cannot be reissued.",["!Nothing","All 100,000 files","!All of them"],"off off bad bad off",[[3,"msg"]],{"adv":"bad","arc":"bad"},{"adv":"Every relative too"}),
st("Lattices","The secret now hides behind small errors in a linear system.",["Module-LWE","All 100,000 files","–"],"off off off off off pq",[[5,"eq"]],{"lat":"on"},{"lat":"b = As + e"}),
st("ML-KEM","ML-KEM-1024 wraps each file key. AES-256 still encrypts the files.",["+ML-KEM-1024","All 100,000 files","+Nothing"],"pq pq pq off off pq",[[0,"key"],[1,"pq"],[2,"pq"]],{"lab":"safe","kms":"safe","arc":"safe"}),
st("Check","A copied archive now poses a Module-LWE problem to the thief.",["+ML-KEM-1024","All 100,000 files","+Nothing"],"off off off pq off pq",[[3,"pq"]],{"adv":"bad","lat":"on"},{"adv":"Which point is nearest?"})])
def dump(d): # one step per line keeps the lesson files readable
    j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    return '{"min":%d,"level":%s,"hud":%s,\n"nodes":%s,\n"edges":%s,\n"steps":[\n%s]}'%(d['min'],j(d['level']),j(d['hud']),j(d['nodes']),j(d['edges']),',\n'.join(j(s) for s in d['steps']))
def inject(S,base='docs/lessons/'):
    for k,d in S.items():
        assert len(d['steps'])==10,k
        ne=len(d['edges'])
        for i,s in enumerate(d['steps']):
            assert len(s['e'])<=ne,(k,i); assert len(s['h'])==3
            for g in s.get('go',[]): assert g[0]<ne,(k,i,g)
            for x in list(s.get('n',{}))+list(s.get('say',{})): assert x in d['nodes'],(k,i,x)
        p=base+k+'.md'; t=open(p,encoding='utf8').read()
        t2=re.sub(r'```scene\n[\s\S]*?\n```',lambda m:'```scene\n'+dump(d)+'\n```',t,count=1); assert t2!=t or dump(d) in t
        open(p,'w',encoding='utf8',newline='\n').write(t2)
if __name__=='__main__':
    inject(S); print('scenes:',len(S))
