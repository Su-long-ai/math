#!/usr/bin/env python3
"""Regress rational reciprocal cut and two literal scalar words, no random masks."""
from collections import Counter
from itertools import combinations, permutations, product


def E0(a, b):
    L = a**3 - b**3
    w = 6*L**2
    return (w+1,6*a*L,w-1,6*b*L)


def upper(E):
    return E[0]**3 - E[1]**3


def lower(E):
    return E[2]**3 - E[3]**3


def reflected(E):
    x,y,A,Z = E
    return x,y,-Z,-A


def live_location(E,F,p):
    x,y,A,Z = E
    u,v,B,W = F
    return ((x+Z-u-W)*(y+A-v-B)*(x**3+Z**3-u**3-W**3)
            *((u-x)*(v-y)-(Z-W)*(A-B))) % p != 0


def gaps(E):
    return E[0]-E[1],E[2]-E[3]


def A_words(E,F):
    j,r = gaps(E)
    k,s = gaps(F)
    # This is the original source-only reversal (Y,X;y,x).
    first = 2*(j-r)*k*s*(k-s)
    return first*(j*k-r*s),first*(j*s-r*k)


def xi(l,p):
    return (l + pow(l,-1,p)) % p


def finite():
    cells = failures = 0
    for p in (7,11,13,17,19,23):
        for a,b in product(range(1,p),repeat=2):
            assert ((a*b-1)*(a-b)%p == 0) == (xi(a,p) == xi(b,p))
        for kap in (0,7,-5):
            f = lambda x: (x**3+kap*x)%p
            signed = [(x,y,(x-y)%p,(f(x)-f(y))%p)
                      for x,y in product(range(p),repeat=2) if x != y]
            counts = Counter()
            for (_,_,j,g),(_,_,r,w) in product(signed,repeat=2):
                counts[g,(g-w)%p,xi(j*pow(r,-1,p)%p,p)] += 1
            assert max(counts.values()) <= 8*p
            cells += len(counts)
        for a,b,c,d in product(range(1,p),repeat=4):
            A = (b-a)*(d-c)*(a+d)*(c+b)
            B = (d-a)*(b-c)*(a+b)*(c+d)
            assert (A-B-2*(a-c)*(b-d)*(a*c+b*d)) % p == 0
            failures += ((a-c)*(b-d)*(a*c+b*d)) % p == 0
    return cells, failures


def fixture():
    p,q = 101,43
    old = [E0(65,27),E0(67,56),E0(118,28),E0(123,104)]
    E = list(map(reflected,old))
    assert all(upper(F)-lower(F)==2 for F in E)
    assert all(gaps(a)==gaps(b) for a,b in zip(old,E))
    G = list(map(upper,E))
    assert len(set(G))==4 and len({g%(p*q) for g in G})==1
    roots = [z for F in old for z in F]
    assert len(set(roots))==16 and len({min(z%p,-z%p) for z in roots})==16
    assert all(z % p for z in roots)
    for i,j in combinations(range(4),2):
        assert live_location(old[i],old[j],p) and live_location(old[i],old[j],q)
        P = A_words(E[i],E[j])
        assert all(z % l for z in P for l in (p,q))
    slopes = [j*pow(r,-1,p)%p for j,r in map(gaps,E)]
    assert len({xi(l,p) for l in slopes})==4 and all(l not in (1,p-1) for l in slopes)
    a,c,b,d = [(l+1)*pow(l-1,-1,p)%p for l in slopes]
    ratios = []
    for i,j in ((0,2),(0,3),(1,2),(1,3)):
        original,reversed_source = A_words(E[i],E[j])
        v=reversed_source*pow(original,-1,p)%p
        u,w=[(slopes[k]+1)*pow(slopes[k]-1,-1,p)%p for k in (i,j)]
        assert v == (w-u)*pow(u+w,-1,p)%p
        ratios.append(v)
    h,i,j,k = ratios
    assert (h*k-i*j)%p != 0 and (a*c+b*d)%p != 0
    # Also verify the all-small-factor distinguishing curl in this actual case.
    qs = [j*pow(r,-1,q)%q for j,r in map(gaps,E)]
    assert len({xi(l,q) for l in qs}) == 4
    qratios = []
    for ii,jj in ((0,2),(0,3),(1,2),(1,3)):
        U,V = A_words(E[ii],E[jj])
        qratios.append(V*pow(U,-1,q)%q)
    qq=(qratios[0]*qratios[3]-qratios[1]*qratios[2])%q
    assert qq
    return (p,q,G[0]%(p*q),slopes,[xi(l,p) for l in slopes],ratios,(h*k-i*j)%p,qq)



def old_C(E):
    return E[0]**3-E[1]**3-E[2]**3+E[3]**3


def H_literal(E,F,power):
    x,y,X,Y = E
    u,v,U,V = F
    Ct = x**3-X**3+U**3-u**3
    D=(x-u-X+U)*(y-v-Y+V)
    N=(u-x)*(v-y)-(U-X)*(V-Y)
    return Ct*N*pow(D,-1,power)%power


def tri_lifts():
    rows = [reflected(E0(a,b)) for a,b in [(65,27),(67,56),(118,28),(123,104)]]
    ans=[]
    for p in [101,43]:
        rank3=0
        for i,j in permutations(range(4),2):
            E,F=rows[i],rows[j]
            ju,ru=gaps(E)
            kv,sv=gaps(F)
            g=2*(ju-ru)*kv*sv*(kv-sv)
            u,v,U,V=F
            p2=p*p
            def out(T):
                return (H_literal(E,T,p2),*(a%p2 for a in A_words(E,T)))
            B=out(F)
            pars=[]
            for dG,dk,ds in ((1,0,0),(0,1,0),(0,0,1)):
                du=(dG-3*v*v*dk)*pow(3*(u*u-v*v),-1,p)%p
                dU=(dG-3*V*V*ds)*pow(3*(U*U-V*V),-1,p)%p
                dR=(du,du-dk,dU,dU-ds)
                lifted=tuple(z+p*k for z,k in zip(F,dR))
                assert (old_C(lifted)-old_C(F))%p2==0
                assert [(a-b)%p2 for a,b in zip((upper(lifted),*gaps(lifted)),
                                               (upper(F),*gaps(F)))]==[p*dG,p*dk,p*ds]
                deltas=[(a-b)%p2 for a,b in zip(out(lifted),B)]
                assert all(a%p==0 for a in deltas)
                pars.append(tuple(a//p for a in deltas))
            z,k,s=pars
            assert z[1:]==(0,0)
            dual=(k[1]*s[2]-s[1]*k[2])%p
            assert dual and dual == 4*(ju*ju-ru*ru)*g*g%p
            if z[0]:
                rank3+=1
        ans.append((p,rank3,12))
    return ans



def surface_rank(q):
    params=[(65,27),(67,56),(118,28),(123,104)]
    rows=[reflected(E0(a,b)) for a,b in params]
    result=[]
    for i,j in permutations(range(4),2):
        E,F=rows[i],rows[j]
        a,b=params[j]
        def lab(T):
            V=A_words(E,T)
            assert V[0]%q and V[1]%q
            return (H_literal(E,T,q*q),V[0]%(q*q),V[1]%(q*q))
        try:
            c=lab(F)
            B=[]
            for aa,bb in [(a+q,b),(a,b+q)]:
                out=lab(reflected(E0(aa,bb)))
                delta=[(g-h)%(q*q) for g,h in zip(out,c)]
                assert all(d%q==0 for d in delta)
                B.append([d//q for d in delta])
        except (ValueError,AssertionError):
            continue
        x,y=B
        normal=[(x[1]*y[2]-x[2]*y[1])%q,(x[2]*y[0]-x[0]*y[2])%q,
                (x[0]*y[1]-x[1]*y[0])%q]
        if all(normal):
            result.append((i,j,normal))
    return result



def compatible_same_theta_q(Epar,Fpar,q):
    E=reflected(E0(*Epar))
    F=reflected(E0(*Fpar))
    j,r=gaps(E)
    k,s=gaps(F)
    u,v,U,V=F
    if upper(E)%q==upper(F)%q:
        return False
    if not j*r*(j-r)*(j+r)*k*s*(k-s)*(k+s)*(u+v)*(U+V)%q:
        return False
    q2=q*q
    def lab(T):
        H=H_literal(E,T,q2)
        A,B=A_words(E,T)
        if not A*B%q:
            raise ValueError
        return (H,A%q2,B%q2)
    try:
        base=lab(F)
        vec=[]
        for aa,bb in ((Fpar[0]+q,Fpar[1]), (Fpar[0],Fpar[1]+q)):
            R=reflected(E0(aa,bb))
            L=lab(R)
            vec.append([(a-b)%q2//q for a,b in zip(L,base)])
        x,y=vec
        normal=[(x[1]*y[2]-x[2]*y[1])%q,(x[2]*y[0]-x[0]*y[2])%q,
                (x[0]*y[1]-x[1]*y[0])%q]
        du=pow(3*(u*u-v*v),-1,q)
        dU=pow(3*(U*U-V*V),-1,q)
        R=tuple(x+q*z for x,z in zip(F,[du,du,dU,dU]))
        diff=(lab(R)[0]-base[0])%q2//q
    except ValueError:
        return False
    return bool(all(normal) and diff)


def theta(E):
    return upper(E) + E[0]**3-E[2]**3



if __name__=="__main__":
    print("PASS finite field Xi state cell bounds and Cayley determinant",finite())
    print("PASS actual 16-root C=2 fixture, at old common p*q and fixed reflection",fixture())

    lifts = tri_lifts()
    assert lifts == [(101, 12, 12), (43, 11, 12)]
    print("PASS actual ordered exact-C tangent lifts (prime, triple-rank, dual-rank)", lifts)

    eta = surface_rank(47)
    assert len(eta)==12
    aux_scores = [upper(E0(a,b)) % 47 for a,b in [(65,27),(67,56),(118,28),(123,104)]]
    assert len(set(aux_scores))==4
    print('PASS all 12 true surface normals nonzero in each coordinate at auxiliary q=47', aux_scores, eta[0])

    # A true extra score mark Theta = G+W on the very same physical edge.
    E,F=[reflected(E0(a,b)) for a,b in [(65,27),(67,56)]]
    W=lambda T:T[0]**3-T[2]**3
    t=upper(E)-upper(F)
    tau=t+W(E)-W(F)
    assert t and t%101==0 and t%43==0 and t%47!=0
    assert tau and tau%47==0
    print("PASS crossed second exact mark at same p stock", t, tau)

    # Independent old pQ residues and genuine new theta residue imposed by CRT
    # on the very same polynomial chart. No edge reuses a physical root.
    rows_par=[(425679,47800),(608087,130346),(521278,52144),(412708,134737)]
    U=[reflected(E0(a,b)) for a,b in rows_par]
    GS=list(map(upper,U))
    TS=list(map(theta,U))
    roots=[x for T in U for x in T]
    assert len({abs(x) for x in roots})==16
    assert len(set(GS))==len(set(TS))==4
    assert len({g%(101*43) for g in GS})==1
    assert len({g%47 for g in GS})==4 and len({t%47 for t in TS})==1
    for Epar,Fpar in permutations(rows_par,2):
        assert compatible_same_theta_q(Epar,Fpar,47)
    print("PASS a whole actual K4 with common p,Q native t and q47 second score, all 12 directions", [g%47 for g in GS], TS[0]%47)
