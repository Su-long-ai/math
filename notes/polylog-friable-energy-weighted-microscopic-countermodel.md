# Microscopic weighted gap gate: exact uniform marginals do not suffice

2026-12-15 UTC · **Synthetic integer stocks, not an actual smooth counterexample.**
This addresses the all-unit portion of the
[positive covariance receiver](polylog-friable-energy-positive-covariance.md#microscopic-prime-banks-the-shared-root-part-is-cheap).

Put \(L=\log X\), \(y=L^{3/2}\), and fix \(5/8<\tau<1\).
For any fixed \(C\), there are integer stocks \(A\subset(X/2,X]\)
of size \(X^{1/3+o(1)}\) with all of the following properties:

* An arbitrary \(J\)-term integer progression contains at most
  \(X^{o(1)}(1+J)^{1/3}\) elements.
* Simultaneously for every \(q\le y^C\), the unit mass of \(A\bmod q\)
  is \(1+o(1)\) uniform over **all** its reduced classes.
* There is a bank of \(\lfloor L^\tau\rfloor\) distinct primes in a
  fixed top interval \([y/2,y]\), all coprime to every element of \(A\),
  such that at each such prime \(p\),
  \[
       \sum_{h\ne0,\ p\mid h}r_A(h)^2 \ge (1/2-o(1))E^+(A).
  \]
  Here \(E^+(A)=X^{1+o(1)}\), so the literal zero-gap diagonal
  does not account for this effect.
* The stocks may be chosen with **no** actual \(y\)-smooth element.

The same example may be furnished with any fixed
aggregate energy exponent \(\beta\in(2/3,1)\), as detailed below.
Thus the summed marked square can exceed the microscopic
\((\log X)^{5/8}\)-type target even on only unit roots. The
missing ingredient is simultaneous *weighted pair* dispersion,
or arithmetic of the actual smooth factorized stock.

## Construction

Let \(M\) be the product of the specified top primes and
\(R=\varphi(M)\). Then \(M=X^{o(1)}\), and \(R=M^{1+o(1)}\)
is larger than any fixed power of \(y\). Take \(W=\lfloor X/M^6\rfloor\).
For a slowly growing digit alphabet size \(b\), take a prime
base \(P=b^{3+o(1)}>2b\) and let \(B\subset[0,W]\) be all
numbers with \(d=\lfloor\log W/\log P\rfloor\) digits in
\(\{0,\ldots,b-1\}\). There are \(W^{1/3+o(1)}\) elements
and its energy is \(((2b^3+b)/3)^d=W^{1+o(1)}\), exactly,
because there are no additive carries. If an AP step has
valuation \(v\) at \(P\), first fix its lower \(v\) digits
and divide out that power. The remaining step is a unit mod
\(P\), so \(J\) indices inject into the
\(P^{\lceil\log_P J\rceil}\) possible low-digit addresses
(or use the entire digit tail if it is shorter).
Thus the AP bound is \(\ll b(1+J)^{1/3}\).

There is one translate \(s_i+M B\) per unit residue \(r_i\bmod M\).
Choose
\[
 s_i=S_0+r_i+M[100W(2R^2i+i^2)+J_i],
 \quad 0\le i<R,
\]
where \(S_0\) is a multiple of \(M\) near \(3X/5\)
and \(J_i\) are independent uniform integer offsets in
\([0,\lfloor W/100\rfloor]\). All coordinates lie in one
physical dyad, because \(WMR^3\ll X/M^2=o(X)\).
The integers \(2R^2i+i^2\) have distinct nonzero ordered
differences: the linear term distinguishes \(i-j\), and for
fixed nonzero \(i-j\) the quadratic term distinguishes \(i+j\).
Consequently nonzero ordered row offsets \(s_i-s_j\)
differ from each other and from zero by more than \(2MW\).
Thus all distinct-row difference ranges are disjoint, while
every same-row difference range is exactly \(M(B-B)\).
It follows, **for every choice of jitters**, that
\[
      E^+(A)=(2R^2-R)E^+(B),\qquad
 \sum_{\substack{h\ne0\\p\mid h}}r_A(h)^2
        \ge R^2(E^+(B)-|B|^2)\quad(p\mid M).
\]
The AP cap follows by restricting any progression separately
to each residue \(r_i\bmod M\) and then applying the digit AP
cap, at cost \(R=X^{o(1)}\).

To verify the strong marginals, fix \(q\le y^C\) and
\(a\in(\mathbb Z/q)^\times\). Put \(g=(M,q)\) and \(q'=q/g\).
Exactly \(R/\varphi(g)\) rows are compatible with
\(r_i\equiv a\bmod g\). The slope \(M/g\) is a unit
modulo \(q'\). For a compatible row, each fixed digit
point hits \(a\bmod q\) with probability
\((1+O(q'/W))/q'\). The proportion of the row's digit points
that hit \(a\) is an independent random variable in \([0,1]\)
over the different rows, with the displayed expectation;
independence *within* a row is not needed. The total expected
row-unit proportion is \((1+o(1))R/(\varphi(g)q')\).
Multiplicative Chernoff and a union over at most \(y^{2C}\)
tests give simultaneous relative \(1+o(1)\) counts.
The formula is independent of \(a\), which proves the
assertion after normalizing by the actual unit mass.

Finally, for any fixed row and digit point the jitter traces a
true arithmetic progression of \(\asymp W\) possible physical
values. The [actual smooth index cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
bounds the smooth-hit probability by \(X^{o(1)}W^{-2/3}\).
The expected total number of actual smooth hits is
\(R|B|X^{o(1)}W^{-2/3}=X^{-1/3+o(1)}\).
Thus with high probability there are none, consistently with
the uniform-marginal event. This last step makes explicit
which substantive hypothesis the model does not have.


## Matching a known fixed-power upper, if imposed as an extra axiom

For a prescribed fixed \(\beta\in(2/3,1)\), keep the above large
jitter \(W\) but shrink the digit interval to \(X^\beta/M^6\).
The row identities then give \(E_{\rm rows}=X^{\beta+o(1)}\).
Restore the stock cardinal by a diffuse independent Bernoulli
filler: include each other integer in the dyad coprime to \(M\)
with probability \(X^{-2/3}\). Its stock has \(X^{1/3+o(1)}\)
entries. The same reduced-class marginals hold by CRT and
Chernoff; excluding the comparatively few row entries changes
their expectations by a relative \(o(1)\) even at polylogarithmic
moduli. For a \(J\)-term progression its expected filler size is
at most \(JX^{-2/3}\le J^{1/3}\); a Chernoff union bound over
\(O(X^3)\) progressions gives the same index cap with a
polylogarithmic loss. There are no actual smooth filler points
with high probability by the genuine smooth cardinality bound.

The expected filler energy is \(O(X^{2/3})\): the terms with
four distinct roots cost \(O(X^3X^{-8/3})\), the three-distinct
terms \(O(X^2X^{-2})\), and the two-distinct/diagonal
terms \(O(X^2X^{-4/3}+X^{1/3})\).
Thus its energy is at most \(X^{2/3+o(1)}\) with high probability.
By the triangle inequality for the Fourier \(L^4\) norm, the
combined energy is \((1+o(1))E_{\rm rows}\).
The lower bound on all selected unit off-zero gap projections
survives unchanged from the rows. Taking \(\beta\) just above
\(3/4\) respects any previously proved fixed-power upper whose
exponent exceeds that \(\beta\), while keeping the obstruction.

If an even stock is desired, double the physical coordinates
first and adjust the ambient dyad. At odd moduli this simply
permutes reduced classes; at even moduli the forced admissible
parity is taken into account by using the halved coordinates.

## The bad weighted mass can lie on long literal shifts

Place a second copy of the whole row stock a common multiple
\(\Delta\asymp X\) of \(M\) away, still within the same physical
dyad. The first copy fits in diameter \(O(X/M^2)\).
Its two copies have disjoint difference bands near \(0,\pm\Delta\):
the energy is exactly six times the untwinned energy. For every
selected prime, the two far bands already supply
\(2R^2E(B)\) in marked unit-gap square mass, or
\(1/6+o(1)\) of the twinned energy. Including the central
nonzero band retains the same \(1/2-o(1)\) overall lower.
The elementary AP and smooth-avoidance bounds lose at most
a constant. In the marginal proof group each row and its
twin together, keeping independence only across original
jitter variables and the same mean. The tuned-power version
can include these twins before adding the diffuse filler.


## Optional all-progression energy control up to subpowers

The tuned obstruction can even satisfy
\(E^+(A\cap\mathcal R)\le X^{o(1)}(1+J)^\beta\)
uniformly for every \(J\)-term progression \(\mathcal R\),
when \(3/4<\beta<1\). This is not a claim about a literal
constant-loss extremal envelope.
Instead of shortening the digit interval, thin the full
digit set independently at rate \(\lambda=X^{(\beta-1)/4}\)
**once**, then use the same retained digit set in every row.
Its proper energy is \((1+o(1))\lambda^4 E(B)=X^{\beta+o(1)}\)
with high probability. For two overlapping proper quartets,
if their intersection has \(t=1,2,3,4\) vertices, the total
number of ordered pairs is
\(O(E(B)\,|B|^{\max(3-t,0)})\): fix the shared vertices,
choose all but one of the new vertices freely, and solve the
exact equation. Their variance contribution has the additional
factor \(\lambda^{8-t}\), always \(o\) of the square of the
mean here. Repeated-root words are lower order.

For the uniform upper, a progression of \(J\) terms meets the
full digit stock in \(m\le X^{o(1)}(1+J)^{1/3}\) points.
Expand an arbitrary fixed high moment of the count of
nontrivial additive quartets in the thinned intersection.
On adding a word with \(k\ge1\) new vertices, fixing the
old slots and all but one new vertex costs
\(O_r(m^{k-1})\); every distinct vertex has nonzero coefficient
in a nontrivial equality. The incremental expected cost
is \(O_r(\lambda^k m^{k-1})\), or \(O_r(1)\) for \(k=0\).
Thus the \(r\)-th moment is at most a constant to the \(r\)-th
power times \((1+\lambda^2m^2+\lambda^4m^3)^r\).
The trivial part is controlled by the square of the thinned
occupancy. Markov with \(r\) fixed sufficiently large
and a union bound over the progressions gives
\(X^{o(1)}(1+\lambda^2J^{2/3}+\lambda^4 J)\le
X^{o(1)}(1+J)^\beta\). The progression restriction of each
translated row pulls back to a true progression no longer
than \(J\). The Fourier \(L^4\) triangle inequality loses
only the subpower number of rows and copies.
The same increment proof bounds the filler energy on each AP
by \(X^{o(1)}(1+J)^{2/3}\), using its retention probability
\(X^{-2/3}\) and \(m\le J\).

The filler even provides the relative unit marginals at
ordinary moduli \(q\le X^\nu\) for every fixed
\(\nu<3(1-\beta)/8\). A unit-compatible residue has expected
filler size \(\asymp X^{1/3}/q\) here, with the same harmless
\(M\)-factor as before; Chernoff is uniform. The thinned
row stock has at most
\(X^{o(1)}[1+\lambda(X/q)^{1/3}]\) entries in any one class,
which is \(o\) of that filler expectation in the indicated
range. Neither these extra marginals nor local upper envelopes
supply the missing actual smoothness.

[Exact finite branch replay](https://github.com/Su-long-ai/math/actions/runs/49628775924/job/152843773197) passed 24 unit rows, energy 407,208 and 2,774 compatible full-period residue atoms, preserving the weighted short and long nonzero checks at both chosen primes. This regression tests the finite row algebra, not its limiting probability estimates.
