# An exact shared-denominator obstruction to a friable-energy proxy

18 December 2026 UTC. **This is a countermodel for a proposed inference,
not a counterexample to S01.** It has actual equal sums of four distinct
integers, all pairwise gcds minimal, and fully overlapping reduced
denominators. It deliberately does not have friable endpoints.

Put \(y=(\log T)^{3/2}\). For any fixed small \(\epsilon>0\) there
is an even squarefree stock \(A\subset(T/2,T]\) with no \(y\)-friable
elements, and \(|A|=T^{1/3+o(1)}\), such that:

* Every progression with \(J\) indices meets \(A\) in at most
  \(J^{1/3}T^{o(1)}\) points. Every literal sum and every nonzero
  difference has at most \(T^{1/12+\epsilon+o(1)}\) ordered pairs.
* For some \(\delta>0\), more than \(T^{3/4+\delta}\) actual ordered
  solutions \(n_1+n_2=n_3+n_4=s\) have four distinct roots and
  \(\gcd(n_i,n_j)=2\) for **every** \(i\ne j\). For each of these
  solutions, every \(n_i/s\) in lowest terms has the same denominator
  \(d=s/2\in(T/2,T]\). Moreover \(d=2\cdot3^e R\), with
  \(e\in\{0,1\}\) and all prime divisors of \(R\) greater than \(y\).
* These solutions use at least \(T^{7/12-2\epsilon-o(1)}\) distinct
  denominators. The total energy of \(A\) is at most
  \(T^{3/4+\epsilon+o(1)}\).

All conclusions concern the same single stock and the same actual
equal-sum records. The gcd assertion describes the counted records,
not all pairs of the stock.

## 1. A single digit stock before translation

Choose \(\alpha=7/12-\epsilon>1/3\) and a sufficiently large fixed
integer \(M\) such that
\[
 \alpha<\kappa=\alpha\log_M(2M-1)<7/12,\qquad
 \alpha\log_M(4M-3)<1 .
\]
Take \(k=\lfloor\alpha\log T/\log M\rfloor\). Encode each vector
\(w\in\{0,\ldots,M-1\}^k\) as
\(x(w)=8\sum b_jw_j\), with independent \(b_j\) uniform on
\([1,\lfloor T/(1000Mk)\rfloor]\cap\mathbb Z\).
Thus \(0\le x(w)\le T/100\). With probability \(1-o(1)\) the map
is injective on the digit-sum vectors and on the digit-difference
vectors: for each nonzero vector in \([-2M+2,2M-2]^k\), condition
on all but one coefficient to bound the collision probability
by \(T^{-1+o(1)}\); the union costs \((4M-3)^k\).

The single-stock argument of the
[direction countermodel](polylog-friable-energy-direction-countermodel.md#1-true-native-labels-and-a-small-non-smooth-base-stock)
applies, but its cross-label assertion is **not** used. For
completeness, on an AP of \(J\le T\) indices, each ordered list of
\(r\) linearly independent digit vectors lies in the AP with
probability at most \((J/T^{1-o(1)})^r\), by fixing the nonpivot
coefficients and solving the remaining linear system for specified
images. An \(i\)-dimensional subspace contains at most \(M^i\)
digit vectors, by an injective coordinate projection. If at least
\(K=J^\alpha T^\eta\le M^k\) vectors are in the AP, one can greedily
form at least \((K/2)^r\) independent ordered lists with
\(r\asymp\log K\) and \(M^{r-1}\le K/2\). The corresponding
probability is at most
\((2M^kJ/(KT^{1-o(1)}))^r\), superpolynomially small for fixed
\(\eta>0\). The AP intersections with the entire height interval
form a polynomial-size family. This also covers longer APs by
clipping them. Taking the slack to zero sufficiently slowly gives
the bound \(J^\alpha T^{o(1)}\) simultaneously.

Independently keep each word with probability \(T^{1/3-\alpha}\).
Chernoff bounds, with a polylogarithmic allowance in each AP,
then give a stock \(B\) of size \(N=T^{1/3+o(1)}\) with the
desired AP cap, since
\(T^{1/3-\alpha}J^\alpha\le J^{1/3}\). For each prescribed sum
or nonzero difference its unordered edges have degree at most two,
so split into at most three matchings, plus a possible single
sum-loop. In each matching the edges survive independently with
probability \(T^{2(1/3-\alpha)}\). With at most \(M^k\) edges to start,
the expected survival count is \(O(T^{2/3-\alpha})\); Chernoff and
a union over the \(O(T)\) rows give the stated uniform row bound
(up to the fixed ordering factor).

The sumset has at most \((2M-1)^k\) elements, so Cauchy gives
\(E^+(B)\ge T^{4/3-\kappa-o(1)}\). At most \(O(N^2)\) equal-sum
words have any repeated root: when a cross-side pair repeats,
the other cross-side pair repeats, and when one side doubles an
element, one further root fixes the fourth. Write \(E_0\) for the
strict energy, still at least \(T^{4/3-\kappa-o(1)}\).

## 2. Translate the five test slots jointly

Use one common integer translation \(t\) uniform on
\([3T/5,4T/5]\cap\mathbb Z\), so all shifted roots are in the high
dyad. Fix an arbitrary strict word \((x_1,x_2,x_3,x_4)\) contributing
to \(E_0\), and one arbitrary fifth stock root \(x_5\), which may
repeat another. Put \(n_i=x_i+t\) and \(s=n_1+n_2\). We require the
five shifted roots to be squarefree, the four word roots to have
exact gcd 2 on every pair, and the common reduced denominator to
have the stipulated rough part.

Take \(L=c\log T\), with \(c>0\) a sufficiently small constant.
Require \(t=2\bmod 8\). Because the original stock consists of
multiples of 8, all shifted roots have exactly one factor 2, and
so does \(s/2\). At an odd prime \(p\le L\), at most two residue
classes modulo \(p\) make two or more of the four roots divisible
by \(p\). In any remaining class at most one word root, plus
possibly the fifth root, can have a nontrivial square condition.

For \(p\ge5\), also forbid \(p\mid s/2\), which excludes at most
one further base residue class. Thus at least
\((p-3)(p-2)\) residues modulo \(p^2\) survive the gcd, squarefree,
and denominator tests. At \(p=3\), forbid only \(9\mid s/2\).
If a usable base class has \(3\mid s/2\), no word root can be
zero modulo 3: its actual partner in the same sum would also be
zero, which the base restriction excludes. In that case there
are at most two bad lifts (one from \(s/2\) and one from \(x_5\)).
In the other case at most two lifts are forbidden by squarefreeness.
So at least one lift survives at 3 as well.

The CRT modulus \(W=8\prod_{3\le p\le L}p^2\) is at most
\(T^{1/10}\), by the Chebyshev bound and small enough \(c\).
The good CRT classes have density \((\log L)^{-O(1)}\), by
the displayed local bounds and the prime harmonic sum. This
density bound is uniform in the five fixed slots. In **every**
such class the three remaining failures have the following
probability bounds, by counting residue classes in the actual
translation interval:
\[
\begin{array}{ll}
\text{a pair shares }p>L:
   & O(\log T/(L\log L))+O(W\log T/T)=o(1);\\
\text{a test root has }p^2\mid n_i,\ p>L:
   & O(1/L)+O(W\sqrt T/T)=o(1);\\
\text{some }L<p\le y\text{ divides }s/2:
   & \displaystyle\sum_{L<p\le y}1/p+O(yW/T)
                          =\log(3/2)+o(1).
\end{array}
\]
For the first line, the relevant primes divide one of the six
fixed **nonzero** differences \(x_i-x_j\), so each difference has
at most \(\log T/\log L\) such primes. The second line uses
\(p\le\sqrt T\); the last uses the prime harmonic asymptotic and
the fact that \(s/2\) is affine in \(t\) with slope 1.
All these tail moduli are coprime to \(W\). Since
\(\log(3/2)<1\), the union still leaves a fixed positive fraction
in each class. Thus the five-slot success probability is
\(T^{-o(1)}\), uniformly in the test word and root.

Let \(N_{\rm sf}(t)\) count all squarefree shifted stock roots;
let \(Q_{\rm good}(t)\) count the strict qualifying words.
Expanding their product over the \(N E_0\) test quintuples gives
\[
             \mathbb E_t\,N_{\rm sf}(t)Q_{\rm good}(t)
                      \ge N E_0 T^{-o(1)} .
\]
Also, the chance that any shifted point is genuinely \(y\)-friable
is \(O(N\Psi(T,y)/T)=T^{-1/3+o(1)}\) before conditioning on any
CRT class, using the standard Rankin stock bound. The product
is at most \(N E_0\), so discarding all these shifts does not
affect the foregoing lower exponent. Some remaining shift has
both \(N_{\rm sf}\ge N T^{-o(1)}\) and
\(Q_{\rm good}\ge E_0 T^{-o(1)}\). Let \(A\) be its squarefree
stock. Translation and deletion preserve the AP and row caps.
They imply \(E^+(A)\le |A|^2\max_s r_A(s)\le
T^{4/3-\alpha+o(1)}\). Since \(d=s/2\) is exact, each
denominator holds at most \(T^{2(2/3-\alpha)+o(1)}\)
qualifying words. The number of denominators is at least
\(T^{2\alpha-\kappa-o(1)}\ge T^{7/12-2\epsilon-o(1)}\).

## 3. Scope of the obstruction

For a genuinely friable quartet, put \(g=\gcd(n_1,n_2,n_3,n_4)\)
and divide it out first. Then the two internal pair gcds
\(g_1,g_2\) are coprime, the primitive common sum is
\(s'=g_1g_2q\), and the actual rational denominators are
\(g_2q,g_1q\). Their common rough part is automatic:
\[
 (n_1/(gg_1))(g_1q)-(n_3/(gg_2))(g_2q)
                         =q(n_1-n_3)/g.
\]
In particular, the common rough-prime divisibility of this
determinant is not a second constraint. The countermodel shows
that genuine equality, minimal pairwise gcds, exact rational
denominator overlap, near-entirely rough denominators, a
dispersed denominator menu, squarefreeness and the stated AP/row
controls do not by themselves give the S01 exponent. It does
not model a joint distribution of the genuine small-prime
divisors of the **endpoints**. An estimate using that distribution,
or another genuinely friable input, remains open.
