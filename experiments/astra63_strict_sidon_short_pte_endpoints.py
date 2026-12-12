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
