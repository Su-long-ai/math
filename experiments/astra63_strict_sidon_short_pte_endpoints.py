"""Exact enumeration of the arity-three and arity-five PTE-free families."""
from itertools import combinations_with_replacement


def endpoints(p, divisor, modulus_base, power):
    return tuple(modulus_base*i + pow(i,power,p) for i in range(1,p//divisor+1))


def true_forms(A,k):
    boxes = {}
    nonzero = set()
    conflicts = tuples = 0
    for values in combinations_with_replacement(A,k):
        tuples += 1
        key = (sum(values),sum(x*x for x in values))
        y = sum(x**3 for x in values)
        if key in boxes:
            conflicts += 1
            if y != boxes[key]:
                nonzero.add(y-boxes[key])
        else:
            boxes[key] = y
    return tuples,conflicts,len(nonzero)


def first_proper(A,k):
    boxes = {}
    for values in combinations_with_replacement(A,k):
        key = (sum(values),sum(t*t for t in values))
        total = sum(t**3 for t in values)
        if key in boxes and boxes[key][0] != total:
            other_total, other = boxes[key]
            return values, other, total-other_total
        boxes.setdefault(key,(total,values))
    return None


def sidon(A):
    sums = [x+y for x,y in combinations_with_replacement(A,2)]
    return len(set(sums)) == len(sums)


def tune_quadratic_family(p, disjoint=False):
    from collections import defaultdict
    m = p//4
    groups = defaultdict(list)
    from itertools import combinations
    get = combinations if disjoint else combinations_with_replacement
    for a in get(range(1,m+1),4):
        groups[sum(a),sum(i*i for i in a)].append(a)
    for core in groups.values():
        for pos,u in enumerate(core):
            for v in core[:pos]:
                if disjoint and len(set(u+v))!=8:
                    continue
                d3 = (sum(i**3 for i in u)-sum(i**3 for i in v))%p
                d4 = (sum(i**4 for i in u)-sum(i**4 for i in v))%p
                if not d3:
                    continue
                b = (-d4*pow(2*d3,-1,p))%p
                forbidden_sum = (-3*b*pow(2,-1,p))%p
                if 3<=forbidden_sum<=3*m:
                    continue
                for c in range(p):
                    def residue(i):
                        return (i*i+b*i+c)%p
                    ur,vr = tuple(map(residue,u)),tuple(map(residue,v))
                    if sum(ur)!=sum(vr):
                        continue
                    crossed = sum(i*j for i,j in zip(u,ur))-sum(i*j for i,j in zip(v,vr))
                    sq = sum(j*j for j in ur)-sum(j*j for j in vr)
                    denom = 2*p*crossed
                    if not denom and not sq:
                        C=4
                    elif not denom or (-sq)%denom:
                        continue
                    else:
                        C=(-sq)//denom
                    if C<4:
                        continue
                    X,Y = tuple(C*p*i+r for i,r in zip(u,ur)),tuple(C*p*i+r for i,r in zip(v,vr))
                    assert sum(X)==sum(Y) and sum(t*t for t in X)==sum(t*t for t in Y)
                    shift = sum(t**3 for t in X)-sum(t**3 for t in Y)
                    if shift:
                        return b,c,C,X,Y,shift
    return None

if __name__ == "__main__":
    for p in (47,83,131):
        A = endpoints(p,4,4*p,2)
        assert sidon(A)
        lo = true_forms(A,3)
        assert lo[1:] == (0,0)
        hi = true_forms(A,4)
        print("quadratic digits p,roots,arity3,arity4 =",p,len(A),lo,hi)
    for p in (47,71,101):
        A = endpoints(p,6,20*p*p,3)
        assert sidon(A)
        lo = true_forms(A,5)
        assert lo[1:] == (0,0)
        hi = true_forms(A,6)
        print("cubic digits p,roots,arity5,arity6 =",p,len(A),lo,hi)
    for p in (191,277,397):
        A = endpoints(p,4,4*p,2)
        result = first_proper(A,4)
        print("critical arity4 exact witness search:",p,len(A),result)
        if result:
            break
    for p in (137,173,211):
        A = endpoints(p,6,20*p*p,3)
        result = first_proper(A,6)
        print("cubic height arity6 exact witness search:",p,len(A),result)
        if result:
            break
    for p in (53,79,101,137,163):
        found = tune_quadratic_family(p)
        print("tuned critical strict Sidon arity4:",p,found)
        if found:
            break

    for p in (79,101,137,163,211,251):
        found = tune_quadratic_family(p, disjoint=True)
        print("tuned critical strict Sidon arity4 disjoint:",p,found)
        if found:
            assert len(set(found[3]+found[4]))==8
            break
