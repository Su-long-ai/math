# Exact F17 Jacobian certificate on the native t0=0 double-principal fibre.
p=17
N=12
ROOTS=[6,11,10,13,14,4,15,5,7,16,8,1]

class D:
    def __init__(self,v,g=None):
        self.v=v%p
        self.g=([0]*N if g is None else [x%p for x in g])
    @staticmethod
    def var(v,i):
        g=[0]*N
        g[i]=1
        return D(v,g)
    def co(self,o):
        return o if isinstance(o,D) else D(o)
    def __add__(self,o):
        o=self.co(o)
        return D(self.v+o.v,[a+b for a,b in zip(self.g,o.g)])
    __radd__=__add__
    def __neg__(self):
        return D(-self.v,[-a for a in self.g])
    def __sub__(self,o):
        return self+(-self.co(o))
    def __rsub__(self,o):
        return self.co(o)-self
    def __mul__(self,o):
        o=self.co(o)
        return D(
            self.v*o.v,
            [self.v*b+o.v*a for a,b in zip(self.g,o.g)],
        )
    __rmul__=__mul__
    def inv(self):
        assert self.v
        q=pow(self.v,-1,p)
        return D(q,[-a*q*q for a in self.g])
    def __truediv__(self,o):
        return self*self.co(o).inv()
    def __rtruediv__(self,o):
        return self.co(o)*self.inv()
    def __pow__(self,n):
        out=D(1)
        for _ in range(n):
            out=out*self
        return out

def rank(A):
    A=[[x%p for x in row] for row in A]
    r=0
    for c in range(len(A[0])):
        q=next((i for i in range(r,len(A)) if A[i][c]),None)
        if q is None:
            continue
        A[r],A[q]=A[q],A[r]
        z=pow(A[r][c],-1,p)
        A[r]=[x*z%p for x in A[r]]
        for i in range(len(A)):
            if i!=r and A[i][c]:
                z=A[i][c]
                A[i]=[(x-z*y)%p for x,y in zip(A[i],A[r])]
        r+=1
        if r==len(A):
            break
    return r

def det(A):
    A=[[x%p for x in row] for row in A]
    out=1
    n=len(A)
    for c in range(n):
        q=next((i for i in range(c,n) if A[i][c]),None)
        if q is None:
            return 0
        if q!=c:
            A[c],A[q]=A[q],A[c]
            out=-out
        z=A[c][c]%p
        out=out*z%p
        iz=pow(z,-1,p)
        for i in range(c+1,n):
            if A[i][c]:
                a=A[i][c]*iz%p
                A[i]=[(x-a*y)%p for x,y in zip(A[i],A[c])]
    return out%p

v=[D.var(x,i) for i,x in enumerate(ROOTS)]
(
 x01,y01,x02,y02,x03,y03,
 x12,y12,x13,y13,x23,y23
)=v

def P(x):
    return x**3

def Q(x,y):
    return x*x+x*y+y*y

def score(e):
    x,y=e
    return P(y)-P(x)

def mu(c,d):
    x,y=c
    z,w=d
    return ((z-x)*Q(w,y)-(w-y)*Q(z,x))/((z-x)*Q(z,x))

def phi(c,d):
    x,y=c
    z,w=d
    jc=x-y
    jd=z-w
    return (jc*Q(z,w)-jd*Q(x,y))/mu(c,d)

e01=(x01,y01)
e02=(x02,y02)
e03=(x03,y03)
e12=(x12,y12)
e13=(x13,y13)
e23=(x23,y23)

d01,d02,d03,d12,d13,d23=[
    score(e) for e in (e01,e02,e03,e12,e13,e23)
]

g1=d01+d12-d02
g2=d01+d13-d03
g3=d02+d23-d03

c02=(x01,x23)
c13=(y01,y23)
c03=(x01,y23)
c12=(y01,x23)

H1=phi(c02,e02)*phi(c13,e13)/(phi(c02,c13)*phi(e02,e13))
H2=phi(c03,e03)*phi(c12,e12)/(phi(c03,c12)*phi(e03,e12))

t0=d02-P(x23)+P(x01)
h=d01

F=[g1,g2,g3,t0,h,H1,H2]
assert [f.v for f in F] == [0,0,0,0,10,1,1]
assert rank([f.g for f in F]) == 7

cols=[0,1,2,3,4,5,6]
minor=det([[f.g[c] for c in cols] for f in F])
assert minor==12

assert len(set(ROOTS))==12

print({
    "p":17,
    "values":[f.v for f in F],
    "jacobian_rank":7,
    "seven_by_seven_minor":minor,
    "twelve_roots_distinct":True,
    "native_t0_zero":True,
    "double_principal":True,
})
