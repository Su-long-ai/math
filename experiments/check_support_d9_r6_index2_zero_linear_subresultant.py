"""Exact certificate for the regular index-two D9 zero-linear-subresultant gate.

Python 3 + SymPy 1.14. The sibling JSON stores only two mod-257 factors in
coordinates (shape coefficient c, V=v-19), not a characteristic-zero answer.
The program derives the defining equations and verifies the full identities.
"""
import sympy as S
s,d,p,q,B,C,h=S.symbols('s d p q B C h')
X=S.symbols('X')
m,v=S.symbols('m v')
r=s**3+p*s+q
z=(-3*r+B)*s+C*(s*s+S.Rational(2,3)*p)-h*r/4
Z0=S.rem(z,r,s)
cp=S.Poly(S.resultant(r,X-Z0,s),X)
k,l=cp.nth(1),-cp.nth(0)
W2,rem=S.div(4*(l-z**3-k*z)-v*r**3-4*m*k*r,108*r,s)
assert rem==0
W2=W2.subs(d,(1-h)/12)
d0=(1-h)/12
Q=s**4
for i in range(3,-1,-1):
    Q+=S.factor(S.Poly(W2-(s-d0)*Q*Q,s).nth(5+i)/2)*s**i
F=S.Poly(W2-(s-d0)*Q*Q,s)

qq=S.solve(F.nth(4),q)[0]
G=[S.factor(F.nth(i).subs(q,qq)) for i in range(4)]
p0=S.solve(G[3],p)[0]
f=[S.fraction(S.factor(g.subs(p,p0)))[0] for g in G[:3]]
rr=S.subresultants(f[1],f[2],B)
assert [S.degree(f[i],B) for i in (2,1,0)] == [3,4,4]
assert S.degree(rr[-2],B)==1 and S.degree(rr[-1],B)==0
A,Bc=S.Poly(rr[-2],B).all_coeffs()
K=-110592*C*C+196608*C*v-768*C+65536*v*v-3584*v-5
d0=(1-h)/12
aa=d0-4*C-S.Rational(1,48)
b0=-(48*aa*(aa-d0)+2*aa-d0)/192
A=S.cancel(A/K**2)
Bc=S.cancel((Bc+A*K**2*b0)/(v*K**2))

from pathlib import Path
import json
c=C
ab = [S.Poly(g,c,h,v,domain=S.QQ).clear_denoms(convert=True)[1].primitive()[1]
      for g in [A,Bc]]
assert [g.degree_list() for g in ab]==[(13,5,9),(15,5,9)]
a=[g.terms() for g in ab]
print("derived the two primitive degree-five h equations",flush=True)
slots=[]
for arr in a:
 tmp=[{} for _ in range(6)]
 for (ci,hi,vi),coe in arr:
  tmp[hi].setdefault(ci,{})[vi]=int(coe)
 slots.append(tmp)
M=[[slots[k][9-j-i] if 0<=9-j-i<=5 else {}
    for j in range(10)] for k in range(2) for i in reversed(range(5))]
deg=[[max(t,default=-1000) for t in row] for row in M]
B=[-10000]*1024;B[0]=0
for mask in range(1023):
 i=mask.bit_count()
 for j in range(10):
  if mask>>j&1:continue
  nm=mask|1<<j
  B[nm]=max(B[nm],B[mask]+deg[i][j])
assert B[-1]==113
good=False
for vt in range(91):
 pv=[vt**j for j in range(10)]
 M1=[[[sum(pv[k]*z for k,z in p.get(deg[i][j]-d,{}).items()) for d in range(3)] for j,p in enumerate(row)] for i,row in enumerate(M)]
 D=[[0]*3 for _ in B];D[0][0]=1
 for mask in range(1023):
  i=mask.bit_count()
  if not any(D[mask]):continue
  for j in range(10):
   if mask>>j&1 or deg[i][j]<0:continue
   nm=mask|1<<j
   d0=B[nm]-B[mask]-deg[i][j]
   sign=(-1)**((mask>>(j+1)).bit_count())
   for d in range(d0,3):
    D[nm][d]+=sign*sum(D[mask][r]*M1[i][j][d-d0-r] for r in range(d-d0+1))
 assert D[-1][:2]==[0,0],(vt,D[-1][:2])
 good|=D[-1][2]!=0
assert good
print('PASS: exact resultant c-degree111; two high coefficients vanish in v by 91 exact evaluations.',flush=True)

A,B=[S.Poly(g.as_expr(),h) for g in ab]
AA,BB=[g.as_expr() for g in (A,B)]
for c0 in (S.Integer(0),S.Rational(1,192)):
    # Reciprocal h turns the simultaneous leading-degree drop into h=0.
    aa,bb=(AA,BB) if c0 else tuple(sum(g.nth(i)*h**(5-i) for i in range(6)) for g in (A,B))
    a0,b0=[S.Poly(z.subs(c,c0),h,domain=S.QQ.frac_field(v)) for z in (aa,bb)]
    assert max(a0.degree(),b0.degree())==5
    assert a0.gcd(b0).as_expr()==h
    assert S.expand((aa.diff(c)*bb.diff(h)-aa.diff(h)*bb.diff(c)).subs({c:c0,h:0}))==0
# Exact elimination: no free h fibre on c nonzero, v rational.
J=65536*v*v-3584*v-5
assert S.Poly(J,v).is_irreducible
U,V=[S.Poly(S.cancel(g.nth(5)/(c*c*J)),c,v).primitive()[1].as_expr() for g in (A,B)]
A4=S.Poly(A.nth(4),c,v).primitive()[1].as_expr()
assert S.degree(S.gcd(S.resultant(U,V,v), S.resultant(U,A4,v)),c)==0
T1,T2=[S.Poly(S.resultant(AA.subs(c,z),BB.subs(c,z),h),v,domain=S.QQ) for z in (1,-1)]
assert T1.gcd(T2)==S.Poly(J**2,v,domain=S.QQ).monic()
print("forced c multiplicities, no free h fibre, and vertical-content checks PASS",flush=True)

QMOD=257
data_path=Path(__file__).with_name("d9_r6_index2_zero_linear_subresultant_mod257.json")
FF=json.loads(data_path.read_text())
assert len(FF)==2
def coeff(rows,V):
    D=[0]*(1+max(i for (i,j),_ in rows))
    pp=[pow(V,j,QMOD) for j in range(91)]
    for (i,j),w in rows:
        D[i]=(D[i]+w*pp[j])%QMOD
    return D
def eval1(a,x):
    z=0
    for w in a[::-1]:
        z=(z*x+w)%QMOD
    return z
def fpoly(L):
    return S.Poly.from_list(L[::-1],c,modulus=QMOD)
def trim(a):
    while a and a[-1]==0:
        a.pop()
    return a
def res5(a,b):
    if not a[-1] and not b[-1]:
        return 0
    a,b=trim(a),trim(b)
    if not a or not b:
        return 0
    i,j=len(a)-1,len(b)-1
    # Fixed (5,5) homogeneous resultant; one form may vanish at infinity.
    w=((-1)**(5-i)*pow(b[-1],5-i,QMOD)*pow(a[-1],5-j,QMOD))%QMOD
    while j:
        r=a.copy()
        binv=pow(b[-1],-1,QMOD)
        while len(r)>=len(b):
            shift=len(r)-len(b); u=r[-1]*binv%QMOD
            for k,co in enumerate(b):
                r[k+shift]=(r[k+shift]-u*co)%QMOD
            trim(r)
        if not r:
            return 0
        d=len(r)-1
        w=w*(-1 if i*j%2 else 1)*pow(b[-1],i-d,QMOD)%QMOD
        a,b,i,j=b,r,j,d
    return w*pow(b[0],i,QMOD)%QMOD
def A_B_at(v0):
    out=[]
    for terms in a:
        D=[[0]*16 for _ in range(6)]
        pp=[pow(v0,j,QMOD) for j in range(10)]
        for (i,j,k),w in terms:
            D[j][i]=(D[j][i]+int(w)*pp[k])%QMOD
        out.append(D)
    return out
assert tuple(max(i for (i,j),_ in p) for p in FF)==(25,82)
assert tuple(max(j for (i,j),_ in p) for p in FF)==(20,53)
cs=range(112)   # c-degree <=111 on each side (exact determinant jet above).
c0m=pow(192,-1,QMOD)
g_r=[]
for v0 in range(91):  # determinant v-degree <= 5*9+5*9=90.
    AA0,BB0=A_B_at(v0)
    u0,w0=[coeff(F,(v0-19)%QMOD) for F in FF]
    vres=[]
    for c1 in cs:
        lhs=res5([eval1(r,c1) for r in AA0],[eval1(r,c1) for r in BB0])
        rhs=c1*c1*(c1-c0m)**2*eval1(u0,c1)*eval1(w0,c1)%QMOD
        assert rhs or lhs==0
        if rhs:
            vres.append(lhs*pow(rhs,-1,QMOD)%QMOD)
    assert vres and len(set(vres))==1
    g_r.append(vres[0])
Vvar=S.symbols('V')
Vert= S.Poly(S.interpolate(list(enumerate(g_r[:5])),Vvar),Vvar,domain=S.QQ)
vl=[int(e.p)%QMOD*pow(int(e.q),-1,QMOD)%QMOD for e in Vert.all_coeffs()[::-1]]
assert len(vl)==5 and all(eval1(vl,z)==g for z,g in enumerate(g_r)) and g_r[0]!=0
assert any(fpoly(coeff(FF[0],(z-19)%QMOD)).degree()==25 and
           fpoly(coeff(FF[1],(z-19)%QMOD)).degree()==82 and g_r[z]!=0 for z in range(91))
print("full mod-257 polynomial identity; no vertical factor at v=0",flush=True)

possible=set(range(108))
for ve in (3,5,7,8,9,10,19,33,48):
    a0,b0=[fpoly(coeff(r,(ve-19)%QMOD)) for r in FF]
    pol=a0*b0
    assert pol.degree()==107
    degs=[f.degree() for f,e in pol.factor_list()[1] for _ in range(e)]
    seen={0}
    for d in degs:
        seen=seen|{x+d for x in seen}
    possible &= seen
assert possible=={0,25,82,107}, possible
a0,b0=[fpoly(coeff(r,-19%QMOD)) for r in FF]
ret=[sum(f.degree() for f,e in z.factor_list()[1] if e==1) for z in (a0,b0,a0*b0)]
assert ret==[6,20,16],ret
print("both mod-257 horizontal factors irreducible; simple v=0 intersections",ret)
print("PASS: D9 regular S1=0 certificate")
