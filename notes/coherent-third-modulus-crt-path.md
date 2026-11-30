# A common outer stride closes both crossed inner contacts

This is a coherent-modulus variant of the
[mixed path with independent outer stride](mixed-crt-path-with-independent-stride.md).
The chosen outer stride \(m\) now also divides the actual
top-contact length on the inner path. Exact agreement of the
two scalar levels then forces the **other** crossed inner
score to be \(m\)-divisible. For pure cubes and a squarefree
product of inert primes this also forces the other actual
crossed length to be \(m\)-divisible. The original large
\(q\)-contact remains independent; it is not forced to close.

Use the same fixed cubic tail, \(n\asymp\sqrt M\),
\(T\ge n^{5+\delta}\), and real prime bands
\(p\asymp P_1=n^a,\ q\asymp P_2=n^b\).
Choose distinct moduli \(m\) from a band \(\mathcal M\) of
size \(\gg R_0/(\log n)^C\), \(m\asymp R_0=n^\kappa\),
with fixed \(0<\kappa<\min(a,b)\).
Impose the strict margins
\[
 \begin{split}
 a+b&>1,\qquad 2a<1+\delta,\\
 b+2\kappa&<1/2+\delta/2,\qquad
 a+b+2\kappa<1+\delta.                                \tag{1}
 \end{split}
\]
For the balanced choice \(a=b=1/2+\delta/8\), this allows
\(0<\kappa<3\delta/16\). Asymmetric near-balanced bands allow
any fixed \(0<\kappa<\delta/2\) by taking
\(a=1/2+\delta/2-\tau,\ b=1/2-\delta/2+2\tau\) and sufficiently
small \(\tau>0\).

Then there are
\[
            \gg T/(P_1R_0^2(\log n)^{C+2})             \tag{2}
\]
ordered labelled true all-eight-distinct scalar collisions
on the full public predicate with unequal nonzero actual
resultants. Write their inner block as \((x,y';y,x')\);
the two \(p\)-chords are \((x,y),(x',y')\), their
two signed scores are subtracted, and their actual top
contact satisfies
\[
       x\equiv x'\pmod {qm}.
\]
The outer block has two actual \(m\)-stride chords, at the
same true nonzero scalar \(d\) as the inner block, so that
\(pm\mid d\). In all cases
\[
                   P(y)\equiv P(y')\pmod m.            \tag{3}
\]
For a pure cube, suppose every \(m\) is squarefree with
prime factors \(2\bmod3\). Such a band of the required
cardinality can be made, for example, by using any fixed
number of inert prime factors in prescribed distinct
bands whose exponents sum to \(\kappa\). Cubing is a
bijection modulo each prime and hence modulo \(m\), so
(3) gives \(y\equiv y'\pmod m\). This is an actual pair
of incompatible opposite-sign slot matchings, one on
\(p\) and one on \(m\). The two \(p\)-rows are distinct,
but the two \(m\)-columns might coincide. No four-distinct
\(p\times m\) residue vertices are claimed.

In this pure-cube case the ordinary four-point resultants
obey \(p^2q m^2\mid R\) and \(m^2\mid R'\); the inner
ordinary, square, and scalar defects are divisible by
\(pm\). The factors \(p,q,m\) are pairwise coprime.
For inert \(q\) the original path remains open precisely
when \(q\nmid d\); an open path has \(q\nmid H\) and just
one raw \(q\)-factor position in \(R\). If it closes on
\(q\), then \(p^2q^2m^2\mid R\) and \(pqm\mid d\).
We do not prescribe a \(q\)-adic valuation.

## 1. One common actual root subfamily and the exact lower count

Use the pair-dependent light-class and \(pq\)-collision
deletions of the [pair-injective note](prime-pair-injective-stride-inverse.md).
Also perform the light \(m\)-class deletion from the
[independent-stride note](mixed-crt-path-with-independent-stride.md).
All are actual subsets. Their omitted eighth norms are
arbitrarily small fixed fractions of \(T\) on the
respective good label sets, by the positive one-slot
count; a polynomial-height nonzero gap contributes only
divisor-many \(m\)'s. Intersect the retained sets to use
a **single** actual \(Z=A_{p,q,m}\) for both banks.
Partition the omitted union and apply \(L^8\) Minkowski,
as before. For every good triple the common set has
\(|F_Z|\ge |F|/2\) on a fixed positive fraction of the
exact \(T\)-mass, after taking sufficiently small
deletion constants. This does not rely on a pointwise
bound for the Fourier sum of a subfamily.

Write \(z_x=e(\alpha P(x))\), \(S_r=\sum_{x\in Z,\ x\equiv r(p)}z_x\)
and \(b_x=z_x(\overline{S_{x\bmod p}}-\overline{z_x})\)
as in the path note. Thus \(\sum b_x=U_{p;Z}\) is the
true signed nonzero \(p\)-stride bank. Replace the former
top partition by the residue classes modulo \(qm\):
\[
 C_{p,qm}=\sum_{s\bmod qm}
     \left|\sum_{x\in Z,\ x\equiv s(qm)}b_x\right|^2
       \ge |U_{p;Z}|^2/(qm).
\]
The outer positive factor is \(U_{m;Z}^2\).
Above \(|F|^2\gg P_1n\), the usual row comparisons give
\(U_{p;Z}\gg |F|^2/p\) and \(U_{m;Z}\gg |F|^2/m\);
the low sector is negligible by \(2a<1+\delta\) and
\(\int|F|^4\ll M^\eta n^2\). Consequently
\[
                   \int C_{p,qm} U_{m;Z}^2
                        \gg T/(p^2qm^3).
\]
The positive coefficient expansion is an exact common
integer level count. In the first block, the two top
roots share their actual \(qm\)-residue, and the two
other roots are their actual \(p\)-row mates. In the
outer block both actual gaps are \(m\)-divisible. Summing
the lower bound over good \(p,q,m\) gives (2) before
pruning. Since \(m\mid d\) and \(m\mid x-x'\), the true
score identity implies (3) without any completion in a
congruence model.

## 2. The discarded terms are within the exact margins

The repeated top endpoint \(x=x'\) gives exactly the
same coefficientwise majorant as for the independent
stride: \(B_p\) times the original \(p\)-bank plus its
\(n\)-sized zero coefficient,
\(B_p=\lceil n^{1+\epsilon}/P_1\rceil\).
For its nonzero coefficients use the exact three-chord
collision sum over \(p,m\), bounded by
\(O(M^\eta T_6)\) via the actual gap labels; \(q\) costs
\(O(P_2)\). For its zero coefficient use
\(R_m(0)\le D W_m\), where \(D\) is the nonzero score lift
cap and \(\sum_m W_m\ll M^\eta n^2\).
The two errors are therefore
\[
        O(M^\eta B_pP_2T_6),
         \qquad O(M^\eta P_2n^{4+\epsilon}),
\]
just as in the independent-stride proof, now compared
with the smaller lower bound (2). Since
\(T_6\le(\int|F|^4\cdot T)^{1/2}\), the two respective
ratios are at most
\(M^\eta n^{2+\epsilon}P_2R_0^2/\sqrt T\) and
\(M^\eta n^{4+\epsilon}P_1P_2R_0^2/T\),
up to fixed logarithms. These are small by (1).
Then actual \(pq\)-injectivity gives four distinct
inner roots and two distinct \(p\)-rows.

At exact \(d=0\), use the old \(q\)-only path count
\(O(M^\eta n^2)\) after the top repeat is removed, and
\(\sum_m R_m(0)\ll M^\eta n^2\) for the outer block. This
costs \(O(M^\eta n^4)\). At \(d\ne0\), the \(m\)-label
has only divisor-many choices per actual inner path
since \(m\mid d\). Thus all public and actual distinctness
cuts use the same raw \(O(n^{4+2\epsilon}/P_1)\) path
count as before, multiplied by \(O(M^\eta n)\)
per actual path; we may forget the new top \(m\)-contact
for these uppers. The inner ordinary-zero branch, the
public square comparisons, and the equal-resultant
diagonal still cost \(O(M^\eta n^4)\) with labels.
The last inequality in (1) and \(a+b>1\) give
\(2\kappa<\delta\); hence all these costs are smaller
than (2). This establishes the stated coherent subset
with the full public restrictions.

The conclusion does not assert that the modulus \(m\)
detects two distinct residue columns, nor that the
outer actual block has no other stride. In particular
the existence of this coherent subfamily does not by
itself upper bound the unrestricted or the marked
scalar eighth moment.

## 3. A prescribed smaller modulus (no \(m\)-average)

For one fixed \(m\ll n^\kappa\), coprime to the tested \(p,q\),
the same construction is valid with the stronger strict
margins \(b+3\kappa<1/2+\delta/2\) and
\(a+b+3\kappa<1+\delta\), keeping \(a+b>1\) and
\(2a<1+\delta\). Do not try to delete heavy classes of this
one prescribed \(m\): both banks now use precisely the
original common \(Z=A_{p,q}\), without an \(m\)-deletion.
The outer Cauchy comparison on its \(m\) residue classes
does not need lightness. Summing only \(p,q\) gives a lower
\(\gg T/(P_1m^3(\log n)^2)\). The nonzero repeated-top
error is at most \(O(M^\eta B_pP_2T_6)\) as before, now
using only this one actual \(m\). Its zero-score error
uses the trivial \(W_m\le n^2\) and is still
\(O(M^\eta P_2n^{4+\epsilon})\). Comparison with this lower
gives exactly the two displayed stronger margins. All
other prunings in §2 are unchanged; the overcount from
\(m\)-labels is now absent. The arithmetic conclusion (3)
and the pure cube squarefree inert-product interpretation
apply to the fixed \(m\) in the same way.
