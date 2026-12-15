# Genuine larger-cutoff roots with high energy and synchronized reciprocal separation

2026-12-15 UTC · **Verified countermodel to a structural shortcut,
not a counterexample to the fixed target.**
The complete roots below intentionally do not satisfy the original
\((\log H)^{3/2}\) cutoff.

For any fixed \(K>4\) there are arbitrarily large heights \(H\)
and even squarefree stocks \(A\subset(H/2,H]\) with
\(P^+(x)\le(\log H)^K\), \(P^+(x)>(\log H)^{3/2}\),
and \(|A|=H^{1/3+o(1)}\), such that the following coexist:

* every genuine integer progression of \(J\) terms contains at
  most \(H^{o(1)}J^{1/3}\) stock points;
* \(E^+(A)>H^{3/4+c}\) for one fixed \(c>0\), including after
  removing the previously paid small-denominator real arcs;
* for each fixed power-narrowing of the reciprocal intervals,
  typical sufficiently long fixed tuples of distinct ordinary primes
  of size \(H^{1/3}\) **separate the same real stock in every
  simultaneous inverse box**, with arbitrary centers.

Moreover, for any fixed \(0<\eta<3/8\), one can choose a
sufficiently large fixed \(K\) so that **every** root additionally
contains a genuine original-cutoff divisor of size \(H^{\eta+o(1)}\).
These divisors need not be pairwise private in an equality.
All assertions are about literal integer roots, not independent
CRT stocks chosen separately at each ordinary prime.

## 1. Genuine alphabet and digit addresses

Set \(\alpha=1-1/K\). For the first assertion choose an
even squarefree alphabet \(B\) in a single dyadic shell, with
\(|B|=H^{\alpha+o(1)}\). To obtain it, take products of
\(\lfloor \log(Z/2)/\log Y\rfloor\) distinct odd top primes from
\((Y/2,Y]\), \(Y=(\log Z)^K/4\), and multiply by two.
Their log-heights are \((1+o(1))\log Z\); binomial counting
gives \(Z^{\alpha+o(1)}\) distinct products, and dyadic
pigeonholing supplies \(H=Z^{1+o(1)}\) with the same exponent.
The fixed factor \(1/4\) makes the stated \(H\)-cutoff valid.
All roots are outside the original cutoff. For the variant
with a true large original-cutoff divisor, instead choose
disjoint squarefree prime palettes: true small-cutoff factors
\(q=H^{\eta+o(1)}\) and bigger-cutoff factors
\(r=H^{1-\eta+o(1)}\). Top-bin product choices (using the
same fixed factor below each ambient cutoff) and dyadic
pigeonholing before and after multiplication give a squarefree
even alphabet \(B\) with
\[
       |B|=H^{a+o(1)},\qquad a=\eta/3+(1-\eta)\alpha>3/4 .
\]
The fixed factor two can be assigned to the small palette.
The bigger palette contributes at least one prime, so no
completed root is originally smooth. In the first construction
write \(a=\alpha\).

Use a large fixed integer digit base parameter \(b\ge2\).
Take \(r_0\) digit coordinates with \(b^{r_0}=H^{u+o(1)}\)
and \(u=4/3-a\). Choose integer \(t\) independently and uniformly
in an interval of length \(\asymp H\) that contains all
\(B-w\) with \(0\le w\le H/100\). Independently choose
\(d_1,\ldots,d_{r_0}\) from integer intervals each of length
\(\asymp H/r_0\), so all digit offsets
\(w(\mathbf e)=\sum d_i e_i\), \(0\le e_i<b\), lie in
\([0,H/100]\). Retain the values \(t+w(\mathbf e)\) in \(B\).
For each fixed choice of directions the expected number of
retained addresses over \(t\) is \(H^{1/3+o(1)}\).

A collision of two unequal addresses fixes one direction
given the others, at probability \(H^{-1+o(1)}\).
Testing the \((2b-1)^{r_0}\) possible nonzero difference
vectors shows that the weighted cost of bad injectivity
events is at most \(H^{u+v-1+o(1)}\) retained addresses in
expectation, where \(v=u\log_b(2b-1)\). Choose \(b\)
large enough that \(v<7/12\); since \(u<7/12\),
this weighted cost is \(o(H^{1/3-o(1)})\).
The total sumset of any retained stock is at most
\((2b-1)^{r_0}\), regardless of possible carries.

## 2. All genuine progressions and the gcd trimming

Every progression \(P_J\) of \(J\le H\) genuine physical addresses
has
\[
                       |B\cap P_J|\le H^{a-1/3+o(1)}J^{1/3}.
                                                               \tag{1}
\]
For the first alphabet apply the true smooth AP cap \(J^\alpha H^{o(1)}\).
That cap follows by removing the common gcd of the starting
value and step, then assigning a smooth positive divisor
between \(J/Y\) and \(J\) of each remaining large root (the
divisor is coprime to the reduced step). For fixed divisor
there are \(O(Y)\) possible reduced partners in the shorter
progression. Roots below \(J\) cost the same ordinary
smooth-count exponent. The needed Rankin bound at
\(\alpha=1-1/K\) is uniform over these positive heights.

For the mixed alphabet, split the actual progression gcd as
\(g=g_sg_b\) on the two disjoint palettes (if it has another
factor the intersection is empty). After dividing, the
two factor heights are \(Q'\asymp H^{\eta+o(1)}/g_s\) and
\(R'\asymp H^{1-\eta+o(1)}/g_b\).
For each actual remaining small-palette factor \(q'\),
the larger-palette partner ranges over a progression of
length \(O(1+J/Q')\), since \(q'\) is a unit at the divided
progression step. Thus the count is at most
\[
       H^{o(1)}(Q')^{1/3}
                    \min((1+J/Q')^\alpha,(R')^\alpha).
\]
For \(J\ge Q'\), dividing by \(J^{1/3}\) peaks at
\(J\asymp Q'R'\) and gives at most
\((R')^{\alpha-1/3}H^{o(1)}\le H^{a-1/3+o(1)}\).
For \(J<Q'\) use the trivial \(H^{\eta/3+o(1)}\) bound,
also sufficient for the large \(K\) chosen. This proves (1).

For any \(k\) affinely independent digit addresses, a
nonzero minor of their augmented vectors \((1,\mathbf e)\)
selects \(k\) variables among \(t,d_i\).
Fix the other variables. Each ordered output tuple is attained
with probability at most \((H^{-1+o(1)})^k\), since it
determines at most one value vector for the pivot variables.
The expected number of independent \(k\)-tuples of retained
addresses in \(P_J\) is therefore at most
\((H^{u-1+o(1)}|B\cap P_J|)^k\le(J^{1/3}H^{o(1)})^k\).
An affine subspace of dimension \(\ell\) has at most \(b^\ell\)
digit addresses, by projection onto pivot coordinates.
If \(M_1\ge H^\epsilon J^{1/3}\) retained addresses hit a
progression, there are at least \((M_1/2)^k\) independent ordered
tuples for large \(H\). Take \(k>12/\epsilon\) and union over
the \(O(H^3)\) physical progressions, intersecting longer
ones with the ambient interval first. This fails with
probability at most \(H^{-5}\). The rare failures cost a
negligible fraction of retained addresses in expectation.
Taking successively smaller fixed \(\epsilon\) along a
sequence supplies the \(H^{o(1)}\) cap.

For distinct digit addresses choose the two pivots \(t,d_i\)
with a differing coordinate. Each fixed output pair has
probability at most \(H^{-2+o(1)}\). In the first alphabet,
the count of \(B\)-pairs whose gcd exceeds \(H^\rho\)
is at most \(H^{2a-\alpha\rho+o(1)}\). Indeed sum over
actual smooth \(g>H^\rho\) dividing both, with at most
\(\Psi(H/g)^2\) pairs and a Rankin tail.
In the mixed alphabet the same count is at most
\[
              H^{2a+\eta(\alpha-1/3)-\alpha\rho+o(1)}.
\]
For this estimate split \(g=g_sg_b\); the bound on each
pair count is \(H^{2a+o(1)}g_s^{-2/3}g_b^{-2\alpha}\).
Sum the large-palette \(g_b\ge H^\rho/g_s\) by Rankin
and \(g_s\le H^{\eta+o(1)}\) by its genuine small-palette
count. Set \(\rho>1/(3\alpha)\) in the first case, or
\(\rho>(1/3+\eta(\alpha-1/3))/\alpha\) in the mixed case.
One can use \(\rho<.6\) in both (taking the mixed \(K\)
sufficiently large). The expected number of bad retained
edges is \(o(H^{1/3-o(1)})\).
Combining the three expected costs with the expected count
gives a selection with good injectivity and AP occupancy,
from which one endpoint per bad gcd edge can be deleted,
leaving \(|A|=H^{1/3+o(1)}\).
Finally exact Cauchy–Schwarz gives
\(E^+(A)\ge |A|^4/|A+A|\ge H^{4/3-v-o(1)}\),
strictly above \(H^{3/4+c}\) for some fixed \(c>0\).

## 3. Genuine energy outside real arcs and reciprocal separation

The real energy lower is not simply a zero-frequency artifact.
For \(Q\le H^{5/12-\epsilon}\), sum nonnegative smooth bumps
on the real arcs of width \(O(1/H)\) about reduced \(a/q\),
\(q\le Q\). The constant Fourier coefficient is
\(O(Q^2/H)\); the coefficients at nonzero integer
\(|h|\le4H\) are \(O(Q\tau(|h|)/H)\) by
\(\sum_{q\le Q}|c_q(h)|\le Q\tau(|h|)\).
Thus their total fourth moment is at most
\(O(E Q^2/H)+H^{3/4-\epsilon+o(1)}=o(E)\), using the
nonnegative four-root coefficient count with total \(|A|^4\).
This is the actual real \(\theta\), not a CRT proxy.

The [ordinary-prime reciprocal dispersion proof](polylog-friable-energy-inverse-prime-dispersion.md)
for squarefree denominators uses \(P^+(D)=H^{o(1)}\) in
the divisor and factorization steps, and otherwise just the
polynomial size bounds. Thus it applies as written to
\(1/x-1/z\) on this stock as well; its primitive denominator
is squarefree and at least \(H/2\).
For each fixed narrowing \(R/p^2\le H^{-\lambda}\),
\(\lambda>0\), the hit fraction for a distinct pair in the
ordinary-prime bank has a fixed positive power saving.
Averaging distinct prime tuples, and summing over the same
actual \(|A|^2\) pairs, gives simultaneous-box injectivity
for almost every sufficiently long fixed tuple.

One can also allow a predeclared subpower-sized menu of
nonzero multipliers of height \(H^{5/3-\epsilon_0}\), for any
fixed \(\epsilon_0>0\), with different choices at the two
endpoints and at each modulus, from that menu.
Trim the roots whose gcd with any menu entry exceeds
\(H^\xi\); the final true AP cap and the divisor bound make
this cost at most \(H^{1/3-\xi/3+o(1)}\) for fixed small \(\xi\).
For \(u,z_0\) in the menu and distinct roots \(x,z\), the
reduced squarefree denominator of \(u/x-z_0/z\) is at least
\[
              \frac{xz}{(x,z)^2 (x,u)(z,z_0)}
                      \ge H^{2-2\rho-2\xi+o(1)}.
\]
Indeed each prime exclusive to an endpoint and not canceled
by that endpoint's multiplier survives. This also forbids
an unequal-root exact proportionality. With \(\rho<.6\)
and small \(\xi\) the denominator is larger than
\(H^{2/3+.01}\), so the squarefree splitting estimates
apply on this degree range. In the conversion to the
ordinary input \(n\) the archimedean center correction is
\(C/(D n^2)=O(H^{-\epsilon_0})\). Enlarge the short interval
by this size and use the same fixed power saving. Summing
over menu choices costs only \(H^{o(1)}\).
These removals do not change any claimed count exponent.

**Scope.** High real fourth moment, the genuine raw AP cap,
a large genuine original-cutoff divisor in every root, and
even a rigorous many-prime inverse separation can all hold
without the desired signed-energy conclusion. The missing
argument must use the **full** original bounded prime support
(or an independent mechanism); the synthetic cutoffs here are
explicitly larger, and we do not assert true four-root
private-mark supply at any polynomial scale.


## 4. Two actual colors also give four-way private marks

The last restriction concerning individual versus private marks
can be improved on this **larger-cutoff** countermodel.
Fix any desired original-cutoff mark exponent less than \(3/8\).
Choose a slightly larger \(\eta<3/8\), and a small fixed \(\xi>0\)
so the eventual exponent \(\eta-\xi\) still exceeds the desired
one. Use two alphabets of the mixed form above, \(B_i=Q_iR_i\),
with disjoint odd prime palettes across colors in both parts.
The common factor two is outside \(Q_i\). The \(Q_i\)'s have
height \(Q=H^{\eta+o(1)}\), and the \(R_i\)'s have height
\(R=H^{1-\eta+o(1)}\); the common alphabet exponent is
\(a=\eta/3+(1-\eta)\alpha>3/4\).

Both alphabets can be made even and squarefree in one literal
dyad. Pigeonhole each seed factor set in narrow fixed-ratio
height shells, then align the two product shells by fixed
squarefree odd multipliers of size \(H^{o(1)}\) in separate
reserved larger-cutoff palettes. More explicitly, reserve
primes below a scale \(Y=(\log Z)^{K/2}\) and above
\(Y^{1/4}\), away from the actual top bins and, for large
\(K\), above the original cutoff. Set the common target
scale a factor of at least \(Y\) above both seed heights;
the desired ratios to that target are \(Z^{o(1)}\).
Use distinct reserved primes between \(Y^{1/4}\) and
\(Y^{1/3}\) until the remaining multiplier drops below
\(Y^{3/4}\). It is still at least \(Y^{5/12}\), so one
unused prime within a fixed small relative error of the
residual exists by the ordinary prime number theorem.
Use distinct primes across the two pads, and common two.
The required number of pad primes is far smaller than
the supply; pads, widths and the resulting renaming of
the common dyad change no exponents or cutoffs.

Use the same random \(d_j\) as above but independently translate
the common digit chart by \(t_1,t_2\) on the two colors.
If \(A_i\) is retained in \(B_i\), conditional independence
of translations gives
\(\mathbb E(|A_1||A_2|\mid(d_j))=H^{2/3+o(1)}\) uniformly
in the directions. On good AP events each \(|A_i|\le
H^{1/3+o(1)}\). Disallow every nonzero formal difference of
two digit-pair sums; the previously used direction argument
now tests at most \((4b-3)^{r_0}\) differences, still giving
failure probability a fixed negative power of \(H\) for
large enough \(b\). On the AP-good event this costs
\(o(H^{2/3-o(1)})\) product expectation. The previous
large-gcd edge deletions inside each color also cost only
\(o(H^{2/3-o(1)})\) product expectation, since the other
color has at most \(H^{1/3+o(1)}\) roots on this event.
Thus both colors can be large, and
\[
       E(A_1,A_2)=\sum_s r_{A_1+A_2}(s)^2
          \ge \frac{|A_1|^2 |A_2|^2}{(2b-1)^{r_0}}
          \ge H^{e-o(1)},\qquad
       e=4/3-u\log_b(2b-1)>3/4 .
\]
Making \(b\) large allows \(e\) arbitrarily close to \(a\)
from below.

Here is the extra **energy** pruning that supplies privacy.
Tag the indices in a mixed word by colors \(1,2,1,2\).
The trivial identical-color pair diagonal costs \(H^{2/3+o(1)}\).
Any other formal digit equality has augmented rank three:
there are the two independent translation columns and a
nonzero difference in the paired same-color digit addresses.
There are at most \(b^{3r_0}=H^{3u+o(1)}\) formal words.
For each one, every **fixed actual integer** quadruple has
hit probability at most \(H^{-3+o(1)}\) by pivoting three
variables, without assuming independent outputs.

Write the true roots as \(q_i r_i\).
If \(\gcd(q_1,q_3)>H^\xi\), the small-palette mark tuple
count is \(Q^{4/3+o(1)}H^{-\xi/3}\), by the genuine
small-palette divisor tail; use the symmetric estimate
for \(\gcd(q_2,q_4)\). Given a mark tuple, allow even all
positive integer \(r_i=O(R)\).
Fix \(r_1,r_2\); the true equation between the four products
puts \(r_3\) in one class modulo \(q_4\), since \(q_3,q_4\)
come from different low palettes. There are \(O(R/Q)\)
choices, and \(r_4\) is determined. Thus the ambient bad-word
count is at most \(H^{4a-1+4(1-\eta)/K-\xi/3+o(1)}\).
Multiplying by the number and hit probability of formal
words gives expected retained bad energy at most
\(H^{a+4(1-\eta)/K-\xi/3+o(1)}\).
Take \(K\) and \(b\) sufficiently large that this exponent
is strictly below \(e\). Markov makes failure probability
a fixed negative power of \(H\), compatible with the
desired product count by the same AP cap and product
expectation. This genuinely prunes bad **words**, not just
an unweighted bad pair list.

On each remaining word, divide \(q_1,q_3\) by their literal
common gcd, and likewise \(q_2,q_4\). The resulting four
small-cutoff factors, of size at least
\(H^{\eta-\xi-o(1)}\), each consist of primes dividing no
other **complete** root of that word. This follows from
squarefreeness, the disjoint color palettes, and the fact that
all high-palette and pad primes are outside the low palettes.
Greedy prime prefixes allow any finite collection of nested
or disjoint prescribed mark scales with total exponent
strictly below \(\eta-\xi\) in each of the four slots.

One can also discard large same-color gcds of the whole
roots in the mixed **energy** (separately from the larger
pairwise gcd cap used for uniform reciprocal separation).
The fixed pads are subpower. To handle a high-palette
common divisor \(d\ge H^\upsilon\) of \(r_1,r_3\), fix a
\(q\)-tuple and \(r_1\) divisible by \(d\), then \(r_2\).
The actual \(r_3\) is both zero modulo \(d\) and fixed
modulo \(q_4\), separate prime palettes. The number of
cofactor words is consequently
\[
                 \ll (R^3/Q)(d^{-2}+(Q/R)d^{-1}) .
\]
Sum over actual smooth \(d\ge H^\upsilon\):
this saves \(H^{-(2-\alpha)\upsilon+o(1)}\) for
\(\upsilon<1-2\eta\), by the high-palette Rankin estimates.
Repeat the rank-three selection argument. This and the
small-palette gcd payment show that for any prescribed
fixed positive power one can choose \(K,b\) so almost all
the credited mixed energy has complete-root pair gcd
below that power. Opposite colors only share the factor two.

These true words are in genuinely long and repeated **same
integer gap** cells as well. Let \(\widetilde r_i(h)\)
count the retained color-\(i\) pairs satisfying the requisite
same-color gcd gates. The good mixed count is exactly
\(\sum_h\widetilde r_1(h)\widetilde r_2(h)\).
An either-lane low multiplicity threshold
\(H^{e-2/3-\delta}\), fixed \(\delta>0\), pays at most
\(H^{e-\delta+o(1)}\) by the true first moment
\(H^{2/3+o(1)}\) of the other lane. Nonzero
\(|h|\le H^\sigma\) pay at most \(H^{2/3+\sigma/3+o(1)}\)
by the raw AP cap against the other lane's trivial
size bound. Choose \(\sigma>1/4\) close enough to \(1/4\)
and there is a fixed margin. Likewise there is at least
one **actual sum** \(s\) of mixed popularity
\(H^{e-2/3-o(1)}\) or higher with a \(1-o(1)\) fraction
of its ordered pairs of representations obeying the private
mark condition (discard the low-popularity cells, then
the cells with large bad fraction using the total bad count).
This does not claim a large all-good clique across more
than two representations.

For the union of both colors, the inverse separation proof
in §3 remains valid; the same true low real arcs contribute
only a smaller power to the mixed count, by using the
nonnegative fourth-moment ledger for
\(|F_{A_1}F_{A_2}|^2\). These strengthenings still do not
put the **complete** roots in the target stock.

## 5. Actual reciprocal factorial controls on nested small-cutoff cofactors

The same randomized construction can simultaneously enforce
diagonal-scale true reciprocal moments on every actual
small-cutoff cofactor fibre at each fixed moment order.
This is an optional stronger negative check, not an
assumed property of abstract CRT roots.

For a fixed actual small-cutoff \(d\) dividing some root,
let \(\delta=\log_H d\), \(a_d=a-\delta/3\),
\(c_d=1/3-\delta/3\), and use the raw alphabet
\(B(d)=\{x\in B_1\cup B_2:d\mid x\}\). Its size is
\(H^{a_d+o(1)}\) by exact factor structure (the common
factor two is harmless). For a literal rational reciprocal
\(2k\)-word in these cofactors \(x/d\), its true LCM has each
maximal prime valuation attained at least twice, by reducing
the exact equality at that prime. Apply this observation
separately to the low and high palettes. The two components
of the LCM have heights at most
\((H^{\eta+o(1)}/d)^k\) and \(H^{k(1-\eta)+o(1)}\).
Counting their genuine possibilities by Rankin and each
ordered divisor word by the actual divisor bound gives
at most \(H^{ka_d+o(1)}\) raw reciprocal words.

Delete all matched opposite-sign labels from a prospective
noncancelling word. For a fixed signed digit tuple of rank
\(\ell\), pivoting as above bounds the probability of
each raw output by \(H^{-\ell+o(1)}\). The number of
rank-\(\ell\) address tuples at this fixed order is
\(H^{u\ell+o(1)}\), by choosing a basis and using pivot
coordinates for all other digit addresses in its span.
There is also a **nonzero** bounded-degree polynomial
cut on the \(\ell\) independent real values. Indeed, before
evaluation the reciprocal identity is a signed sum of
reciprocals of nonproportional linear forms: an unmatched
label gives a unique pole. Clearing denominators gives
a nonzero polynomial on the independent coordinates.
Two colors give nonproportional translation normals, and
within a color the fixed unit translation coefficient rules
out different proportional addresses. From the true finite
grid \(B(d)\), elementary polynomial interpolation bounds
the possible basis outputs on this cut by
\(O_k(|B(d)|^{\ell-1})\); and the alternate LCM bound
counts all raw compatible outputs by \(H^{ka_d+o(1)}\).
Consequently the expected number of such accidental
noncancelling words is at most
\[
 H^{\min\{\ell c_d-a_d,\ \ell(c_d-a_d)+ka_d\}+o(1)}
    \le H^{kc_d-(a-1/3)+o(1)} .
\]
Here the first exponent increases and the second decreases
with \(\ell\), meeting at \(k+1\).
If some labels had already canceled, apply the same
argument at the remaining shorter length and freely choose
the canceled pairs using the inherited AP cap
\(|A\cap d\mathbb Z|\le H^{c_d+o(1)}\).
The familiar true permutation diagonal itself satisfies
the desired \(H^{kc_d+o(1)}\) bound.

The original-cutoff \(d\)'s that can divide any root have
height at most \(H^{\eta+o(1)}\), so their genuine number
is \(H^{\eta/3+o(1)}\).
The fixed gap \(a-1/3>\eta/3\) in the expectation allows a
Markov and union bound, grouping \(\delta\) dyadically.
For any fixed list of orders the failure probability is a
fixed power smaller than the AP-capped product selection
probability above; diagonalize along the heights for all
fixed orders. This preserves the private marks, actual
mixed energy, and simultaneous ordinary-prime dispersion,
but all complete roots are still outside the original
cutoff. It would be incorrect to infer the remaining
target estimate from factorial controls on these literal
cofactor spectra alone.
