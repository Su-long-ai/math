"""Exhaustive native residual-label checks for common chord supply."""
from collections import defaultdict
import sympy as s

def target_rows(q,k):
    P=lambda x:(x**3+k*x)%q
    rows=defaultdict(list)
    for a in range(1,q):
        for b in range(a+1,q):
            if a+b!=q and P(a) and P(b) and P(a) not in (P(b),-P(b)%q):
                rows[(P(a)+P(b))%q].append((a,b))
    for C,bank in rows.items():
        for a in bank:
            for v in bank:
                roots=a+v
                signed=roots+tuple((-x)%q for x in roots)
                if len(set(signed))==8 and len(set(map(P,signed)))==8:
                    yield C,a,v

def groups(a,v,q,k):
    g=[defaultdict(int) for _ in range(3)]
    for i,(x,y) in enumerate((x,y) for x in a for y in v):
        j=(x-y)%q; G=(x**3+k*x-y**3-k*y)%q
        for row,key in zip(g,(j,G,G*pow(j*j,-1,q)%q)): row[key]|=1<<i
    return g

def exercise(q,k):
    counts=[defaultdict(set) for _ in range(3)]
    n=0
    for C,a,v in target_rows(q,k):
        J,G,A=groups(a,v,q,k)
        assert len(G)==4
        assert sum(m.bit_count()==2 for m in J.values())<=1
        aj=set(); aa=set()
        for alpha,m in A.items():
            if m.bit_count()>=3:
                counts[0][alpha].add(C); aa.add(alpha)
        for A1,u in A.items():
            for A2,v in A.items():
                if u|v==15 and u.bit_count()==v.bit_count()==2:
                    assert sorted([u,v]) in [[3,12],[5,10]],(q,k,a,v,u)
                    counts[1][A1].add(C);counts[1][A2].add(C);aa|={A1,A2}
        for j,u in J.items():
            for alpha,v in A.items():
                if u|v==15 and u.bit_count()==v.bit_count()==2:
                    counts[2][j].add(C); aj.add(j)
        masks=[m for j,m in J.items() if j not in aj]+list(G.values())+[m for alpha,m in A.items() if alpha not in aa]
        assert all(u|v!=15 for u in masks for v in masks),(q,k,a,v,masks)
        n+=1
    maxima=[max((len(v) for v in c.values()),default=0) for c in counts]
    assert all(m<=24 for m in maxima), (q,k,maxima)
    return n,maxima

S,T,K=s.symbols("S T K")
P=lambda x:x**3+K*x
a=[-T-1,S+T+1];v=[S+T-1,1-S]
F=S*S+S*T+T*T-2*S+2*T+3+K
H=sum(map(P,a))-sum(map(P,v))
assert s.expand(H-(S-T)*F-5*S*S-8*S*T-5*T*T)==0
for i,j in [(0,0),(0,1),(1,1)]:
    assert s.expand(a[i]**2+a[i]*v[j]+v[j]**2+K-a[i]+v[j]-F)==0
assert F.subs({S:0,T:0,K:1})==4
A,B,M,N,k,alpha,r,d,t=s.symbols("A B M N k alpha r d t")
delta=(A**3-3*A*B+k*A)-(M**3-3*M*N+k*M)
assert s.expand(delta.subs({M:-2*A,N:k-2*B})-3*A*(3*A*A+3*B-k))==0
assert s.expand((2*A-alpha)*(alpha-A)-(k/3-A*A)+(A*A-3*alpha*A+alpha*alpha+k/3))==0
left=(t+d)/2; right=(t-d)/2
Q=lambda a:a**3+k*a
assert s.expand(Q(left+r)+Q(right+r)-Q(left)-Q(right)-r/2*(3*(t+r)**2+3*d*d+r*r+4*k))==0

runs=[(q,k)+exercise(q,k) for q in [17,23,29,41] for k in [0,1,-3]]
assert any(x[0]==17 and x[3][0]>0 for x in runs)
print(runs)
print(sum(x[2] for x in runs),"live target quartets: all residual bad-slot patterns paid by labelled bounded columns")
