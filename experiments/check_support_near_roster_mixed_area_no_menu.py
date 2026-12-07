#!/usr/bin/env python3
from collections import defaultdict
from itertools import combinations
import sympy as s

t,u,v=s.symbols('t u v')
def E(t):
    return (140*t*t+118*t+17,140*t*t+108*t+17,70*t*t+59*t+10,70*t*t+19*t-10)
def f(x): return x**3-111*x
def g(t):
    x,y,_,_=E(t); return f(x)-f(y)
def L(t):
    x,_,z,_=E(t); return f(x)-f(z)
assert s.expand(g(t)-f(E(t)[2])+f(E(t)[3]))==220
assert s.expand(g(t))==588000*t**5+949200*t**4+526120*t**3+115260*t**2+7560*t
R=s.resultant(g(t)-v,s.diff(g(t),t),t)
assert s.gcd(s.Poly(R,v,modulus=101),s.Poly(s.diff(R,v),v,modulus=101)).degree()==0
assert s.degree(L(t),t)==6
assert len({a%11 for a in E(1)})==4
def A_pair(i,j):
    x,y,X,Y=E(i); u,v,U,V=E(j)
    D1=U-u+x-X; D2=V-v+y-Y
    assert D1==(i-j)*(70*(i+j)+59)
    assert D2==(i-j)*(70*(i+j)+89)
    l=L(i)-L(j)
    h_num=l*(210*(i+j)+197)
    h_den=70*(i+j)+89
    assert (D1*D2)*h_num==h_den*l*((x-u)*D2+(y-v)*D1-D1*D2)
    N=h_num*D1*D1*D2*D2*(y-v)*(Y-V)
    assert N%h_den==0
    return h_num,h_den,N//h_den
def native(i,j,p):
    assert i!=j
    raw=E(i)+E(j)
    if len({(sgn*x)%p for x in raw for sgn in [-1,1]})!=16 or not all(x%p for x in raw):
        return False
    if any((3*x*x-111)%p==0 for x in raw): return False
    if not (g(i)-g(j))%p==0:return False
    for G in [g(i),g(i)-220]:
        if G*(G*G-4*74*74*37)%p==0:return False
    hnum,hden,A=A_pair(i,j)
    if not hnum*hden*(i-j)*A%p:return False
    N=(10*i)*(10*j)-(40*i+20)*(40*j+20)
    if not N*(10*i)*(10*j)*(40*i+20)*(40*j+20)*(30*i+20)*(30*j+20)%p:return False
    assert (g(i)-g(j))==(f(E(i)[2])-f(E(i)[3]))-(f(E(j)[2])-f(E(j)[3]))!=0
    return True
J=166700
U=list(range(J+(1-J)%11, int(J*1.10),11))
raw=[x for i in U for x in E(i)]
assert len(set(raw))==len(raw)==4*len(U)
score={i:g(i) for i in U}
assert all(a<b for a,b in zip(score.values(),list(score.values())[1:]))
old=defaultdict(list)
private_counts=0
for p in s.primerange(J,2*J):
    bins=defaultdict(list)
    for i in U: bins[score[i]%p].append(i)
    assert max(map(len,bins.values()))<=5
    # A globally signed-injective physical roster at this exact prime.
    used=set()
    for B in bins.values():
        if len(B)<2: continue
        # Prefer a whole live clique if one exists in this small co-bin.
        chosen=()
        for h in range(len(B),1,-1):
            for S in combinations(B,h):
                tags={sgn*x%p for i in S for x in E(i) for sgn in (-1,1)}
                if used&tags or len(tags)!=8*h or not all(native(i,j,p) for i,j in combinations(S,2)):continue
                chosen=S;used|=tags;break
            if chosen:break
        for i,j in combinations(chosen,2):
            old[i,j].append(p);old[j,i].append(p)
            private_counts+=1
NB=defaultdict(set)
for i,j in old: NB[i].add(j)
def prime(u,v): return old[u,v][0]
f1=f2=base=None
book=[]
for f,g0 in combinations(NB,2):
    cand=NB[f]&NB[g0]
    if len(cand)<=len(book): continue
    for e in cand:
        r,s0=prime(e,f),prime(e,g0)
        if r==s0: continue
        options=[a for a in cand if a!=e and len({r,s0,prime(a,f),prime(a,g0)})==4]
        if len(options)>len(book): f1,f2,base,book=f,g0,e,options
assert len(book)>=5
d={}
for e2 in book:
    assert len({y for a in (f1,f2,base,e2) for y in E(a)})==16
    n=lambda a,b:(10*a)*(10*b)-(40*a+20)*(40*b+20)
    D=n(base,f1)-n(e2,f1)-n(base,f2)+n(e2,f2)
    assert D==-1500*(e2-base)*(f2-f1)!=0
    assert D not in d
    d[D]=(e2,prime(e2,f1),prime(e2,f2))
print('parameters',len(U),'per-prime private pairs',private_counts,'distinct directed union edges',len(old))
print('genuine fixed prefix',base,f1,f2,'known old primes',prime(base,f1),prime(base,f2),'area menu additions',len(d))
print('first three',list(d.items())[:3])

same=None
for f,g0 in combinations(NB,2):
    cand=NB[f]&NB[g0]
    if len(cand)<3: continue
    for e in cand:
        rset=set(old[e,f])&set(old[e,g0])
        if not rset:continue
        for r in rset:
            options=[(a,p1,p2) for a in cand if a!=e
                     for p1 in old[a,f] for p2 in old[a,g0]
                     if len({r,p1,p2})==3]
            if same is None or len(set(a for a,_,_ in options))>len(set(a for a,_,_ in same[-1])):
                same=(e,f,g0,r,options)
assert same is not None and len(set(a for a,_,_ in same[-1]))>=10
sE,sF,sF2,sp,salts=same
ar={-1500*(i-sE)*(sF2-sF) for i,_,_ in salts}
assert len(ar)==len(set(i for i,_,_ in salts))
assert all(len({x for j in (sE,sF,sF2,u) for x in E(j)})==16 for u,_,_ in salts)
print('same early prime finite witness only',same[:4],len(set(a for a,_,_ in same[-1])),'true alternatives',same[-1][:3])
