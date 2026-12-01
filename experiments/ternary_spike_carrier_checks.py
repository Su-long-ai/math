"""Exact actual-A carrier checks; finite data do not prove divisor bounds."""
from collections import Counter
from itertools import product
from math import isqrt


def powerful_box(a_limit,b_limit,cap):
    out={}
    for b in range(1,b_limit+1):
        if any(b%(s*s)==0 for s in range(2,isqrt(b)+1)):continue
        for a in range(1,min(a_limit,isqrt(cap//b**3))+1):
            s=a*a*b**3
            assert s not in out
            out[s]=(a,b)
    return out


def study(A,k,e):
    P=lambda x:x**3+k*x
    B=list(map(P,A));D=Counter(x-y for x,y in product(B,repeat=2))
    r=Counter(x+y+z for x,y,z in product(B,repeat=3))
    h=B[1]-B[0]
    carriers=[(0,1),(h,1),(1,2),(2+h,3),(-2,4),(0,7)]
    limit=max(r)
    S=[{} for i in carriers]
    for i,(c,d) in enumerate(carriers):
        for x in range(1,limit+1):
            s=c+d*x**e
            if s>limit:break
            if s in r and all(s not in S[j] for j in range(i)):
                S[i][s]=x
    g={s:r[s] for C in S for s in C}
    conv=Counter()
    for s,w in g.items():
        for b in B:conv[s+b]+=w
    exact=sum(w*w for w in conv.values())
    diag=len(B)*sum(w*w for w in g.values())
    norm_regular=0;norm_zero=0;max_normal_fibre=0;real_h=0
    for (i,Si),(j,Sj) in product(enumerate(S),repeat=2):
        ci,di=carriers[i];cj,dj=carriers[j]
        counts=Counter()
        for s,x in Si.items():
            for t,y in Sj.items():
                h=s-t
                if not h or not D[h]:continue
                assert di*x**e-dj*y**e==h-ci+cj
                if h==ci-cj:norm_zero+=r[s]*r[t]*D[h]
                else:
                    norm_regular+=r[s]*r[t]*D[h]
                    counts[h]+=1
        real_h+=len(counts)
        max_normal_fibre=max(max_normal_fibre,max(counts.values(),default=0))
    assert exact==diag+norm_zero+norm_regular
    # Verify the parameter identity and the simultaneous finite union covering.
    pw=powerful_box(limit,int(limit**(1/3))+3,limit)
    assert all(a*a*b**3==s and min(a,b)**5<=s for s,(a,b) in pw.items())
    assert all(s in {a*a*b**3} for s,(a,b) in pw.items())
    return (len(g),diag,norm_zero,norm_regular,max_normal_fibre,real_h,len(pw),sum(r[s] for s in pw))


if __name__=='__main__':
    for A,k in [(range(1,21),0),(range(1,26),1),(range(2,29,2),-2)]:
        for e in (2,3,4):print(len(A),k,e,study(A,k,e))
