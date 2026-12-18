# Uncoloured equal-sum product moments with a true two-gap modulus

18 December 2026 UTC. **A fixed-order exact multiplicative moment,
not a bound for the principal or nonprincipal alias at the native
modulus and not a proof of S01.** The real modulus condition improves
the exact off-orbit count. For a polynomial-size fixed modulus the
additional factor is a power; the high-missing-prime extraction below
only gives a subpower-size modulus and makes no such claim there.

## 1. Words, symmetry and statement

Use the actual stock of a frozen squarefree smooth palette at height
\(H\). For envelopes let \(E(Z)\) be the energy of the same palette
through \(Z\), allowing all prime powers if desired; the word stock
below is squarefree in either case. The frozen prime cutoff is
\(y\le C(\log H)^{3/2}\). Take \(\beta>2/3\),
\(E(H)\ge H^{\beta-o(1)}\), and the near-extremal envelope
\[
 E(Z)\le H^{o(1)}E(H)(Z/H)^\beta\qquad(1\le Z\le H).
\]
The error is uniform in the real shortened heights \(Z\).
Use any stock \(\mathcal W\) of \(R=E(H)H^{-o(1)}\)
actual words
\[
 a-b=c-d=k>0,\qquad a-c=b-d=h>0,\qquad (ab,cd)=1 .
\]
All four roots lie in \([H^{1-o(1)},H]\), and the actual
same-shore gcds \(g=(a,b)\), \(f=(c,d)\) are \(H^{o(1)}\).
No prime partition is imposed across words. Put
\[
 \rho(W)=\frac{ad}{bc}=\frac{(a/g)(d/f)}{(b/g)(c/f)}<1,
 \qquad bc-ad=hk.
\]
The fraction on the right is reduced. Its numerator and denominator
use the two respective sides of the actual equal sum \(a+d=b+c\).
This is the crossing address in the
[two-colour note](polylog-friable-energy-two-colour-product-address.md);
it is not the direct ratio of the
[earlier uncoloured moments](polylog-friable-energy-uncoloured-ratio-owner-moments.md).
The [earlier moments for this crossing ratio](polylog-friable-energy-whole-word-ratio-moments.md)
assume fixed four-slot prime colours and do not include the
near-total reallocations below.

Let \(q\) be a *fixed* odd squarefree modulus, possibly \(1\), whose
prime divisors are absent from the true palette. Require \(q\mid h,k\)
throughout \(\mathcal W\). Thus all four actual roots of each word
are in one unit class modulo \(q\), which may vary from word to word.
In particular \(\rho\equiv1\bmod q^2\) as a rational unit;
more precisely \(v_p(1-\rho)=v_p(h)+v_p(k)\) for \(p\mid q\).
We do not assume common exact valuation of either gap.
The modulus condition is only a statement about the indicated stock.

Partition the positive words by their two **unordered additive
sides** \((\{a,d\},\{b,c\})\), keeping these two sides ordered.
There are at most two allowed representatives of an orbit: \(a,d\)
are the largest and smallest roots, and the middle two can be
interchanged (possibly leaving the substock). The second representative
need not satisfy the original cross-coprime orientation, so the
orbit includes only representatives actually in the stock.
Write \(D_s(\mathcal W)\) for the number of ordered \(2s\)-tuples
with the same orbit multiset on the two sides. For every fixed
\(s\ge1\) there are constants \(\eta_s,\delta_s>0\), depending
only on \(s,\beta\), such that
\[
 \#\left\{(W_i)\in\mathcal W^{2s}:
       \prod_{i\le s}\rho(W_i)=\prod_{i>s}\rho(W_i)\right\}
 =D_s(\mathcal W)+
 O_s\!\left(R^s H^{-\delta_s+o(1)}
                 \min(q,H^{\eta_s/4})^{-1/6}\right).        \tag{1}
\]
All products in (1) are equal as rational numbers, not just modulo
\(q^2\). The bounded multiplicity is that of the additive-side orbit,
not of the ratio. For example, the actual squarefree words
\((65,41,38,14)\) and \((91,19,82,10)\) both have ratio \(455/779\),
with \((h,k)=(27,24),(9,72)\) and \(q=3\), but distinct additive
sides. They are cross-coprime in the indicated orientation and use
only primes \(\le41\). This finite example illustrates the arithmetic,
not an asymptotic claim about a cutoff at \(H=91\).

## 2. Owner expansion and medium edges

Cancel opposite occurrences of the same orbit, not of the same
fraction. Reinstating any cancelled pair costs \(O(R)\), since the
second representative has at most two choices. In the remaining
order \(t\le s\), match all occurrences of each prime across the
expanded equality of numerator and denominator products. There
is no self edge, since each reduced numerator and denominator
are coprime. Bundle all matched factors between each pair of genuine
words, retaining their physical slots. Several edges can meet a
slot but the corresponding factors are pairwise coprime by
squarefreeness. For each word the number of allocations at fixed
order is \(H^{o(1)}\), by the bounded owner options per distinct
prime and \(\omega(n)=O(\log H/\log\log H)\).
Dyadizing the finitely many factor sizes costs \(H^{o(1)}\).

Use the Frobenius and sequential Schur contraction of the
[uncoloured owner expansion](polylog-friable-energy-uncoloured-ratio-owner-moments.md#2-complete-owner-graph-expansion-and-medium-edges).
An unconditioned vertex costs \(H^{o(1)}\sqrt R\) in Frobenius
norm. For an edge of true mass \(w\log H\) with
\(\eta_s\le w\le2\), process one endpoint first and the other
second. Fixing the edge on the second node costs at most
\(H^{o(1)}E(H)H^{-\beta w/4}\) words by fourth-norm Hölder in
the real additive equality at the four shortened heights.
Other edges symmetrically account for at most \(H^{o(1)}\)
allocations. We improve the complementary cap as follows.

With the complement fixed, also freeze \(g,f\), costing
\(H^{o(1)}\), and let the four remaining true cofactor-height
exponents, in increasing order, be \(t_1,\ldots,t_4\), whose
sum is \(w+o(1)\). Put \(\alpha=\log_H q\). Choose the first
cofactor; its actual physical root prescribes the residue of
the other three. The second cofactor is in that prescribed
class after dividing by its fixed coefficient, a \(q\)-unit.
For the third, in addition to its prescribed \(q\)-class,
the true equality modulo the fixed reduced factor of the
fourth prescribes one residue. That factor is coprime to the
third coefficient (the reduced slots are pairwise coprime and
avoid \(g,f\)) and to \(q\). The old AP cap therefore uses the
product of the two moduli, not their minimum or a repeated
copy of the same modulus. The fourth cofactor is forced.
The genuine smooth AP and interval caps give, up to \(H^{o(1)}\),
exponent
\[
 \frac{t_1+[t_2-\alpha]_+
              +[t_3+t_4-1-\alpha]_+}{3}
 \le \frac w6-\frac{\min(\alpha,w/4)}3 .
\]
For the inequality, when the last bracket is positive the
numerator is at most \(w-1-\alpha\le w/2-\alpha\). Otherwise,
if \(t_2\ge\alpha\) use \(t_1+t_2\le w/2\); if \(t_2<\alpha\)
use \(t_1\le w/4\). The harmless \(o(1)\) tolerates the dyad
endpoints. Lengths less than one cost at most one actual root.
Thus Schur gains
\[
 H^{-w(\beta-2/3)/8+o(1)}\min(q,H^{w/4})^{-1/6}
\]
relative to \(\sqrt R\). The \(q\)-class is used separately
inside each actual word; no matching of the two words'
classes is assumed.

## 3. The near-total uncoloured pair

If no medium edge occurs, each vertex has a unique edge of
mass \(>2\log H\), a mutual matching edge carrying
\((4-O_s(\eta_s)-o(1))\log H\). Pick one such pair. For a
same-product-side pair invert the second comparison by
exchanging its numerator and denominator groups; this is
only a comparison of two true words, not a change of stock.
In the resulting owner tables
\(\left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)\)
and \(\left(\begin{smallmatrix}P&Q\\U&V\end{smallmatrix}\right)\),
one table distributes the true numerator components and the
other the denominator components. The physical equations are
\[
 \begin{split}
  c_1 AB+c_2 CD-c_3 PQ-c_4 UV&=0,\\
  d_1 AC+d_2 BD-d_3 PU-d_4 QV&=0 .
 \end{split}                                                \tag{2}
\]
All eight shown factors are pairwise coprime, and the positive
coefficients (actual gcds and unmatched remainders) are
\(H^{O_s(\eta_s)+o(1)}\). Their real menus, including the
remaining allocations for these nodes, are charged in
\(H^{O_s(\eta_s)+o(1)}\). Everything in a root is a \(q\)-unit.

Each table has its four row and column products at
\(H^{1+O_s(\eta_s)+o(1)}\). Choose the true long diagonal in
each, with exponents \(u,v\ge1/2-O_s(\eta_s)-o(1)\) respectively;
the other two entries in each table are the short pair of
complementary exponent. Fixing the shorts leaves two linear
equations in the four longs. Let \(\Delta_1,\Delta_2\) be the
two block determinants. For either diagonal, each determinant
is a difference of positive small coefficients times the
squares of the two true short entries. All columns in a block
have the same sign in both coordinates. If the common class of
the physical roots in the first word is \(r_1\bmod q\), and
that in the second is \(r_2\bmod q\), each column slope is
\(r_2/r_1\bmod q\). Indeed multiplying the column by its
actual long entry gives two signed physical root values of
the same sign. The argument uses the per-word residue,
not a common residue across different words. Consequently
**every** minor is divisible by \(q\).

Suppose both determinants are nonzero. Write their true dyadic
sizes as \(H^{2(1-u)-\nu_1+O_s(\eta_s)+o(1)}\) and
\(H^{2(1-v)-\nu_2+O_s(\eta_s)+o(1)}\) with
\(\nu_1,\nu_2\ge-O_s(\eta_s)-o(1)\), and exchange blocks
if needed so \(\nu_1\ge\nu_2\). The first short pair lies
in a thin real ratio interval: the cross determinant of
two such short pairs is \(O(H^{O_s(\eta_s)+o(1)}|\Delta_1|)\),
by writing the normalized block determinant as the difference
of a coefficient times the squared ratio and a fixed positive
coefficient. In addition, \(q\mid\Delta_1\) puts the ratio
in at most \(2^{\omega(q)}=H^{o(1)}\) unit branches modulo
the actual odd squarefree \(q\).

Within a branch, choose true smooth divisors of the two short
coordinates with product just above a sufficiently large
constant times \(H^{O_s(\eta_s)+o(1)}|\Delta_1|/q\),
overshooting by at most \(y\) (or choose both coordinates
if their product does not reach the threshold).
For fixed markers, the determinant of the two shortened
pairs is divisible by \(q\), since the markers are units and
the short ratio branch is fixed. Its absolute value is less
than \(q\), so it is zero; coprime positive shortened pairs
on that line coincide. The true smooth marker product and its
divisor-split menu thus cost
\(H^{O_s(\eta_s)+o(1)}(|\Delta_1|/q)^{1/3}\);
the nonzero determinant has size at least \(q\).

For clarity, finish with the same distinct Smith-index steps
as in the old uncoloured proof, without using the \(q\)-division
a second time. Enumerate the gcd \(d_0\) of all minors among
the actual divisors of the first nonzero determinant. One mixed
minor places the second short pair in a true origin lattice of
index at least \(d_0/H^{O_s(\eta_s)+o(1)}\): the shared content
of its linear coefficients costs only small coefficients, since
the first short pair is primitive. The
[primitive smooth origin cap](polylog-friable-energy-balanced-plane-height.md#2-a-uniform-true-cap-through-the-origin-even-at-bn)
gives \(H^{2(1-v)/3+O_s(\eta_s)+o(1)}d_0^{-1/3}\).
The first long pair belongs to an index \(|\Delta_2|/d_0\)
lattice by Smith normal form, since the combined image has
index \(d_0\) and the image of the second block has index
\(|\Delta_2|\). The same cap gives
\(H^{(2(u+v-1)+\nu_2)/3+O_s(\eta_s)+o(1)}d_0^{1/3}\),
with the other pair forced. Its saturation at one costs
only the displayed small power, since \(u,v\ge1/2-O_s(\eta_s)-o(1)\).
For the short pair, \(d_0\le|\Delta_2|\) suffices similarly.
The \(d_0\)-powers cancel as before. Including the new short
saving, the pair count is at most
\[
 H^{(2-\nu_1+\nu_2)/3+O_s(\eta_s)+o(1)}q^{-1/3}
 \le H^{2/3+O_s(\eta_s)+o(1)}q^{-1/3}.                     \tag{3}
\]

If only one determinant vanishes, its primitive shorts are
\(H^{O_s(\eta_s)+o(1)}\) because their squared ratio is the
ratio of small coefficients. The other short pair still
lies in at most \(2^{\omega(q)}\) unit ratio branches;
the rectangular primitive origin cap modulo \(q\) gives
\(H^{1/3+O_s(\eta_s)+o(1)}q^{-1/3}\), using the nonzero
determinant to handle saturation. Eliminating the rank-one
block puts the other primitive long pair on a homogeneous
line, hence gives at most one positive primitive choice.
The rank-one block then has one genuinely free smooth long
variable, costing at most \(H^{1/3+o(1)}\). This gives (3).
If both determinants vanish and the two slopes are distinct,
(2) would equate nonzero points on two distinct rays with
positive block masses, impossible. If both slopes agree, the
second word is proportional to the first after independent
permutations within the two additive sides (each long
diagonal pairs one row with one column). Overall physical
primitivity, from cross-coprimality, makes the scale \(1\).
For opposite product roles this is the cancelled orbit.
For the temporary same-role inversion it would make the
original ratios reciprocal, impossible since both are \(<1\).

Collapse this entire near-total pair in the tensor network:
its Frobenius norm is bounded by the positive mass (3).
Choose \(\eta_s\) fixed sufficiently small, so the
\(O_s(\eta_s)\) in (3) is less than \((\beta-2/3)/4\)
and \((2s-1)\eta_s<1\). For example any sufficiently
small \(\delta_s\le\eta_s(\beta-2/3)/16\) now works,
using the medium-edge estimate or (3), then reinstating
cancelled pairs. This proves (1).

## 4. Where a common modulus really arises

Here is a separate *necessary* reduction, not an assumption
that the polynomial-size modulus case is forced. Work at a
real extremal \(H\) as above (or at a polynomial-height part
of a frozen larger ambient scale), with actual squarefree old
palette, actual missing-prime band \(J'\subset[P,2P]\) and
\(P\) polylogarithmic. Suppose the strict mass of some actual
high-missing-difference set \(\mathcal D\) is
\(\sum_{h\in\mathcal D}r(h)(r(h)-1)\ge E(H)H^{-o(1)}\),
and each such \(h\) admits at least \(j\) distinct missing
primes from this band, where \(1\le j\le(\log H)^\zeta\)
for a fixed \(\zeta<1\). Choose an actual \(j\)-subset on
each \(h\) before counting its words. This costs at most
\(\binom{|J'|}{j}=H^{o(1)}\) in the subsequent pigeonhole;
\(q\le(2P)^j=H^{o(1)}\).

For each true \(h\), Cauchy over the gcd \(\ell\mid h\) of
its actual pairs costs at most a divisor bound, \(H^{o(1)}\).
Both ends divide by this true \(\ell\), and the upper
ledger for large \(\ell\) is
\(H^{o(1)}\sum_{\ell>G,\ {\rm smooth}} E(H/\ell)\).
It is negligible compared with the initial mass for a
sufficiently slowly growing subpower \(G\): choose
\(\log G=o(\log H)\) dominating the log of the actual
prior subpower losses, the uniform divisor error, and
the Euler log in Rankin at any fixed \(1/3<\sigma<\beta/2\).
Do not prescribe a fixed stretched-log exponent in this
argument. Pick a single surviving true \(\ell\le G\) and a
single actual \(q\) by pigeonhole. The actual normalized
height is \(H'=H/\ell\); \((\ell,q)=1\), so \(q\) still
divides each normalized difference since it divided the
original one.

Now partition each genuine normalized primitive \(h'\)-row
by the starting root's \(q\)-unit class. Cauchy loses at most
\(\varphi(q)=H^{o(1)}\). Apply the
[compensated colouring Jensen step](polylog-friable-energy-cross-coprime-reduction.md#1-a-local-inequality-on-a-genuine-primitive-difference-row)
inside each of these true cells. It counts compatible pairs
with the same class and hence \(q\mid k\) for their true
second difference. The same-witness term \(k=0\) is paid
separately by \(H^{o(1)}N(H')^2\), never by a divisor bound
at zero. The positive true strict output is still
\(E(H)H^{-o(1)}\); its weights are uniformly \(H^{o(1)}\).
The crossing differences, the unit class and the actual
compatibility all refer to the same two primitive witnesses.

Large gcds on the two *new* shores can now be removed by
Cauchy over their true common \(k\). At fixed \(g,f\) the
count is at most \(\sqrt{E(H'/g)E(H'/f)}\);
the frozen smooth menu at \(\beta/2>1/3\) pays the tail
beyond a sufficiently slowly growing subpower cutoff.
A small root \(\le H'/T_0\) is removed by fourth-norm
Hölder, gaining \(T_0^{-\beta/4}\) with a suitable
\(T_0=H^{o(1)}\) larger than the actual prior losses.
Choose the positive sign orientation by the usual finite
exchanges of shores and simultaneous reversal. The actual
\(H'\) need not be extremal: \(E(H')\ge E(H)H^{-o(1)}\)
from the retained output, so the displayed envelope at \(H'\)
only holds with the allowed subpower slack. This yields the
stated genuine two-gap stock on which (1) applies.

This extraction does not give a polynomial lower bound for \(q\).
Its modulus factor in (1) can be swamped by the \(H^{o(1)}\)
error. Conversely, for a pre-existing stock satisfying the theorem
with fixed-power \(q\), the additional factor in (1) is a genuine
power. These are separate assertions. Every character at modulus
\(q^2\) takes value one on the extracted ratios; exact product
moments do not bound that adapted alias. No estimate for the
remaining weighted thick strict second moment or S01 is asserted.
