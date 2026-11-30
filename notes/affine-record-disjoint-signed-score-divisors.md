# Disjoint signed score-divisor deletion by true odd reflection

This extends the affine-record [common divisor deletion](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes)
from two prescribed opposite cubic differences to two **arbitrary**
disjoint actual signed two-root scores, including two sums.
It operates at the **original eighth** measure; it does not
automatically transfer to a smaller marked six-root branch.

Work in an odd depressed integral representative
\(F(x)=A x^3+B x\), \((A,B)=1\), of polynomial coefficient height,
on actual roots of size \(O(M)\) with the affine-record local
progression bound
\[
   T(F,B_0)\ll (T/n^5)(H/M)^{\epsilon_0}\,|B_0|^5
\]
when the reindexed height \(H\ge1\) is at most \(M\).
Rounded heights in this estimate only cost a constant. The notation \(B_0\)
here is an actual subpopulation, not the coefficient \(B\).
The conclusion holds for a fixed normalized pure cube and
for record setups where odd normalization has these actual
height units and primitive coefficients. It does not
silently apply to a moving rational translation that
changes the physical height by a large factor.

Let \(A_0\) be the actual input with \(|A_0|=n\); assume
\(T\ge M^{\epsilon_0}n^5\) on the record. In an original
zero-score eight-tuple mark two disjoint pairs, keeping
their genuine signs in the equality. Their respective
actual signed two-root scores \(t_1,t_2\) need not each
have one plus and one minus. On the nonzero branch,
requiring a common positive divisor \(g\ge G\), with
\(1\le G\le M^3\), costs
\[
              O_\eta\big(M^\eta
                 [T G^{-\epsilon_0/6}+\sqrt T\, n^2]\big).
 \tag{1}
\]
For \(G=M^\kappa\), \(\kappa>0\) fixed, it is negligible
with small enough divisor losses. The pair of masks can
be any fixed disjoint selection, or a bounded union.

## 1. Use a true odd reflection, not an unbound sign

For each signed pair, represent its scalar value exactly as
\(F(x)-F(y)\) on the actual enlarged support
\(A_*:=A_0\cup(-A_0)\), by changing the signs of its two
actual roots using \(F(-x)=-F(x)\). This does not invent
a modular lift. Both marked signed scores now lie in the
ordinary nonzero chord phase from the same genuine support.
The remaining four phases keep their real assigned signs.

Local height control holds on \(A_*\) for the needed
residue pieces, directly from the affine-record maximum:
if a piece of its actual roots lies on a progression of
pitch \(d\ge G^{1/3}\), its index height is
\(O(1+M/d)<M\) for large fixed-power \(G\), even though
the support was reflected as well. The affine change
preserves the admissible cubic family. At the unmarked
scale \(\|\sum_{x\in A_*}e(\alpha F(x))\|_8\)
is \(O(T^{1/8})\): on the usual common nonzero sign
input \(A_0\) the reflected phase is its conjugate.
If the sign copies overlap, first use the two
copies as a nonnegative multiset, which enlarges
even moments. Constants and bounded multiplicities
do not affect the estimate. Thus the change of support
only costs a fixed factor.

## 2. The shared phase and its zero coefficient

For \(g\ge G\) let \(U_g\) be the phase of all actual
nonzero \(F(x)-F(y)\) chords of \(A_*\) with that \(g\)
dividing the true score, and \(W_g\) their number.
Apply the primitive interpolation cover in the
[record result](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes)
to the real residue rows \(F(x)\equiv\gamma\bmod g\).
The same covered index heights and Minkowski estimate,
now with \(|A_*|\le2n\), give
\[
       \|U_g\|_4^4
          \ll M^\eta (T/n^2)G^{-\epsilon_0/3} W_g .
\]
Here rows with no true nonzero chord are omitted;
any score has at most three actual preimages,
so the raw sum of squared row populations is
\(O(W_g)\) on the active rows. The true divisor
bound gives \(\sum_g W_g\ll M^\eta n^2\).

At a nonzero \(t\) the Fourier coefficient of \(U_g^2\)
is supported on \(g\mid t\), giving a divisor loss when
Cauchy is taken over \(g\). At \(t=0\) each first actual
nonzero chord fixes the score of the second, with
divisor-many binary difference lifts and divisor-many
possible \(g\)'s; these are bounded also on the signed
reflected support by the actual integral cubic difference.
Therefore
\[
   \left\|\sum_{g\ge G}U_g^2\right\|_2^2
       \ll M^\eta(TG^{-\epsilon_0/3}+n^4).
\]
All Fourier coefficients in the enlargement are
nonnegative actual tuple counts. The \(L^2\) norm
of the remaining four unrestricted signed phases
is at most \(T^{1/2}\) by Hölder, since their
absolute-value product is \(|F_{A_0}|^4\).
Cauchy proves (1) regardless of the original
assignment of signs within either pair.

A marked exact zero signed score separately costs
\(O(M^\eta n^5)\): one actual root determines its
mate by the fixed cubic equality, and the remaining
six phases have \(L^6\) moment \(O(M^\eta n^4)\)
by the binary fourth bound and the supremum.
Thus nothing is hidden by omitting zero score
from \(U_g\). The same proof does not give a
small count for composing unrelated labels after
discarding the underlying signed real pairs.


## 3. The large common divisor need not appear in any opposite pairing

For an actual pure-cube fixture take
\((A,B,C,D)=(88,94,106,8)\), for which
\(12 A^2+B^2=9C^2+10D^2\).
For every sufficiently large prime \(p\) the positive
roots \(12p\pm A,\ p\pm B\) and negative-side roots
\(9p\pm C,\ 10p\pm D\) are eight distinct positive
integers. Their sums of cubes agree by
\(12^3+1^3=9^3+10^3\) and the displayed quadratic identity.
Each of the two marked **same-sign** positive pair sums
is divisible by \(p\). No positive–negative pair score
is divisible by that prime for \(p\) larger than the
fixed absolute cube differences: their residues are
the distinct signed cubes of \(A,B,C,D\). Thus this is
a true large divisor of two signed scores that does not
appear in any ordinary opposite pairing. It is a single
configuration per prime, not an extremal mass counterexample.
[Exact regression](../experiments/disjoint_signed_divisor_checks.py)
tests the genuine signs and odd reflection.
