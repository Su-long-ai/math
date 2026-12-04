# The two literal native holonomies at fixed original switch offsets

**Original-short-carrier algebraic result.** At its original prime \(p>3\),
every live actual short C4 has two **geometrically integral** complete
fixed-switch receivers, one for each of the original opposite pairings.
The full literal holonomy on each of those curves has poles of orders
2 and 5 on the same curve. Thus it is not a geometric \(m\)th power for
any \(m>1\). The two complete additive–Mellin sums multiply after
the four physical connector roots and their three switched levels
are fixed (up to a target-scale error for cross-pair score privacy).
This is not an estimate on arbitrary sparse physical witness masks,
which may have only divisor-many lifts at this late reading order.
The unrestricted scalar eighth remains OPEN.

## 1. The three genuine switch values, without a substituted score

Use the [original two opposite short pairings](../notes/c4-l2-parallel-b09-transitions-at-original-switch.md).
The exact physical switch \(t_0\ne0\) comes with its old native
\(p\mid t_0\), and all selected roots are native score-injective.
Work over \(\mathbb F_p\) with the normalized depressed
\(f(z)=z^3+\kappa z\). Nonzero leading coefficients and the affine
normalization only exclude the fixed usual bad primes.

For one actual opposite pairing, abbreviate the two connector
chords by \(a=(x,y), b=(X,Y)\), and its two witness chords by
\(d=(z,w),e=(u,v)\); the left slot is written first.
Put \(d(a)=f(x)-f(y)=D_1\), \(d(b)=f(X)-f(Y)=D_2\) as field values.
These are nonzero since the corresponding actual score pairs
are injective at \(p\). Exact physical orientation says
\[
 f(w)-f(z)=f(y)-f(x)+t_0,\qquad
 f(v)-f(u)=f(Y)-f(X)+t_0.
\]
Subtracting the two actual offsets \(f(z)-f(x),f(u)-f(X)\)
gives the other matching switch \(t_i\):
\[
 t_i=(f(z)-f(x))-(f(u)-f(X)).
\]
In particular over the original field and **with the actual
\(t_i\) fixed**, put
\[
 L=f(X)-f(x)-t_i,\qquad S=f(z).
\]
The complete residual is exactly the four cubic equations
\[
 f(z)=S,\qquad f(w)=S-D_1,\qquad
 f(u)=S+L,\qquad f(v)=S+L-D_2.                         \tag{1}
\]
All four offsets \(0,-D_1,L,L-D_2\) in (1) are distinct: a
repetition would give equal native scores of two distinct
physical witness roots. That is an input from the original
bank, not an inference about a newly selected prime. All
four offsets are fixed constants on the receiver; \(S\) is
the remaining absolute additive coordinate, not \(t_i\).
In particular \(L\ne0\). The other opposite pairing uses
the same four connectors in their other cross orientation,
its own actual \(t_j\), and the other four witness slots.
After these genuine readings the two remaining receivers are
products before cross-pair privacy.

## 2. All four cubic covers are geometrically independent

Let \(k\) be an algebraic closure and first suppose
\(\kappa\ne0\). Over \(k(S)\), \(f(Z)=S+c\) has a connected
cubic root cover (the degree of the defining polynomial map
is three). Its geometric Galois closure is \(S_3\): the two
distinct finite critical values \(C,-C\), \(C\ne0\), give
simple branch transpositions in characteristic \(>3\).
The discriminant square class has exactly the two finite odd
valuations at the translated values \(C-c,-C-c\) (the
discriminant is a nonzero scalar times
\((S+c-C)(S+c+C)\)).

For the four distinct offsets \(c\), take the four undirected
two-point edges with these endpoints. They are distinct; in
an additive coset of \(2C\,\mathbb F_p\), the graph with all
such steps is the ordinary \(p\)-cycle. Selecting just four
edges cannot contain a cycle since \(p>3\). Thus these four
finite parity vectors are linearly independent: every
nonempty subset of edges has a vertex incident exactly once.
The same argument applies to any initial subset.

Induct on the covers. If the Galois closure of the next
\(S_3\) cover had nontrivial intersection with the product
of the preceding independent closures, it would have a
nontrivial common Galois quotient. Such a quotient is
\(C_2\) or \(S_3\), in either case with a \(C_2\) quotient.
That forces the next discriminant square class into the
span of the preceding square classes: the \(C_2\)
characters of a direct product of \(S_3\)'s are exactly
products of the sign characters. This contradicts the
finite parity independence. Hence the full Galois group
is \(S_3^4\). In particular **a finite branch value can be
shared once** across different cubics without creating any
common field. No finite critical-value-spacing deletion is
needed.

If \(\kappa=0\), the covers over \(k\) are the Kummer
covers of the four functions \(S+c\). Their cube classes
are independent by their four distinct simple finite
zeros, so the full group is \(C_3^4\). In both cases the
literal root-coordinate algebra over \(k[S]\), free of rank
\(3^4\) by its four separately monic equations, has a field
as its generic fibre. Torsion-freeness then makes it a
domain. Its normalization is one geometrically integral
curve, of bounded degree and genus uniformly in the native
constants. This uses geometric branching only; split or
inert residue primes are both included.

## 3. Two relatively prime nonzero orders of the full holonomy

Use the exact gauge-free kernel, in the convention
of the [all-prime common-neighbour theorem](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md):
\[
 \phi((a,b),(c,d))=
 \frac{\big((a-b)Q(c,d)-(c-d)Q(a,b)\big)(f(c)-f(a))}
 {(c-a)Q(d,b)-(d-b)Q(c,a)},\qquad
 Q(a,b)=a^2+ab+b^2+\kappa.
\]
The literal test is, up to the fixed orientation unit,
\[
 H=\frac{\phi(a,d)\phi(b,e)}{\phi(a,b)\phi(d,e)}.           \tag{2}
\]
The original horizontal source \(\phi(a,b)\) is live and
nonzero. If other standard units are already included, they
must be the literal ones in (2); an arbitrary new
variable-dependent multiplicative gauge need not preserve
the following divisor argument.

At infinity put \(S=T^3\). Each raw root over a score
\(S+c\) has three Laurent branches with leading raw phase
\(\alpha T\), \(\alpha^3=1\), and expansion
\[
 R_{\alpha,c}
  =\alpha T-\frac{\kappa}{3\alpha T}
                +\frac{c}{3\alpha^2T^2}+O(T^{-3}).         \tag{3}
\]
The three formal roots follow by Hensel; (1) is one
integral curve, so every such fourfold choice gives a place
on this curve (choices related by simultaneous \(\mu_3\)
rotation give the same geometric place). The ramification
index over \(S=\infty\) is exactly 3: the expansions lie in
\(k((T^{-1}))\), and a cubic root with score \(S+c\) already
has ramification index 3. Thus each \(T\) is a simple
pole parameter at its place.

Write the leading phases of \((z,w;u,v)\) as
\((\alpha,\beta;\gamma,\delta)\), and let
\(J=\alpha-\beta,\ K=\gamma-\delta\). Always choose
\(J,K\ne0\). For each fixed source chord the vertical
\(\phi\) then has pole order 1: its ordinary factor has
order \(T\) (equal nonzero scores, target \(Q=D/\mathrm{gap}\)),
its head factor has order \(T^3\), and its switch denominator
has nonzero leading term of order \(T^3\) from the distinct
head and tail phases. This checks both factors in the
numerator of (2) without suppressing them.

For the target horizontal factor \(\phi(d,e)\), the head
factor is now the nonzero *constant* \(L\).
The leading ordinary determinant is
\[
 N_0=D_2 J/K-D_1 K/J.                                    \tag{4}
\]
Its exact switch denominator, from the four cubic scores
in (1), is
\[
 B=(L+D_1-D_2)\frac{u-z}{v-w}
                         -L\frac{v-w}{u-z}.              \tag{5}
\]
We only use branches where (4) is nonzero.

* **Pole 2 of \(H\).** If \(D_1\ne D_2\), choose
  \((\gamma,\delta)=(\beta,\alpha)\). Then \(K=-J\),
  the two raw differences in (5) are opposite to leading
  order, (4) is nonzero, and (5) has nonzero constant
  \(D_2-D_1\). If \(D_1=D_2\), use
  \((\alpha,\beta;\gamma,\delta)=(1,\omega;\omega,\omega^2)\).
  Now \(K/J=\omega\), and the ratio of the two raw
  differences in (5) has leading value \(\omega\) in one
  orientation, \(\omega^{-1}\) in the other. Again both
  (4) and (5) are units. Thus \(\phi(d,e)\) is a unit,
  and the two vertical factors give pole 2.
* **Pole 5 of \(H\).** Take \(\gamma=\alpha=1\) and
  \(\beta,\delta\) the two distinct primitive phases.
  There are two choices, with \((K/J)^2\) the two
  distinct primitive cube roots, so at least one
  makes (4) nonzero. The head difference \(u-z\) has
  expansion \(L/(3T^2)+O(T^{-3})\) from (3), while
  \(v-w\) has simple pole. Thus (5) has pole 3, dominated
  by its second term. The target \(\phi(d,e)\) has zero
  of order 3; division by it in (2) yields pole 5.

Consequently the divisor orders of \(H\) have gcd one.
Neither a quadratic nor any higher nonprincipal character
has an exceptional power on the complete receiver. No
extra exclusion on \(L,D_1,D_2\), beyond actual clean
scores and the literal source chart, was introduced.

## 4. Complete mixed bounds and the exact limit of their placement

Let \(\chi\) be any nonprincipal multiplicative character
of the original \(\mathbb F_p\) and \(\xi\in\mathbb F_p\).
By the standard Weil bound for a nontrivial rank-one
Kummer sheaf on a smooth completed curve,
\[
 \left|\sum_{\text{complete live }(1)}\chi(H)e_p(\xi S)\right|
 \ll \sqrt p.                                           \tag{6}
\]
The genus and number/order of poles are bounded.
The additive character cannot cancel the tame ramification
of \(\chi(H)\) at **both** poles 2 and 5: it is trivial
or of \(p\)-power local order. Any linear combination of
the four true modular witness scores in (1) is a constant
plus a multiple of \(S\); thus (6) includes these original
additive decorations without taking a second root sample.
The same holds for \(\chi^j\) whenever it is nonprincipal;
if it is principal use the unweighted \(O(p)\) estimate.
Passing from normalization to the live affine chart changes
only \(O(1)\) terms (bounded-degree exceptional points).
Removed finite zeros and poles are the actual ones of (2).

Fixing both other switches and \(t_0\) leaves the two
genuine opposite receivers (1) on disjoint witness
coordinates, with the same four source anchors held fixed.
The complete product sum is \(O(p)\) when both tested
multiplicative modes are nonprincipal, allowing in
particular the same original \(\chi\) with opposite signs.
Cross-receiver score/equal-absolute-score conflict imposes
\(S'=\pm S+c\) for one of finitely many \(c\)'s.
There are \(O(p)\) completions of every such relation by
the uniform fibre degree \(81\); thus deleting all
cross-privacy violations preserves this \(O(p)\) mass
bound for bounded unit weights on the complete product
sum (the **starting** unmasked phases must factor as
above). Within each receiver score privacy except for
distinct-offset equality already removes only \(O(1)\)
fibres (no sum of two variable scores is constant).
No full-support integer-hollow test is supplied by this
algebraic completion.

This shows that the genuine scalar offsets alone do not
impose a nonzero Fourier bias in the complete field
receiver, even with all four actual connector residues
fixed and retaining their forgotten additive coordinates.
It does **not** transfer (6) to the actual late sparse
integer lifts: after fixing the four actual anchors and
\(t_0\), each witness chord already has its exact scalar
score prescribed, so there are only \(M^{o(1)}\) actual
completions per chord. A conductor-wide root-injective
mask does not make that late conditional sparse fibre
comparable to the completed curve. More arbitrary
pair-dependent exact cuts cannot be replaced by the
cross-score conflict relations above. This distinction
is necessary before using (6) as a candidate
positive-to-centered transfer.

[Runnable genuine fixture and finite coefficient checks](https://github.com/Su-long-ai/math/blob/6998abc16c23ff5a41c8dd12d759c2b48681b090/experiments/check_support_b09_fixed_switch_four_cubic_cover.js):
two original exact twelve-root rectangles, pure at \(p=521\)
and nonpure at \(p=67\), preserve the true switches and
all four witness scores. Their conditional field laws span
313/315 and 22/27 distinct values respectively, including
the selected exact integer phases. The regression checks
99,576 clean parameter triples with both complete Laurent
coefficients, and 298,728 parity-forest configurations.
These tests do not constitute the geometric non-power proof.


## 5. Independent relative rational gauges on real witness chords

The same geometric receiver provides stronger anti-prediction.
Fix one primitive \(d\)-place at infinity (say
\(\alpha=1,\beta=\omega\)); its pullback at each of the
above four-cubic places has relative ramification index 1,
since the ramification over \(S=\infty\) is 3 on both
curves. The order-2 branch of §3 exists above this fixed
\(d\)-place. To find order 5 **above the identical place**,
choose either head matching with
\((\gamma,\delta)=(1,\omega^2)\), or tail matching with
\((\gamma,\delta)=(\omega^2,\omega)\).
They give the two different values \(\omega,\omega^2\)
for \((K/J)^2\), so one makes (4) nonzero.
In the tail-matching branch the other coefficient
\(L+D_1-D_2\) of (5) is nonzero by the distinct original
score offsets, and (5) again has pole 3.

There is also an order-4 branch over the very same
\(d\)-place: take the parallel \(e\) with
\(\gamma=\delta=1\). Its own gap has order \(T^{-2}\)
with nonzero leading \(D_2/3\). The vertical \(\phi(b,e)\)
has pole order 3: the ordinary determinant has order
\(T^2\), its head factor order \(T^3\), and the
parallel switch denominator has order \(T^2\) with
nonzero coefficient \(2(Y-X)\). The other vertical
factor has pole order 1 as before. In the target
horizontal factor both the ordinary numerator and (5)
have pole order 3: the former is dominated by
\(D_2(z-w)/(u-v)\), the latter by the head matching
term \(-L(v-w)/(u-z)\). Since its head factor is \(L\),
that whole horizontal factor is a unit. This gives
pole order 4 of (2).

Let \(G(d)\) be any nonzero rational function on the
first real witness-chord curve \(f(z)-f(w)=D_1\).
The three pullback places above have the equal valuation
of \(G(d)\). The order differences of \(H\) are 3 and 2,
so \(H\,G(d)\) cannot be a geometric \(m\)th power for
**any \(m>1\)**, regardless of the function \(G\).
Swapping both actual opposite transitions yields the
same statement for \(G(e)\). In particular this includes
arbitrary rational functions of \(S\), or of any
linear combination of the genuine absolute scores in
(1). For the latter it also follows directly from orders
2,5 and the common order divisible by 3 of a score
pullback over \(S=\infty\).

For **two independent** rational chord gauges
\(G(d)I(e)\), the same exact result holds for every
\(m>1\) with \(m\ne3\) (in particular for original
primitive characters of order \(p-1\) at \(p>5\)).
Indeed:
* If \(D_1\ne D_2\), the order-2 reversed raw choice
  has internal \(e\)-phase ratio \(\omega^2\), and
  both alternatives giving order 5 just above have
  that **same internal \(e\)-phase ratio**. All
  project to the same pair of primitive chord
  infinity places.
* If \(D_1=D_2=D\), give the two target chords the
  **same internal phase ratio** \(\omega\).
  The cyclic raw choice \((1,\omega;\omega,\omega^2)\)
  already gives order 2. The choice
  \((1,\omega;1,\omega)\) matches both head and tail
  leading phases. Here (5) has leading nonzero
  \(L(\omega^2-\omega)\). By (3) the two actual gaps
  differ by \(LK_0/(3T^2)+O(T^{-3})\), where
  \(K_0=1-\omega\), and the ordinary determinant
  \(D(j_d/j_e-j_e/j_d)\) has leading
  \(-2DL/(3T^3)\). This gives a zero of order 3
  of the target horizontal factor and hence a pole
  of order 5 of (2). The two places again project
  to the same \(d\)- and \(e\)-places, with index 1.

Thus the two valuations of the gauge product are
constant over the two places, whereas those of
\(H\) differ by 3. A power degree must divide 3.
The **order-three character with two unrelated
nonlinear gates is not asserted**. The Kummer
nontriviality results have no degree restriction on
these rational gauges. In (6) the implied constant
for the new gauge is bounded linearly in its divisor
degree after pullback; it is uniform for bounded
degree. Additive rational decorations of bounded
degree on the same curve can be retained too: the
additive part has \(p\)-primary local order, so
cannot undo the nontrivial tame valuation above.
For a rational polynomial on the fixed affine chord
coordinates of degree \(d\) or a quotient of two
such polynomials not identically zero, its normalized
divisor degree is \(O(d)\).

This qualifies rational score forecast complexity,
not arbitrary character-adaptive row rotations
at a fixed actual switch. For instance at an inert
pure-cube prime the map \(z\mapsto z^3\) is a bijection
on \(\mathbb F_p\), so (1) has **exactly one** native
four-root tuple per \(S\) before the live deletions.
An arbitrary table in \(S\) can then match the
inverse of every computed \(\chi(H)\) on that
complete live set, without any geometric Kummer
contradiction. A bounded-degree rational forecast
cannot do this; even a family of increasing degrees
has \(O((d+1)\sqrt p)\) complete correlation by the
same proof. Identifying which such restrictions
the original weighted positive measure actually
imposes is still a separate arithmetic task.

[Strengthened fixed-place coefficient regression](https://github.com/Su-long-ai/math/blob/a00e09d1a196ba257a53d3441eb38f2f580a69a9/experiments/check_support_b09_fixed_switch_four_cubic_cover.js).
