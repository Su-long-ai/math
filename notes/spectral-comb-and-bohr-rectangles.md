# High cubic values cannot live in thin periodic combs or typical balanced Bohr rectangles

This is a different structural avenue for the real eighth moment. It
uses a local interval estimate and a fixed-input determinant witness;
it does not infer a Bohr model from large energy. The motivation is that
a spectral inverse near the Hilbert–Schmidt bound would have to keep
the arithmetic of the cubic root frequencies, not only their separation.

Fix a cubic \(P\in\mathbb Z[X]\), \(M\asymp n^2\),
\(A\subset[1,M]\), \(|A|=n\), and \(F(\theta)=\sum_A e(\theta P(x))\).
Tail trimming costs finitely many roots. Write
\(\mathcal E=\{\theta:|F(\theta)|\ge n^{1-\delta}\}\).
Under a near-maximal eighth moment its measure is at least
\(n^{-2-O(\delta)}\), using the binary-difference fourth moment.

## 1. Large values disperse even inside real frequency intervals

If \(A\) is replaced by its actual roots above \(M n^{-\sigma}\),
with fixed small \(\sigma>0\), their distinct frequencies are
separated by \(\gg_P M^2n^{-2\sigma}\) by the derivative bound.
For every real frequency interval \(I\), of length at most one,
\[
 \int_I |F_{\rm hi}|^2\ll_P n\bigl(|I|+M^{-2}n^{2\sigma}\bigr).
\tag{1}
\]
To see (1), majorize the interval by a constant times a translated
squared sinc weight whose Fourier support is narrower than the
spacing, with physical scale comparable to
\(\max(|I|,M^{-2}n^{2\sigma})\). All nonidentical frequencies
are then exactly orthogonal. It follows that every threshold set
of size \(n^{1-O(\delta)}\) for \(F_{\rm hi}\) has local measure at
most \(n^{-1+O(\delta)}(|I|+M^{-2}n^{2\sigma})\). In particular a
near-maximal high set must meet at least \(n^{3-2\sigma-O(\delta)}\)
frequency intervals of a uniform partition at that resolution.

The discarded initial interval has eighth moment at most
\(M^\eta M n^{-\sigma} n^4=n^{6-\sigma+O(\eta)}\) by the
[uniform cubic localized bound](cubic-length-band-energy.md).
Thus the measure of the high event on this low part alone is
\(O(n^{-2-\sigma+8\delta+O(\eta)})\), negligible for the
near-maximal comparison if \(\delta,\eta\) are small.

## 2. A uniform exclusion for thin periodic combs

For an arbitrary positive integer \(d\), each fiber of
\(P(x)\bmod d\), \(x\in[1,M]\), is in
\(O_{P,\eta}(M^\eta)\) arithmetic progressions of common
pitch \(\gg_P d^{1/3}\), if \(d\) has polynomial height.
At a prime power \(\ell^e\Vert d\), write
\(m=\max(0,\lceil(e-v_\ell(\alpha))/3\rceil)\)
where \(\alpha\) is the leading coefficient. If there were
four solutions distinct mod \(\ell^m\), Lagrange interpolation
of the leading coefficient of \(P(X)-v\) would express \(\alpha\)
as a sum of terms each with \(\ell\)-valuation at least
\(e-3(m-1)>v_\ell(\alpha)\), impossible.
There are at most three effective classes at each prime;
CRT and the divisor bound give the assertion.
For \(d\) exceeding the polynomial range of the \(P\)-values,
the actual fibers have bounded cardinality directly.

For a threshold \(\Lambda\) and a periodic comb
\(\mathcal C(d,\theta_0,w)=\{\alpha:\|d\alpha-\theta_0\|\le w\}\),
orthogonality over the \(d\) deck shifts gives
\[
 |\{|F|\ge\Lambda\}\cap\mathcal C(d,\theta_0,w)|
 \ll w n C_d/\Lambda^2,
 \qquad C_d=\sup_v \#\{x\in A:P(x)\equiv v\bmod d\}.
\tag{2}
\]
This follows by taking \(\beta=d\alpha\bmod1\), summing the
squared amplitude over \(\alpha=(j+\beta)/d\), and integrating
the threshold bound over the width \(2w\) interval in \(\beta\).
The phases inside one fiber are bounded by triangle inequality,
not treated as aligned unless they actually are.

For small \(d\le n^{3-\rho}\) apply (1) to the \(d\) individual
comb components on the high-root part. The upper is
\[
 O\bigl(n^{-1+O(\delta)}(w+dM^{-2}n^{2\sigma})\bigr)
       +O(n^{-2-\sigma+O(\delta+\eta)}).
\]
For \(d\ge n^{3-\rho}\), discard ordinary root congruence
fibres of \(P(x)\bmod d\) carrying more than \(n^{1-\lambda}\)
actual roots. Their union splits into at most
\(M^\eta n^\lambda\) genuine progressions of pitch
\(\gg_P d^{1/3}\), by the interpolation estimate above.
Assign each root to one disjoint piece. The localized cubic
moment on the progression parameter has uniform \(M^\eta\)
loss for polynomial-height coefficients (the divisor proof
and its ordinary-defect range are unchanged). The entire
removed union has eighth moment
\[
 O_{P,\eta}(M^\eta n^{5+\rho/3+4\lambda}).
\]
This follows by Minkowski and Cauchy over the pieces, each
with parameter length \(O(1+M/d^{1/3})\).
Therefore its own high event has measure
\(O_{P,\eta}(M^\eta n^{-3+\rho/3+4\lambda+O(\delta)})\).
For the remaining roots use (2) with
\(C_d\le n^{1-\lambda}\) and half the original threshold.
There is no assumption that the original high set equals
the high set of the remaining roots; the discarded high
event was counted separately.

For instance fix \(0<2\sigma<\rho<1/4\) and
\(0<\lambda< (1-\rho/3)/4\).
With sufficiently small \(\delta,\eta,\omega>0\), these
bounds give \(\ll n^{-2-\omega}\) for intersection with
**any** one comb of normalized half-width at most
\(n^{-2+\omega}\), uniformly in \(d,\theta_0\).
The entire near-maximal high set cannot be covered by
a subpower number of these combs.

## 3. A rank-two exclusion for typical integer periods

Let \(w_1,w_2\asymp n^{-1}\) and consider
\[
 \mathcal B=\{\alpha:\|d_1\alpha-\beta_1\|\le w_1,\quad
                       \|d_2\alpha-\beta_2\|\le w_2\}.
\]
Assume \(d_1\asymp D\ge n^{1+\nu}\) for fixed \(\nu>0\),
of polynomial height, and
\(g=\gcd(d_1,d_2)\le n^\xi\).
For small \(\xi,\delta,\rho_1>0\) in terms of \(\nu\),
a proportion tending to one of the integers \(d_1\) in
the range has the following uniform property:
\[
 |\mathcal E\cap\mathcal B|< n^{-2-\rho_1}
\tag{3}
\]
for every allowed \(d_2,\beta_1,\beta_2\).
No independence of \(\alpha\)-shifts inside the high set
is assumed. This statement does not require \(d_1\) prime.

**From the rectangle to actual cubic residues.**
If (3) fails, fix an actual base point
\(\beta=d_1\alpha\bmod1\) in the first window, such that
\(\gg d_1 n^{-1-\rho_1}\) lifts \((j+\beta)/d_1\) are high
in the second window; this is averaging their measurable
indicator. Put \(m=d_1/g\).
Since \(d_2/g\) is invertible mod \(m\), the allowed
indices form a union of at most \(2g\) affine progressions
modulo \(d_1\) with unit step (lift a unit inverse modulo
\(m\) to a unit mod \(d_1\)), each of length
\(L\ll m/n+1\). The lengths on the wrapped pieces can be
padded to \(\asymp m/n\).
One progression then satisfies
\[
 \sum_{\alpha\ {\rm on\ it}} |F(\alpha)|^2
       \gg L n^{2-\tau},\qquad \tau=2\delta+\rho_1 .
\]
Use a Fejér majorant with order \(O(L)\) centered on this
progression. Expansion preserves the actual root pairs;
taking the absolute value only after expansion bounds
the sum by the positive Fejér average on their actual
cubic differences. For \(\tau>0\) fixed, pairs at
distance more than \(n^{2\tau}/L\) modulo one make
\(o(L n^{2-\tau})\), since the Fejér tail is
\(O(L(1+L\|u\|)^{-2})\).
Thus a fixed actual root supplies
\(\gg n^{1-\tau}\) cube values in an affine modular
progression of length \(H\ll n^{1+\xi+2\tau}\)
at a unit dilation modulo \(d_1\).

**A fixed-\(A\) arithmetic witness for composite moduli.**
The exact same determinant as in the
[modular AP note](modular-AP-determinant-Fejer.md#1-the-elementary-determinant-witness-including-an-auxiliary-divisor-gain)
works for any integer modulus if the auxiliary divisor \(q\)
is chosen among primes coprime to that modulus. Indeed the
undivided integer determinant is divisible by \(d_1\),
and \(q\) can be canceled by this coprimality. The proof
there needs the integer AP cube cap to exclude collinear
points; for the fixed \(P\) version use the effective
gcd pitch argument above and
\(|P(x)-P(y)|\gg_P |x-y|^3\) on the fixed monotone tail.
The conclusion for \(K\) distinct occupied indices is
\[
 \#\{d_1:\hbox{some such progression}\}
   \ll_{P,\eta} M^\eta (n/K)^3 H^2/Q ,
\tag{4}
\]
whenever \(2Q\le H\),
\(M^\eta H^{1/3}Q^{2/3}\ll K\).
The auxiliary primes in \([Q,2Q]\) supply
\(\gg K^3/(Q\log Q)\) noncollinear determinant instances
after grouping indices mod each \(q\). Only divisor-many
auxiliary primes can repeat a fixed root triple and
normalized index gaps for a given modulus. A fixed nonzero
witness determinant of polynomial height has at most
\(M^\eta\) integer divisors, sufficient in place of the
bounded number of prime divisors. Summing gives (4).

Average the number of actual distinct root pairs aliasing
modulo \(d_1\): its sum over all these moduli is
\(O_\eta(M^\eta n^2)\).
Exclude moduli with more than \(n^{1+\epsilon_1}\) such
pairs (at most \(M^\eta n^{1-\epsilon_1}\) exceptions).
By Cauchy, the \(\gg n^{1-\tau}\) true roots in the previous
progression then occupy \(K\gg n^{1-2\tau-\epsilon_1}\)
different indices. For example take
\(Q=n^{1-6\tau-2\epsilon_1-\xi-\epsilon_2}\)
with small positive \(\epsilon_2\).
It satisfies the two conditions for (4), and (4) is
\[
 O_{P,\eta}\bigl(M^\eta n^{1+3\xi+16\tau+
                              5\epsilon_1+\epsilon_2}\bigr).
\]
Choose all these losses strictly smaller in total than
\(\nu\), also with \(\xi+2\tau<\nu\) so that \(H<d_1\).
The number of exceptional integer periods is then
\(o(D)\), proving (3).

If both periods are below \(n^{3-\rho}\) and the rectangle
has volume \(O(n^{-2})\), the elementary real interval
dispersion also suffices uniformly: it consists of at most
\(O(d_1+d_2)\) intervals by taking the union of both
boundary lists, and apply (1) plus the low-root deletion.
The volume condition matters when the two periods are
almost redundant.

## Scope and why interval density alone is insufficient

An arbitrary separated Sidon spectrum can satisfy the
fourth moment and all interval dispersion tests while
having eighth moment \(\gg n^6\). For instance take a
Sidon set \(B_0\subset[1,2n^2]\) of \(n\) integers
(an explicit prime-size example is
\(1+2n j+(j^2\bmod n)\) for \(0\le j<n\))
and use the spectrum \(B=n^4 B_0\).
Its frequencies are separated by \(n^4\), its fourth
moment is \(O(n^2)\), and it is almost phase-aligned on
the comb \(\|n^4\alpha\|\ll n^{-2}\).
Those arcs have total measure \(\asymp n^{-2}\) and flat
coarse density. This is not a spectrum of actual cubic
values and is not a counterexample to the problem.
It shows that a generic porous-set or Hilbert–Schmidt
bound from coarse interval density alone could not
justify the missing power. The arithmetic kicks in
through (2) and the determinant witness for (3).
A remaining step is to force a significant part of the
high set into the excluded Bohr models, or to bound other
high-set structures without making that assumption.

## 4. Separate compressed row models at a typical period

There is also a useful **primal** consequence that does not require
a high set already inside a Bohr rectangle. It preserves the full
stride improvement in the [rank-one compressed bound](dominant-prime-compressed-partner-cuts.md).

Fix a large prime \(p\asymp n^a\), \(2/3<a<1\), with true \(p\)-row
sizes capped at \(\Delta\ll n^{1-a+\epsilon}\). Only use pairs
\(x\ne y,\ x\equiv y\bmod p,\ P'(y)\not\equiv0\bmod p\).
Write \(v=(P(x)-P(y))/p\). Allow one integer modulus \(d\), but allow a **different** unit
dilation and a different interval of length
\(H=n^{1-a/2+O(\epsilon)}<d\) for every actual anchor \(y\). If at least
\(n^{2-a-O(\epsilon)}\) actual marked chords have their compressed
residues in their own anchor's modular interval, the modulus belongs to an
exceptional set of at most \(n^{1+O(\epsilon+\eta)}\) integers
of polynomial height. All choices may depend on that **same**
\(p,A,d\). In particular a balanced rank-two presentation of
the compressed scores, with volume \(n^{2-a+O(\epsilon)}\), row
lengths \(n^{1-a/2+O(\epsilon)}\), small gcd of the generators
(\(n^{O(\epsilon)}\)), and one **typical** generator
\(d\ge n^{1+\nu}\), is excluded. The exceptions are allowed to
depend on \(p\) and on the actual root input.

Here is the proof, keeping aliases and the stride.
For each \(y\), compressed residues of possible \(x\) alias
only if \(pd\mid P(x)-P(x')\). The sum of nonidentical
\(pd\)-alias pairs over all \(d\) of polynomial height is
\(O_\eta(M^\eta n\Delta)\), counting divisors of the
nonzero normalized difference for each same-\(p\) pair.
Remove moduli where that alias count exceeds
\(n^{1+\epsilon_1}\); there are at most
\(n^{1-a+\epsilon-\epsilon_1+O(\eta)}\) such moduli.
For a remaining \(d\), summing collisions in the cells
indexed by both \((y,\text{modular index})\) costs at most
\(\Delta n^{1+\epsilon_1}\), since any alias pair allows
at most \(\Delta\) choices of real \(y\).
If there are \(E\) marked chord occurrences, Cauchy gives
at least
\[
 \frac{E^2}{E+\Delta n^{1+\epsilon_1}}
       \ \gg n^{2-a-O(\epsilon+\epsilon_1)}
\]
distinct \((y,\text{index})\) points. Pick one actual \(x\)
per occupied pair. Let \(K=n^{1-a-O(\epsilon+\epsilon_1)}\)
be a lower bound, up to a sufficiently small constant,
for their average over the \(n\) possible \(y\)'s.

For a fixed \(y\), map its points to the plane with coordinates
\((\text{index},(P(x)-P(y))/p)\).
Collinear points on any line with index restriction of span
\(L_0\) have their (integral) second coordinates in an
ordinary AP of length at most \(1+L_0\).
On the true \(p\)-stride, this line contributes
\(O_{P,\eta}(M^\eta(1+(L_0/p^2)^{1/3}))\) points.
For general \(P\), the proof of the compressed bound is the
same: solve \(P(X)\) modulo \(p\) times the AP pitch; the
prescribed class \(X\equiv y\bmod p\) with unit \(P'(y)\)
retains the **full** p-power spacing by Hensel. At all other
primes the Lagrange effective spacing above applies.
The root span estimate on the tail gives the displayed
uniform bound. Here \(H<p^2\), so the line bound is
\(M^\eta\) even with no auxiliary grouping.

Choose auxiliary primes of size \(Q\) not dividing \(d\),
with \(Q M^{O(\eta)}\ll K\) and \(Q=n^{1-a-O(\epsilon+\epsilon_1+\eta)}\),
and group each \(y\)'s indices modulo that prime. As in (4),
after dropping light subgroups at most half the
\(\gg nK\) occupied points is lost. Summing the rich
group cubes gives \(\gg n K^3/Q^2\) noncollinear
ordered triples per auxiliary prime, hence at least
\(M^{-\eta} nK^3/Q\) instances across the range.
A fixed actual root triple belongs to only \(\Delta\)
possible anchors \(y\), all in its true \(p\)-class.
For one given anchor and actual triple, only divisor-many
auxiliary primes can divide its nonzero index gaps.
Thus the lower after deduplication is
\(M^{-O(\eta)}nK^3/(Q\Delta)\)
witnesses by actual root triple and two normalized index
gaps. A witness is the nonzero integer
\[
 a_1\frac{P(x_3)-P(x_1)}p-a_2\frac{P(x_2)-P(x_1)}p,
 \qquad 0<|a_i|\ll H/Q ,
\]
which is independent of the root \(y\), and is divisible
by \(d\). There are at most \(n\Delta^2\) actual ordered
triples all in one \(p\)-row; each witness has divisor-many
possible moduli. The exceptional count is consequently
\[
 M^{O(\eta)}(\Delta/K)^3 H^2/Q
     =n^{1+O(\epsilon+\epsilon_1+\eta)}.
\]
This last exponent uses the balance \(H^2=n^{2-a+O(\epsilon)}\),
not the full height \(M^3/p\) of the compressed values.

To apply this to any guessed rank-two GAP on these compressed
scores, reduce modulo a proposed generator \(d\).
The second generator has gcd \(g\) with \(d\);
some unit dilation sends it to \(g\) modulo \(d\)
(lift an inverse mod \(d/g\)). The projected range is
therefore contained in one interval of length at most
\(1+g\) times its other side length, within the exponent
budget if \(g=n^{O(\epsilon)}\).
This excludes typical denominators without assuming the
small doubling output uses independent random periods.
What is not justified is choosing any particular BSG output
to have a typical generator or small gcd: all candidate
periods of an adaptive container might be exceptional.


For a single **common** modular AP containing \(K_0\) distinct
compressed scores, a simpler alias argument can be stronger.
If \(\# C_p\le W_p\ll n\Delta\) and \(K_0\gg H\), this condition
creates \(\gg K_0^2/H\) nonidentical same-residue pairs of scores.
Summing these pairs over all moduli costs
\(M^\eta |C_p|^2\), by factorization of the nonzero score
differences. Thus the stronger elementary exceptional count is
\(O_\eta(M^\eta H (|C_p|/K_0)^2)\) for one common AP. The
determinant calculation above is useful for arbitrary
per-anchor windows and dilations, for which there need be
no common modular AP of \(\gg K_0\) scores. Neither count
provides a generic-period guarantee for a BSG container
chosen from the same data.

The finite [spectral comb script](../experiments/spectral_comb_arithmetic_checks.py)
checks 160 cubic fibers' effective periods, 80 exact
CRT deck partitions into unit-step progressions, and the
explicit Sidon example. These tests verify the arithmetic
rather than infer a spectral inverse theorem.

## 5. Balanced rank-three Bohr boxes with a bounded-multiplicity dual projection

The same route can exclude a genuinely three-period spectral model,
using a new three-dimensional determinant count. Let all three
half-widths be comparable to \(n^{-2/3}\), and suppose
\(d_1\asymp D\ge n^{10/3+\nu}\), with fixed \(\nu>0\) and
polynomial height. Assume that the residual dual rectangle
\[
  (k_2,k_3)\mapsto k_2d_2+k_3d_3\bmod d_1,\qquad
             |k_2|,|k_3|\le C n^{2/3},
\tag{5}
\]
has fibers of size at most \(n^\xi\), for a fixed sufficiently
large absolute \(C\). For small \(\xi,\delta,\rho_1>0\) depending on
\(\nu\), all but \(o(D)\) periods \(d_1\) have the following
uniform property: the intersection of \(\mathcal E\) with
any allowed rank-three box has measure \(<n^{-2-\rho_1}\).
The periods \(d_2,d_3\) and the offsets need not be fixed
or independent of the input. Bounded multiplicity in (5)
is a genuine hypothesis.

If this claim fails, fix a base \(\beta=d_1\alpha\bmod1\)
in the first window for which at least
\(\gg d_1 n^{-4/3-\rho_1}\) deck lifts are high in both
remaining windows. Apply the two centered Fejér
majorants of order \(\asymp n^{2/3}\) to those two
coordinates on the deck. On the kept lifts their product
is \(\gg n^{4/3}\), so the weighted squared sum is
\(\gg d_1 n^{2-2\delta-\rho_1}\).
Expand in the actual cube-value differences and use
complete deck orthogonality. Bounding the residual
real phases in absolute value after the expansion,
(5) gives at least \(n^{2-O(\xi+\delta+\rho_1)}\)
actual ordered pairs whose difference is in one
projected dual box. Fixing the second root then gives
\(K\ge n^{1-O(\xi+\delta+\rho_1)}\) actual root
values \(P(x)\) in one shifted modular rank-two
box with side \(H\asymp n^{2/3}\).
The Fourier variables in (5) may need an overall
constant enlargement to cover the two Fejér supports;
this was included in the hypothesis on \(C\).
This argument works even when \(d_2\) or \(d_3\)
is not a unit modulo \(d_1\).

Here is a uniform exceptional-modulus bound for that primal
configuration. First discard moduli with any nonidentical
actual root alias, at cost \(O_\eta(M^\eta n^2)\).
Next discard moduli with an affine modular progression
of length \(O(H)\) containing \(n^{.30}\) distinct actual
root values. The determinant proof (4) applies to an AP
of arbitrary step as soon as the occupied residues are
distinct; the step need not be a unit. Take auxiliary
\(Q_0=n^{.11}\), which obeys the condition there.
Its bound is \(n^{3+4/3-.90-.11+O(\eta)}=
n^{3.323\ldots+O(\eta)}<n^{10/3}\) for small \(\eta\).
This subcount is why vertical planes below can be controlled
uniformly; the coarse bound of \(H\) on one row is too large.

For every selected actual root choose one pair of modular
indices \((i,j)\) in its lift, at most one point per chosen
index pair. Group the points by the index \(i\bmod q\)
for each auxiliary prime \(q\asymp Q\), \(Q\) a sufficiently
small constant fraction of \(H\), with \(q\nmid d_1\).
In each group indices \(i\) take \(O(1)\) distinct values.
A real plane in the three coordinates \((i,j,P(x))\)
contains \(O_{P,\eta}(M^\eta H^{1/3})\) points from the
group if it is the graph of an affine function of \(i,j\):
fix \(i\) and use the integer AP cube bound on its
projection in the other index. A plane vertical over
the index plane either fixes \(i\) (at most \(n^{.30}\)
points by the preceding exclusion), or has at most one
\(j\) per \(i\) in that group and thus \(O(1)\) points.
This last assertion uses the one-point-per-chosen-index
property. Line occupancies are bounded by the same plane
bound. This gives a uniform plane cap
\(O(M^\eta H^{1/3}+n^{.30})\), strictly below \(K/Q\)
for small losses, since \(K/Q\) is near \(n^{1/3}\).

Dropping light groups removes less than half of the points.
For one auxiliary prime, summing their fourth powers then
gives \(\gg K^4/Q^3\) ordered noncoplanar quadruples. To check
noncoplanarity, choose the first two distinct points,
the third off their line, and the fourth off the resulting
plane; each loss is at most the stated cap.
Summing over \(\gg Q/\log Q\) auxiliary primes supplies
at least \(\gg K^4/(Q^2\log Q)\) nonzero witnesses at
one exceptional \(d_1\).
Deduplicate as before: a fixed ordered root quadruple at
chosen indices has at most divisor-many auxiliary primes
dividing its nonzero \(i\)-gaps (noncoplanarity ensures some
such gap is nonzero). Normalize all three \(i\)-gaps
by \(q\), leaving the three \(j\)-gaps unchanged.
The nonzero integer determinant is still divisible by
\(d_1\) because \(q\) is a unit modulo it.
Each witness has at most \(M^\eta\) possible integer moduli.
Thus the exceptional count for the main case is
\[
 M^{O(\eta)}\frac{n^4 (H/Q)^3 H^3}{K^4/Q^2}
       =M^{O(\eta)}(n/K)^4 H^6/Q
       =n^{10/3+O(\xi+\delta+\rho_1+\eta)} .
\]
All small losses fit in \(\nu\). This proves the rank-three
spectral exclusion in its stated regime. Neither the
rank-three Bohr model nor the bounded dual multiplicity
can currently be inferred from a general near-maximal
eighth moment.
