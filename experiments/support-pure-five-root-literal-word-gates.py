"""Exact algebra for the pure literal 3+5 proof, not an asymptotic test."""
from itertools import product
import sympy as s

a, c, d, w, x, y = s.symbols("a c d w x y")
Q = lambda x, y: x*x+x*y+y*y
N = (c-d)*Q(a,w)-(a-w)*Q(c,d)
D = (a-c)*Q(w,d)-(w-d)*Q(a,c)
R = 3*(a-c)*(a-d)**2*(a+d)*(c-d)*(
    a*a*(c-d)-a*(2*c*d+d*d)+2*c**3+c*d*d)
assert s.expand(s.resultant(N, D, w)-R) == 0

C=Q(x,y)+7*(x-y)
D12=(x-1)*Q(y,2)-(y-2)*Q(x,1)
assert s.expand(s.rem(D12,C,y)+(x-2)*(x*x+2*x*y+6*x-5*y-1))==0
assert s.factor(s.resultant(C,D12,y))==3*(x-2)**2*(x-1)*(x+2)*(x*x+8*x-6)
J=s.diff(C,x)*s.diff(D12,y)-s.diff(C,y)*s.diff(D12,x)
assert list(s.groebner([C,D12,J],x,y))==[1]
assert s.Poly(C.subs(x,2),y).discriminant()==-47
assert s.gcd(C.subs(x,2),y-15)==1

# Exact arithmetic in Q[a]/(a^2+z a+z^2), where a=omega*z.
def add(z, args):
    return tuple(map(sum, zip(*args)))
def mul(z, x, y):
    return (x[0]*y[0]-z*z*x[1]*y[1],
            x[0]*y[1]+x[1]*y[0]-z*x[1]*y[1])
def q(z,x,y):
    return add(z,[mul(z,x,x),mul(z,x,y),mul(z,y,y)])
def sc(x,r):
    return (r*x[0],r*x[1])
def discriminant(z, coeff):
    A,B,C=coeff
    return add(z,[mul(z,B,B),sc(mul(z,A,C),-4)])
def target_vertical(z,b,c,d):
    # Here the branch coordinate a=omega*z is variable in the true
    # target's vertical comparison (a,b;c,d).
    ca=(-0,1)
    return (
      add(z,[sc(( -b,1),Q(c,d)),sc(q(z,ca,(b,0)),-(c-d))]),
      add(z,[sc((c,-1),Q(d,b)),sc(q(z,(c,0),ca),-(d-b))])
    )
checked=0
for z,c,d in product(range(1,14),repeat=3):
    if c==d:
        continue
    a0=(0,1); a2=mul(z,a0,a0)
    n0=add(z,[sc(a2,c-d),sc(a0,-Q(c,d))])
    n1=add(z,[sc(a0,c-d),(Q(c,d),0)])
    nc=((c-d,0),n1,n0)
    g=add(z,[a0,(-c,0)]); rr=q(z,a0,(c,0))
    d0=add(z,[sc(g,d*d),sc(rr,d)])
    d1=add(z,[sc(g,d),sc(rr,-1)])
    dc=(g,d1,d0)
    assert discriminant(z,nc)!=(0,0) and discriminant(z,dc)!=(0,0)
    assert n0!=(0,0) and d0!=(0,0)
    assert add(z,[mul(z,nc[0],a2),mul(z,n1,a0),n0])!=(0,0)
    assert add(z,[mul(z,dc[0],a2),mul(z,d1,a0),d0])!=(0,0)
    core=add(z,[sc(a2,c-d),sc(a0,-(2*c*d+d*d)),(2*c**3+c*d*d,0)])
    assert core!=(0,0)
    # Same comparison, now when z=c: the unseen tester's own lower
    # vertical zero c^3-a^3 is not spoiled by its N or D.
    for b in (1,3,5,17):
        if b not in (c,d):
            vv=target_vertical(c,b,c,d)
            assert all(item!=(0,0) for item in vv)
    checked+=1
assert checked==2028

raw=((12,127,34,79),(230,86,243,107))
E,F=raw
assert E[0]**3-E[1]**3-E[2]**3+E[3]**3==F[0]**3-F[1]**3-F[2]**3+F[3]**3
known=E+(F[0],)
S=F[1]**3+F[2]**3-F[3]**3
assert known[0]**3-known[1]**3-known[2]**3+known[3]**3-known[4]**3==-S
print("literal resultant, true curvature Jacobian, five/three score sign, pure primitive branch chords:",checked)
