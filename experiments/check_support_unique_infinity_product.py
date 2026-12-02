from fractions import Fraction as F
from itertools import product
from collections import Counter
import sympy as s
a,L,w,R,T,u=s.symbols('a L w R T u')
A1=2*a*L+a*a-1
A2=3*a*L*L+3*a*a*L+a**3-1
qq=A2*T*T+(-2*A2+3*A1)*T+A2-3*A1+3*(a-1)
edge=lambda W,Y: A2*(Y-W)**3+3*A1*W*(Y-W)**2+3*(a-1)*W*W*(Y-W)
assert s.expand(edge(w,T*w)-w**3*(T-1)*qq)==0
assert s.expand(edge(T*w,w)-w**3*T**3*(1/T-1)*qq.subs(T,1/T))==0
assert s.expand((edge(w,T*w)/w**3)-((T-1)*qq))==0
assert s.cancel((T*w)**3/w**3)==T**3
Q=s.expand(qq.subs({a:2,L:0}))
assert Q==7*T*T-5*T+1
V=(T*T-1)*(T*T+1)*(T*T+T+1)*(T*T-T+1)
assert s.resultant(Q,V,T) and F(25,7) not in range(5)
def mul(a,b):
    x,y=a;z,t=b
    return (x*z-3*y*t,x*t+y*z)
roots=[(F(1),F(0)),(F(5,14),F(1,14)),(F(5,14),F(-1,14))]
for l,N,dist in [(2,6,[1,1,1,2,2,2]),(3,10,[1,1,1,3,3,3,3,3,3,6])]:
    count=Counter()
    cubes=Counter()
    for aa in product(roots,repeat=l):
        b=roots[0]
        for x in aa: b=mul(b,x)
        count[b]+=1
        cubes[mul(mul(b,b),b)]+=1
    assert len(count)==len(cubes)==N
    assert sorted(count.values())==sorted(cubes.values())==dist
    assert count[roots[0]]==cubes[roots[0]]==1
print("physical/cube leading rate, torsion cut and exact two-/three-step product collisions checked")
