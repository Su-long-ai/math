# The rank-three passage to genuine planar chord slices

This note fixes the next arithmetic problem after the [critical
rank-two closure](rank-two-integer-cubic-score-progression.md).
It reduces a truly balanced three-direction score box to a dense
**actual** rank-two difference set and records cuttable branches
and a local-square obstruction. It is not a rank-three closure.

Let \(M\asymp n^2\) and suppose \(n^{1-o(1)}\) genuine
\(P(x)\)-values lie in a three-direction integer box of volume
\(n^{2+o(1)}\), with all three coefficient lengths
\(n^{2/3+o(1)}\). Use chosen actual coefficient representatives.
Freeze the third coordinate. Cauchy on the slice sizes gives
at least
\[
        n^{2-o(1)}/L_3-n^{1+o(1)}
                          = n^{4/3-o(1)}
\]
ordered nonzero same-slice differences.
These are genuine pairs of original roots. The fixed-cubic
divisor cap for any **exact nonzero** difference shows that
there are still \(n^{4/3-o(1)}\) distinct scores in the common
centered rank-two box
\[
      d_1[-L_1,L_1]+d_2[-L_2,L_2] .
\tag{1}
\]
This is dense relative to its coefficient volume up to the
small exponent losses. It does not give a near-linear set
of roots in any one translate of (1): the typical slice
could have only \(n^{1/3+o(1)}\) points. Nor need any one
axis contain many nonzero same-line pairs. Freezing two
axes in rank three makes the diagonal subtraction real.

More generally if a subset of axes \(I\) has product
\(V_I\gg n^{1+c}\) and its steps have common divisor \(g_I\),
the genuine same-slice differences are all nonzero multiples
of \(g_I\) and number \(V_I n^{-o(1)}\). The [zero-residue
chord bound](large-modulus-zero-cubic-chords.md) cuts
\(g_I\ge n^{6+\rho}/V_I^{3/2}\) for any fixed
\(\rho>0\) and sufficiently small losses. For the balanced
two-axis slice it cuts common divisors exceeding
\(n^{4+\rho}\). It does not apply to the coprime generic steps.

## 1. Long true ordinary gaps determine a primitive direction

Consider \(d_1,d_2\asymp M^{8/3}\), \(L_1,L_2\asymp L=M^{1/3}\)
and \(g=\gcd(d_1,d_2)=M^{o(1)}\), the critical coprime-like
difference model.
A fixed small power physical score window
\(|t|\le M^{3-\sigma}\) occupies at most
\[
       O\bigl(L(1+M^{3-\sigma}/|d_1|)\bigr)
         =O(M^{2/3-\sigma}+M^{1/3})
\]
coefficient positions: enumerate the second coordinate first.
Thus it is negligible for near-full occupation of (1).
As \(t=(x-y)K(x,y)\) with \(|K|\ll_P M^2\), every
remaining actual chord gap \(h=x-y\) has
\(|h|\gg_P M^{1-\sigma}\).

Fix one such \(h\) and two occupied coefficient vectors
\((i,j),(i',j')\) realized by chords with this same gap.
The relations \(h\mid d_1i+d_2j,d_1i'+d_2j'\) give
\[
 \frac{h}{\gcd(h,d_1,d_2)}\mid (ij'-i'j).
\]
The determinant on the right is \(O(L^2)=O(M^{2/3})\),
whereas the positive modulus is larger, for sufficiently
small fixed \(\sigma\). Thus the two coefficient vectors
lie on one rational line through the origin. This is an
actual-incidence assertion about the fixed true gap, not
an assumption that the cubic score itself determines that
gap uniquely.

Discard lines whose primitive integer direction vector
has sup norm \(\le L^{1-\theta}\) for a fixed
\(\theta>0\). There are \(O(r)\) integer direction
vectors of sup norm \(r\), and each contributes
\(O(L/r)\) coefficient positions, so the total discarded
number is \(O(L^{2-\theta})\).
Each remaining line contains only \(O(L^\theta)\)
positions. Consequently if the actual ordinary differences
have support \(\ll M^{2/3-\rho}\), for fixed \(\rho>0\),
this branch costs at most \(O(M^{2/3-\rho}L^\theta)\).
With \(\theta\) small it contradicts true near-full
occupation of (1). Conversely, with no such source
hypothesis, (1) needs \(M^{2/3-o(1)}\) distinct genuine
ordinary lengths along its generic primitive rays. This
does not contradict an arbitrary \(n\)-point root set.

## 2. Joint local-square tests still allow full candidate scale

Even for this centered box, a little local arithmetic is
not enough. For pure cubes keep the relaxed candidates
\[
 t=hK,\qquad K=a^2+ab+b^2,\qquad
                  4K-h^2\equiv27\bmod 6S
\]
where \(S=M^{o(1)}\) is any aggregate test modulus.
Choose \(h\in[M/4,M/3]\) with \(h\equiv1\bmod6S\),
and \(a,b\) in fixed small intervals about \(M/2\),
with residues \(2,1\bmod6S\). As in the [single-residue
construction](critical-cubic-modulus-square-obstruction.md),
these give \(M^{3-o(1)}\) distinct candidates (divisor
cap from norm reps and ordinary factorization), all compatible
with continuous positive roots in \([1,M]\) and the square
congruence for \(z=\sqrt{(4K-h^2)/3}\), including parity.
They need not be actual cubic differences.

Choose a prime \(q\asymp M^{8/3}\), so that none of
these products is divisible by \(q\) (both factors
are smaller than \(q\)). Put \(d_1=q\), \(d_2=q+b_0\)
where \(b_0\) ranges uniformly through the nonzero
residues modulo \(q\), and \(L=\lfloor M^{1/3}\rfloor\).
For each candidate \(t\) and each \(1\le j\le L\),
there is exactly one \(b_0\) with
\(t\equiv b_0j\bmod q\). These \(b_0\)'s are distinct
as \(j\) varies, since \(t\) is a unit. Whenever this
occurs the integer \(i=(t-d_2j)/q\) has
\(|i|\ll L\) by the physical range \(t=O(M^3)\)
and \(d_2<2q\). Thus for some \(b_0\) the centered
balanced two-direction box contains
\[
 M^{3-o(1)}L/(q-1)=M^{2/3-o(1)}
\]
distinct relaxed scores satisfying **all** specified
local tests together. This averaging is over the actual
nonzero residue family of one generator, and shows that
the earlier local obstruction persists even after treating
the residues jointly. It is not a counterexample for
true square correlation.

A next upper bound must exploit the exact square or the
common original roots, not replace them by an unrelated
norm representation plus subpower-modulus square tests.

## 3. A true average over second generators

There is a different joint statement in the other direction.
Fix the prime \(q=d_1\asymp M^{8/3}\) and a fixed actual
set \(D\) of nonzero scores from the original cubic roots.
For \(d_2=q+b_0\), the total over all \(b_0\in\mathbb F_q^\times\)
of the true occupied nonzero-\(j\) positions is at most
\(2L|D|\). Indeed \(q\mid t\) is impossible in such a
position, and for a fixed \(t\) and \(j\ne0\) the residue
\(b_0\) is unique. This upper does not pretend that the
resulting \(i\) necessarily lies in the box.
The \(j=0\) contribution for every generator is at most
\(M^{2/9+\eta}\), by the zero-residue chord bound with \(d=q\).
Thus the number of second generators with true contribution
at least \(M^{2/3-\epsilon}\) is
\[
           O(L\,|D|\,M^{-2/3+\epsilon}).
\]
For a fixed original sparse set of \(O(M^{1/2})\) roots one
has \(|D|\ll M\), giving \(O(M^{2/3+\epsilon})\)
exceptions among \(q-1\asymp M^{8/3}\) generators.
For the full root interval the corresponding bound is
\(O(M^{5/3+\epsilon})\). This separates the true and
relaxed models under an actual generator average. Nothing
here makes an adaptive rank-three generator typical or
bounds the last exceptional generator.

## 4. A rank-three combinatorial witness against automatic axis pairs

The difference-slice reduction cannot be converted to true
one-axis pairs by a generic packing claim. Let \(L\) be
prime and \(S\subset\mathbb F_L^\times\) a Sidon set of
size \(\asymp\sqrt L\). Such a set is explicit: choose an
odd prime \(T\asymp\sqrt L\) with \(8T^2<L\) and use the
least positive residues \(1+2Ti+(i^2\bmod T)\), \(0\le i<T\).
Two equal pair sums modulo \(L\) must agree as integers
since no wrap occurs. The quotient on division by \(2T\)
gives equality of the index sums; reducing the remainders
modulo \(T\) gives equality of the two square sums.
Together the sum and product determine the unordered
index pair over \(\mathbb F_T\), proving Sidonicity.

For \(s\in\mathbb F_L^\times\setminus S,\ x\in S\)
take the coefficient triples
\[
                         (s,s+x,sx)
\]
as least residues in \([0,L)^3\). There are \(\asymp L^{3/2}\)
of them. Fixing the first coordinate and either other
coordinate determines \(x\); fixing the last two coordinates
determines the unordered pair \(\{s,x\}\) as the roots
of the corresponding sum-and-product quadratic. The roles
are distinguished by membership in \(S\). Hence no distinct
pair shares two coordinates, so **there is no axis pair**.

Nonetheless freezing \(s\) gives \(\asymp L^2\) distinct
nonzero actual coefficient differences. Modulo \(L\) their
last two coordinates are \((x-x',s(x-x'))\);
Sidonicity determines the ordered pair \((x,x')\) from the
nonzero first entry and the quotient determines \(s\).
Distinct modular differences are certainly distinct among
the least-residue integer differences. If desired, realize
them as scalar integer scores at the correct height by
choosing the three comparable steps
\((L^8,L^8+1,L^8+10L)\). The coefficient cube injects:
the low-order combination of its second and third coordinates
has magnitude \(O(L^2)\), and after the multiple of \(L^8\)
is identified the spacing \(10L\) determines those two
coordinates. The same holds for the balanced two-coordinate
difference box. Here \(n\asymp L^{3/2}\), \(M\asymp L^3\).
These are **not cubic scores**; the witness only establishes
the limitation of a purely combinatorial axis argument.

## 5. A more direct shared-divisor cut on the actual root slices

For every fixed cubic, a true near-maximal score progression
has a useful obstruction from its root derivative. Let \(g\)
be the common divisor of the steps in all but a collection
of axes of total coefficient volume \(L_*\). Freezing those
axes gives no more than \(L_*\) **actual** cubic residue
classes modulo \(g\). If \(g>C_P M^3\), each of these
classes contains at most one distinct actual score from the
entire physical range, so that case is immediate when
\(L_*\) is power-smaller than \(n\). Otherwise we may
assume \(g\ll_P M^3\) for divisor counting. If \(M\asymp n^2\) and the original
score progression has volume \(n^{2+o(1)}\) with
\(n^{1-o(1)}\) genuine roots, then its true eighth moment
is \(n^{6-o(1)}\) by Cauchy on four-fold scores.
The following estimate makes the shared divisor obstruction
independent of how many same-line pairs happen to exist.

Remove roots with \(\gcd(g,P'(x))\ge M^\sigma\) for a
fixed small \(\sigma>0\). For each of the divisor-many
divisors \(D\ge M^\sigma\) of \(g\), the congruence
\(D\mid P'(x)\), a genuine fixed quadratic, places the
roots in divisor-many progressions of pitch \(\gg_P
D^{1/2}\) by the leading-coefficient interpolation
bound. Partition the removed roots into disjoint
subsets of these progressions. The localized
Hughes–Wooley estimate on the progression indices,
followed by Minkowski, gives a fixed power saving on
their own eighth moment. Hence the remaining roots
still have moment \(n^{6-o(1)}\), and their number is
\(n^{1-o(1)}\).

Fix an actual residue \(v\bmod g\) and a divisor
\(D=\gcd(g,P'(x))\le M^\sigma\).
At \(p^e\Vert g\), let \(u=v_p(D)\), the derivative
valuation truncated at \(e\). There are at most
\(O_P(p^u)\) classes modulo \(p^{u+1}\) extending a
root \(P(x)=v\bmod p\): for the good primes the number
of initial roots is at most three, and the finitely
many fixed bad primes lose only a constant. If two
solutions in one such initial class have \(u<e\),
their exact derivative valuation is \(u\), and
Taylor expansion shows
\[
 v_p(P(x)-P(y))=v_p(x-y)+u
       \quad\hbox{when }v_p(x-y)\ge u+1
\]
for distinct roots there. Thus one such class
determines one residue modulo \(p^{e-u}\) among
the solutions (if \(e-u\le u+1\) it is already
determined). The \(u=e\) case permits the trivial
pitch. CRT gives \(O(M^\eta D)\) true root
progressions of pitch at least \(g/D\).
Summing the divisor-many \(D\)'s shows each of the
\(L_*\) actual residue classes costs at most
\(M^{\eta+\sigma}(1+M^{1+\sigma}/g)\) roots.

For the balanced rank-three model \(L_*=n^{2/3+o(1)}\).
Therefore **any shared divisor \(g\ge n^{5/3+\rho}\)**
of the two steps in the frozen slices, with a fixed
\(\rho>0\) and sufficiently small inverse losses,
contradicts near-linear retained roots. This works
including cube-full or other highly composite shared
divisors. It complements the actual chord count and
does not control the genuinely small common divisor.
