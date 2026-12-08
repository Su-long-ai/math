"""Exact raw degree and independent finite Laurent pole-order checks."""
from sympy import Poly, cancel, discriminant, expand, gcd, resultant, symbols
g, R, j, r = symbols("g R j r")
G = j**3-3*j**2+3*j
P = g*(g-2)*(R**3+1) + R+2*R**2
gap = Poly(cancel(j**2*P.subs({g:G, R:r/j}, simultaneous=True)), j, r)
assert gap.total_degree() == 8
assert discriminant(P.subs(g,1),R)==49
N=2*j+3*r+5
lower=Poly(expand(r*(3*N**2+r**2)-4*(G-2)), j, r)
assert lower.total_degree()==3
top=lambda f: sum(c*j**a*r**b for (a,b),c in f.terms() if a+b==f.total_degree())
Df,Lf=top(gap),top(lower)
assert resultant(Df.subs(j,1),Lf.subs(j,1),r)!=0
assert Df.subs({j:0,r:1}) or Lf.subs({j:0,r:1})
base=Poly(G-2,j)
full=Poly(resultant(gap.as_expr(),lower.as_expr(),r),j)
quot=full.exquo(base)
assert full.degree()==24 and quot.degree()==21 and not quot.eval(0)==0
assert gcd(quot,base).degree()==0 and gcd(quot,quot.diff()).degree()==0

# Test all three simple G=0 lifts, the two parity cases and the extra finite root.
def check(q,a,kap,C,h):
    m=lambda x:x%q
    K=9
    zero=(0,)*(K+1)
    c=lambda x:(m(x),)+zero[1:]
    t=(0,1)+zero[2:]
    def add(x,y):return tuple(m(u+v) for u,v in zip(x,y))
    def sc(x,s):return tuple(m(s*u) for u in x)
    def mul(x,y):return tuple(m(sum(x[j]*y[i-j] for j in range(i+1))) for i in range(K+1))
    def power(x,k):
        y=c(1)
        for _ in range(k): y=mul(y,x)
        return y
    def eq(jet,root):
        gg=add(add(power(jet,3),sc(power(jet,2),-3*a)),sc(jet,3*a*a+kap))
        ggC=add(gg,c(-C))
        return add(add(add(mul(mul(gg,ggC),power(root,3)),sc(power(root,2),2)),root),mul(power(gg,h),ggC))
    roots=[x for x in range(q) if m(x**3-3*a*x*x+(3*a*a+kap)*x)==0]
    if len(roots)!=3 or any(m(3*x*x-6*a*x+3*a*a+kap)==0 for x in roots):
        return 0
    ord0=lambda x: next(i for i,z in enumerate(x) if z)
    ct=0
    for jr in roots:
        jj=add(c(jr),t)
        modes=[(0,h+(jr==0))]
        if jr==0:modes.append((-pow(2,-1,q),1))
        for rho,ex in modes:
            z=list(c(rho))
            assert eq(jj,z)[0]==0
            for i in range(1,K+1):
                old=eq(jj,z)[i]
                z[i]=1
                derivative=m(eq(jj,z)[i]-old)
                assert derivative
                z[i]=m(-old*pow(derivative,-1,q))
            assert not any(eq(jj,z))
            rr=mul(jj,z)
            assert ord0(rr)==ex
            # Unit numerator of the midpoint radicand at G=0,r=0.
            assert rr[0]==0 and m(-4*C)!=0
            ct+=1
    return ct
tests=0
for p in (13,19,31,37,43):
    for a in (1,2,3,4,5):
        for kap in (0,1,-3,7):
            for C in (2,3,4,5):
                for h in (1,2,3,4,5):
                    tests+=check(p,a,kap,C,h)
assert tests>100
print({"gap_degree":8,"hyperplane_resultant_degree":24,"spurious_score_axis":3,"raw_section_points":21,"finite_laurent_poles":tests})
