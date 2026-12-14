# Two adjacent true readings on an arbitrary head-dependent curve

**Result on the original eight positions, not a decoder claiming
coverage.** Use the notation and loss convention of the
[collapsed-dyad theorem](../notes/original-dyad-curve-resultant.md).
Write \(T_8\) for the number of ordered octets with
\(\sum_i g(x_i)=\sum_i g(y_i)\). Pair the four true chords
\(x_i\to y_i\) and fix the head
\(h=(x_1,x_2,y_1,y_2)\) of two complete chords.
We may choose a different complex curve for **every** such head.

## 1. A genuine projective relation costs the fifth scale

Write \((A_h,C_h)\) for the two head readings and
\((A'_h,C'_h)\) for those with \(y_1,y_2\) exchanged. Denote
the two remaining chord readings by \((A,C)\). The interpolated
score difference in the identity orientation is
\[
 t(t-1)[(C_h+C)t-(A_h+A)],
\]
since it vanishes at 0 and 1. Consequently the projective
third parameters in the two orientations are
\[
         \lambda=[A+A_h:C+C_h],\qquad
         \lambda'=[A+A'_h:C+C'_h].                                 \tag{1}
\]
This counts infinity and permits endpoint tangencies. If a vector
vanishes, count that ruling even without a defined parameter.

For every head choose any nonzero bihomogeneous polynomial
\(F_h\) on \(\mathbb P^1\times\mathbb P^1\) of bounded bidegree.
Then
\[
  \boxed{\quad
  \#\{\text{true octets}:F_h(\lambda,\lambda')=0
                    \text{ or either ruling}\}\lesssim n^5 .
  \quad}                                                           \tag{2}
\]
In particular this includes arbitrary Möbius correspondences, as
well as multivalued correspondences with no rational graph selected.
For the special **equality** relation one can do better on distinct
exchanged endpoints; see [the fourth-scale theorem](original-adjacent-coincidence-fourth-scale.md).

Here is the proof. With \(D=g(x_1)+g(x_2)-g(y_1)-g(y_2)\),
the tail has score \(D\). The \(D=0\) heads cost
\(\lesssim n^4\) in the full count by two fourth moments. Indeed
the binary nonzero-difference divisor estimate and the \(O(n)\)
zero pairs give \(T_4\lesssim n^2\). Also \(T_6\le n^2T_4\), so
\(x_1=x_2\) or \(y_1=y_2\) costs \(\lesssim n^5\): fix the
repeated root and take absolute values in the six remaining slots.
For the remaining heads put
\(r=x_1-x_2,\ s=y_1-y_2,\ S=x_1+x_2,\ T=y_1+y_2\). Directly,
\[
           A_h-A'_h=3rs S,\qquad C_h-C'_h=3rs(S-T).                 \tag{3}
\]
The centers are different, since \(S=T=0\) would imply \(D=0\).
The pair in (1) is a dominant rational map of the affine
\((A,C)\)-plane: two generic nonparallel lines through the two
centers meet in one point away from both centers. Thus the
substitution of (1) in \(F_h\) is a **nonzero** polynomial in
\((A,C)\). By (1) of the dyad theorem this costs
\(\lesssim n\) per head. A ruling alone is covered by the same
bound for an affine line fixing the first coordinate.
Summing gives (2).

## 2. A different reading after four positive sources

Fix the positive side \(P=(x_1,x_2,x_3,x_4)\) of the original
equality, not two actual source-target pairs. A curve on
\[
          A=\sum_{j=1}^2(3y_{j+2}^2+\kappa)(y_j+y_{j+2}),\qquad
          C=\sum_{j=1}^2(y_j+y_{j+2})^3                              \tag{4}
\]
chosen after \(P\) costs \(\lesssim n^5\) in all. Indeed the
true dyad \(-y_3\to y_1,-y_4\to y_2\) has score
\(\sum_i g(x_i)\), and oddness converts the zero-score branch
to the same fourth-moment bound (or just use absolute values).
This is a **target-internal** reading, not an inference that
the same estimate holds for arbitrary curves on a full
\(P\to Y\) positive matching. In particular (2) does not quietly
move its head to four roots on the same side.

## 3. The moving-prime version

Let \(\mathcal P\) be any bank of \(m\) distinct primes. For each
prime and head choose the curve independently over the prime field.
For the literal \((A,C)\) test of degree \(\le r\) use
\(J=\binom{r+2}2\). For the pair (1) of bidegree at most \((d,e)\)
use the smaller \(J=(d+1)(e+1)\). Let \(N_p\) count the accepted
true octets at \(p\), allowing any ruling. Then
\[
           \boxed{\qquad
       \frac1m\sum_{p\in\mathcal P}N_p
                    \lesssim n^5+T_8\,m^{-1/J}.
           \qquad}                                                 \tag{5}
\]
No injection of roots modulo \(p\) is asserted. In the projective
case the two centers might coincide modulo the current \(p\);
we need only their distinctness **over the rationals**. We can
enlarge every test to the stated bidegree by multiplying by
monomials; if both degrees are zero count the rulings separately
using any positive bidegrees instead. For clarity (5) with its
displayed projective \(J\) assumes \(d,e\ge1\).

For one nonexceptional fixed head let \(W\) be its actual tail
count. Form integral feature vectors of length \(J\), either
ordinary monomials of degree at most \(r\), or all products of
bihomogeneous monomials of exact degrees \(d,e\) from (1).
Each **rational** hyperplane contains at most \(K\lesssim n\)
of these vectors, with multiplicity, by the dyad theorem and
dominance. The same bound holds for any proper rational linear
subspace. If \(b_p\) records are captured by a nonzero row at
\(p\), they give at least \((b_p-K)_+^J\) ordered rationally
independent \(J\)-tuples, by greedy extension. Every such
determinant is a nonzero integer of height \((2M)^{O(1)}\)
divisible by \(p\). Counting prime divisors gives
\[
                 \sum_p (b_p-K)_+^J\lesssim W^J .
\]
Hölder and summation over heads, paying the exceptional inventory
once, prove (5). The same proof works for (4).

For \(M\le n^{O(1)}\), \(T_8\ge n^{5+\delta}\), a full dyadic
bank at \(p\asymp n\), and \(d,e\ge1\), this gives on almost every
such prime the relative cap
\(n^{-\min(\delta,1/J)+o(1)}\) even for a menu of \(n^{o(1)}\)
tests per head. Maximization over tests precedes the prime average.
Any bounded marking, including the original displacement phase, is
controlled on the captured records in absolute value **against
\(T_8\)**. One cannot normalize by a much thinner prime-dependent
subinventory or by a small signed total without a separate argument.
The prime-divisor proof does not give another free saving at a
prime already tied to a divisibility mark.

## 4. What remains

At fifth scale the unrestricted stock need not be forced onto
curves. Conversely the estimates exclude a fixed-power excess
carried by a full-mass short menu of these tests. A possible
falsifiable next step is to bound the mass of *many* distinct
ratings lying on one line through an actual center with a
parameter depending on a fifth endpoint, or else prove an inverse
statement producing simultaneous cheap tests from excess. The
true boundary collapse for a fifth-endpoint-adaptive conic is no
longer automatically finite. No such inverse or complete pricing
of the free-parameter stock is used here.
