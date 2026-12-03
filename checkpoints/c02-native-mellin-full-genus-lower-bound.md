# C02 checkpoint — connected native-Mellin base components lift to full genus at least 2g+1

**Issue:** #23
**Branch:** `research/c02-projected-fiber-energy`
**Status:** PROVED full-carrier genus lower bound above the connected k<=3 pair-sum quotient. Scalar eighth remains OPEN on the resulting genus >=3 exact-lift carriers.

Continue `c02-native-mellin-base-genus-branch-overlap.md`.

For a smooth pair-score row

    X^3 + Y^3 + kappa(X+Y) = Lambda,

put s=X+Y and d=X-Y. The physical row is the double cover

    Y1^2 = F_Lambda(s)

with

    F_Lambda(s) = -3 s^4 - 12 kappa s^2 + 12 Lambda s,

where Y1=3 s d.

On a smooth row F_Lambda has four distinct finite roots.

Let D_M be one connected pair-sum quotient component of the native-Mellin fibre from the previous checkpoint, with k<=3 matched potential branch values. Then

    genus(D_M)=4-k

and the projection

    pi_s : D_M -> P1_s

has degree 3.

The pullback F_Lambda(s) is NOT a square in K(D_M). More strongly, the quadratic extension

    K(D_M)(sqrt(F_Lambda(s))) / K(D_M)

has at least four branch points.

Hence the first physical pair-state lift D1 has

    genus(D1) >= 2 genus(D_M) + 1.

Every full native-Mellin physical carrier maps nontrivially to D1, so its normalization Gamma satisfies

    genus(Gamma) >= 2 genus(D_M) + 1.

Therefore:

    k=3, base genus 1 -> full genus >= 3;
    k=2, base genus 2 -> full genus >= 5;
    k=1, base genus 3 -> full genus >= 7;
    k=0, base genus 4 -> full genus >= 9.

In particular:

    NO full genus-one native-Mellin component can lie over a connected k<=3 base fibre.

Thus every full genus-one / isogeny component from main's genus split must occur in the k=4 common-cover case, where the degree-3 pair-potential fibre product is reducible and one base component can have smaller projection degree.

This substantially localizes the isogeny lane: the connected branch-mismatch cases are automatically high genus before any arithmetic counting.

## 1. Four simple branch roots of the physical pair row

Starting from the pair-score equation and X=(s+d)/2, Y=(s-d)/2:

    X^3+Y^3 = (s^3+3 s d^2)/4.

Hence

    s^3 + 3 s d^2 + 4 kappa s = 4 Lambda.

Multiplying by 3s and writing Y1=3 s d gives

    Y1^2 = -3 s^4 -12 kappa s^2 +12 Lambda s.

The quartic discriminant vanishes exactly on the singular pair-score rows already removed by `c02-pair-score-row-elliptic-classification.md`. Therefore on the live smooth rows its four finite roots are simple.

## 2. Odd-degree projection prevents a square pullback

Fix one simple root alpha of F_Lambda(s). The divisor of F_Lambda has valuation 1 at s=alpha.

Consider the fibre of pi_s above alpha on D_M. If its ramification indices are e_1,...,e_r, then

    e_1+...+e_r = deg(pi_s)=3.

The pullback valuation of F_Lambda at the corresponding point is e_i.

If F_Lambda(s) were a square in K(D_M), every one of these valuations would be even. Their sum would then be even, contradicting that it equals 3.

So at least one point above each alpha has odd valuation. Since the four alpha are distinct, the quadratic extension by sqrt(F_Lambda(s)) ramifies at at least four distinct points.

## 3. Riemann-Hurwitz for the first physical lift

Let r>=4 be the number of branch points of

    D1 -> D_M.

Riemann-Hurwitz gives

    2 g(D1)-2 = 2(2 g(D_M)-2) + r.

Therefore

    g(D1) = 2 g(D_M)-1 + r/2
           >= 2 g(D_M)+1.

The full physical carrier Gamma is obtained by also adjoining the second shore square root. It either equals D1 after the two square classes coincide, or is a further degree-2 cover of D1. Since g(D1)>=3 in every k<=3 case, a further nonconstant cover cannot lower genus. Hence

    g(Gamma) >= g(D1) >= 2 g(D_M)+1.

## 4. Scope

This is a geometric genus lower bound, not an integer-point estimate. It does not claim that genus >=3 alone is target-scale.

Its main use is to eliminate a major ambiguity in the main genus split: all connected k<=3 native-Mellin quotient fibres are automatically outside the genus-one/isogeny branch. Only the reducible k=4 common-cover case can contain the full genus-one carrier.

## 5. Successor

Classify the finitely many k=4 branch-set identifications. For each common-cover component determine whether the full pair-state lift is genus one (then paid by the corrected isogeny lane) or genus >=2. The connected k<=3 cases may be treated separately by exact-lift arithmetic without repeatedly testing for hidden genus-one components.

No global STATUS.md / HANDOFF.md edit is made.