#!/usr/bin/env python3
"""Exact genuine-octet checks for the five-anchor free-gap family."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd, prod
from fractions import Fraction

PATTERNS=[(i,bits) for i in range(4) for bits in product((0,1),repeat=3)]

def evalf(coeff,x):
    a,b,c,d=coeff
    return ((a*x+b)*x+c)*x+d

def search(coeff,m,rates,t,distinct_residues,lo=9,hi=103):
    def single(rate):
        return [(x,y,evalf(coeff,x)-evalf(coeff,y))
          for x in range(lo,hi+1) for y in range(lo,hi+1)
          if x!=y and (x-y-rate*t)%m==0]
    def good(coords):
        return len(set(coords))==len(coords) and (not distinct_residues or
               len({x%m for x in coords})==len(coords))
    L=[single(rate) for rate in rates]
    P=defaultdict(list)
    for x,y,v in L[0]:
        for u,w,b in L[1]:
            if good((x,y,u,w)):
                P[v+b].append(((x,y),(u,w)))
    for x,y,v in L[2]:
        for u,w,b in L[3]:
            if not good((x,y,u,w)):
                continue
            for (a,c),(d,e) in P.get(-v-b, ()):
                if good((a,c,d,e,x,y,u,w)):
                    return ((a,c),(d,e),(x,y),(u,w))
    return None

def pattern_slots(i,bits):
    return [(i,0),(i,1)]+[(j,b) for j,b in zip((j for j in range(4) if j!=i),bits)]

def conv(A,k):
    out=Counter({0:1})
    for bank in A[:k]:
        nxt=Counter()
        for y,w in out.items():
            for x in bank:
                nxt[x+y]+=w
        out=nxt
    return out

def counts(coeff,E,m,pairs):
    lanes=[[[x for x in E if x%m==u%m] for u in pair] for pair in pairs]
    ns=[[len(D) for D in pair] for pair in lanes]
    moment={}
    for A in {tuple(C) for pair in lanes for C in pair}:
        weighted=[evalf(coeff,x) for x in A]
        C3=conv([weighted]*3,3)
        C4=conv([weighted]*4,4)
        t6=sum(w*w for w in C3.values())
        t8=sum(w*w for w in C4.values())
        assert t8<=len(A)**2*t6
        moment[A]=t8,t6
    left=conv([[evalf(coeff,x) for x in a[0]] for a in lanes],4)
    right=conv([[evalf(coeff,x) for x in a[1]] for a in lanes],4)
    records=sum(v*right[k] for k,v in left.items())
    assert records and records**8<=prod(moment[tuple(A)][0] for pair in lanes for A in pair)
    assert records**8<=prod(len(A)**2*moment[tuple(A)][1] for pair in lanes for A in pair)
    cover=Counter(s for i,bits in PATTERNS for s in pattern_slots(i,bits))
    assert set(cover.values())=={20} and len(cover)==8
    freeprod=prod(prod(ns[j][b] for j,b in pattern_slots(i,bits)) for i,bits in PATTERNS)
    assert freeprod==prod(z**20 for pair in ns for z in pair)
    return lanes,records

def linear_check(coeff,m,rates,t,pairs,rosters):
    ctr=0
    for i,bits in PATTERNS:
        slots=pattern_slots(i,bits)
        for choices in product(*(rosters[j][side] for j,side in slots)):
            xy=dict(zip(slots,choices))
            gap=xy[i,0]-xy[i,1]
            if not gap:
                continue
            freerat=Fraction(gap,rates[i])
            predicted=[]
            for j in range(4):
                h=rates[j]*freerat
                x,y=(xy[j,0],xy[j,0]-h) if (j,0) in xy else (xy[j,1]+h,xy[j,1])
                predicted.append((x,y))
            incr=[evalf(coeff,x)-evalf(coeff,y) for x,y in predicted]
            assert all(s!=0 for s in incr)
            assert all((s>0)==(incr[0]>0) for s in incr)
            N=sum(incr)*rates[i]**3
            assert N.denominator==1 and N and N.numerator%m==0
            ts=[s for s in range(m) if (rates[i]*s-gap)%m==0]
            assert t%m in ts and len(ts)==gcd(m,rates[i])
            ctr+=1
    return ctr

# Integer polynomials, low coefficients first, exact Sylvester with Bareiss.
def trim(xs):
    return tuple(xs[:next((i for i in range(len(xs),0,-1) if xs[i-1]),1)])

def add(P,Q):
    return trim([(P[i] if i<len(P) else 0)+(Q[i] if i<len(Q) else 0)
                 for i in range(max(len(P),len(Q)))])

def neg(P):
    return tuple(-a for a in P)

def mul(P,Q):
    R=[0]*(len(P)+len(Q)-1)
    for i,a in enumerate(P):
        for j,b in enumerate(Q):
            R[i+j]+=a*b
    return trim(R)

def evalp(P,t):
    out=0
    for a in P[::-1]:
        out=out*t+a
    return out

def pred_f(coeff,P):
    out=(0,)
    for a in coeff:
        out=add(mul(out,P),(a,))
    return out

def resultant(P,Q):
    P,Q=trim(P),trim(Q)
    if not any(P) or not any(Q):
        return 0
    n,m=len(P)-1,len(Q)-1
    N=n+m
    A=[]
    for C,k in ((P,m),(Q,n)):
        for i in range(k):
            A.append([0]*i+list(C[::-1])+[0]*(N-i-len(C)))
    if not A:
        return 1
    den=sgn=1
    for k in range(N-1):
        i=next((i for i in range(k,N) if A[i][k]),None)
        if i is None:
            return 0
        if i!=k:
            A[i],A[k]=A[k],A[i]
            sgn=-sgn
        r=A[k][k]
        for i in range(k+1,N):
            for j in range(k+1,N):
                v=A[i][j]*r-A[i][k]*A[k][j]
                assert v%den==0
                A[i][j]=v//den
            A[i][k]=0
        den=r
    return sgn*A[-1][-1]

def primary(coeff,P,xy,i):
    S=(evalf(coeff,xy[i,0])-evalf(coeff,xy[i,1]),)
    for j in range(4):
        if j==i: continue
        if (j,1) in xy:
            z=xy[j,1]
            D=add(pred_f(coeff,add((z,),P[j])),(-evalf(coeff,z),))
        else:
            z=xy[j,0]
            D=add((evalf(coeff,z),),neg(pred_f(coeff,add((z,),neg(P[j])))))
        S=add(S,D)
    return resultant(add(P[i],(xy[i,1]-xy[i,0],)),S),S

def secondary(P,xy,i,j,h):
    return resultant(add(P[i],(xy[i,1]-xy[i,0],)),add(P[j],(-h,)))

def polycase(coeff,m,pairs):
    h=[x-y for x,y in pairs]
    hh=[h[0],pairs[2][0]-pairs[1][1],pairs[1][0]-pairs[2][1],h[3]]
    P=[(h[0],-1,1)]
    for j in range(1,4):
        P.append((hh[j],h[j]+j*m-hh[j]-1,1))
    assert all((evalp(P[j],1)-h[j])%m==0 for j in range(4))
    i,bits=0,(1,1,1)
    slots=pattern_slots(i,bits)
    actual={(j,s):pairs[j][s] for j,s in slots}
    assert primary(coeff,P,actual,i)[0]==0
    assert secondary(P,actual,i,1,h[1])!=0 and secondary(P,actual,i,1,h[1])%m==0
    for i,j in ((0,1),(1,0),(2,0),(3,1)):
        C={k:pairs[k[0]][k[1]] for k in pattern_slots(i,(1,1,1))}
        assert secondary(P,C,i,j,h[j])!=0
    # The same true record is unmarked-forecastable under a different family at all p.
    all_pred=[(u, j+1,1) for j,u in enumerate(h)]
    for i,bits in PATTERNS:
        xy={(j,b):pairs[j][b] for j,b in pattern_slots(i,bits)}
        assert primary(coeff,all_pred,xy,i)[0]==0
        assert all(secondary(all_pred,xy,i,j,h[j])==0 for j in range(4) if j!=i)

    # Test all roster anchors under the nonlinear label, including invented completions.
    stock=sorted({z for xy in pairs for z in xy}|{z+m for xy in pairs for z in xy})
    lanes,records=counts(coeff,stock,m,pairs)
    tests=bad=integer_nonzero=0
    for i,bits in PATTERNS:
        sl=pattern_slots(i,bits)
        for xx in product(*(lanes[j][s] for j,s in sl)):
            xy=dict(zip(sl,xx))
            if xy[i,0]==xy[i,1]: continue
            R,S=primary(coeff,P,xy,i)
            assert evalp(S,1)%m==0 and R%m==0
            if not R:
                bad+=1
                for j in range(4):
                    if j==i: continue
                    fromside=0 if (j,0) in xy else 1
                    anchor=xy[j,fromside]
                    # D+1 distinct extra raw representatives of the same residue.
                    bank=[pairs[j][1-fromside]+b*m for b in range(3)]
                    candidates=[secondary(P,xy,i,j,(anchor-v if fromside==0 else v-anchor)) for v in bank]
                    assert all(R2%m==0 for R2 in candidates)
                    assert any(R2 for R2 in candidates)
            else: integer_nonzero+=1
            tests+=1
    # Retain a single solid label with singleton leaves to exercise a truly thin completion.
    assert len({z%m for xy in pairs for z in xy})==8
    return dict(P=P,tests=tests,R_zero=bad,R_nonzero=integer_nonzero,records=records,
                actual_extra_resultant=secondary(P,actual,0,1,h[1]))

def exceptional():
    m=113
    C=(1,0,-163,0)
    pairs=[(z+1,z) for z in (0,3,8,11)]
    assert len({u for pair in pairs for u in pair})==8
    assert sum(evalf(C,x)-evalf(C,y) for x,y in pairs)==0
    assert all((x-y-1)%m==0 for x,y in pairs)
    assert sum(evalf(C,y+1)-evalf(C,y) for _,y in pairs)==0
    return pairs


def hand_certificates():
    # Checked direct by D1=-9, D3=12483 and all eight residues different.
    coeff=(1,0,1387,0); m=13
    pairs=((42,41),(45,44),(35,34),(1,13))
    value=lambda k:sum(x**k-y**k for x,y in pairs)
    assert value(1)==-9 and value(3)==12483 and value(3)+1387*value(1)==0
    assert len({u%m for pair in pairs for u in pair})==8
    E={z for p in pairs for z in p}
    lanes,_=counts(coeff,sorted(E|{z+m for z in E}),m,pairs)
    mob=0
    for i,bits in PATTERNS:
        sl=pattern_slots(i,bits)
        for anchors in product(*(lanes[j][s] for j,s in sl)):
            xy=dict(zip(sl,anchors))
            x,y=xy[i,0],xy[i,1]
            assert gcd(x*y-1,m)==1
            u=Fraction(y+x*y-x,x*y-1)
            assert (u.numerator-u.denominator)%m==0
            assert gcd((1-u*(u-1)).numerator,m)==1
            delta=0
            for j in range(4):
                if j==i:
                    X,Y=x,y
                elif (j,1) in xy:
                    Y=xy[j,1]
                    assert gcd(((u-1)*Y+1).numerator,m)==1
                    X=(Y+u)/((u-1)*Y+1)
                else:
                    X=xy[j,0]
                    assert gcd((X*(u-1)-1).numerator,m)==1
                    Y=(u-X)/(X*(u-1)-1)
                delta+=evalf(coeff,X)-evalf(coeff,Y)
            assert gcd(delta.denominator,m)==1 and delta.numerator%m==0
            mob+=1
    assert (54-41)%m==0 and 54!=41   # a genuine extra root in an anchored leaf
    print('HAND PRIME',dict(octet=pairs,mobius_anchors=mob,nonlinear=polycase(coeff,m,pairs)),flush=True)

    coeff=(1,0,4562,0); m=10
    comp=((12,10),(18,14),(17,11),(93,95))
    value=lambda k:sum(x**k-y**k for x,y in comp)
    assert value(1)==10 and value(3)==-45620 and value(3)+4562*value(1)==0
    assert len({u%m for pair in comp for u in pair})==8
    E={z for p in comp for z in p}
    lanes,_=counts(coeff,sorted(E|{z+m for z in E}),m,comp)
    total=linear_check(coeff,m,(2,4,6,8),1,comp,lanes)
    print('HAND COMPOSITE',dict(octet=comp,anchors=total,
              nonlinear=polycase(coeff,m,comp)),flush=True)


def batch_affine_and_curve_tests():
    tri=lambda Y:(Y[0]+Y[1],Y[1]+Y[2],Y[2])
    calc=lambda f, X, Y: sum(evalf(f,x)-evalf(f,y) for x,y in zip(X,Y))
    plus=lambda x,y:tuple(a+b for a,b in zip(x,y))
    cf=(1,0,1387,0)
    c=evalf(cf,42)-evalf(cf,41)
    X,Y=(45,35,1),(44,34,13)
    assert c==6554 and c+calc(cf,X,Y)==0
    XP=plus(tri(Y),(-20,1,1))
    assert XP==(58,48,14) and c+calc(cf,XP,Y)==228540
    assert (c+calc(cf,XP,Y))%13==0 and all((x-v)%13==0 for x,v in zip(X,XP))
    # Three double-valued genuine physical curves with different coefficients.
    menus=[(x+13,x+1) for x in X]
    curve_R=prod(c+calc(cf,V,Y) for V in product(*menus))
    assert curve_R>0 and curve_R%13==0

    # Batch rank-2 inverse line: anisotropic and a truly score-flat isotropic case.
    R2=((Y[0]+Y[1])+(-20),Y[1]+1,Y[1]-20)
    assert R2==(58,35,14) and c+calc(cf,R2,Y)==142792
    assert (X[2]-X[1])-(-20-1)==-13
    roots=[v for v in range(13) if (c+calc(cf,X,(44,34,v)))%13==0]
    assert 0 in roots and len(roots)<=3
    iso_b=(-20,9,-12)
    for t in range(13):
        W=(Y[0]+t,Y[1]-t,Y[2])
        pred=plus((W[0]+W[1],W[2],W[0]+W[1]+W[2]),iso_b)
        assert all((a-b)%13==0 for a,b in zip(pred,X))
        assert (c+calc(cf,X,W))%13==0

    # Actual R=0 with physical sixth-root certificate, not an exact record.
    cf2=(1,0,-7,0)
    c2=evalf(cf2,9)-evalf(cf2,14)
    X2,Y2=(11,31,10),(21,26,15)
    swap=(31,11,10)
    assert c2==-1980 and c2+calc(cf2,X2,Y2)==0
    XP2=plus(tri(Y2),(-16,-30,-5))
    assert XP2==swap and c2+calc(cf2,XP2,Y2)==0
    assert all((x-v)%5==0 for x,v in zip(X2,XP2)) and X2[0]-XP2[0]==-20
    menus2=[(x,x+1) for x in swap]
    assert prod(c2+calc(cf2,V,Y2) for V in product(*menus2))==0
    second=(X2[0]-menus2[0][0])*(X2[0]-menus2[0][1])
    assert second==420 and second%5==0

    # An irreducible finite H chart with genuine parameter root 6 mod17.
    c3=evalf(cf2,32)-evalf(cf2,81)
    X3,Y3=(104,9,12),(85,24,10)
    assert c3+calc(cf2,X3,Y3)==0
    S=(c3-sum(evalf(cf2,y) for y in Y3),)
    for x in X3:
        S=add(S,pred_f(cf2,(x-6,1)))
    hres=resultant((-2,0,1),S)
    assert evalp(S,6)==0 and (6*6-2)%17==0 and hres!=0 and hres%17==0
    print('BATCH CURVES',dict(batch_R=228540,quadratic_curve_R=curve_R,rank2_R=142792,
          anisotropic_inverse_roots=roots,isotropic_inverse_roots=13,
          rank2_image_certificate=-13,batch_R_zero_extra=-20,
          quadratic_R_zero_extra=second,H_quadratic_resultant=hres),flush=True)

def main():
    batch_affine_and_curve_tests()
    hand_certificates()
    cases=[
        ((1,0,0,0),13,(1,1,1,1),1,True,9,121),
        ((1,0,-7,0),17,(1,1,1,1),2,True,9,121),
        ((1,0,-7,0),5,(1,1,1,1),0,False,9,100),
        ((1,0,0,0),15,(3,6,9,12),1,True,10,125),
        ((-2,5,11,7),17,(-2,-3,-5,-7),2,True,10,125),
    ]
    first=None
    for coeff,m,rate,t,distinct,lo,hi in cases:
        P=search(coeff,m,rate,t,distinct,lo,hi)
        assert P is not None,(coeff,m,rate,t)
        E0={z for pair in P for z in pair}
        E=sorted(E0|{x+m for x in E0})
        lanes,num=counts(coeff,E,m,P)
        print('LINEAR',dict(coeff=coeff,m=m,rates=rate,t=t,octet=P,roster=len(E),
                             true_marked_octets=num,anchors=linear_check(coeff,m,rate,t,P,lanes)),flush=True)
        if first is None:
            first=coeff,m,P
    print('NONLINEAR',polycase(*first),flush=True)
    print('INFINITE-MARK PHYSICAL EXCEPTION',exceptional(),flush=True)
if __name__=='__main__':
    main()
