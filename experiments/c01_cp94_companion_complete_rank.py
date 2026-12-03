#!/usr/bin/env python3
"""CP94 companion-complete generic-rank witness over F_107.

Checks:
- two physical center records and two outer records are q-level zero;
- all sixteen roots are distinct;
- outer exact score translation is nonzero;
- the 3 fixed-level/translation constraints have rank 3;
- adding the four genuine left/right relative derivative scalars gives rank 7.

Thus the full derivative map has rank 4 on the five-dimensional fixed-U
pair variety.
"""

P = 107

CENTER0 = (74,5,55,103)
CENTER1 = (64,77,2,13)
OUTER0 = (81,25,88,67)
OUTER1 = (34,40,69,16)


class AD:
    def __init__(self,v,g=None):
        self.v=v%P
        self.g=[0]*8 if g is None else [x%P for x in g]
    def __add__(self,o):
        o=ad(o)
        return AD(self.v+o.v,[a+b for a,b in zip(self.g,o.g)])
    __radd__=__add__
    def __neg__(self):
        return AD(-self.v,[-x for x in self.g])
    def __sub__(self,o):
        return self+(-ad(o))
    def __rsub__(self,o):
        return ad(o)-self
    def __mul__(self,o):
        o=ad(o)
        return AD(self.v*o.v,[self.v*b+o.v*a for a,b in zip(self.g,o.g)])
    __rmul__=__mul__
    def inv(self):
        if self.v==0:
            raise ZeroDivisionError
        z=pow(self.v,P-2,P)
        return AD(z,[-z*z*a for a in self.g])
    def __truediv__(self,o):
        return self*ad(o).inv()
    def __rtruediv__(self,o):
        return ad(o)*self.inv()
    def __pow__(self,n):
        if n==0:
            return AD(1)
        if n<0:
            return self.inv()**(-n)
        out=AD(1)
        x=self
        while n:
            if n&1:
                out=out*x
            x=x*x
            n//=2
        return out

def ad(x):
    return x if isinstance(x,AD) else AD(x)

def var(v,i):
    g=[0]*8
    g[i]=1
    return AD(v,g)

def cube(x):
    return x**3

def Q(x,y):
    return x*x+x*y+y*y

def zeta(source,target):
    x,y=source
    z,w=target
    j=x-y
    r=z-w
    return (cube(x)-cube(y)-cube(z)+cube(w))*r/(j-r)

def theta(source,target):
    x,y=source
    z,w=target
    j=x-y
    r=z-w
    lam=Q(z,w)/Q(x,y)-r/j
    mu=Q(w,y)/Q(z,x)-(w-y)/(z-x)
    return lam/mu

def ports(R):
    x,w,y,z=R
    return (x,y),(x,z)

def rel(R,side,src):
    a,b,c,d=R
    target=(a,c) if side=="L" else (a,d)
    s0,s1=src
    z0=zeta(s0,target)
    z1=zeta(s1,target)
    t0=theta(s0,target)
    t1=theta(s1,target)
    return z1-z0,t1/t0

def rank_mod(M):
    A=[[x%P for x in row] for row in M]
    r=0
    for col in range(len(A[0])):
        pivot=next((i for i in range(r,len(A)) if A[i][col]),None)
        if pivot is None:
            continue
        A[r],A[pivot]=A[pivot],A[r]
        invp=pow(A[r][col],P-2,P)
        A[r]=[(x*invp)%P for x in A[r]]
        for i in range(len(A)):
            if i!=r and A[i][col]:
                f=A[i][col]
                A[i]=[(x-f*y)%P for x,y in zip(A[i],A[r])]
        r+=1
        if r==len(A):
            break
    return r

def level(R):
    a,b,c,d=R
    return (a**3+b**3-c**3-d**3)%P

def score(R):
    return (R[0]**3+R[1]**3)%P

def main():
    assert len(set(CENTER0+CENTER1+OUTER0+OUTER1))==16
    assert level(CENTER0)==level(CENTER1)==0
    assert level(OUTER0)==level(OUTER1)==0
    assert (score(OUTER1)-score(OUTER0))%P==74

    vals=OUTER0+OUTER1
    xs=[var(vals[i],i) for i in range(8)]
    R=xs[:4]
    Rp=xs[4:]

    L0,R0=ports(tuple(AD(x) for x in CENTER0))
    L1,R1=ports(tuple(AD(x) for x in CENTER1))

    constraints=[
        cube(R[0])+cube(R[1])-cube(R[2])-cube(R[3]),
        cube(Rp[0])+cube(Rp[1])-cube(Rp[2])-cube(Rp[3]),
        cube(Rp[0])+cube(Rp[1])-cube(R[0])-cube(R[1]),
    ]

    FL=rel(R,"L",(L0,L1))
    FLp=rel(Rp,"L",(L0,L1))
    FR=rel(R,"R",(R0,R1))
    FRp=rel(Rp,"R",(R0,R1))

    outputs=[
        FLp[0]-FL[0],
        FLp[1]/FL[1],
        FRp[0]-FR[0],
        FRp[1]/FR[1],
    ]

    assert [x.v for x in constraints[:2]]==[0,0]
    assert constraints[2].v==74
    assert [x.v for x in outputs]==[52,53,16,89]
    assert rank_mod([x.g for x in constraints])==3
    assert rank_mod([x.g for x in constraints+outputs])==7

    print("cp94_companion_complete_generic_rank=PASS")


if __name__=="__main__":
    main()
