from fractions import Fraction as F

class D:
    def __init__(self,v,d=0):
        self.v=F(v); self.d=F(d)
    def __add__(self,o):
        o=o if isinstance(o,D) else D(o)
        return D(self.v+o.v,self.d+o.d)
    __radd__=__add__
    def __neg__(self): return D(-self.v,-self.d)
    def __sub__(self,o): return self + -(o if isinstance(o,D) else D(o))
    def __rsub__(self,o): return D(o)-self
    def __mul__(self,o):
        o=o if isinstance(o,D) else D(o)
        return D(self.v*o.v,self.d*o.v+self.v*o.d)
    __rmul__=__mul__
    def __truediv__(self,o):
        o=o if isinstance(o,D) else D(o)
        return D(self.v/o.v,(self.d*o.v-self.v*o.d)/(o.v*o.v))
    def __rtruediv__(self,o): return D(o)/self
    def __pow__(self,n):
        if n==0: return D(1)
        if n<0: return D(1)/(self**(-n))
        return D(self.v**n,n*self.v**(n-1)*self.d)

def f(x): return x**3
def q(x,y): return x*x+x*y+y*y

def phi(c,e):
    x,y=c; z,w=e
    return (((x-y)*q(z,w)-(z-w)*q(x,y))*(f(z)-f(x))
            /((z-x)*q(w,y)-(w-y)*q(z,x)))

def tm(a,b):
    x,y=a; X,Y=b
    m=(X-Y)-(x-y)
    Q=(X*X-Y*Y)-(x*x-y*y)
    return m,Q,Q/m

def obs(vals,tan):
    x,y,X,Y,z,w,Z,W=[D(vals[i],tan[i]) for i in range(8)]
    a=(x,y); b=(X,Y); c=(z,w); e=(Z,W)
    m1,Q1,r1=tm(a,b); m2,Q2,r2=tm(c,e)
    s=(r1-r2)/(m1-m2)
    H=phi(a,b)*phi(c,e)/(phi(a,c)*phi(b,e))
    return s,H

vals=[-8,-6,5,8,-7,-4,-3,7]
TE=[1,0,F(64,25),0,0,0,0,0]
TF=[0,0,0,0,1,0,F(49,9),0]

sE,hE=obs(vals,TE)
sF,hF=obs(vals,TF)

assert sE.v==F(66,7) and sF.v==F(66,7)
assert hE.v==F(-3720031,19570) and hF.v==F(-3720031,19570)
assert sE.d==F(8437,1050)
assert sF.d==F(7192,1323)
assert hE.d==F(-525071477010138758,199110154449375)
assert hF.d==F(-1124608086569997617,7875204828781680)

det=sE.d*hF.d-sF.d*hE.d
assert det==F(233682810525431412574339,17719210864758780000)
assert det

def score(c):
    return c[0]**3-c[1]**3
E=((-8,-6),(5,8))
R=((-7,-4),(-3,7))
assert score(E[1])-score(E[0])==-91
assert score(R[1])-score(R[0])==-91
assert len(set(E[0]+E[1]+R[0]+R[1]))==8

print({
    "D":-91,
    "secant":str(sE.v),
    "holonomy":str(hE.v),
    "d_secant_TE":str(sE.d),
    "d_secant_TF":str(sF.d),
    "d_H_TE":str(hE.d),
    "d_H_TF":str(hF.d),
    "jacobian_det":str(det),
})
