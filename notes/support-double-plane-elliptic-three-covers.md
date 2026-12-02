# Double plane elliptic three-covers: an actual pure-cube exclusion

This is an exclusion on the actual triangular shared-hub source, **not** an
extraction of elliptic charts and not a bound for arbitrary degree-three
projections. It uses the [three-face transfer](support-triangular-strip-and-physical-gap-primitivity.md)
and [same-sign pure-cube paired-divisor cut](support-positive-recut-kummer.md).
No top row is required to belong to a forecast chart.

## Setting and conclusion

Use polynomial-height positive integral cube magnitudes \(X=h x+j\),
\((h,j)=1\), on the affine pure-cube record. Original roots and progression
spans are in the \(x\) variable. The normalization may be reflected or the
signed pair roles reversed. The moving common-root column has one fixed
endpoint and one free signed physical coordinate \(z\). The two other moving
chords have signed physical coordinates \(L_1,L_2\) and \(L_3,L_4\), respectively.
Their scores satisfy
\[
   L_1^3+L_2^3=v_1=z^3+k_1,\qquad
   L_3^3+L_4^3=v_2=z^3+k_2 .
\]
The offsets are nonzero, and \(k_1-k_2=v_1-v_2\ne0\). These are the exact
scores; each \(L_i\) denotes a signed integral cube magnitude, not a virtual
lift. The four moving endpoints are private (hence nonconstant on a chart
of more than one retained row). All five moving physical magnitudes are
distinct. We use the same record and actual transfer weights as the
triangular-strip note: \(T\ge n^{5+\delta}\), the dyadic \(U\ge
n^{1+\delta-o(1)}\), path supply \(\gg UT n^{-o(1)}\), and at most \(2U\)
lifts of any genuine third face.

**The exclusion.** At a power-negligible cost in this path supplier, there
are no rows on any geometrically integral common chart \(C\) whose
four endpoint functions are nonconstant, whose function field has degree
three over \(\mathbb Q(z)\), and whose two plane
images \((z,L_1,L_2)\) and \((z,L_3,L_4)\) are smooth plane cubics.
There is no cost for the number of possible charts: the deletions below
recognize exact score power classes using original faces, not curve lists.
One may state the chart assumption over \(\mathbb Q\); for bounded
degree, an otherwise non-\(\mathbb Q\)-defined geometrically irreducible
chart with more than the fixed degree-square Bézout threshold of actual
points descends, by comparison with a distinct Galois conjugate.

## 1. A common ternary coordinate basis

The projection degree in \(z\) on either plane image must divide three.
It is not one, since a smooth plane cubic has genus one. Therefore both
projections have degree three and the common normalization maps
birationally, hence isomorphically, to each smooth plane cubic. In each
image the pole divisor of \(z\) is exactly the degree-three infinity
divisor: a common zero of the \(z\) numerator and \(W\) would lower the
map degree. Thus both line bundles are \( \mathcal O((z)_\infty)\).
Riemann--Roch gives their common three-dimensional rational space with a
basis \(1,z,t\). Write the four endpoint coordinates as rational linear
forms \(L_i\) in the homogeneous coordinates \(Z,T,W\), with \(z=Z/W\).
The two homogeneous equations define the same embedded smooth plane
cubic and are proportional:
\[
 L_1^3+L_2^3-Z^3-k_1 W^3
 =c\,(L_3^3+L_4^3-Z^3-k_2 W^3),\qquad c\in\mathbb Q^\times.
 \tag{1}
\]

The following elementary interpolation fact distinguishes six cubes
from seven. A nonzero all-coefficient relation among the cubes of
at most six distinct projective ternary linear forms has at least
five terms, and their dual points are all collinear. Indeed, with
at most four points, isolate a point by a product of three lines.
With five or six points and no five collinear, fix a point \(P\):
partition the at most five other points by their rays from \(P\).
The largest group has size at most three. For five other points
select two disjoint pairs in different groups, then use each pair
line and a line through the singleton; use fewer pairs if there
are fewer points. No chosen line contains \(P\). The product isolates
\(P\). When five other points are collinear one can isolate an
outsider using that line. Evaluation here is dual to cubing in
characteristic zero.

Combine proportional forms in (1). If a proportional group cancels
completely, it consumes at least two of the at most six original terms,
leaving at most four survivors, which also must cancel. Thus either
all terms cancel by groups or all form directions belong to a single
pencil. If \(c\ne1\) and \(ck_2\ne k_1\), the latter pencil contains
both \(Z,W\), impossible for a smooth cubic parametrized in the
independent basis \(Z,T,W\). Full cancellation would require a constant
physical endpoint to cancel the \(W^3\) term. There are two surviving
possibilities:
* \(c=1\): the endpoint forms and \(W\) are in a common pencil.
  All four endpoints are affine functions of one common variable.
* \(ck_2=k_1\) and \(c\ne1\): the endpoint forms and \(Z\) are in a
  common pencil. All four endpoints are homogeneous linear forms in
  \(Z\) and one other form, with no \(W\) after a change of basis.

The statement in each five-term case also follows if all groups cancel:
there are at most two groups and one is the indicated \(W\) or \(Z\).

## 2. The affine-pencil case: cubefree support, then the true eighth count

Put \(a=k_1-k_2\ne0\). The four moving signed terms
\((L_1,L_2,-L_3,-L_4)\) lie on a rational affine line
\(\sum_{i=1}^4 U_i^3=a\). Fix **any** prime \(p\ne3\) for which
\(e=v_p(a)\not\equiv0\pmod3\). The following local argument uses no
native-prime assumption or assertion that every line on a cone
contains its vertex.

An affine \(p\)-integral point \(b\) exists (use a true row), and take a
primitive \(p\)-integral direction \(u\). The exact coefficient
identities are
\[
 \sum u_i^3=\sum u_i^2 b_i=\sum u_i b_i^2=0,\qquad
 \sum b_i^3=a.
\]
While \(p\mid a\) and \(\bar b\) is proportional to \(\bar u\),
translate \(b\) along \(u\) to be divisible by \(p\), then replace it
by \(b/p\). The same three identities hold and the score is divided
by \(p^3\). At this step every original integral point can still
be written \(u s+p^j b'\) with \(s\in\mathbb Z_p\), where \(j\) is
the number of such steps. Since \(e\not\equiv0\pmod3\), the process
must stop while the reduced score is zero modulo \(p\), at an
independent reduced pair \(u,b'\).

On that reduced line the four binary linear forms have cubes
summing identically to zero. Cubes of at most four distinct
binary directions are independent in characteristic different from
3 (Vandermonde, including the infinity direction), and a line has
at least two independent directions. Thus the four forms partition
into exactly two pairs whose cubes cancel identically. The same
two signed pair-score divisibilities modulo \(p\) hold at **every**
original integral point \(u s+p^j b'\), even if the rescaled
affine points themselves are not the original true roots.

There are just three partitions of the four actual terms into two
pairs. In two partitions both are genuine opposite-sign scores, and
in the other partition both are genuine same-sign sums up to sign.
On the true third face the original paired-score cuts give a common
gcd at most \(n^\theta\) for each partition, for any sufficiently small
fixed \(\theta>0\). For primes outside the fixed coefficient support
\(3h\), the cube-score units and primitive original score units
have the same valuations on opposite-sign scores: the scaling
between them is \(h\,\gcd(h^2,3)\). The same-sign cut is already in the
positive integral cube units. Consequently the product of all \(p\)
outside \(3h\) with \(v_p(a)\not\equiv0\bmod3\) is at most \(n^{3\theta}\).
Their exponents in the cubefree representative are at most two.
At \(p\mid3h\) allow every exponent choice; this is a fixed prime
support of polynomial height, giving only \(3^{\omega(3h)}=n^{o(1)}\)
choices. Thus the cubefree class of \(a\), with sign absorbed in
the cube variable, is in a **global** menu of at most
\(n^{6\theta+o(1)}\) classes.

Each class \(d>0\) costs \(n^{5+o(1)}\) unmarked actual eighth
records with this exact subtotal. Choose three actual roots of
the moving block (cost \(n^3\)); their signed sum \(S\) is nonzero
on the positive sector by exponent-three Fermat. The remaining
signed physical cube \(y^3\) and the cube parameter \(m\) satisfy
\(y^3-dm^3=-S\). If \(d=1\) factor the difference of cubes. Otherwise
this is the exact norm in \(\mathbb Q(\sqrt[3]d)\). At fixed
polynomial height it has uniformly \(n^{o(1)}\) solutions: the
nonzero norm gives divisor-many ideals in degree three; generator
ratios are units with logarithms in a box of length \(O(\log n)\)
in the single real logarithmic direction, with uniform positive
spacing by Northcott for degree-three units. This fixes \(a\).
The remaining four actual slots of the eighth face have at most
\(n^{2+o(1)}\) completions at the fixed score: choose one opposite
pair freely, solve the remaining genuine nonzero score by divisors.
A zero residual would be a repeated pure-cube magnitude, already
excluded, or can be counted in \(n^{1+o(1)}\).
Thus the whole regime costs \(n^{5+6\theta+o(1)}\) unmarked faces,
paid after the original third-face transfer when \(6\theta<\delta\).

## 3. The homogeneous-pencil case: a squareclass, not a cubeclass

Here the exact binary form identity is
\[
 k_2(L_1^3+L_2^3-Z^3)=k_1(L_3^3+L_4^3-Z^3).
 \tag{2}
\]
Fix a true row of this chart. Let \(D\) be the nonzero absolute product
of \(6\), its four physical magnitudes, \(v_1,v_2\), and \(v_1-v_2\).
This is prescribed **only from the opposite true eight-root face**:
no omitted hub coordinate, chart coefficient, or parameter is needed.

We show \(v_p(k_i)\) is even whenever \(p\nmid D\). Consider
\(p\mid k_1\); then \(k_2\) is a unit. The true \(z\) is a unit since
\(z^3\equiv v_1\pmod p\). In the rational two-plane of physical
vectors \((Z,L_1,\dots,L_4)\), intersect with \(\mathbb Z_p^5\)
to give a saturated rank-two lattice. Use a basis consisting of the
true row divided by its \(z\) coordinate and a primitive kernel
generator of \(Z\). In this basis \(L_i=a_i Z+b_i t\), with all
\(a_i\) units, all \(b_i\) integral, and \(\min_i v_p(b_i)=0\).
There is no good reduction hypothesis on the chart coefficients.

Reducing (2) modulo \(p\) gives
\((a_1Z+b_1t)^3+(a_2Z+b_2t)^3=Z^3\). By binary cubic
interpolation, all three directions are proportional: hence
\(b_1,b_2\equiv0\) and \(a_1^3+a_2^3=1\) modulo \(p\).
Put \(\nu=\min(v_p(b_1),v_p(b_2))\ge1\) and \(e=v_p(k_1)>0\).
Then:
* If \(e>2\nu\), divide the \(Z^2t\) and \(Zt^2\) equations by
  \(p^\nu\) and \(p^{2\nu}\). For \(\beta_i=b_i/p^\nu\) they give
  \(a_1^2\beta_1+a_2^2\beta_2=a_1\beta_1^2+a_2\beta_2^2=0\)
  modulo \(p\). At least one \(\beta_i\) is a unit, so both are,
  and eliminating their ratio gives \(a_1^3+a_2^3=0\), a
  contradiction.
* If \(e<2\nu\), the \(t^3,Zt^2\) equations give
  \(b_3^3+b_4^3=a_3b_3^2+a_4b_4^2=0\) modulo \(p\).
  At least one \(b_i\) is a unit, so both are, and eliminating
  their ratio gives \(a_3^3+a_4^3=0\), contradicting the
  unit \(v_2/z^3\). This also covers \(\nu=\infty\).

Hence \(e=2\nu\), and the same argument applies at \(k_2\).
Each signed squarefree representative \(d_i\) of \(k_i\) has
prime support in \(D\), yielding \(n^{o(1)}\) choices per face.
Since \(k_1-k_2=v_1-v_2\ne0\),
\[
    d_1 m_1^2-d_2 m_2^2=v_1-v_2
\]
has uniformly \(n^{o(1)}\) polynomial-height solutions. For square
\(d_1d_2\) factor; otherwise multiply by \(d_1\) and apply the
nonzero quadratic norm/divisor-and-unit argument of the
[original triangle](support-triangular-strip-and-physical-gap-primitivity.md).
This also works for signed \(d_i\). Each solution fixes the omitted
\(z\) by \(z^3=v_1-k_1\). Choose the remaining endpoint of its true
chord in \(n\) ways. The actual vertical shift is already determined
by the opposite face, so this fixes the missing top score, with
divisor-many completions. Thus these paths, globally, number
\(Tn^{1+o(1)}\ll UT n^{-c_0}\) for some \(c_0>0\).
Nonzero levels attach the allowed divisor labels at subpower cost.
This use of a single fixed face simultaneously controls both unknown
offsets; it is not a claim that squareclass alone is thin for one
ternary score.

## 4. Non-pure extension for nonunit proportionality

In the same setup take \(f(x)=x^3+\kappa x\), \(\kappa\ne0\) integral
in the depressed cube-scale. Compare the same two equations using
\(f(L)\) homogenized as \(L^3+\kappa L W^2\). With \(c\ne1\), put
\(\lambda=(1,1,-c,-c,c-1)\) and include \(Z\) as the fifth form.
Write the five forms \(u_i(Z,T)+b_i W\), with \(b_Z=0\); all
four physical endpoints vary. The \(W^0,W^1,W^2\) identities are
\[
 \sum\lambda_i u_i^3=\sum\lambda_i b_i u_i^2
          =\sum\lambda_i (3b_i^2+\kappa)u_i=0 .
\]
If all five binary directions are distinct, the kernel of the
second condition on \((b_i)\) has dimension two, spanned by
\((u_i(v))_i\) for translations \(v\) of the two variables (differentiate
the first identity). Since \(b_Z=0\), a translation of \(T\) alone
makes all forms homogeneous. Then \(ck_2=k_1\), and the last identity
adds the exact **linear** analogue of (2).
For \(p\mid k_1\), \(p\nmid D\) as above, the true row then satisfies
\(L_1+L_2=z\) and \(L_1^3+L_2^3=z^3\pmod p\). The product
\(3L_1 L_2 z\) would vanish, impossible since \(v_1=f(z)+k_1\)
and all factors are units. Thus all prime factors of \(k_1\) are
supported on \(D\). Polynomial-height integers on a prescribed
prime support of polynomial height form a subpower menu:
for fixed \(s>0\) the Rankin bound uses
\(\prod_{p\mid D}(1-p^{-s})^{-1}=n^{o(1)}\); split at
\(\sqrt{\log n}\) to verify this uniformly, and choose \(s\)
arbitrarily small. Then \(f(z)=v_1-k_1\) fixes at most three roots
per candidate and the same completion prices these paths.

If directions repeat, the first identity forces cancellation within
each of at most four distinct directions. There must be exactly two
groups, of sizes 2 and 3, in the \(Z\) direction and in one independent
direction. The other two identities split per group. If the \(Z\)
group has size two, its physical endpoint has intercept zero and
slope \(r\) satisfying \(r^3=r\) by the cubic and linear conditions;
this repeats the physical magnitude \(z\). If the other group has
size two, it uses one endpoint from each target (both images must
span independent \(T\)). Its forms are proportional by a ratio
\(r\) satisfying \(c=r^3\) and \(r^3=r\) from the three conditions;
this too repeats a physical magnitude across targets. These
rows are excluded in an actual root-disjoint face.

This treats \(c\ne1\) in the non-pure case. At \(c=1\) the same
binary identities either force such a repeated magnitude or put
the four signed endpoints on a rational affine line in a non-pure
constant-score surface. The pure cubefree argument in §2 does **not**
apply to such a surface at general primes; this non-pure affine
configuration remains open here.



### Two paid non-pure affine subcases

Keep the moving signed quartet as
\((U_1,U_2,U_3,U_4)=(L_1,L_2,-L_3,-L_4)\),
and write its nonzero exact level as \(a=\sum f(U_i)\).
If \(U_i(t)=u_i t+b_i\) on its rational affine line, each
coordinate varies in the actual private chart.

**Zero ordinary directional sum.** If \(\sum u_i=0\), then
\(\sum u_i^3=0\) from the cubic coefficient. The identity
for the sum of four cubes with zero sum factors as three
linear terms, so there is a pairing with opposite slopes
in each pair. For a fixed such pairing write its two
constant signed physical sums as \(s_1,s_2\), and its
physical differences as \(D_i(t)=A_i t+B_i\) with \(A_i\ne0\).
Everything takes place in the same signed integral depressed
coordinates, including the possibly same-sign/same-sign
pairing. The exact identity is
\[
  4a=s_1(s_1^2+3D_1^2+4\kappa)
        +s_2(s_2^2+3D_2^2+4\kappa).
\]
The coefficient of \(t^2\) shows neither \(s_i\) vanishes:
one zero forces the other zero and \(a=0\). Comparing the
coefficients of \(t^2,t\) gives
\(s_1A_1^2+s_2A_2^2=s_1A_1B_1+s_2A_2B_2=0\), so
\(D_2=(A_2/A_1)D_1\). In particular the apparently
nonhomogeneous binary norm vanishes identically. Thus
\[
  4a=(s_1+s_2)(s_1^2-s_1s_2+s_2^2+4\kappa).
\]
For fixed \(a\ne0\), the nonzero \(s_1+s_2\) is a signed
divisor of \(4a\), then \(s_1\) satisfies a nonconstant
quadratic. Hence there are only \(n^{o(1)}\) possible pairs
of sums. One actual endpoint determines its mate by its
sum, and the other pair has known sum and squared
difference, up to sign. Choose the exact level from the
four **top** roots and one moving endpoint freely. This
costs \(n^{5+o(1)}\) true third faces, uniformly in the
line and in the actual sign orientation. No top point
on the line is assumed.

**A true top point on the same line.** This different
subcase does not require the zero directional sum. At an
actual signed quartet \(B=(B_i)\) on the level, any line
through it has projective direction \(d\) satisfying
\[
 \sum (3B_i^2+\kappa)d_i=0,\qquad
 \sum B_i d_i^2=0,\qquad \sum d_i^3=0 .
\]
Outside the zero set of a single bounded-degree nonzero
polynomial in \(B\) (coefficients may depend on \(\kappa\)),
the first equation is a plane, the second restricts to
a nonsingular conic and the third does not contain the
conic. Here is a uniform nonvanishing certificate. Eliminate
\(d_4\) using \(3B_4^2+\kappa\), and clear denominators.
Include that denominator, the conic determinant, the leading
\(d_1^2\) coefficient, and the numerator of the
\(d_1d_2^2\) coefficient of the cubic remainder on division by
the conic. On the test \(B=s(1,2,3,4)\), for each fixed
\(\kappa\), the scaled coefficients tend as \(s\to\infty\)
to the pure sample with
\(d_4=-(d_1+4d_2+9d_3)/16\). The conic is then positive
definite, and the cited remainder coefficient is
\(-4599/2080\), nonzero. Thus the product defining
the polynomial tag is not identically zero for any fixed
\(\kappa\), including drifting coefficients. The exceptional
tag has \(O(n^3)\) possible actual first quartets by the grid
zero bound and \(n^{2+o(1)}\) second quartets by the fixed
nonzero score. Else Bézout gives at most six geometric
directions through the top quartet, and choosing one
varying actual root on the line costs \(n\), with the
others determined. The union has \(n^{5+o(1)}\) genuine
faces, transferable as before. This subcase must not be
imposed on an arbitrary off-top forecast chart.

### A finite off-top non-pure \(c=1\) limit with two private rows

The remaining non-pure branch is not algebraically empty. Set
\(f(X)=X^3+50505X\), and use the four signed affine forms
\[
 (15t+4,\;-2t-225,\;16t,\;-9t).
\]
Their two cubic scores are respectively \(U(t)-22552166,U(t)\),
where \(U(t)=3367t^3+353535t\). At \((t,z)=(25,493)\) and
\((29,530)\) the offsets are the same,
\(k_1=-105826538,k_2=-83274372\). The corresponding
\(f(z)+k_i\) are irreducible modulo \(11,17\), respectively.
The plane cubic \(f(z)+k_2=U(t)\) is smooth and its \(z\)
projection has degree three. Both target projections give
exactly this smooth plane cubic by independent linear
coordinates, with \(c=1\).

There is a finite genuine strip with two moving rows:
\[
\begin{array}{c|ccc}
 \text{top} &(507,408)&(495,512)&(482,470)\\
 t=25 &(493,234)&(379,275)&(400,225)\\
 t=29 &(530,234)&(439,283)&(464,261).
\end{array}
\]
The rows share exactly the endpoint \(234\) in the anchor
column. All 17 distinct physical magnitudes lie in \([225,530]\).
The top target quartet is **not** on the moving affine line
(the first top target pair already fails its line relation).
The moving signed quartet's directional ordinary sum is \(6\),
so neither preceding affine exclusion applies directly.

The three native horizontal levels are
\(81195464,58643298,-22552166\), marked by \(263,599,197\).
The vertical shifts are \(-52684522,-83607050\), marked by
\(1097,1051\) respectively. Each prime divides its own
shift exactly once, and none divides any other listed shift.
All 17 true roots, their \(f\)-values, and their derivative
values are individually distinct modulo each of the five
primes. All six actual top-to-moving eight-root faces pass the
opposite pairwise ordinary, square, and cubic subtotal
non-equalities. No same-side triple subtotal is a single integer
\(f\)-value, by monotonicity and exact checking through twice the
maximum root. Their whole ordinary defects are
\((-39,3,42,-24,-6,18)\).
The maximum gcd across disjoint opposite signed score pairs
is \(74074\). This is **two finite moving rows**, not a
primitive power-sized fan. It does not refute an extremal
exclusion via a new argument. It does rule out a claim that
irreducibility, the smooth double-plane three-cover
condition, and marked transversality, even in a genuinely
shared-hub off-top arrangement, exclude non-pure \(c=1\).

[Exact regression](../experiments/check_support_double_plane_three_covers.py)
checks the binary local valuation rules, a nonalias genuine smooth
plane example for §3, and the translation kernel criterion. It
does not establish chart extraction or any asymptotic supply.
