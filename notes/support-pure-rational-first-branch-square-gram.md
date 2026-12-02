# A pure rational first-branch cut on the original eight true roots

**An original-scale power deletion of a true edge-attached sector.**
For a putative pure-cubic power counterexample \(T\ge n^{5+\delta}\),
\(M=n^{O(1)}\), a true edge with a rational finite nonzero
cube-source branch, or a rational branch of its own quadratic
score quotient, cannot carry a substantial part of the original
eighth count. The proof is on the actual original eight slots.
It uses auxiliary quadratic-character tests, not any replacement
for an original marked prime or reciprocal row pad. The
[true front/back reslicing](support-actual-rectangle-small-prime-signatures.md)
is the same one used in the earlier score-ratio mixing, but here
the true front-dependent polynomial has degree three or four,
and we pay the exact-square sector directly on the unweighted
original \(T\) before attaching either mark.

Use the genuine pure normalization \(P(X)=X^3\) and fixed
actual roots of height \(O(M)\). Retain the four-distinct
nonzero-score edge sector, with the two blocks of an exact
eight-root equality written
\[
 a=P(X)-P(Y),\quad b=P(B)-P(A),\quad
 c=P(C_1)-P(C_2),\quad d=P(V)-P(W),\qquad a-b=c-d=t\ne0.
\]
All signs are stored signs, not inverted into a new row.
The same estimate applies by finite union to either block
and either of its true traversal directions.

## 1. An exact-square criterion in one real back root

Fix a front triple \(U=(X,Y,A)\). It is important to
view \(B\) as the **actual** fourth root, not as a residue
selected independently of the block. Put \(h=Y-X\),
\(H=A-B-Y+X\), and let \(C,D\) denote the corresponding
raw second and third moments relative to \(X\).
A rational finite nonzero *cube* branch \(Z\) of
this switch means a repeated root of
\[
                   D r^3+3 C r^2+3H r-t/Z .
\]
Over \(\mathbb Q\) that repeated root must itself be
rational: two distinct conjugates would both repeat
in a cubic. Therefore \(\Theta=C^2-HD\) is an exact
integer square. The known true moment factorization
becomes the cubic in \(B\)
\[
 \Theta=(A-Y)(A-B)\big[(A-X)(B+Y-2X)-(B-Y)^2\big].
\]
Its monic normalization \(T_U(B)=\Theta/(A-Y)\)
is
\[
 T_U(B)=(B-A)(B^2-S_U B+\Pi_U),\quad
 S_U=A-X+2Y,\quad
 \Pi_U=Y^2-(A-X)(Y-2X).
\]
Discard exact front equalities and the exact front
relations \(A+8Y-9X=0,\ 3A-Y-2X=0\). The quadratic
factor discriminant is
\((A-X)(A+8Y-9X)\) and its test at the root \(B=A\),
up to sign, is \((Y-X)(3A-Y-2X)\).
Thus the retained \(T_U\) is squarefree, and the
discarded fronts use \(O(n^2)\) actual triples
(fix two roots), hence \(O(n^3)\) actual first
four-blocks. Pair them only at their own exact
\(t\), with at most \(n^{2+o(1)}\) opposite blocks
by the nonzero binary score fibre. The raw cost is
\(n^{5+o(1)}\). Similarly \(\Theta=0\) has only
boundedly many \(B\)'s per good front and costs
\(n^{5+o(1)}\) at the same original scale.

One exact monic cubic has **at most six** actual
fronts. Choose \(A\) among its roots and recover
\(S_U,\Pi_U\) by dividing by \(B-A\). At this
choice \(X=A-S_U+2Y\), and
\[
             \Pi_U=-5Y^2+(7S_U-4A)Y-2S_U^2+2AS_U.
\]
There are at most two \(Y\)'s. There is no
density assumption on the front triples.

A second use of the same test is the pure
[quadratic score quotient](support-original-score-quadratic-branch-decoder.md).
Put \(m=A-B,\ K=A+B-X-Y\).
Its rational score-branch condition implies
that
\[
                   (3K^2+(m-h)^2)(3K^2+(m+h)^2)
\]
is a square: up to the square factor \(\alpha^2\)
and the squared denominator, this is exactly
the discriminant of \(I j^2+2Jj-1\), using
\(I+2J=1-\alpha^4\).
Its monic polynomial in \(B\) is this product
divided by \(16\), since the factors divided
by \(4\) are
\[
 (B-X)^2+(A-Y)(B-X)+(A-Y)^2,\qquad
 (B-Y)^2+(A-X)(B-Y)+(A-X)^2 .
\]
The monic quartic is squarefree away from the
zero set of a fixed nonzero discriminant
polynomial in the three front roots.
For example \(X=1,Y=3,A=5\) gives four
different roots over \(\mathbb Q(\omega)\),
where \(\omega\) is a primitive cube root of
unity. Grid zero bound costs \(O(n^2)\)
exceptional exact fronts as above.
Given its unordered roots, assign them
to \(X+\omega(A-Y),X+\omega^2(A-Y)\)
and \(Y+\omega(A-X),Y+\omega^2(A-X)\).
The first pair fixes \(X,A-Y\); one
of the second pair then fixes \(Y\)
because \(1+\omega\ne0\). This recovers
at most \(24\) exact fronts per polynomial.
The two criteria are tested separately
with the same proof.

## 2. Bounded-degree front-polynomial Gram on the original product

Fix the ordered \(C_1,C_2\) and
\(s_0=P(X)-P(Y)+P(A)\).
The true front population \(F\) consists
of the triples \((X,Y,A)\) at this scalar.
The true back population \(G\) consists of
\((B,V,W)\) with \(P(B)-P(V)+P(W)=s_0-c\)
and the relevant nonzero \(d\). The product
is an actual set of original eight solutions
(including some relaxed genericity masks if desired).
Its **nonnegative** total obeys
\[
       \sum_{\rm cells} FG\le T,\qquad
       \sum_{\rm cells} F,\quad\sum_{\rm cells}G\le n^5.
\]
Here the literal two roots and either true
triple determine the cell. Thus with
\(b_0=\delta/6\), cells with either population
below \(n^{\delta-b_0}\) contribute at most
\(O(n^{5+\delta-b_0})\). No product assertion
for a selectively retained signed law is needed.

In a heavy cell use an auxiliary odd prime bank
\(\mathcal L\) at size \(L_0=n^{\delta/2}\)
with \(K_0=|\mathcal L|=L_0 n^{-o(1)}\).
For a test \(\ell\) and a good front, put
\(\tau_\ell(U,B)=\chi_\ell(L_U T_U(B))\),
where \(L_U=A-Y\) in the cubic case and
\(L_U=16\) in the quartic case. Set the
row identically zero at primes where
\(L_U\) vanishes or the monic polynomial
is not squarefree, and at preliminarily
excluded exact fronts. Each exact good
front has only \(O(1)\) such primes
in the test bank by polynomial height
of the fixed leading/discriminant integers.

For two surviving fronts the complete
Gram in \(B\bmod\ell\) is \(O(\sqrt{\ell})\)
unless their monic polynomials agree
modulo \(\ell\), in which case it is
\(O(\ell)\). This is the standard
[Weil quadratic-character estimate](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/)
on the product of the two rows.
Two different squarefree monic polynomials
of the same degree have at least one
geometric root occurring to an odd
power in their product. No complete
sum is taken in an actual sparse root
set; only the Gram uses the whole field.

One exact polynomial has bounded
multiplicity as just proved. Otherwise
one fixed nonzero coefficient difference
attaches only \(O(1)\) large test primes
to its true pair of fronts. For distinct
test primes \(\ell,\ell'\), the fractions
of front pairs agreeing modulo one,
or modulo both, have averages at most
\[
      O(1/F+1/K_0),\qquad
      O(1/F+1/K_0^2),
\]
respectively. This deliberately allows
a true pair to agree at more than one
large prime. It does not treat the
tests as probabilistically independent
for that pair.

Use CRT for \(m=\ell\ell'\): the
row value is \(\tau_\ell\tau_{\ell'}\)
and its complete Gram factors.
The average (over distinct test
pairs) of the normalized front-pair
sum of absolute Grams is at most
\[
 O\!\left(L_0
 + L_0^{3/2}(1/F+1/K_0)
 + L_0^{2}(1/F+1/K_0^2)\right)
 \ll L_0 n^{o(1)} .
\]
Write \(G_m(b)\) for the true
histogram of \(B\bmod m\) in the back.
At any fixed actual \(B\) the nonzero
other exact chord \(d\) gives only
\(M^{o(1)}\) back triples. For unequal
roots the nonzero difference \(B-B'\)
attaches only boundedly many ordered
distinct products of test primes.
Hence
\[
 {\mathbb E}_{\ell\ne\ell'}
              \|G_m\|_2^2/G^2
       \ll M^{o(1)}/G+O(1/K_0^2)
       \ll n^{-\delta+b_0+o(1)} .
\]
Apply Cauchy with this genuine back
histogram and the front sum of rows,
then a second Cauchy in the test-pair
average. It follows that
\[
 {\mathbb E}_{\ell\ne\ell'}
  \big|{\mathbb E}_{\rm product}(\tau_\ell\tau_{\ell'})\big|
    \ll n^{-\delta/4+b_0/2+o(1)} .
\]
Both rooted families and all real
root multiplicities are kept in this
calculation.

## 3. Rare exact squares and the original paid mask

The mean \(\overline\tau=K_0^{-1}\sum_{\ell}\tau_\ell\)
on the true product has second moment at most
\(K_0^{-1}+n^{-\delta/4+b_0/2+o(1)}\),
by expanding and bounding the diagonal by one.
At a retained actual exact **nonzero square**,
all but \(O(1)\) tests equal \(+1\) (the
nonzero fixed-height integer has only
\(O(1)\) divisors in the bank, and the
front's bad primes were already tracked).
Thus \(\overline\tau\ge1/2\) and the
proportion of square records in every
heavy true cell is at most
\(n^{-\delta/4+b_0/2+o(1)}\).
With \(b_0=\delta/6\), both the light
cell threshold and the heavy result
give the raw bound
\[
                       T\,n^{-\delta/6+o(1)}
\]
on this whole square sector. It
includes the separate exact front/zero
cases at their \(n^{5+o(1)}\) cost.

This applies on the original raw
integer equality irrespective of
any later Fourier amplitude, \(p\),
\(q\), dyadic or residue-class selection.
Consequently all the true pure rational
first-cube-branch labels, and separately
the true rational own-quadratic-score
branches, are paid on the same original
four-pad overweight: each true nonzero
\(t\) and switched nonzero \(a-c\)
attach only boundedly many original
large prime labels by their actual
integer divisors. Multiply by the
original upper pads, never a replacement
score histogram, and compare to the
existing positive supplier lower.
If that lower has an explicit power
loss rather than a subpower, the same
comparison needs the corresponding
slack.

## 3a. Independence of the two exact branch fields on each of the same two blocks

This is another use of the same Gram, not a transfer
to arbitrary residue-field splitting. On either
block let \(\Theta\) be its pure cubic-branch class
and \(\Pi=(3K^2+(m-h)^2)(3K^2+(m+h)^2)\) its
quadratic-score-branch class. The respective
nonspecial finite exact branch polynomials
have discriminants in these square classes.
The tests may use \(\Theta,\Pi\), or
the product \(\Theta\Pi\) on the first block.

Indeed \(T_{3,U}T_{4,U}\) is a squarefree
monic degree-seven front polynomial away
from the previous gates, with bounded
coefficient fibres: assign a three-root
subset to \(T_{3,U}\), then use its
six-front bound. For the squarefree
check, its literal root \(A\) is real and
cannot equal a nonreal \(T_{4,U}\) root
on the distinct front. Sharing either
other root with one \(T_4\) factor over
\(\mathbb Q\) would share its conjugate
and make the two monic quadratics equal.
For the \(B-Y\) quadratic, comparing
sums forces \(A=X\), excluded. For
the \(B-X\) quadratic it forces
\(2A+Y=3X\), where the respective
discriminants are \(-15(A-X)^2\)
and \(-27(A-X)^2\), different.
Thus its extra bad-reduction primes
also attach to nonzero bounded-height
coefficient tests.

Multiplying each row by an arbitrary
one-sided sign of its actual front
does not increase the Gram bound.
Multiplying by an arbitrary one-sided
sign of the actual back replaces the
back histogram by a signed one
bounded in absolute value by \(G_m\).
In particular either \(\Theta\), \(\Pi\),
or both, on the **second** block
\((C_1,C_2,V,W)\) is a back test:
\(C_1,C_2\) are public cell data.
Apply the same exact-square theorem
to any product of a nonempty subset
of the four classes on the two blocks,
swapping the blocks if necessary.
On the original positive excess
outside a power-small deletion,
all four classes are independent
in \(\mathbb Q^\times/\mathbb Q^{\times2}\).
For example two moving branch
quadratic fields cannot be exactly
the same, even if both are nontrivial.
Allowed signs with zeros are harmless:
on the exact nonzero-square event
the one-sided integer factors and their
products have polynomial height, and
only \(O(1)\) test-prime exceptions.

More generally they are independent
relative to the span of the original
nonzero \(t,u=a-c,p,q\), in the
following precise sense: the records where a nonempty
product of branch classes equals any
product of those four classes modulo
rational squares form a power-small
fraction of the original retained
labelled mass.
In this reslicing
\(t=s_0-P(B)\) is back-only and
\(u=s_0-c-P(A)\) is front-only.
The original \(p\) and \(q\) are
selected from these respective
one-sided nonzero divisors.
Index their bounded large-prime
lists by increasing prime (unused
indices simply have zero tests).
For each fixed pair of indices the
extra factors \(t,u,p,q\) are thus
one-sided tests in the very same
calculation. There are boundedly
many indices at the original
polynomial prime scales, and
the finite collection of square
relations costs the same power
saving. This does not assert that
\(t,u,p,q\) themselves are independent
classes. It also does not assert
independence of their splitting
at the originally attached \(q\).

## 4. Rebuilding permitted native arcs before q

Let \(I=(p,t,R)\) range over the
original bona fide **positive p-only**
native pools, with \(t\ne0\), original
\(p\)-weights \(w_e=1/H_{p,a_e}\),
and \(B_I=\sum_{e\in I}w_e\).
Use their already extracted lower
\[
        \sum_I B_I^2\gg (P^2/n^4)T\,n^{-o(1)}
\]
before the common outside \(n^{-4}\),
with the notation of the
[two-colour supplier](support-weighted-two-colour-trace.md).
An edge-attached raw paid mask is removed
from **every** native pool at this stage.
The lost terms of its positive square
are precisely real pairs with at least
one bad four-block. The actual p label
attaches to the nonzero t, and the
original two p weights are each at most
\(P/n^2\). Thus deletion loses at most
\((P^2/n^4)T n^{-c+o(1)}\) in this
same lower. No repetition of the
earlier *signed* Fourier argument on
an artificially restricted chord set
is needed. The new positive squares
are the sums on the actual cleaned
four-blocks themselves.

To handle additionally a previously paid
**pair-attached** mask, do not factor it
as an edge condition. For each remaining
native pool let \(D_I\) be its bad-pair
mass on the two old p weights, counted
with the original q labels if the raw
bound was q-specific. A globally raw
paid p/q labelled count implies
\(\sum_I D_I\ll(P^2/n^4)T n^{-c+o(1)}\).
For a q-independent pair mask the
subsequent \(q\mid a-c\ne0\) adds
only bounded divisor multiplicity
instead. Thus discard the pools with
\(D_I>n^{-c/2}B_I^2\); this loses
only a power-small part of the positive
p lower. A mask paid **only after**
weighting in q need not give this
unweighted-q native cell statement.

Also discard small native populations:
\(\sum_I |I|\le n^{4+o(1)}\) by actual
height/divisor attachment, so cells
with \(|I|\le n^{1+\delta-\theta}\)
cost at most
\((P^2/n^4)T n^{-\theta+o(1)}\) for
fixed \(\theta>0\).
Select the same canonical high-p
A05 cell in the surviving range,
and use the previous reduction to
one genuine allowed edge per row,
and the previous graph splitting,
provided their original subpower
loss and degree hypotheses hold.
Deleting edges cannot worsen their
upper collision or row cap conditions.
One thereby builds every edge of
every true arc on an edge-attached
cleaned actual native pool, not on
a separately built graph of plausible
roots. This remains a local native
cell; no claim it carries a constant
fraction of all global T is used.

For a fixed pack of p-weight
\(B_*\ge B_I n^{-o(1)}\),
the previous q mean-first
cobinning gives a local lower
\(\gg Q^2B_*^2/n^{4+o(1)}\) with
the original q pads. The remaining
inherited bad-pair mass in this
very cell costs at most
\(O(Q^2D_I/n^4)\), using the two
original q reciprocal floors, so
it is still negligible in that
local lower. The identical-score
diagonal \(a=c\), with all q
possible, is charged separately
by the original \(Q/E\) argument,
not by divisor attachment.
This is how a new arc can belong
to the same authorized true energy
family, without pretending every
pair-dependent deletion
preserves every previously picked
cell. The re-extraction requires
the licensed p-only square lower
and critical canonicalization
budget; it is not a substitute
for those hypotheses.

With this order of operations,
the [collective nonrational-lift
sieve](support-collective-nonrational-branch-alias-sieve.md)
now removes pure first-branch
aliases on the cleaned local crop:
a shared physical branch gives a
shared cube label, and neither
side has an exact rational lift.
Its proof uses no hypothetical
rational-label carrier. The
[uniform delayed pack](support-uniform-delayed-branch-pack.md)
removes delayed aliases as well.
Thus this gives disjoint **full finite
physical half-arc branch palettes**
on the original local q overlaps,
apart from a power-small part, in the
licensed native graph regime. For the
quadratic score subcovers the same
collective argument applies with
the two-score-branch shape decoder;
this does not remove every Kummer
branch of the full degree-six score
map. None of this upper bounds the
branch-disjoint bulk, nor proves
the scalar eighth theorem.

[Exact front-cubic/quartic and original marked square regression](../experiments/check_support_pure_branch_square_gram.js).
