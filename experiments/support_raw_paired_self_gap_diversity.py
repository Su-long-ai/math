"""Actual raw-residue quartic self, low-gap mask, and dense-gap diagnostic."""
from collections import Counter
from itertools import product
from math import lcm
from math import factorial, prod, sqrt


def f(x, co):
    a,b,c,d = co
    return ((a*x+b)*x+c)*x+d


def pairs(A, co, p):
    return [(x,y,f(x,co)-f(y,co))
            for x in A for y in A if (x-y) % p == 0]


def convolution(a,b):
    out = Counter()
    for t, x in a.items():
        for u, y in b.items():
            out[t+u] += x*y
    return out


def energy4(coeff):
    return sum(a*a for a in convolution(coeff,coeff).values())


def paired_and_polynomial_self(A,co,p):
    counts = Counter()
    scores = {x:f(x,co) for x in A}
    for root_word in product(A,repeat=4):
        key = (sum(scores[x] for x in root_word),
               tuple(sorted(x % p for x in root_word)))
        counts[key] += 1
    sum_self = sum(v*v for v in counts.values())
    self_by_palette = Counter()
    weighted = 0
    for (_,residues),v in counts.items():
        occ = Counter(residues)
        numerical = v*v
        self_by_palette[len(occ)] += numerical
        weighted += numerical*prod(factorial(m) for m in occ.values())
    G = Counter(t for _,_,t in pairs(A,co,p))
    paired = energy4(G)
    assert paired <= sum_self <= 24*paired
    assert weighted == 24*paired
    assert all(k<=p for k in self_by_palette)
    return paired, sum_self, dict(self_by_palette)


def check_foliation(A,co,p,core):
    aa,bb,cc,dd = co
    chords = pairs(A,co,p)
    all_scores = Counter(t for _,_,t in chords)
    Z = energy4(all_scores)
    zero = all_scores[0]
    assert len(A) <= zero <= 3*len(A)
    all_nonzero = Counter(t for _,_,t in chords if t)
    offzero_cap = max(all_nonzero.values(),default=0)

    by_label = {}
    omitted = Counter()
    for x,y,t in chords:
        if not t:
            continue
        h = x-y
        assert h and h % p == 0
        AH,BH,CH = 3*aa*h, 3*aa*h*h+2*bb*h, aa*h**3+bb*h*h+cc*h
        assert AH and t == AH*y*y+BH*y+CH
        assert 4*AH*t == (2*AH*y+BH)**2+(4*AH*CH-BH*BH)
        if x in core and y in core:
            by_label.setdefault(h,Counter())[t] += 1
        else:
            omitted[t] += 1
    norm_summed = 0.0
    root_sum = 0.0
    max_quadratic_ratio = 0.0
    for h,coeff in by_label.items():
        m = sum(coeff.values())
        e = energy4(coeff)
        norm_summed += e**0.25
        root_sum += sqrt(m)
        max_quadratic_ratio = max(max_quadratic_ratio, e/m**2)
    R_bad = sum(omitted.values())
    bad_E = energy4(omitted)
    assert bad_E <= offzero_cap * R_bad**3
    assert Z**0.25 <= zero+norm_summed+bad_E**0.25+1e-8
    assert norm_summed <= max_quadratic_ratio**0.25 * root_sum + 1e-8
    return Z,zero,len(by_label),round(root_sum,6),R_bad


def signed_proper(plus,minus,co):
    def subset_sum(vals):
        z=[0]
        for y in vals:
            z += [n+y for n in z]
        return z
    left = [f(x,co) for x in plus]
    right = [f(x,co) for x in minus]
    total=sum(left)
    assert total == sum(right) and total
    L,R=subset_sum(left),subset_sum(right)
    return (all(v.count(t)==1 for v in (L,R) for t in (0,total))
            and set(L)&set(R)=={0,total})


def weighted_true_quotients():
    # This is deliberately NOT a balanced-residue fixture. The same
    # nonproper two-generator box is used across all auxiliary primes.
    A=tuple(sorted(set(range(1,151)) | {5*j+1 for j in range(40,90)}))
    co=(2,-3,-5,7)
    p=5
    m=Counter(x%p for x in A)
    Q=sum(v*v for v in m.values())
    den=lcm(*m.values())
    scores={x:f(x,co) for x in A}
    host=Counter()
    per_x={}
    all_edges=pairs(A,co,p)
    W0=max(abs(t)//p for _,_,t in all_edges)+2
    lengths=(2,2*W0+1)
    actual_edges=0
    for x,y,t in all_edges:
        if not t:
            continue
        s=t//p
        u=(x+y)%2
        v=W0+s-u
        assert 0<=u<lengths[0] and 0<=v<lengths[1]
        assert -W0+u+v==s
        per_x.setdefault(x,[]).append((y,u,v))
        actual_edges+=1
    assert max(m.values())>2*min(m.values())
    aux=(2,7,11)
    true_records=Counter()
    proportions=[]
    for ell in aux:
        total=0
        for x,edges in per_x.items():
            bins={}
            for y,u,v in edges:
                bins.setdefault((u%ell,v%ell,y%ell),[]).append((y,u,v))
            w=den//m[x%p]
            for box in bins.values():
                for y,u,v in box:
                    for z,i,j in box:
                        if scores[y]==scores[z]:
                            continue
                        assert (y-z) % (p*ell)==0
                        exact=(scores[y]-scores[z])//(p*ell)
                        assert exact and exact==-((u-i)//ell+(v-j)//ell)
                        assert abs((u-i)//ell)<=(lengths[0]-1)//min(aux)
                        assert abs((v-j)//ell)<=(lengths[1]-1)//min(aux)
                        key=(ell,y,z)
                        true_records[key]+=w
                        host[exact]+=w
                        total+=w
        F=prod(min(ell,h) for h in lengths)
        assert total/den + 1e-9 >= actual_edges**2/(3*F*Q)-3*len(A)
        proportions.append((ell,round(total/den,4)))
    assert max(true_records.values())<=den
    raw_by_s=Counter((scores[y]-scores[z])//(p*ell) for ell,y,z in true_records)
    for s,t in host.items():
        assert t<=den*raw_by_s[s]
    assert sum(host.values())==sum(true_records.values())
    print("true weighted quotient fixture",dict(m),"Q=",Q,"R=",actual_edges,
          "aux weight",proportions,"raw records",len(true_records),
          "norm output",len(host),"maximum raw per fixed signed quotient",max(raw_by_s.values()))


def main():
    pure=(1,0,0,0)
    nonpure=(2,-3,-5,7)
    roots=tuple(range(-6,7))+ (23,)
    for co in (pure,nonpure):
        data=[paired_and_polynomial_self(roots,co,p) for p in (5,7)]
        print("actual matching multiplicity",co, data)

    core=set(range(1,32))
    outliers={93*j for j in range(1,9)}
    A=tuple(sorted(core|outliers))
    all_diff={x-y for x in A for y in A}
    assert len(all_diff) >= 2*len(core)*len(outliers)
    mask_diff={x-y for x in core for y in core}
    assert len(mask_diff) == 2*len(core)-1
    for co in (pure,nonpure):
        data=[(p,check_foliation(A,co,p,core)) for p in (5,7,11,13)]
        print(f"frozen raw-gap mask ({len(A)=},{len(mask_diff)=},{len(all_diff)=})",co,data)

    base=31  # an actual prime
    sidon=tuple(2*base*x+(x*x)%base for x in range(base))
    ds=Counter(x-y for x in sidon for y in sidon if x!=y)
    assert max(ds.values()) == 1
    for p in (5,7,11,13):
        cs=pairs(sidon,pure,p)
        rn=sum(t!=0 for _,_,t in cs)
        assert rn == sum(h%p==0 for h in ds) >= base**2/p-base
        assert energy4(Counter(t for _,_,t in cs)) >= base**4
        print(f"genuine dispersed base={base},p={p},raw diversity={len(ds)},"
              f"matched nonzero={rn},trivial square-root bound saturated")

    # A genuine proper, non-diagonal self word, with all four *distinct*
    # raw residue classes and every matched score increment strictly nonzero.
    p=7
    a,b=50,100   # (1^2+7^2)*(1,2)
    d,e=-76,-82  # rotate by ((1+7i)^2)/(1+7^2)
    center=100_000
    plus=(center+a,center-a,center+b,center-b)
    minus=(center+d,center-d,center+e,center-e)
    assert a*a+b*b == d*d+e*e
    assert len(set(plus+minus))==8 and signed_proper(plus,minus,pure)
    assert len({x%p for x in plus})==4
    assert all((x-y)%p==0 and f(x,pure)!=f(y,pure)
               for x,y in zip(plus,minus))
    assert sum(f(x,pure)-f(y,pure) for x,y in zip(plus,minus))==0
    print(f"all-four-distinct actual proper self: p={p}, plus={plus}, minus={minus}")
    weighted_true_quotients()


if __name__ == "__main__":
    main()
