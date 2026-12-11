# Full genuine fixed-score quartet graphs with no reducible proper difference

**Scope.** This is a counterexample to any positive reducibility conclusion based
only on the integral fixed-score graph or on counts of real polynomial
intersections. It is not a counterexample to the eighth-moment bound, nor to a
supplier that genuinely exploits \(T_8\ge n^{5+\delta}\). The examples have
\(\asymp n\) inequivalent quartets at the specified score, not \(\gg n^{1+\delta}\).
They complement the [generic \(S_3\) residual](https://github.com/Su-long-ai/math/blob/d370007fba62fee2c904cd9a5700f7d3445b71e7/checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md).
The second example has **all-positive roots**, so does not rely on mixing the
convex and concave sides.

For every sufficiently large parameter \(r\) we build \(A\subset\mathbb Z\), of
size \(n\asymp r\) and polynomial height, with a nonzero score \(s\) such that
the **entire** exact \(s\)-layer, up to slot permutations, is the indicated
family. Every pair of distinct vertices uses eight distinct roots and
has no proper vanishing signed subsum. Their literal monic quartics
\(P_X(Z)=\prod_i(Z-x_i)\) have the following property:
\[
 \operatorname{Gal}((P_X-P_Y)/\mathbb Q)=S_3,\qquad
 P_X-P_Y\text{ has three distinct real roots}.
\]
Here the Galois group is that of the nonzero difference, with scalar content
removed. In particular no two vertices in this full layer agree under
evaluation at *any* rational projective site, including infinity (the
latter tests the leading cubic coefficient). All positive rational-site
Schur kernels, even with variable site weights, have zero proper
off-diagonal mass there. In contrast each pair has three actual real sites.
No primitivity of the raw polynomial mod a specific test prime is inferred.

## 1. Divided difference lemma and properness

Let \(X(t)=(x_1(t),\ldots,x_4(t))\) be four integer polynomials, and put
\[
 Q_{t,u}(Z)=\frac{P_{X(t)}(Z)-P_{X(u)}(Z)}{t-u}.
\]
Its coefficients lie in \(\mathbb Z[t,u]\), by termwise division of each
coefficient difference. If \(t,u\) have the same residue \(t_*\pmod p\),
then \(Q_{t,u}\) reduces to
\[
 \partial_t P_{X(t_*)}(Z)=-\sum_i x_i'(t_*)\prod_{j\ne i}(Z-x_j(t_*)).
\]
This continues to hold for rational parameters with denominators prime to
\(p\). An irreducible degree-three reduction forces irreducibility in
characteristic zero: clear the rational denominators by \(p\)-units and
remove only unit content at that prime. Another reduction having type
\((12)\) forces a nonsquare discriminant, hence \(S_3\). This proves the
claim for the actual difference, because multiplying a polynomial by a
nonzero rational scalar does not change its roots. A common scaling of
all physical raw roots just changes the root variable by that same scale.

In both examples every nonempty proper subset score \(S_I(t)\) is a
nonconstant fixed-degree polynomial. The eight-root properness can be
enforced **before** forming \(A\): for each fixed true \(t\), any equation
\(S_J(u)=S_I(t)\) with \(J\) nonempty proper has only boundedly many actual
\(u\), even if \(I\) is empty or full. If \(J\) is empty or full and \(I\)
is proper, first discard the boundedly many \(t\) such that
\(S_I(t)\) equals either fixed value. Empty against full cannot agree
because \(s\ne0\). The finite possible raw equalities \(x_i(t)=\pm x_j(u)\)
are also bounded per \(t\). A bounded-degree conflict graph therefore
retains a fixed proportion of the parameters by greedy independent set.
There are no within-row repeated roots in the windows below. The proof
that the exact \(s\)-layer is exhausted remains valid on this subset.

In the indicated parameter windows, all the four raw ranges are disjoint
and have a fixed ordering. If an adjacent pair of raw roots moves in the
same direction as parameter increases, the two corresponding evaluations
of \(P_{X(t)}-P_{X(u)}\) at \(X_i(t)\), \(X_{i+1}(t)\) have opposite signs:
just count the larger roots of \(P_{X(u)}\). Two distinct such adjacent
intervals give two simple sign changes. Since the difference is cubic with
nonzero leading coefficient, there are then three distinct real roots.

## 2. Integral affine example for a fixed nonpure cubic

Take \(f(x)=x^3+10374x\) and \(X(t)=(-144+t,1+12t,-9t,-10t)\).
With \(a=(1,12,-9,-10)\), \(b=(-144,1,0,0)\),
\[
 \sum a_i^3=0,\quad \sum a_i^2 b_i=0,\quad
 \sum a_i(3b_i^2+10374)=0.
\]
Thus the score is the fixed negative integer \(s=\sum_i f(b_i)\).
Only the full set and the empty set have zero leading subset cubic
coefficient (the four numbers are \(1,1728,-729,-1000\)).
Here \(t\equiv31\pmod {35}\). At \(p=7\), the derivative data are
\((x_i)=(6,2,1,5)\), \((a_i)=(1,5,5,4)\). The polynomial is nonzero
at the four raw sites; at \(Z=0,3,4\) the sums
\(\sum_i a_i/(Z-x_i)=6,4,2\), respectively. The leading coefficient
\(6\) is a unit, so the cubic is irreducible. At \(p=5\), the
raw sites are \(2,3,1,0\), and slopes \(1,2,1,0\). Only \(Z=0\) is a
root: it is simple since the sum over the first three slopes there is
\(2\), and this sum at the only remaining non-raw site \(Z=4\) is \(2\)
as well. Thus this second cubic has type \((12)\).

To ensure the entire exact \(s\)-layer is exhausted, put
\(t=T+Dv\), \(v\in[1,r]\cap\mathbb Z\), where \(35\mid D\), \(D\) is
a sufficiently large fixed constant times \(r^2\), and
\(T\equiv31\pmod {35}\) is larger than a sufficiently large fixed
constant times \(D^3r^3\). In an actual quartet at score \(s\),
write \(c_i\) for its counts of the four disjoint raw ranges.
Every integer coefficient of score-minus-\(s\), viewed as a polynomial
in \(T\), is smaller than \(T/2\) with this choice of \(T\).
A nonzero highest coefficient cannot be canceled, by the geometric sum.
At \(T^3\) this reads \(c_1+1728c_2-729c_3-1000c_4=0\).
Modulo \(9\), \(c_1=c_4\) since counts are at most four. Divide by
\(27\) and reduce modulo \(27\) to get \(c_2=c_1\), then \(c_3=c_1\);
all counts are one. The score-minus-\(s\) divided by \(D\) is now
\[
 3T^2 A_1+3T(D A_2+2 B_1)+D^2 A_3+3D B_2+C_1 ,
\]
where \(A_j=\sum a_i^3v_i^j,\ B_j=\sum a_i^2 b_iv_i^j\), and
\(C_1=\sum a_i(3b_i^2+10374)v_i\).
Read coefficients in \(T\), then in \(D\): \(A_1=A_2=B_1=0\), since
\(|2B_1|<D\). As \(B_1=144(v_2-v_1)\), the positive weighted equalities
\(1729 v_1=729v_3+1000v_4\), and likewise for their squares, force all
four indices equal. For the real-root argument, in increasing raw order
the first two roots both decrease and the last two both increase.

## 3. All-positive homogeneous cubic example

Use [Choudhry, *Expressing an integer as a sum of cubes of polynomials*,
INTEGERS 24 (2024), A26, equation (6)](https://math.colgate.edu/~integers/y26/y26.pdf#page=3):
\[
 X(t)=(3t^6+3t^3+1,\,-3t^6-3t^3,\,-3t^4-2t,\,-t),
 \qquad \sum_i x_i(t)^3=1.
\]
The last identity is also direct from the difference of the first two
cubes. Set \(t_0=-3/4\). The raw numerators \(4096X(t_0)\) are
\((1099,2997,2256,3072)\), all positive and distinct. In increasing
raw order \((1,3,2,4)\) the derivative signs are \(+,+,-,-\).
These features persist in a fixed sufficiently small real window.
A nonempty proper subset of scores is nonconstant: the first two have
opposite degree-18 terms; their sum is \(1-S_3-S_4\), with \(S_3,S_4\)
of different positive degrees \(12,3\).

Use \(t=t_0+v/H\) with \(v>0,\ v\equiv16\pmod {77}\), and integer
\(H\equiv1\pmod {77},\ 4\mid H\). Then the actual integer raw roots
are \(H^6X(t)\), in the same real window after dividing by \(H^6\);
their common score is \(s=H^{18}\). The rational parameters have
\(t\equiv3\pmod 7,\ t\equiv7\pmod {11}\). At \(7\) the derivative
has raw sites \((1,0,3,4)\), slopes \((3,4,3,6)\), and the remaining
evaluations \(Z=2,5,6\) give respective reciprocal sums \(6,1,2\).
Again both the four raw evaluations and the leading coefficient
are nonzero. At \(11\), the sites are \((8,4,10,4)\), the slopes
\((5,6,7,10)\), and the negative of the derivative is
\[
 (Z-4)(6Z^2+9Z+10)\pmod {11}.
\]
Its quadratic factor has discriminant \(6\), a nonsquare, so the
factorization is separable of type \((12)\). The raw scaling is a unit
at both test primes.

To get the full exact score layer, take the \(r\) candidate \(v\)'s
from \(16+77[1,r]\) and choose \(H\) larger than a sufficiently large
fixed constant times \(r^{18}\) in the indicated congruence class.
After multiplying by a fixed denominator from \(t_0\), any original
quartet's score-minus-\(s\) is a polynomial in \(H\) with integer
coefficients \(O(r^{18})\). Hence equality forces each coefficient
zero. Its leading coefficient requires
\[
 1099^3c_1+2997^3c_2+2256^3c_3+3072^3c_4=4096^3.
\]
Modulo \(3\), \(c_1=1\) or \(4\); \(4\) is impossible since it leaves
no other counts and the \(2\)-valuations differ. Modulo \(8\) then
\(c_2=1\); the two remaining distinct terms give \(c_3=c_4=1\).
In the resulting polynomial in \(H^{-1}\), the degree-18 coefficient
now forces \(v_1^{18}=v_2^{18}\), hence \(v_1=v_2\) by positivity.
Apply the identity with that shared index: degree 12 gives \(v_3=v_1\),
then degree 3 gives \(v_4=v_1\). There are no mixed quartets at this
level, even on the unfiltered four raw ranges. After the properness
prune, the complete graph is as claimed. This exact isolation uses
\(M\asymp n^{108}\); if only a selected subgraph is asked for,
\(H\asymp r\) gives \(M\asymp n^6\).

## 4. What the obstruction does and does not say

It falsifies a pointwise or layerwise integral inequality asserting a
nonnegligible rational-site off-diagonal mass on every large genuine
same-score layer, even for **positive** pure input, any nonnegative
vertex weights, and with all three real intersections present.
It does not address a purported inequality comparing that mass to
*global fixed-power excess*. No sample here has enough \(s\)-layer
mass by itself to matter on the fifth scale. In particular the argument
does not predict the cross-prime splitting of a hypothetical excess
inventory, or provide a new upper for its generic \(S_3\) part.

**Verified physical regression.** [GitHub Actions 48823049667, job 150116806196](https://github.com/Su-long-ai/math/actions/runs/48823049667/job/150116806196) enumerates every actual unordered four-root combination at the specified score by exact pair sums. It found precisely the planted 43 nonpure quartets on 172 roots and 47 all-positive pure quartets on 188 roots. It verified both prime splitting types and two strict real sign changes on all 903 and 1,081 proper edges, respectively, at the immutable tested commit [`cd0dfea`](https://github.com/Su-long-ai/math/commit/cd0dfeaab4bd39c83aaa3f069533d3740298a692).
