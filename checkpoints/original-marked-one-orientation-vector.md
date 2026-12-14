# One native marked orientation: 18 residues and a lift-free collision estimate

**Proved receiver, not an upper bound for the unrestricted eighth
moment.** Continue in depressed coordinates \(g(x)=x^3+\kappa x\)
with \(X\) of size \(n\), \(M\le n^{O(1)}\). Denote subpower
losses by \(\lesssim\). For source \(P=(x_i)\) and target \(Y=(y_i)\)
keep the **integer** equality \(\sum g(x_i)=\sum g(y_i)\) and
the usual native binary mark
\[
  g(x_1)+g(x_2)=g(y_1)+g(y_2)=t\pmod p,\quad
  g(x_3)+g(x_4)=g(y_3)+g(y_4)=s\pmod p.
\]
In this checkpoint either use the positive increasing tail or work on
any one common signed alphabet of polynomial height with \(t,s\ne0\).
The latter restriction ensures the true complementary binary sums
are nonzero. Both sides use the same roster (a larger common roster
also bounds restricted counts by absolute value). Let \(E_p\)
count these ordered pairs. For a source \(P\), let \(R_P\) be
its number of possible targets before any further tests. Group its
targets by the residue vector
\[
 V(P,Y)=(A,B)=
 \left(\sum_i (3x_i^2+\kappa)(y_i-x_i),\
              \sum_i(y_i-x_i)^3\right)\pmod p,
\]
in **one** fixed orientation. Write the group sizes as \(d_P(v)\).
Then on all but a vanishing fraction of primes \(p\asymp n\),
simultaneously for every boundedly many standard orientations,
\[
 \boxed{\quad
 D_p=\sum_{P:R_P>0} {1\over R_P}\sum_v d_P(v)^2
       \lesssim n^4 .\quad}                                          \tag{1}
\]
No cap on the number of true roots per residue is imposed. This
is a conditional collision statistic: choose an ordered marked
pair uniformly, then resample its target independently at the same
source in that same class. The probability of the same vector
is \(D_p/E_p\).

Thus **any** full-source rule taking at most \(J\) vector values
per source after seeing \(p\) satisfies
\[
                 W_p\le\sqrt{J E_p D_p}
                      \lesssim n^2\sqrt{J E_p}.                      \tag{2}
\]
This is Cauchy first in the vector list, then in the sources.
In particular if \(E_p\gtrsim T/p\), a subpower-proportion capture
of \(E_p\) forces \(T\lesssim J n^5\). More generally
\(E_p\lesssim n^4+T/n\) at typical primes: when the binary mark is
an exact integer equality the fourth-moment bound on each half costs
\(\lesssim n^4\); every nonzero binary discrepancy is divisible by
only subpower many such primes. So already a capture
\(W_p\gtrsim T/p\) implies the same conclusion. Bounded weights on
the marked inventory are allowed in this last implication by absolute
value. This is not a lower bound for such capture.

## The residue geometry

Use \(L,Q_2,Q\) of the [true fibre note](../notes/original-true-vector-sextic.md).
The vector prescribes a linear and a quadratic value \(L=l,Q=q\)
by the same expansion mod \(p\). At infinity the two cubic
binary equations give
\[
  Y=(u,\rho u,w,\sigma w),\qquad \rho^3=\sigma^3=-1
\]
over the algebraic closure; zero entries are allowed. For a pair
\((x_i,x_j)\) write
\[
    l_{ij,r}=x_i^2+\kappa/3+r(x_j^2+\kappa/3),\qquad
    q_{ij,r}=x_i+r^2 x_j .
\]
An infinity point forces
\[
     q_{12,\rho} l_{34,\sigma}^2
           +q_{34,\sigma} l_{12,\rho}^2=0.                          \tag{3}
\]
This includes the cases of either vanishing linear coefficient.
Exclude sources satisfying the product of (3) over all nine
choices. It is a fixed nonzero polynomial after clearing a
constant denominator: each factor has monomial \(x_1x_3^4\)
with coefficient one and the whole product is Galois-invariant.
For any remaining source there is no point at infinity, so the
four affine equations in four variables have at most
\(3\cdot3\cdot1\cdot2=18\) geometric solutions by Bézout.
No smoothness of the affine binary curves is needed. These are
**residue** targets, not individual lifts.

## Paying exceptional sources and the actual integer lifts

For typical \(p\asymp n\),
\[
 Z_p=\sum_{r\bmod p}|X_r|^2\lesssim n,\qquad
 \#\{\text{excluded true sources}\}\lesssim n^3 .
\]
For the first assertion average the prime divisors of nonzero raw
differences. For the second, exact polynomial zeros cost \(O(n^3)\)
by the polynomial grid bound; all other source values are nonzero
integers of polynomial height and admit the same prime-divisor
average. Both conclusions use Markov with logarithmic slack.
For every source, choosing the first two target roots at total
\(t\bmod p\) costs at most \(3 Z_p\) by Cauchy (the score map has
at most three residue preimages). The remaining two then cost
subpower by the true nonzero binary sum divisor bound.
Consequently each excluded source contributes at most
\(R_P\lesssim n\) to (1).

For all other sources group into classes by their **true total**
and native binary marks. Write \(R\) for the size of one class
and \(N(r)\) for its counts by the four raw residue coordinates.
For each good source in it, the vector map on that class uses
at most 18 residue quadruples per value. Hence
\(\sum_v d_P(v)^2\le18\sum_r N(r)^2\).
After division by \(R\) the sum over good sources in the class
costs at most \(18\sum_rN(r)^2\). Across *all* classes the last
sum without the factor 18 is bounded by \(Z_p^4\), since removing
the true-total restriction only adds pairs of four-tuples with
matching raw residues. This proves (1). In particular we did not
lift a residue target by assuming it had a unique preimage.

## What still fails to follow

The [earlier decoder](original-two-true-secant-readings-fifth-scale-decoder.md)
used two **projective** measurements in distinct orientations.
Here the information is two **affine coordinates in one orientation**.
A single projective measurement leaves its radial coordinate free:
even an actual direction can contain \(p\) vectors, and a ruling
cannot be assigned a unique projective reading. There is no
claim that \(18\) improves \(36\) under the same hypotheses.

At \(T\ge n^{5+\delta}\), a typical marked class ledger with
\(E_p\gtrsim T/p\) has conditional collision probability
\(\lesssim n^{-\delta}\). A concrete next test is to decide whether
a comparable statement holds for the single projective direction,
by estimating pairs of **actual targets** at the same true source
for which the two vectors are proportional but unequal. Merely
summing over nonzero scalar multiples loses a factor \(p\).
In the true integer problem, [the degree-six estimate](../notes/original-true-vector-sextic.md)
allows a much longer list at critical height, but residue vectors
do not prescribe those true vectors.
[Finite regression](../experiments/original_true_vector_curve.py)
checks the split infinity certificates, marked Bézout fibres and
conditional collision accounting.
