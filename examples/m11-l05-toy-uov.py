# toy UOV over F_7: v = 4 vinegar, m = 2 oil, n = 6
import random, itertools
p=7; rng=random.Random(11); v,m=4,2; n=v+m
# central map: f_k(x) = sum_{i<=j<v} a x_i x_j + sum_{i<v<=j} b x_i x_j
F=[[[0]*n for _ in range(n)] for _ in range(m)]
for k in range(m):
    for i in range(v):
        for j in range(i,n): F[k][i][j]=rng.randrange(p)
def ev(Q,x): return sum(Q[i][j]*x[i]*x[j] for i in range(n) for j in range(n))%p
while True:
    T=[[rng.randrange(p) for _ in range(n)] for _ in range(n)]
    # invert T mod p
    M=[row[:]+[int(i==j) for j in range(n)] for i,row in enumerate(T)]
    try:
        for c in range(n):
            r=next(i for i in range(c,n) if M[i][c]); M[c],M[r]=M[r],M[c]; iv=pow(M[c][c],-1,p); M[c]=[x*iv%p for x in M[c]]
            for i in range(n):
                if i!=c and M[i][c]: f=M[i][c]; M[i]=[(x-f*y)%p for x,y in zip(M[i],M[c])]
        Ti=[row[n:] for row in M]; break
    except StopIteration: pass
# public P_k = T^T F_k T  (x = T^{-1} y ... we use y = T x, so P(x) = F(Tx))
def mat(A,B): return [[sum(A[i][t]*B[t][j] for t in range(n))%p for j in range(n)] for i in range(n)]
Tt=[list(r) for r in zip(*T)]
P=[mat(mat(Tt,Fk),T) for Fk in F]
print('F=',F); print('T=',T); print('Ti=',Ti); print('P=',P)
t=[3,5]
ok=0
for vin in itertools.product(range(p),repeat=v):
    # linear system in oil
    c=[sum(F[k][i][j]*vin[i]*vin[j] for i in range(v) for j in range(i,v))%p for k in range(m)]
    Lm=[[sum(F[k][i][v+j]*vin[i] for i in range(v))%p for j in range(m)] for k in range(m)]
    det=(Lm[0][0]*Lm[1][1]-Lm[0][1]*Lm[1][0])%p
    if det: ok+=1
print('share of vinegar choices with invertible oil system: %.3f (1-1/7)(1-1/49)=%.3f'%(ok/p**v,(1-1/7)*(1-1/49)))
vin=[1,2,3,4]
c=[sum(F[k][i][j]*vin[i]*vin[j] for i in range(v) for j in range(i,v))%p for k in range(m)]
Lm=[[sum(F[k][i][v+j]*vin[i] for i in range(v))%p for j in range(m)] for k in range(m)]
det=(Lm[0][0]*Lm[1][1]-Lm[0][1]*Lm[1][0])%p; di=pow(det,-1,p); r=[(t[k]-c[k])%p for k in range(m)]
o=[(di*(Lm[1][1]*r[0]-Lm[0][1]*r[1]))%p,(di*(-Lm[1][0]*r[0]+Lm[0][0]*r[1]))%p]
y=vin+o; x=[sum(Ti[i][j]*y[j] for j in range(n))%p for i in range(n)]
print('vin',vin,'c',c,'L',Lm,'o',o,'sig x',x,'P(x)',[ev(Pk,x) for Pk in P],'F(y)',[ev(Fk,y) for Fk in F])
