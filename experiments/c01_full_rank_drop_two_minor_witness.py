#!/usr/bin/env python3
"""Exact F_101 witness: old selected Jacobian minor vanishes but full rank is 3."""

P_MOD = 101

class D3:
    __slots__ = ("v","d")
    def __init__(self, v, d=(0,0,0)):
        self.v = v % P_MOD
        self.d = tuple(x % P_MOD for x in d)
    def __add__(self, o):
        o = lift(o)
        return D3(self.v + o.v, tuple(a+b for a,b in zip(self.d,o.d)))
    __radd__ = __add__
    def __neg__(self):
        return D3(-self.v, tuple(-a for a in self.d))
    def __sub__(self,o): return self + (-lift(o))
    def __rsub__(self,o): return lift(o) - self
    def __mul__(self,o):
        o=lift(o)
        return D3(self.v*o.v,
                  tuple(self.v*b + o.v*a for a,b in zip(self.d,o.d)))
    __rmul__=__mul__
    def inv(self):
        assert self.v % P_MOD != 0
        iv=pow(self.v, P_MOD-2, P_MOD)
        return D3(iv, tuple(-a*iv*iv for a in self.d))
    def __truediv__(self,o): return self*lift(o).inv()
    def __rtruediv__(self,o): return lift(o)*self.inv()
    def __pow__(self,n):
        if n==0: return D3(1)
        if n<0: return (self.inv())**(-n)
        out=D3(1); b=self
        while n:
            if n&1: out=out*b
            b=b*b; n//=2
        return out

def lift(x):
    return x if isinstance(x,D3) else D3(x)

def P(x):
    x=lift(x)
    return x**3+x

def Q(a,b):
    a,b=lift(a),lift(b)
    return a*a+a*b+b*b+1

def zeta(X,j,T,u):
    r=T-u
    return (P(X)-P(X-j)-P(T)+P(u))*r/(j-r)

def theta(X,j,T,u):
    r=T-u
    lam=Q(T,u)/Q(X,X-j)-r/j
    mu=Q(u,X-j)/Q(T,X)-(u-(X-j))/(T-X)
    return lam/mu

def det(a,b,c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1])
           -a[1]*(b[0]*c[2]-b[2]*c[0])
           +a[2]*(b[0]*c[1]-b[1]*c[0])) % P_MOD

def cross(a,b):
    return ((a[1]*b[2]-a[2]*b[1])%P_MOD,
            (a[2]*b[0]-a[0]*b[2])%P_MOD,
            (a[0]*b[1]-a[1]*b[0])%P_MOD)

X=D3(10,(1,0,0))
j1=D3(42,(0,1,0))
j2=D3(19,(0,0,1))

Z1=-zeta(X,j1,11,7)+zeta(X,j2,13,9)
Q1=theta(X,j2,13,9)/theta(X,j1,11,7)
Z2=-zeta(X,j1,17,12)+zeta(X,j2,19,14)
Q2=theta(X,j2,19,14)/theta(X,j1,17,12)

r1,r2,r3,r4=Z1.d,Q1.d,Z2.d,Q2.d
v1=cross(r1,r2)
A=det(r1,r2,r3)
B=det(r1,r2,r4)

assert v1 != (0,0,0)
assert A == 0
assert B != 0
print("p=101 center=(10,42,19)")
print("v1=",v1)
print("old_minor_A=",A)
print("missing_minor_B=",B)
print("full_rank_despite_old_minor_zero=PASS")
