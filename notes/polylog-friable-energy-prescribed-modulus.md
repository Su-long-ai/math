# A rich smooth-gap row for every prescribed rough modulus

**Conditional on failure of S01, not an upper bound.** A rough
modulus may be chosen *before* inspecting the obstruction. In a
single rich row the prime modulus divides the actual primitive gap
and all its roots occupy one unit address; they also lie in one
short real interval. The maximizing height, address and gap can
all depend on the prescribed modulus. This is not a license to
apply a mean estimate to coefficients chosen after seeing it.

## 1. Localizing before the height maximum

Assume the frozen even dyadic energy has size at least
\(X^{3/4-o(1)}\) on a sequence. Keep \(y=(\log X)^{3/2}\) fixed.
Let \(M\ge2\) be an integer and \(P>y\) a prime. Given
\(16/9<q<2\), choose \(\kappa>0\) with fixed slack
\[
 \kappa+\log_X(MP)<3/4-4/(3q).                                 \tag{1}
\]
The argument is uniform in the choice of \(P\) and uses no
distribution assumption about primes in progressions.

For real \(U\ge1\), use \(J(U)=((1-1/M)U,U]\). Define \(K(U)\)
as the maximum over unit addresses \(a\bmod P\) of the fourth-moment
norm constant on squarefree \(y\)-smooth roots in
\(J(U)\cap(a\bmod P)\); its value is zero on an empty stock.
Specifically maximize the fourth moment over coefficients of
\(\ell^q\) mass one. Write \(\mathcal R=\sup_{1\le U\le X}K(U)/U^\kappa\).
We claim that the original energy obeys
\[
     E^+(F_X)\ \ll\ MP\,\mathcal R X^{\kappa+4/(3q)+o(1)}.       \tag{2}
\]
Both aspects of localization together cost \(MP\), not \((MP)^3\).

Partition \((X/2,X]\) into \(M\) equal cells of width \(X/(2M)\),
then split by the residue mod \(P\). Write \(F_i\) for the
resulting disjoint cells of the original stock; \(i\) comprises
both addresses. At a fixed integer sum at most \(O(MP)\) ordered
cell pairs contribute: choosing the first real cell fixes the
second up to \(O(1)\) possibilities, and choosing its residue
determines the other residue. Cauchy at the sum and the usual
mixed-energy Schwarz inequality give
\[
  E^+(F_X) \ll MP\sum_{i,j}\sqrt{E^+(F_i)E^+(F_j)}
            = MP\big(\sum_i\sqrt{E^+(F_i)}\big)^2.               \tag{3}
\]
If \(U_i\) is the upper real endpoint of a cell, the cell lies in
\(J(U_i)\) since \(U_i\ge X/2\). Write each member uniquely as
\(z^2 n\) with \(n\) squarefree. Let \(N_{i,z}\) count the actual
quotients. They are in \(J(U_i/z^2)\) and in a **single** unit
class modulo \(P\), because every smooth \(z\) is invertible there.
The fourth-norm triangle on each cell gives
\[
 E^+(F_i)^{1/4}
 \le \mathcal R^{1/4}X^{\kappa/4}
      \sum_z z^{-\kappa/2}N_{i,z}^{1/q}.
\]
Empty terms are omitted. Now take the \(\ell^2\) norm in \(i\)
and apply Minkowski. For each \(z\), disjointness of the original
cells implies
\[
  (\sum_i N_{i,z}^{2/q})^{1/2}\le(\sum_i N_{i,z})^{1/q}
       \le X^{o(1)}(X/z^2)^{1/(3q)} .
\]
Here \(q<2\), and the standard Rankin upper on smooth integers
uses the cutoff frozen at \(X\). The sum of
\(z^{-\kappa/2-2/(3q)}\) over smooth \(z\) costs \(X^{o(1)}\)
since its exponent exceeds \(1/3\). Taking fourth powers and
using (3) proves (2).

Consequently \(\mathcal R\) grows by a fixed power of \(X\) under
(1). There is a maximizing \(T\): in a nonempty stock replacing
\(U\) by the largest member keeps the current members within the
window and does not increase \(U^\kappa\). The unrestricted Young
bound \(K(T)\le T^{3-4/q}\) shows \(T\ge X^c\) for fixed \(c>0\).
Fix a maximizing address \(a\bmod P\) at this \(T\).
For all \(1\le U\le T\),
\[
 K(U)/K(T)\le(U/T)^\kappa.                                      \tag{4}
\]

## 2. What the previously located true rows retain

Use the maximizing coefficients on this **one** localized squarefree
stock. The [marked primitive-row proof](polylog-friable-energy-marked-primitive-rows.md)
now applies with the following verifications, which are necessary
because arbitrary translations do not preserve smoothness.

* Restricting to divisible roots and dividing by a genuine \(g\)
  sends \(J(T)\) exactly to \(J(T/g)\), and the unit address to
  \(a/g\bmod P\). Thus (4) gives the same divisible marginal bound
  \(p_g\le g^{-\theta}\) and energy cost as in the preceding note,
  with \(\theta=\kappa q'/4\). The atom bound, label selection,
  genuine unit conditions and joint-bin counting argument are
  unchanged. The external \(P\) is never a native prime of \(D\).
* For the short-root estimate with both or one divided roots
  \(\le V\), a nonempty truncated substock implies
  \(T/g< V/(1-1/M)\le 2V\). Hence its fourth norm constant divided
  by \(K(T)\) is \(\ll(V/T)^\kappa\) by comparing at \(T/g\),
  even though truncating does **not** re-center the interval at
  \(V\). The constants do not affect the strict powers.
* Gcd splitting in nonzero differences therefore yields, in a **single**
  primitive row at a single true gcd \(g\),
  \[
    u,v\in J(T/g),\quad u\equiv v\equiv a/g\bmod P,\quad
    k=u-v>0,\quad PD\mid k,\quad (u,v)=1.                         \tag{5}
  \]
  The squarefreeness, smoothness, true native label, and unweighted
  multiplicities are retained. In particular \(k/u<1/M\) and
  \(k\ge PD\). One may use the stronger upper
  \(O(T^{o(1)}b(1+J/(PD))^{1/3})\) for small primitive gap
  \(k\le J\): in the [unit-progression injection](polylog-friable-energy-marked-primitive-rows.md#4-sharpening-located-primes-both-roots-large-and-no-short-marked-gaps),
  the neighboring root is in a single unit class mod \(PD\).
  Even the previous weaker \(D\)-only version suffices below.

For a concrete interior choice take \(M=\lceil X^{1/1000}\rceil\),
**every** prime \(X^{1/1000}<P\le2X^{1/1000}\),
\(\kappa=2/25,\rho=1/20,\lambda=17/16\), and \(q<2\) close
enough to two. Inequality (1) has fixed slack.
For each such \(P\), a possibly \(P\)-dependent \(T\) and one row
(5) have at least
\[
             g^{1/25-\epsilon}T^{61/1000-\epsilon}
\]
representations, for any sufficiently small fixed \(\epsilon>0\)
with \(q\) suitably chosen. The same \(k\) has at least
\(\lfloor \log T/(20\log\log T)\rfloor\) distinct other prime factors,
all between \((\log T)^{17/16}\) and \(y\).
Both roots exceed \(T^{101/120-\epsilon}\), and
\(k>T^{183/1000-\epsilon}\). Indeed in the \(q\uparrow2\) limit
\(a_*=.08,\theta=.04,d'=.019\); the aggregate exponent is
\(a_*-d'=.061\), the large-root cutoff is
\(1-d'/(3\theta)=101/120\), and the second root is comparable
by the actual common window. The lower gap endpoint is
\(3a_*+[\frac32+\frac92\kappa-\frac32(1+\gamma)]\rho=.183\).
Condition (6) there holds at \(\lambda=17/16\) by taking the
selection parameter just above \(1/20\).

The many-row version likewise gives, for each \(P\), at least
\(T^{1/230-\epsilon}\) distinct \(k\), each with at least
\(g^{1/25-\epsilon}T^{9/250-\epsilon}\) pairs (some \(g\)
for each row), with the same address and width conclusions at
that \(g\). Different prime moduli cannot all be served by one
gap: any \(1\le k\le X\) has at most \(1000\) prime factors
\(>X^{1/1000}\). Thus the many-row inventories over this independent
bank have only bounded multiplicity in \(P\). This counts different
gaps; it does not create independence between the maximizing
address or the chosen \(k\) and \(P\). In particular (5) is neither
a positive-sum midpoint row nor coverage by an average over
adaptive Kloosterman coefficients.

The [finite replay](../experiments/polylog_friable_prescribed_modulus.mjs)
checks compatible sum cells, exact squarepart transfer and rough
prime retention through gcd division. It does not supply an upper
on the surviving long-gap rows. S01 is open.

## 3. A common optimizer for almost every prime of a larger bank

There is a different conclusion in which the root addresses may
vary between representations of the **same** gap. In exchange,
we can keep the original unlocalized optimizer and its full
exponents, and prescribe many primes from a substantially larger
independent bank. Fix \(\rho=1/20\). For any fixed
\(0<\omega<19/480\) and sufficiently small fixed \(\epsilon>0\),
along the failing sequence there is a common macroscopic \(T\)
such that for all but a vanishing fraction of primes
\(T^\omega<P\le2T^\omega\):

* One gap divisible by \(P\) meets (10) and (12) of the
  [located-row theorem](polylog-friable-energy-marked-primitive-rows.md#4-sharpening-located-primes-both-roots-large-and-no-short-marked-gaps),
  with the same genuine native mark.
* At least \(T^{1/220-\epsilon}\) different gaps divisible by that
  \(P\) meet (11) and (12) with their own \(g\)'s and genuine marks.
  In particular the union over primes contains at least
  \(T^{\omega+1/220-\epsilon-o(1)}\) distinct such gaps by divisor
  counting. The gap in the first assertion need not be in the
  family in the second. These assertions do not give the
  common-residue or narrow-window condition in §2.

Here is why one can keep a common law. For a native mark \(D\) in
the previously proved joint bin, let \(s_D(m)=r_D(Dm)^2\). This is
positive definite on the integer group: \(r_D\) is the autocorrelation
of the nonnegative rooted coefficients on \(B_D\); restriction to
a subgroup and pointwise product preserve positive definiteness.
Thus the finite Fourier polynomial of \(s_D\) is nonnegative.
Discrete Fourier averaging at \(j/P\) gives
\[
 P\sum_{P\mid m}s_D(m)\ge\sum_m s_D(m).
\]
Write \(W_{D,P}\) for the previous nonzero marked square mass with
the extra condition \(P\mid h/D\). Removing the true zero term
on both sides costs
\[
             P W_{D,P}\ge W_D-(P-1)M_{B_D}^2/K
                        \ge W_D-Pb.                              \tag{6}
\]
This is a statement for *every* prime in the bank, obtained before
any selection of a gap. On the joint bin of loc. cit., with \(T^t\)
labels up to subpower factors and \(e=\gamma t-\kappa v\),
\(W_D\ge T^{-e-t-o(1)}\), \(b\le T^{-a_*}\),
\(a_*-e\ge31/480-o_{q,\kappa}(1)-o(1)\), and
\(a_*-e-t\ge19/480-o_{q,\kappa}(1)-o(1)\).
Choose the parameters inside the endpoint closely enough that
\(Pb\) is smaller than the lower bound by a fixed power. Here
the parameter errors tend to zero only as \(q,\kappa\) approach
their allowed endpoints; they are fixed in each proof.

For clarity, divide all prime sums by the **whole** bank size
\(B\asymp T^\omega/\log T\), including when summing over an
exceptional subset \(\mathcal P\). The resulting nonzero-gap weight
\[
   B^{-1}\sum_{\substack{P\in\mathcal P\\P\mid h/D}} P
       \ll_\omega \log T \qquad(0<|h|\le T)
\]
is uniform: any such difference has \(O_\omega(1)\) bank prime
divisors. From (6) the total square mass with this weight, on a
given label, is at least \((|\mathcal P|/B)T^{-e-t-o(1)}\);
summed over the bin it is at least
\((|\mathcal P|/B)T^{-e-o(1)}\). No independence between \(D\)
and \(P\)-dependent row weights is assumed.

Here are the exceptional-set details. Use fixed slack in the
three cuts (12). As proved in the located-row theorem, the
squared mass of the discarded pair components summed over the
bin is at most \(T^{-e-c}\) for some fixed \(c>0\), shrinking
\(c\) to absorb subpower terms. Remove the \(O(T^{t-c/2})\)
labels where it exceeds \(T^{-e-t-c/2}\). On each remaining
label the new weight costs at most a logarithm on this upper
bound; use the square-norm triangle, not subtraction of
squared masses. If \(|\mathcal P|/B\ge T^{-\zeta}\) for a
sufficiently small fixed \(\zeta>0\), the kept weighted mass
is therefore at least \(T^{-e-t-\zeta-o(1)}\) on each remaining
label and \(T^{-e-\zeta-o(1)}\) on their union.

Apply the ordinary-row upper (5) of the preceding note at this
weight. Its bound is multiplied by at most \(O_\omega(\log T)\)
and its maximum can be taken **only over rows actually contributing
to this weight**. On a genuine gcd slice we retain \(P\mid |h|/g\)
because all original roots and hence \(g\) are \(P\)-units. At
fixed \(D\) take \(\mathcal P\) to be the primes admitting no
such kept row with \(g^{-\theta}R^{\rm kept}\ge
T^{a_*-e-t-2\zeta}\). The upper and lower just derived imply
\(|\mathcal P|/B<T^{-\zeta}\) for large \(T\). This argument
holds with a possibly different bad set **for each** retained
\(D\); double counting the missing \((D,P)\) incidences shows
that outside \(O(T^{-\zeta/2})\) of the bank primes, at least
half of the retained labels are good for that prime. Each resulting
\(k\) serves at most \(T^{o(1)}\) distinct labels. Finally use
the aggregate lower in exactly the same way, with the prime
exception defined by the threshold \(T^{a_*-e-2\zeta}\), to get
the single richer row. Choosing all slack within \(\epsilon\)
proves the two claims.

This provides a positive counting interface for an average over
independently chosen rough primes. A signed estimate with the
numerator or coefficient adapted to the resulting gap does not
follow, and no known applicable upper is asserted here.
