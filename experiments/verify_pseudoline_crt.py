#!/usr/bin/env python3
import math,random
from itertools import combinations
from collections import defaultdict
from fractions import Fraction
import sympy
rng=random.Random(109119)
def cbrt(t):return math.copysign(abs(t)**(1/3),t)
def modchecks():
    cases=0;edges=0;snapcount=0;maxgraph=0
    for q1,q2,X in [(7,11,41),(11,19,72),(13,17,89),(17,23,124)]:
        Q=q1*q2;I=q1-1;J=q2-1
        for rep in range(90):
            # Pick an actual anchor, selecting d1/d2 of realistic score scale,
            # so B forces an honest on-box edge in every run.
            A=q2*rng.randrange(X**3//(I*q2*2),X**3//(I*q2)+1)
            C=q1*rng.randrange(X**3//(J*q1*2),X**3//(J*q1)+1)
            if A%q1==0 or C%q2==0:continue
            d3=Q;H=rng.randint(2,6)
            x0=rng.randint(X,2*X)
            i0,j0,k0=rng.randrange(I),rng.randrange(J),rng.randrange(H)
            B=x0**3-A*i0-C*j0-d3*k0
            groups=defaultdict(list)
            for x in range(X,2*X+1):
                i=((x**3-B)*pow(A,-1,q1))%q1
                j=((x**3-B)*pow(C,-1,q2))%q2
                t=x**3-B-A*i-C*j
                if i>=I or j>=J or t%d3 or not 0<=t//d3<H:continue
                rs1=[r for r in range(q1) if (r**3-B-A*i)%q1==0]
                rs2=[r for r in range(q2) if (r**3-B-C*j)%q2==0]
                assert len(rs1)<=3 and len(rs2)<=3
                U=(x%q1*q2*pow(q2,-1,q1))%Q
                V=(x%q2*q1*pow(q1,-1,q2))%Q
                e=(x-U-V)//Q
                assert x==U+V+e*Q
                groups[rs1.index(x%q1),rs2.index(x%q2),e].append((i,j,x,U,V))
                edges+=1
            assert any(any(edge[2]==x0 for edge in group) for group in groups.values())
            # Geometry check by direct high precision of the actual gap identity
            for group in groups.values():
                maxgraph=max(maxgraph,len(group))
                assert len({(i,j)for i,j,*_ in group})==len(group)
                for i,j,x,U,V in group:
                    assert abs(cbrt(B+A*i+C*j)-x)<=3*d3*H/X**2
            cases+=1
    print('actual anchored rank-3 CRT boxes:',cases,'verified edges:',edges,'maximum same-residue-pair/wrap graph edges:',maxgraph)
def thickgeometry():
    cases=0;gaps=0;inc=0
    for rep in range(140):
        I,J=rng.randrange(3,14),rng.randrange(4,16)
        X=rng.randrange(100,1000); B=1.9*X**3
        a=.8*X**3/I; b=(1.1 if rep%2 else -.4)*X**3/J
        if rep%3==0:a=-.2*X**3/I
        u=[rng.uniform(-.2*X,.2*X) for _ in range(I)]
        G=[[cbrt(B+a*i+b*j)-u[i] for j in range(J)] for i in range(I)]
        dmin=min(abs((G[i+1][j+1]-G[i][j+1])-(G[i+1][j]-G[i][j])) for i in range(I-1) for j in range(J-1))
        eps=dmin/4.1
        # Choose one true column point first, snap all near incidences to it,
        # perturb every other vertex adversarially at the full allowed radius.
        vals=[G[rng.randrange(I)][j]+rng.uniform(-eps,eps) for j in range(J)]
        F=[]
        for i in range(I):
            row=[]
            for j in range(J):
                if abs(G[i][j]-vals[j])<=eps:
                    inc+=1;row.append(vals[j])
                else:row.append(G[i][j]+(-1)**(i+j)*eps)
            F.append(row)
        for i,ip in combinations(range(I),2):
            differences=[F[i][j]-F[ip][j] for j in range(J)]
            sig=1 if differences[-1]>differences[0] else -1
            assert all(sig*(b-a)>0 for a,b in zip(differences,differences[1:]))
            gaps+=J-1
        cases+=1
    print('adversarial perturbed inverse-cubic grids:',cases,'exact snapping incidences:',inc,'pairwise monotonic gaps:',gaps)
def arithmetic():
    for p in (2,3,5):
        n=p**30;L=p**20;X=n*n
        q1=int(sympy.nextprime(p**33));q2=int(sympy.nextprime(2*p**33))
        u=int(sympy.nextprime(p**127));v=int(sympy.nextprime(2*p**127));w=int(sympy.nextprime(p**60))
        d1=q2*u;d2=q1*v;d3=q1*q2*w;delta=d3*L
        assert math.gcd(d1,d2)==1 and math.gcd(d1,d3)==q2 and math.gcd(d2,d3)==q1
        assert q1*q2>X and min(q1,q2)>L*n**.01
        R=Fraction(7000*delta*X**3,d1*d2)
        S=math.isqrt((R.numerator+R.denominator-1)//R.denominator)+1
        assert S<=L and S*S>=R
        print('prime witness:',p,'; near-parallel ratio exponent',round(math.log(delta*X**3/(d1*d2),n),6),'; sqrt-coarsening exponent',round(math.log(S,n),6))
if __name__=='__main__':modchecks();thickgeometry();arithmetic()

def dense_crt_only():
    # Intentionally broad physical k range: isolates CRT branch and wrap
    # bookkeeping, and is NOT a claimed example for the thin curvature bound.
    triples=0;maxsame=0
    for q1,q2 in [(5,11),(7,13),(11,17),(13,19)]:
        Q=q1*q2; X=Q
        C,D=q2,q1;B=0;H=(2*X)**3//Q+1
        groups=defaultdict(set)
        for x in range(X,2*X+1):
            i=x**3*pow(C,-1,q1)%q1;j=x**3*pow(D,-1,q2)%q2
            k=(x**3-C*i-D*j)//Q
            assert x**3==C*i+D*j+Q*k and 0<=k<H
            rs=[r for r in range(q1) if (r**3-C*i)%q1==0]
            cs=[r for r in range(q2) if (r**3-D*j)%q2==0]
            U=(x%q1*q2*pow(q2,-1,q1))%Q;V=(x%q2*q1*pow(q1,-1,q2))%Q;e=(x-U-V)//Q
            assert U+V+e*Q==x
            group=groups[rs.index(x%q1),cs.index(x%q2),e]
            assert (i,j) not in group;group.add((i,j));triples+=1
        maxsame=max(maxsame,max(map(len,groups.values())))
    print('dense broad-box CRT-only validation (not a thin-graph claim):',triples,'exact actual edges; largest single index/wrap group:',maxsame)
if __name__=='__main__':dense_crt_only()
