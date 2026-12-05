"""Exact regression for the five-root, three-recut receiver (SymPy)."""
import itertools
import sympy as S

q=101
E=(19,21,6,14)
F=(97,45,99,53)
x,y,u,v=E
z,w,l,m=F
key=lambda e:(e[0]-e[1],e[2]-e[3],e[0]**3-e[1]**3,(e[0]-e[1])*(e[2]-e[3]))
level=lambda e:e[0]**3-e[1]**3-e[2]**3+e[3]**3
cuts=[E,(x,u,y,v),(v,u,y,x)]
assert len(set(E+F))==8 and all(level(e)==level(F)==126 for e in cuts)
I=list(map(key,cuts))
r,s,g,p=key(F)
hs=[(g-gi)*(p-pi)*pow((r-j)*(s-k),-1,q)%q for j,k,gi,pi in I]
assert hs==[87,100,64]
def candidates(count):
    res=[]
    for rr,ss in itertools.product(range(1,q),repeat=2):
        gg=z**3-(z-rr)**3
        for (j,k,gi,pi),h in zip(I[:count],hs[:count]):
            N=(gg-gi)*(rr*ss-pi)
            D=(rr-j)*(ss-k)
            if not (N%q and D%q and (N-h*D)%q==0):
                break
        else:res.append((rr,ss))
    return res
assert candidates(2)==[(42,94),(52,46)]
assert candidates(3)==[(r%q,s%q)]
R=S.symbols('r')
g=z**3-(z-R)**3
A=[(g-gi)*R-h*(R-j) for (j,k,gi,pi),h in zip(I,hs)]
B=[(g-gi)*pi-h*k*(R-j) for (j,k,gi,pi),h in zip(I,hs)]
U,V=[S.Poly(A[0]*B[i]-A[i]*B[0],R) for i in [1,2]]
assert U.degree()==7 and U.LC()==I[1][-1]-I[0][-1]==(y-u)*(x-v)
D=U.resultant(V)
assert D!=0 and D%101==0 and len(str(abs(D)))==77
assert S.Poly(U,R,modulus=q).gcd(S.Poly(V,R,modulus=q)).as_expr()==R+49
print('PASS: t=126; 8 true roots; q=101; two/one residues; nonzero 77-digit integer name')
