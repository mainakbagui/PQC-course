# supersingular 2-isogeny graph over F_{p^2}, p = 3 mod 4, i^2 = -1
import sys
p=int(sys.argv[1]) if len(sys.argv)>1 else 179
def mul(a,b): return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0])%p)
def add(*xs): return (sum(x[0] for x in xs)%p,sum(x[1] for x in xs)%p)
def sc(c,a): return (c*a[0]%p,c*a[1]%p)
def pw(a,e):
    r=(1,0)
    while e:
        if e&1: r=mul(r,a)
        a=mul(a,a); e>>=1
    return r
def phi2(X,Y):
    X2,Y2=mul(X,X),mul(Y,Y)
    return add(mul(X2,X),mul(Y2,Y),sc(-1,mul(X2,Y2)),sc(1488,add(mul(X2,Y),mul(X,Y2))),sc(-162000,add(X2,Y2)),sc(40773375,mul(X,Y)),sc(8748000000,add(X,Y)),(-157464000000000%p,0))
F=[(a,b) for a in range(p) for b in range(p)]
def nbrs(j):  # roots with multiplicity of the cubic Y -> phi2(j,Y)
    # coefficients: Y^3 + c2 Y^2 + c1 Y + c0 ; find roots by brute force then multiplicity by derivative test
    roots=[y for y in F if phi2(j,y)==(0,0)]
    out=[]
    for r in roots:
        # multiplicity: divide out (Y - r) using synthetic division of the monic cubic
        out.append(r)
    if len(out)<3:
        # get coefficients by interpolation at 4 points to compute multiplicities
        pts=[(0,0),(1,0),(2,0),(3,0)]
        vals=[phi2(j,x) for x in pts]
        # Y^3 + a Y^2 + b Y + c : solve via differences (p large enough)
        def inv(a):
            return pw(a,p*p-2)
        c=vals[0]; s1=add(vals[1],sc(-1,c),(p-1,0)) # a+b
        s2=add(vals[2],sc(-1,c),(p-8,0))            # 4a+2b
        a=mul(add(s2,sc(-2,s1)),inv((2,0))); b=add(s1,sc(-1,a))
        def ev(y,co): return add(mul(mul(y,y),y),mul(co[0],mul(y,y)),mul(co[1],y),co[2])
        co=[a,b,c]; out=[]
        for r in roots:
            m=0; q=co[:]
            # count multiplicity using derivative 3Y^2+2aY+b and second derivative 6Y+2a
            d1=add(sc(3,mul(r,r)),sc(2,mul(a,r)),b); d2=add(sc(6,r),sc(2,a))
            m=1+(d1==(0,0))+(d1==(0,0) and d2==(0,0))
            out+= [r]*m
    return out
start=(1728%p,0); seen={start:None}; order=[start]; adj={}
while order:
    j=order.pop(); adj[j]=nbrs(j)
    for y in adj[j]:
        if y not in seen: seen[y]=None; order.append(y)
V=sorted(adj); print(p,'vertices',len(V),'expected',p//12+{1:0,5:1,7:1,11:2}[p%12])
idx={v:i for i,v in enumerate(V)}
print('J=',[f"{a}+{b}i" if b else f"{a}" for a,b in V])
print('ADJ=',[[idx[y] for y in adj[v]] for v in V])
# mixing: random walk from j=1728
import numpy as np
M=np.zeros((len(V),len(V)))
for v in V:
    for y in adj[v]: M[idx[v],idx[y]]+=1/3
x=np.zeros(len(V)); x[idx[start]]=1
st=np.ones(len(V))  # stationary of the directed walk: left eigenvector
w,vec=np.linalg.eig(M.T); st=np.real(vec[:,np.argmin(abs(w-1))]); st/=st.sum()
for s in range(1,13):
    x=x@M; print(s,'TV %.3f'%(0.5*abs(x-st).sum()))
print('eig',sorted(abs(np.linalg.eigvals(M)))[-3:], '2sqrt2/3=',2*2**.5/3)
