# Ordered shores and comparable radii in the true equal-sum reduction

19 December 2026 UTC. **A full comparison of the strict
cross-coprime receiver with an ordered, close-radius subfamily.
It supplies shape, not the upper bound required by S01.** No prime
condition on an earlier difference is implicitly preserved.

## 1. A positive split at the same integer sum

Use the frozen palette \(B,y,V\) and stock \(A_B(H)\), \(1\le H\le V\),
of the [cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
Write \(C_*(H)\) for its strict ordered count
\[
 x-x'=z-z'\ne0,\qquad \gcd(xx',zz')=1
\]
with the exact weight
\[
 W=2^{\omega(\gcd(x,x')\gcd(z,z'))}.
\]
Here \(\omega\) counts distinct prime factors; \(1\) has empty support.
Write the compatible diagonal separately as
\[
 D_*(H)=\sum_{\substack{x,z\in A_B(H)\\(x,z)=1}}2^{\omega(xz)}.
\]
For each fair independent coloring of the primes in \(B\), put
\(w(r,b)=2^{\omega(rb)}\) if all primes of the actual root \(r\)
are red and all primes of the actual root \(b\) are blue, and put
\(w(r,b)=0\) otherwise. For a literal sum \(S\), set
\[
 F_S=\sum_{\substack{r,b\in A_B(H)\\r+b=S}}w(r,b).
\]
The two summands in \(F_S^2\) are the actual pairs
\((x,z')\) and \((x',z)\). Their color compatibility is
exactly \(\gcd(xx',zz')=1\). The two weights before expectation
charge all primes in \(xx'zz'\) once, and charge an extra time
precisely the primes in the two same-shore gcds. The survival
probability cancels the once-per-prime charge. Equal red
coordinates imply equal blue coordinates at the same \(S\);
these are precisely the zero-difference terms. This gives the
exact identity
\[
                 \sum_S \mathbb E F_S^2=C_*(H)+D_*(H).       \tag{1}
\]
The original compatible weight has not been replaced by a
weight on a new set of primes.

First split \(F_S\) by the sign of \(S-2r\). The sign-zero pair
can survive only when \(r=b=1\) and \(S=2\); there is then no
strict word. For all other sums, the square of the two-class
sum is at most twice the sum of the class squares. In every
strict word from either class square, the entire red shore
lies on one side of the actual \(S/2\) and the entire blue
shore on the other. In particular the sorted two smaller
roots lie on one difference shore and the two greater roots on
the other. If \(C_{*,\mathrm{sep}}\) is this restricted weighted
count, retaining the same true diagonal yields
\[
                     C_*(H)\le 2C_{*,\mathrm{sep}}(H)+D_*(H).
                                                                    \tag{2}
\]
This is a transfer between real words in the same sum row,
not a permutation that makes each original word ordered.

## 2. Narrow relative edges by splitting the same radius

Fix \(0<\epsilon\le1\) before counting. In each sign class
additionally partition \(|S-2r|\) into the consecutive bins
\([(1+\epsilon)^j,(1+\epsilon)^{j+1})\) of positive radii, with
the same convention for endpoints in the two colors. The
radius is an integer in \([1,H]\) for a nonzero bin.
There are at most
\[
                 J_\epsilon\ll 1+\epsilon^{-1}\log(2H)       \tag{3}
\]
sign-and-radius classes, including the isolated radius-zero
case. Use one integer \(J_\epsilon\) bounding the class count
for every \(S\) and every coloring. Cauchy--Schwarz is applied
to the nonnegative weighted class sums **before** color
expectation and before summing \(S\).

For a strict word from one class, write the sorted roots as
\(a<b<c<d\), so \(a+d=b+c=S\). The two actual radii are
\(R_+=d-a\) and \(R_-=c-b\); the common true difference has
absolute value \(K=b-a=d-c=(R_+-R_-)/2\). Since the two radii
are in one bin,
\[
              \text{the shores are separated},\qquad
              0<K\le \epsilon(c-b)/2.                        \tag{4}
\]
Repeated opposite-shore roots cannot occur in the strict
word: such a root would have to be \(1\) by compatibility,
and then the equal nonzero differences are impossible if the
repeated root is in opposite signed slots, or both witnesses
otherwise coincide. Repeats within a shore are the zero gap.
Equivalently each nonzero class produces strict sorted roots
after the literal diagonal is removed.

Let \(C_{*,\epsilon}(H)\) count the words satisfying (4) with
the original weight. This counts a superset of the strict
same-bin terms. Every diagonal pair, however, occurs in exactly
one bin. Subtracting it from the two sides of the squared
comparison gives
\[
 C_{*,\epsilon}(H)\le C_*(H)
 \le J_\epsilon\,C_{*,\epsilon}(H)+(J_\epsilon-1)D_*(H).     \tag{5}
\]
Thus an arbitrarily fixed logarithmic shortening of the true
edge relative to the actual middle gap costs only a fixed
power of \(\log V\). The comparison does not say that the
middle gap is short. It is compatible with the
[short middle-gap estimate](polylog-friable-energy-equal-sum-middle-gap.md),
which bounds a different part of the real word.

## 3. Frozen-height comparison and retained limitations

For \(L=\log V\), let \(C_{\perp,\epsilon}\) be the corresponding
**unweighted** strict count in (4). Use its normalized integral
and supremum \(M_{\perp,\epsilon},D_{\perp,\epsilon}\), with
the same height cutoff and the same \(2/3<\lambda<3/4\) as
in the cross-coprime reduction. Let \(M,D\) be the genuine
energy norms of that note. Keep the diagonal additive.
For every fixed
\[
        (6-3\lambda)/5<\nu<1,\qquad
        \tfrac32(1-\lambda/2)<\kappa_d<1
\]
one has
\[
 \begin{split}
 M &\le \exp(O(L^\nu))\,M_{\perp,\epsilon}
                    +\exp(O(L^{\kappa_d})),\\
 D &\le \exp(O(L^\nu))\,D_{\perp,\epsilon}
                    +\exp(O(L^{\kappa_d})),                  \tag{6}
 \end{split}
\]
for \(\epsilon=L^{-A}\) with fixed \(A>0\), or for
\(\epsilon=\exp(-L^\theta)\) with
\(0<\theta<\min(\nu,\kappa_d)\). Only large \(V\) is at issue;
choose one \(\epsilon\) from the original \(L\) for all the
real divided heights.

To check (6), in the proof of
[the frozen comparison, §4](polylog-friable-energy-cross-coprime-reduction.md#4-sharper-relative-loss-by-retaining-the-short-gap-divisors)
retain the exact weighted \(C_*\) after the original
same-row Jensen, GCD binning, and substitution \(U=H/g\).
Insert (5) at the actual \(U\), using the maximum of (3) for
\(U\le V\). On the restricted strict count the two genuine
same-shore GCDs \(r_0,s_0\) are still coprime and divide the
same literal nonzero gap \(K\). Split on
\(r_0s_0\le\exp(L^\nu)\) as in that proof. The low part
costs this bound on the original color weight; no further
menu is paid. Enlarge the high part positively to the old
whole high-\(r_0s_0\) tail, whose relative cost including the
outer GCD comparison is \(\exp(-cL^\nu)\) by its equation
(9). Multiplying by (3) still gives \(o(1)\) for that tail.
There is no such divisor estimate for the diagonal. Instead
use the same weighted Rankin diagonal bound at the real
\(U\), and choose its Euler exponent strictly below
\(\kappa_d\). This diagonal stays an additive term after
multiplication by (3), including in the supremum. All
original truncations at \(U\le V/g\) are unchanged.

The factor (3) cannot be treated as subpower at a fixed-power
relative mesh \(\epsilon=H^{-\delta}\). Also the original
cross-difference \(h=x-z=x+x'-S\) depends on **two** real sum
representations. An extra bound or divisibility label on
that \(h\) is not a condition on a single representation and
can be lost when a mixed pair of bins is bounded by class
squares. In particular, \(q\mid h\) generally couples two
complementary residues, not a self-square on one residue.
This transfer is for the stated full positive receiver, not
a signed substitute in an arbitrary marked angular term.

For an elementary check of the orientation issue, the actual
roots \((1,2,3,4)\) at a cutoff allowing \(2,3\) give the
compatible word \((x,x',z,z')=(1,3,2,4)\), with true sum
\(5\) and true common difference \(-2\). Its two shores
interleave. The two pair signs at \(S/2\) differ, so this
individual word is not retained; (2) applies to the complete
weighted nonnegative row, including its paid diagonal.
Neither (2) nor (6) bounds the surviving strict subfamily.
