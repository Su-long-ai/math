# Restricted energy of actual curved-gap cubic chords

This gives a divisor-scale bivariate energy bound for every
actual long-chord subset, without a short horizontal width.
The horizontal variable is **the cubic of the ordinary gap**
(with its fixed depressed linear correction), not the ordinary
gap itself. Consequently this is a different lift from
[Lai–Wu](lai-wu-2026-chord-route.md), and does not by itself
bound the scalar projection.

For \(f(X)=X^3+kX\) on the actual positive tail, an ordered
nonzero chord \(e=(x,y)\) has true labels
\[
 h=x-y,\quad S=x+y,\quad V=f(x)-f(y),\quad
 L=h S^2,\quad g(h)=h^3+4kh.
\]
Then \(4V=g(h)+3L\). Use either the cloud of actual
\((g(h),V)\) or \((V,L)\); the two additive relation systems
are related by an invertible rational linear map. All heights
below are polynomial in \(M\). Any actual restrictions,
including ordinary long gap, prescribed bank, and near-coprimality,
are imposed on chords **before** forming the cloud.

## 1. Exact two-label differences

Fix the actual integer difference \(\Delta V\) and nonzero
\(\Delta L\) of two chosen ordered chords. The pair has only
\(O_{P,\eta}(M^\eta)\) lifts, uniformly in the actual subsets.
Write
\[
                 \Delta_g=4\Delta V-3\Delta L.
\]
If \(\Delta_g\ne0\), enumerate the signed nonzero divisor
\(h'-h\) of \(g(h')-g(h)\). Its choice leaves a genuine
quadratic in \(h\), hence only \(O(1)\) solutions for the
actual length pair at that divisor. For each pair, the
nonzero label \(\Delta L=h'(S')^2-h S^2\) is a binary
norm equation. The coefficient-uniform nonzero norm count
gives divisor-many actual \((S,S')\), including the split
case. For example multiply by \(h'\) and write the square
part of \(hh'\) inside the second coordinate.

If \(\Delta_g=0\), one can have \(h=h'\); then the
specified nonzero \(\Delta L=h((S')^2-S^2)\) supplies
\(h\) by divisors, followed by two signed elementary
factors. If \(h\ne h'\), the fixed equation
\(h^2+hh'+(h')^2=-4k\) leaves only boundedly many actual
signed lengths, including \(k<0\), and the same nonzero
norm argument finishes. Nothing here assumes \(\Delta V\)
is nonzero. At \(\Delta L=0\), separately, the nonzero
raw label \(L=hS^2\) itself has only divisor-many true chords
per exact value, since \(h\) divides it and the positive
center is then fixed.

## 2. Every actual weighted subset has the sharp fourth energy

For arbitrary nonnegative weights \(a_e\) on true chords
\(\mathcal E\), let \(W_2=\sum_e a_e^2\).
For their two-label cloud the weighted additive energy is
\[
 E(\mathcal E)
  =\sum_{\Delta V,\Delta L}
       \left(\sum_{\substack{e,e'\in\mathcal E\\
               V(e')-V(e)=\Delta V,\ L(e')-L(e)=\Delta L}}
                     a_e a_{e'}\right)^2
                 \ll M^\eta W_2^2 .                       \tag{2}
\]
For \(\Delta L\ne0\) this is exactly Cauchy per difference
and §1, summing the squared pair weights. When
\(\Delta L=0\), the sum of the weights **over all**
\(\Delta V\) is \(\sum_L(\sum_{e:L(e)=L}a_e)^2
\ll M^\eta W_2\) by the true \(L\)-divisor fibre.
Every one difference has weight at most \(3 W_2\):
the labelled map \((V,L)\) has fibres of size at most three
because it gives \(g(h)\), hence at most three \(h\)'s and
one positive center for each. Aggregate weights at the
exact point and use Cauchy against its translate.
This proves the weighted diagonal budget as well.

In particular every unweighted actual \(B\) of \(m\) such
chords has
\[
                     |B-B|_{\rm curved}\gg M^{-\eta}m^2,
\]
the largest possible scale up to subpower factors.
For the ordinary planar cloud \((h,V)\) restricted to
an integer horizontal interval of length \(H\ge1\), this
only gives \(|B-B|_{\rm planar}\gg M^{-\eta}m^2/(1+H)\):
a given ordinary displacement and one first length in
that interval determine the corresponding curved displacement.
One cannot drop that horizontal multiplicity and call the
planar problem solved.

## 3. Actual center-norm rows at a scalar equality

At an exact common score \(d\) of the standard two
four-root blocks, re-pair the first into two true chords
and reverse the second chord to use the above differences.
The label \(N=L(e)+L(f)\) before this reversal is exactly
the actual center norm \(uS_u^2+vS_v^2\) in the
[positive extraction](actual-center-norm-positive-extraction.md).
Consequently every exact row \((d,N)\) with \(N\ne0\)
is divisor-sized, with summed exact square budget
\(O(M^\eta n^4)\). As before the true \(N=0\)
resonance has absolute fourth-scale cost when a block
is paired with the other exact score cap.

This closes fixed shifts on the two norm rows, and any
bounded-degree exact comparison curve in their two
nonzero values, at fourth scale per prescribed curve,
allowing the curve to depend on exact \(d\). A blowup
where the specialization vanishes is charged to at most
boundedly many first exact \(N\)'s per \(d\), each
divisor-sized; sum the actual partner mass over \(d\).

One can compare the actual \(N\) profile to a genuine
ordinary gap or positive affine center \(H\) of the
other block as in [the prior signed comparison](normalized-true-center-quotient.md#3-an-exact-once-prime-comparison-on-the-normalized-true-norm).
With fixed \(H\) formula, \(M\asymp n^2\), and
\(T\ge n^{5+\delta}\), this allows a dominant \(p\)
with \(v_p(N-H)=1\) on a labelled \(\gg T/\log n\)
subcount. The exact \((d,N)\) variance uses (2);
the exterior label injects modulo \(p^2\) at
\(p\asymp n^{1+\kappa}\), \(\kappa<\delta\).
The exact equality \(N=H\) has fourth-scale cost
from §1, negligible even once per such prime.
This still does **not** control \(v_p(N)\) for
the positive genuine norm-divisor extraction,
or bound the unmarked scalar projection. The missing
transfer is from scalar high energy to a restrictive
condition on the curved horizontal label, rather than
an improvement of its all-subset energy.

## 4. Nonzero congruence fibres have no projected four-cycle

For a field of characteristic different from two, the bipartite
graph of \(L(x,y)=\lambda\ne0\) has no four-cycle with
two distinct \(x_i\) and two distinct \(y_j\).
Indeed dividing the difference along the two \(y\)'s gives the
quadratic in \(x\)
\[
 x^2-x(y_1+y_2)-(y_1^2+y_1y_2+y_2^2)=0 ,
\]
and similarly along the two \(x\)'s. The first gives
\(x_1+x_2=y_1+y_2=s\) and \(x_1x_2=y_1y_2-s^2\).
The second gives \(y_1y_2=x_1x_2-s^2\). Hence \(s^2=0\),
so \(x_2=-x_1,\ y_2=-y_1\), and equality of products
implies \(x_1=\pm y_1\). In either case \(L(x_1,y_1)=0\),
a contradiction. This is a restriction on **projected distinct**
residue vertices only. Even if all four true edges have a
common unit \(L\)-residue, their actual root lifts can repeat
residue vertices; no generic scalar count is obtained by
replacing those lifts with a distinct projected cycle.

[Finite regression](../experiments/curved_gap_chord_energy_checks.py)
checks the exact label identity, difference/norm profiles and
small-prime four-cycle obstruction. The analytic number-theoretic
bounds are not inferred from the sample.
