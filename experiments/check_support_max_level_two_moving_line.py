from collections import Counter
def f(x):return x**3+6*x
a,b1,b2=(21,27),(116,127),(40,82)
score=lambda h:f(h[0])-f(h[1])
h,z,zz=3,78,34
x,y=(5,17,-13,-14),(12,101,-76,-84)
dv=tuple(yy-xx for xx,yy in zip(x,y))
assert dv==(7,84,-63,-70)
assert sum(v**3 for v in dv)==0
assert sum(t*v*v for t,v in zip(x,dv))==0
assert 3*sum(t*t*v for t,v in zip(x,dv))+6*sum(dv)==0
assert sum(map(f,x))==sum(map(f,y))==sum(map(f,(b1[0],b2[1],-b1[1],-b2[0])))==67
assert (b1[0]-x[0])*dv[1]!=(b2[1]-x[1])*dv[0] # top not on the moving line
def lower(t):return (t[0],-t[2]),(-t[3],t[1])
C,C1=score((z,h)),score((zz,h))
t1,t2=score(b1)-score(a),score(b2)-score(a)
lo,lp=lower(x),lower(y)
assert tuple(score(c)-C for c in lo)==tuple(score(c)-C1 for c in lp)==(t1,t2)
assert score(lo[0])-score(lp[0])==f(z)-f(zz)!=0
roots=set(map(abs,x+y))|set(a+b1+b2)|{h,z,zz}
assert len(roots)==17
# Exact transpose invariant for the max-layer predicate, regardless of which
# orientation is retained on any finite input.
D=Counter(f(i)-f(j) for i in roots for j in roots if i!=j)
V=lambda u:sum(w*D.get(k-u,0) for k,w in D.items())
rect=(score(a),score(b1),C,score(lo[0]))
al,be,ga,de=rect
t,u=al-be,al-ga
assert t==ga-de and u==be-de and V(t)==V(-t) and V(u)==V(-u)
if V(u)<V(t):be,ga=ga,be
assert V(al-ga)>=V(al-be)
print("nonpure level",67,"top",tuple(map(score,(a,b1,b2))),"moving",tuple(map(score,lo)),tuple(map(score,lp)),"V on the two axes",V(t),V(u))
