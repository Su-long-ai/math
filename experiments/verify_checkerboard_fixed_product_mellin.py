#!/usr/bin/env python3
"""Checks literal vertical data on a product class; not an empirical Weil proof."""
from itertools import combinations, permutations, product
from sympy import Poly, cancel, expand, symbols

def symbolic():
    P,k,u,r,y,x,s,V,j,a,b,Q,z = symbols("P k u r y x s V j a b Q z")
    h=r*(3*u*u+r*r+4*k)/4
    v2=(4*h-(P/r)**3-4*k*(P/r))/(3*P/r)
    rhs=(r*r-P)*(r**4+(P+4*k)*r*r+P*P)/(3*P*r*r)
    assert cancel(v2-r*r*u*u/P-rhs)==0
    vv=cancel((v2.subs(u,x+y)).subs(r,x-y))
    assert cancel((vv/y**4).subs(y,1/y)).subs(y,0)==4/(3*P)
    hp=lambda x,j:x**3+k*x-(x-j)**3-k*(x-j)
    el=Poly(cancel(j**3*(hp(x,j)-hp(z,Q/j))),j)
    assert el.degree()==6 and el.LC()==1
    assert cancel(r/(j-r)+a/(a-s)-(s/(a-s)+j/(j-r)))==0

def numden(c,e,p,k):
    a,b=c
    x,y=e
    f=lambda x:x**3+k*x
    Q=lambda x,y:x*x+x*y+y*y+k
    return (((a-b)*Q(x,y)-(x-y)*Q(a,b))*(f(x)-f(a)))%p, \
            ((x-a)*Q(y,b)-(y-b)*Q(x,a))%p

def norm_test(p,k,c,cp,d,dp,P):
    # Arithmetic in F_p[V]/(V^2=delta); a nonzero norm works simultaneously
    # on both roots, also when neither root lies in F_p.
    x=c[0]
    inv=lambda x:pow(x%p,-1,p)
    good, nonsplit, split, bad=0,0,0,0
    f=lambda x:(x*x*x+k*x)%p
    for y in range(p):
        r=(x-y)%p
        if not r:
            bad+=1
            continue
        s=P*inv(r)%p
        h=(f(x)-f(y))%p
        delta=(4*h-s**3-4*k*s)*inv(3*s)%p
        if not delta:
            bad+=1
            continue
        z,w=(s*inv(2)%p,inv(2)),(-s*inv(2)%p,inv(2))
        C=lambda q:(q%p,0)
        add=lambda a,b:((a[0]+b[0])%p,(a[1]+b[1])%p)
        sub=lambda a,b:((a[0]-b[0])%p,(a[1]-b[1])%p)
        mult=lambda a,b:((a[0]*b[0]+delta*a[1]*b[1])%p,
                         (a[0]*b[1]+a[1]*b[0])%p)
        Q=lambda a,b:add(add(add(mult(a,a),mult(a,b)),mult(b,b)),C(k))
        F=lambda a:add(mult(a,mult(a,a)),mult(C(k),a))
        norm=lambda a:(a[0]**2-delta*a[1]**2)%p
        def parts(chord):
            a,b=map(C,chord)
            return (mult(sub(mult(sub(a,b),Q(z,w)),mult(sub(z,w),Q(a,b))),
                         sub(F(z),F(a))),
                    sub(mult(sub(z,a),Q(w,b)),mult(sub(w,b),Q(z,a))))
        gd=[norm(part) for d0 in (d,dp) for part in parts(d0)]
        first_old=(c[0]-c[1])*(x*x+x*y+y*y+k)-(x-y)*(c[0]**2+c[0]*c[1]+c[1]**2+k)
        first_der=(3*x*x+k)%p
        first_new=numden(cp,(x,y),p,k)
        if (not all(gd) or not first_old%p or not first_der
              or (y-c[1])%p==0 or not all(first_new)):
            bad+=1
            continue
        assert (c[0]-cp[0])%p and f(c[0])!=f(cp[0])
        # Exclude additive poles only after the simple Kummer norm check.
        if r in ((c[0]-c[1])%p,(cp[0]-cp[1])%p) or \
           s in ((d[0]-d[1])%p,(dp[0]-dp[1])%p):
            bad+=1
            continue
        good+=1
        if pow(delta,(p-1)//2,p)==1:
            split+=1
            # Direct check at both rational sheets in this case.
            for v in (v for v in range(p) if v*v%p==delta):
                u=((v+s)*inv(2)%p,(v-s)*inv(2)%p)
                assert all(numden(d,u,p,k)) and all(numden(dp,u,p,k))
        else:
            nonsplit+=1
    assert good+bad==p and split+nonsplit==good
    return good,split,nonsplit

def actual_53():
    p,t=53,1855
    ch={}
    for x,y in permutations(range(1,27),2):
        ch.setdefault(x**3-y**3,[]).append((x,y))
    inv=lambda x:pow(x%p,-1,p)
    rows=[]
    for g,aa in ch.items():
        for a,b in product(aa,ch.get(g-t,[])):
            if len(set(a+b))!=4:
                continue
            j,k=(a[0]-a[1])%p,(b[0]-b[1])%p
            assert (a[0]**3-a[1]**3-b[0]**3+b[1]**3)%p==0
            if j*j%p==k*k%p or not all(numden(a,b,p,0)):
                continue
            rows.append((a,b,j,k,g%p))
    both,distinct,res=0,0,[0,0,0]
    for (a,b,j,k,g),(c,d,r,s,h) in combinations(rows,2):
        if len(set(a+b+c+d))!=8 or j==r or k==s or g==h:
            continue
        parts=[numden(c0,d0,p,0) for c0,d0 in ((a,b),(c,d),(a,c),(b,d))]
        if not all(i and j for i,j in parts):
            continue
        H=(g-h)*(r*inv(j-r)+k*inv(k-s))%p
        assert H==(g-h)*(s*inv(k-s)+j*inv(j-r))%p
        product_c=r*s%p
        if j*k%p==product_c:
            assert H==0
            both+=1
        else:
            distinct+=1
        for i,n in enumerate(norm_test(p,0,a,c,b,d,product_c)):
            res[i]+=n
    assert both>0 and distinct>0
    return both,distinct,res

if __name__=="__main__":
    symbolic()
    same,different,exact=actual_53()
    checks=[norm_test(p,k,(3,7),(4,11),(13,17),(18,23),P)
            for p,k,P in product((53,59,83,107),(0,-3,7),(1,5,7))]
    combined=[sum(c[i] for c in checks)+exact[i] for i in range(3)]
    assert combined[1]>0 and combined[2]>0
    print("original fixed-product regression PASS:",same,"same product physical pairs;",
          different,"different product physical pairs;",combined[0],
          "good exact private slices, including",combined[2],"nonsplit")
