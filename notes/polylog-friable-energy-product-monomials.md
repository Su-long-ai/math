# A product estimate for simultaneous monomials at arbitrary moduli

17 December 2026 UTC. **Auxiliary theorem.** This note uses the
one-coordinate product estimate in
[Bourgain, Theorem 2, p. 351](https://www.numdam.org/item/10.1016/j.crma.2007.01.019.pdf#page=3).
The two-coordinate step below is not an appeal to a product theorem
over a non-domain. In particular, an additive graph on two copies
of the same residue ring really is an obstruction for unrestricted
input pairs. We use the distinct powers at this step.

## 1. Statement and conventions

Let \(j_1<\cdots<j_d\) be fixed positive integers, \(\gamma>0\)
fixed, \(m_i\ge1\), \(m=\max m_i\) large. There are a fixed positive
integer \(k\) and \(c>0\) depending only on the powers and
\(\gamma\) with the following property. Take independent integer
variables \(n_1,\ldots,n_k\), not necessarily identically distributed.
For every variable assume
\[
 \max_a {\mathbb P}(n_s=a\bmod l)\le m^c l^{-\gamma}
                  \quad(l\mid m_i,\ 1\le i\le d).
\]
For all primitive numerators \((b_i,m_i)=1\), with modulus one
denoting a trivial coordinate, we have
\[
 \boxed{\quad
 \left|{\mathbb E}\,e\left(\sum_i
     \frac{b_i}{m_i}(n_1\cdots n_k)^{j_i}\right)\right|
                         \le m^{-c}.\quad}                    \tag{1}
\]
No coprimality between the moduli is imposed.
Here \(e(u)=\exp(2\pi i u)\).

We argue on sequences with \(m\to\infty\), writing \(m^{o(1)}\)
for uniform subpower losses. For a fixed \(k\), ruling out inputs
with subpower loss in the hypothesis and bias \(\ge m^{-o(1)}\)
proves the statement: otherwise take \(c\downarrow0\) and arbitrarily
large counterexamples. We may decrease \(c\) at any time.
A cutoff \(m^{\epsilon_m}\) with \(\epsilon_m\to0\) sufficiently
slowly will be used for discards; when finitely many such choices
are needed make each new exponent dominate the existing subpower
errors. For instance \(m^{o(1)}m^{-\gamma\epsilon_m}\) can be made
negligible compared to a previously fixed \(m^{-o(1)}\) bias.

Two elementary facts used throughout are:

* A product \(a\) of a fixed number of these variables obeys the
  same progression cap up to \(m^{o(1)}\). Indeed
  \({\mathbb E}(n_s,l)^\gamma\le
     \sum_{u\mid l}u^\gamma{\mathbb P}(u\mid n_s)\le m^{o(1)}\).
  Condition on all but one factor and use submultiplicativity of gcd.
  In particular \((a,m_i)\le m^{o(1)}\) can be enforced outside
  the negligible exceptional mass just described.
* For fixed \(j\), solutions of \(z^j=b\bmod l\) lie in at most
  \(l^{o(1)}\) classes of a common step \(\ge l^{1/j}\) dividing
  \(l\), with a constant allowed for small \(l\). At \(p^e\Vert l\)
  a zero target requires \(p^{\lceil e/j\rceil}\mid z\).
  Otherwise \(v_p(b)=jt<e\) is necessary, and the unit equation
  after division gives \(O_j(1)\) classes modulo
  \(p^{e-(j-1)t}\) for \(z\). This uses the cyclic unit group
  at odd prime powers and at most two cyclic factors at 2.
  Combine by CRT and the divisor bound. In particular the same
  progression cap for \(z^j\) holds with exponent \(\gamma/j\).

For \(d=1\) use the second fact and Bourgain with exponent
\(\gamma/(2j_1)\) (reduce \(\gamma\le1\) first). At all required
large divisors there is a strict power margin. The
[probability version by independent sampling](polylog-friable-energy-general-cutoff.md#2-the-weighted-theorem-can-keep-the-original-decay-exponent)
works with a different law and sampling scale in each block.
Any extra fixed number of independent factors can be appended
to a proved instance of (1): condition on them, discard large gcds
as in the first fact, and reduce each resulting fraction. The new
largest modulus is \(m^{1-o(1)}\), and the remaining inputs have
the required margin. This proves the same asymptotic assertion
with possibly smaller \(c\). It permits a common block length
for finitely many already proved lists of powers.

## 2. Smoothing proper projections and the only critical dimension

Induct on \(d\ge2\). Choose a block length \(k_0\) sufficient for
every nonempty proper sublist. Use \(k=4k_0\) original inputs
in four independent blocks, and set
\[
 R=\prod_i \mathbb Z/m_i,\quad \phi(a)=(a^{j_i})_i,\qquad
 \psi(z)=e\left(\sum_i b_i z_i/m_i\right).
\]
Write \(A,B,C,D\) for the four random vectors \(\phi(a)\), with
\(a\) the integer product within the corresponding block. All
multiplication in \(R\) is coordinatewise. Suppose
\(|{\mathbb E}\psi(ABCD)|\ge m^{-o(1)}\).
Before smoothing, restrict the first block to raw integers
satisfying \((a,m_i)\le m^{o(1)}\) for every \(i\), and renormalize.
This preserves a subpower bias by the first fact and changes its
progression cap by at most a bounded factor. No Fourier bound on
this restricted first block is needed.

For each of \(B,C,D\), independently replace the block law by
the law of the sum of \(r\) independent copies minus \(r\) more
independent copies. The integer \(r\) is fixed sufficiently large.
At each replacement, conditional on all other blocks, the new
character expectation is the \(2r\)-th absolute power of the old
one. Jensen preserves bias \(\ge m^{-o(1)}\). We keep the same
letters for the new laws.

Every proper projection indexed by \(I\) of any smoothed block has
maximum point mass
\[
                        \le \frac{m^{o(1)}}{\prod_{i\in I}m_i}.
                                                               \tag{2}
\]
Indeed on this projection the old Fourier coefficients of largest
reduced conductor \(l\ge m^\epsilon\) have modulus
\(\le l^{-c_*}\), by induction with the original progression caps,
for every fixed \(\epsilon>0\); \(c_*>0\) is uniform, independent of
\(\epsilon\). There are at most \(m^{o(1)}L^d\) characters with
largest conductor \(\le L\) by naming each divisor and numerator.
Fourier inversion and \(2rc_*>d+1\) give (2) by dyadic summation
and then letting \(\epsilon\) tend to zero.

Put \(\nu=\operatorname{law}(ABC)\). The same (2) holds for \(\nu\):
condition on \(A,B\), use the fibre sizes of multiplication on
the projection of \(C\), and use
\(\mathbb E\prod_{i\in I}(B_i,m_i)\le m^{o(1)}\).
The last inequality follows by comparison with uniform measure
using (2), and the elementary divisor sum on each axis. It holds
also for \(BC\), and the projection bound holds for \(AC\).

Take \(j\) indexing a smallest modulus, \(M=\prod_{i\ne j}m_i\).
Fourier transforms of probability masses are unnormalized sums,
and convolution norms below use counting measure. Jensen in \(D\),
(2), and Parseval give
\[
 m^{-o(1)}\le {\mathbb E}_D|\widehat\nu(D)|^4
     \le \frac{m^{o(1)}}{M}\, |R|\|\nu*\nu\|_2^2,\qquad
 \|\nu*\nu\|_2^2\le \|\nu\|_\infty\le m^{o(1)}/M .            \tag{3}
\]
The character identification by \(\psi\) is bijective because the
numerators are primitive. Thus \(M\le m_j m^{o(1)}\), impossible
for \(d\ge3\), when \(M\ge m\,m_j\). It remains to treat
\[
  d=2,\qquad m_1,m_2=m^{1-o(1)},\quad
  \|\nu*\nu\|_2^2\ge m^{-1-o(1)} .
\]

## 3. A small-doubling set and many simultaneous dilators

We record the extraction to keep track of the weights in this step.
There is a set \(S\subset R\) with
\[
 |S|=m^{1+o(1)},\quad |S-S|\le m^{1+o(1)},\quad
 \nu(S)\ge m^{-o(1)},\qquad |\pi_i S|\ge m^{1-o(1)}.           \tag{4}
\]
Delete atoms of \(\nu\) of mass below \(m^{-1-\epsilon_m}\).
Their part of the convolution, in either slot, costs at most
\(m^{-(1+\epsilon_m)/2}\) in \(\ell^2\), by Young. The retained
set \(U\) has size \(\le m^{1+o(1)}\), all its atom masses are
\(m^{-1+o(1)}\), and its ordinary additive energy is at least
\(m^{3-o(1)}\) by (3). In particular \(|U|\ge m^{1-o(1)}\).

For completeness, join two copies of \(U\) when the sum has
at least \(m^{1-o(1)}\) representations, choosing the threshold
slowly enough below \(|U|\) that discarded sums contribute at most
half the energy. The set \(P\) of allowed sums has size
\(\le m^{1+o(1)}\), and the graph has density
\(\delta\ge m^{-o(1)}\). With \(n=|U|\), call an ordered pair
of left vertices bad if it has fewer than \(\delta^2 n/1000\)
common neighbors. For a uniformly chosen right-hand neighborhood
\(V\), the expected number of bad pairs in \(V^2\) is at most
\(\delta^2 n^2/1000\), whereas
\(\mathbb E|V|^2\ge\delta^2 n^2\). Maximize
\(|V|^2-100\,\#\mathrm{bad}(V^2)\), then remove from that \(V\)
any vertex having more than \(|V|/4\) bad partners in \(V\).
The survivors \(S\) have size at least \(m^{1-o(1)}\).
Any \(x,y\in S\) have at least \(|V|/2\) intermediate left
vertices good for both. Choosing the two common right neighbors
gives at least \(m^{3-o(1)}\) four-edge walks between \(x,y\).
Their four successive edge sums determine each walk at fixed \(x\),
and their alternating sum is \(x-y\). Hence
\(|S-S|\le |P|^4 m^{-3+o(1)}\). The mass and projection statements
follow from the atom lower bound and (2).

Call a denominator \(Q\in R\) regular if
\((Q_i,m_i)\le m^{o(1)}\) on both axes. A **good fraction**
\(P/Q\) is formal data with regular \(Q\) and
\[
                         |PS-QS|\le m^{1+o(1)} .
\]
There is no division by a nonunit. We will always have uniform
bounds for the families of fractions in use.

First, there is a fixed raw integer \(a_0\) and a set of raw
integers \(a\) of first-block probability at least \(m^{-o(1)}\)
such that every \(\phi(a)/\phi(a_0)\) is good. Indeed for independent
\(A,A_0\), the mean over them of
\(\mathbb P_{B,C}(ABC,A_0BC\in S)\) is at least \(\nu(S)^2\).
Freeze a good \(A_0\) and retain \(A\)'s with conditional probability
at least half this lower bound. Their probability is at least half
the lower bound. By (2) the corresponding \(BC\)'s have at least
\(m^{1-o(1)}\) distinct values. Since \(A,A_0\) are regular,
\(AA_0BC\) supplies this many points in \(AS\cap A_0S\).
Ruzsa's triangle inequality through this intersection proves
goodness by (4): each difference set \(AS-AS\) or \(A_0S-A_0S\)
has size at most \(|S-S|\). The triangle inequality used here is
\(|X-Z||Y|\le |X-Y||Y-Z|\), by fixing a representation of each
difference and recording its two parts through every \(y\in Y\).

Second, there are a regular \(b_0\) and a set \(B_*\subset R\)
of size at least \(m^{1-o(1)}\), with both projections injective,
for which \(b/b_0\) is good for every \(b\in B_*\).
Repeat the same argument for \(B\), using \(AC\) instead of
\(BC\). Discard nonregular \(B\)'s before this argument at cost
negligible against \(\nu(S)\), by (2) and the divisor bound.
In the retained set of good \(b\)'s of probability \(m^{-o(1)}\),
greedily select a point and delete every point sharing either
coordinate. Each deletion costs at most \(m^{-1+o(1)}\) probability
by (2), as required.

## 4. Arithmetic with the good fractions

Good fractions are closed under boundedly many formal sums,
differences and products using the usual common denominators,
and under reciprocals when the numerator is regular.
Here are details that matter for singular numerators.

Every fixed \(rS-sS\) has size at most \(m^{1+o(1)}\).
In fact take a nonempty \(X\subseteq S\) minimizing
\(K=|X-S|/|X|\le m^{o(1)}\). For every finite \(T\) one has
\(|X+T-S|\le K|X+T|\): insert the translates \(X+t\)
one at a time. If \(Y\subseteq X\) is the part of that translate
already covered (in the original \(X\) coordinates), then
\(Y+t-S\) is already covered as well. The added size on the
left is at most \(|X-S|-|Y-S|\le K(|X|-|Y|)\).
Induct with \(T=-(r-1)S\) and use the triangle inequality through
\(X\) to get the assertion.

For good \(P/Q\), take a maximal disjoint collection of translates
\(p-QS\), \(p\in PS\). There are at most \(m^{o(1)}\) since
\(|QS|\ge m^{1-o(1)}\). Thus \(PS\) is covered by this many
translates of \(Q(S-S)\). For the sum of \(P/Q,U/V\), cover
\(PV S\) and \(UQ S\) this way by translates of \(QV(S-S)\).
For the product, first cover \(US\), multiply the cover by \(P\),
then cover \(PS\) in the resulting differences. Fixed sumset
bounds prove the required difference estimate with \(QV S\)
in each case. This does not require \(PS\) to have large
cardinality. Inversion with a regular numerator follows by
symmetry. The constants \(0/1,1/1\) are good.

The important rigidity test is
\[
 \boxed{\quad P/Q\ \mathrm{good},\quad P_1=0
       \ \Longrightarrow\quad
                       m_2/(P_2,m_2)\le m^{o(1)} .\quad}      \tag{5}
\]
Indeed \(|PS-QS|\ge |\pi_1(QS)|\,|P_2\pi_2 S|\).
The first factor is at least \(m^{1-o(1)}\), and the second at
least \(m^{1-o(1)}/(P_2,m_2)\).

For every \(x\bmod m_1\) there exists a good \(Z(x)=P(x)/Q(x)\)
satisfying
\[
                              P_1(x)=xQ_1(x).                 \tag{6}
\]
Use the set \(B_*\) of Section 3. There are at least
\(|B_*|^4/m_1=m^{3-o(1)}\) quadruples \(b,c,d,f\) from this set
with \(b_1-c_1=x(d_1-f_1)\), by counting collisions of
\(b_1-xd_1\). Retain one where \(d-f\) is regular. Indeed at fixed
\(d\) at most \(m^{1-\epsilon_m+o(1)}\) choices of \(f\) are
congruent in either coordinate modulo a divisor of the corresponding
modulus above \(m^{\epsilon_m}\), by injectivity of both projections.
At fixed \(d,f\) the equation has at most \(|B_*|\) choices for
\(b,c\). Thus the bad quadruples are negligible with a slowly
decreasing cutoff. Set \(Z(x)\) to the formal ratio of
\(b/b_0-c/b_0\) and \(d/b_0-f/b_0\); both components of the latter
numerator have small gcd, so this is allowed, and (6) holds.
There is no assertion that \(Z\) is an actual fraction-valued
homomorphism.

## 5. Correcting the second coordinate one prime power at a time

Write \(u=j_1,\ v=j_2\), and fix **any** of the retained raw
integers \(a\) with \(R_a=\phi(a)/\phi(a_0)\) good. For all
\(x,y\bmod m_1\) consider the three formal expressions
\[
\begin{aligned}
 & Z(x+y)-Z(x)-Z(y),\\
 & Z(x+1)-Z(x)-1,\\
 & Z(y+a^u)-Z(y)-R_a\big(Z(x+a_0^u)-Z(x)\big).
\end{aligned}                                                \tag{7}
\]
Each has zero first numerator, so (5) applies. For the last line,
cross-multiplication gives \(a_0^u a^u-a^u a_0^u=0\) in the
first coordinate, without dividing by \(a_0\).

Give each \(p^l\Vert m_2\) weight \(l\log p/\log m_2\).
Put \(t=\lfloor l/100\rfloor\). Outside primes of weight \(o(1)\)
we have all of the following:

* \(v_p(a),v_p(a_0)\le t\);
* for a proportion \(1-o(1)\) of \(x\), \(v_p(Q_2(x))\le t\);
* for a proportion \(1-o(1)\) of the uniform \(x,y\), every
  second numerator in (7) is zero modulo \(p^{l-t}\).

For the second item use regularity of each denominator, averaging
first over \(x\), and Markov. For the third use (5) with the
same averaging. A failure at one prime costs more than
\(l\log p/100\) in the corresponding logarithmic gcd or deficiency.
All errors are uniform in the fixed \(a\); the exceptional primes
may depend on \(a\). Shifted arguments in (7) retain the same
denominator success probability.

At one of these prime powers define
\[
         F(x)=p^t P_2(x)/Q_2(x)\pmod {p^{l-4t}}
\]
on the good denominators, using ordinary integer representatives,
cancelling the \(p\)-part first, and set \(F=0\) elsewhere.
The first line of (7), after clearing the three denominators
of total valuation at most \(3t\), gives
\(F(x+y)=F(x)+F(y)\) with probability \(1-o(1)\).
Thus \(F\) agrees off a fraction \(o(1)\) with a homomorphism
\(H:\mathbb Z/m_1\to\mathbb Z/p^{l-4t}\).
For an elementary proof, if the failure rate is \(\epsilon\),
then for each fixed \(z\) the increments
\(D_z(x)=F(x+z)-F(x)\) at \(x,x+y\) agree with probability
at least \(1-2\epsilon\), by the two addition tests at
\((x+z,y),(x,y)\). These are two independent increment samples,
so the mode \(H(z)\) has probability at least \(1-2\epsilon\).
The exact increment identity for two successive shifts and a
union bound show \(H\) is additive. The original test then gives
agreement with \(F\) except on at most \(\epsilon/(1-2\epsilon)\)
of the inputs.

The second line of (7), at typical \(x,x+1\), gives
\(H(1)=p^t\); no assumption at the particular argument \(1\)
is made. Hence \(H(z)=p^t z\), and automatically
\(p^{l-5t}\mid m_1\). For the last line choose \(x,y\) good
simultaneously for that test, denominator regularity up to \(t\)
and agreement with \(H\) at all four arguments.
Clear the **four \(Z\)-denominators only**, leaving the two raw
integer coefficients \(a_0^v,a^v\) multiplying the increments.
The second numerator has valuation at least \(l-t\), the four
denominators cost at most \(4t\), and multiplying by \(p^t\)
restores \(t\). We obtain
\[
                p^t(a_0^v a^u-a^v a_0^u)=0\bmod p^{l-4t}.
\]
Multiplying the resulting divisibilities over good prime powers
gives
\[
   (a^{v-u}-a_0^{v-u},m_2)\ge m^{.95-o(1)}                    \tag{8}
\]
because \((aa_0,m_2)^u\le m^{o(1)}\).
Even the lower bound \(m^{.9}\) suffices. The original progression
cap and the power-class bound of Section 1, summed over divisors
of \(m_2\) of size at least \(m^{.9}\), give a fixed power saving
for the probability of (8). This contradicts the retained
first-block mass. The proof of (1) is complete.

## 6. Scope

[The real polynomial continuation](polylog-friable-energy-polynomial-restriction.md)
applies this estimate through rational **differences** in a weighted
Gram matrix. The argument here supplies neither an effective low
moment threshold nor a fourth-moment estimate at the energy target.
[Finite regression](../experiments/polylog_friable_polynomial_restriction.py)
tests the smoothing, conductor accounting, ring operations, correction
and the real-frequency transfer on small data; it does not check
Bourgain's theorem or the limiting extraction.
