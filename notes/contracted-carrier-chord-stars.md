# Contracted heavy carriers and genuine shared-root cubic stars

Let \(B\subset[X,2X]\cap\mathbb Z\), \(|B|=N\), \(X\le M\).
For a nonempty set of scores \(S\), put \(m=|S|\),
\[
 r(t)=\#\{(x_1,x_2,x_3,x_4)\in B^4:\ \sum x_i^3=t\},\quad
 I=\sum_{t\in S}r(t),\quad \mathcal B=I/N^3 .
\]
Thus \(\mathcal B\) is the average number of fourth roots over the
\(N^3\) actual ordered triples. For a dyadic slice
\(R\le r(t)\le 2R\), \(I\asymp Rm\). The number of ordered triple
representatives of a fixed score is \(O_\eta(M^\eta N)\): fix the
first root, and use \(a^3+b^3=(a+b)(a^2-ab+b^2)\) for the remaining
two positive cubes. For \(v\ne0\), the number of actual ordered
endpoints with \(x^3-y^3=v\) is \(O_\eta(M^\eta)\) by the analogous
nonzero difference factorization. Constants in \(M^\eta\) may
be rescaled to accommodate finitely many such divisor bounds.

## 1. Order-preserving condensing: quantitative comparison

Amirkhanyan–Bush–Croot, [Order-preserving Freiman
isomorphisms](https://arxiv.org/pdf/1409.8535), Theorem 1, starts
with small doubling \(|S+S|\le K|S|\). It retains a subset of relative
size \(c_1(K)\) and maps it by an order-preserving Freiman
2-isomorphism into an integer interval of length \(O(c_2(K)|S'|)\).
The authors say their constants depend exponentially on \(K\)
and do **not** specify an exact exponent for the theorem. For the
GAP input, their Lemmas 3 and 8 and the proof on PDF pp. 5–7
give an explicit factor \((Ck)^{O(k)}\) for rank \(k\), with an
\(O(1)^{-k}\) retention loss when subdividing an ordinary proper
GAP into boxes needing a proper fourfold enlargement. The Green–Ruzsa
[Theorem 1.1](https://arxiv.org/pdf/math/0505198) gives a proper GAP
of rank \(O(K^4\log(K+2))\) and volume at most
\(\exp(O(K^4\log^2(K+2)))|S|\). Combining these particular ingredients
thus gives, for example, retention at least
\(\exp(-O(K^4\log(K+2)))\) and a model interval length at most
\(\exp(O(K^4\log^2(K+2)))|S'|\); these are usable bounds for fixed
\(K\), not polynomial losses for \(K=N^{o(1)}\).
In particular \(K=\exp(\sqrt{\log N})\) is already a subpower
doubling constant for which these displayed guarantees are vacuous
at power precision. This is a limitation of the input, not a claim
that polynomial order-preserving condensing is impossible.

Even a perfect interval model does not transfer the metric estimates
used below. For \(d>8W\), the full box
\([0,W-1]+d[0,L-1]\) maps to \([0,LW-1]\) by
\(j+di\mapsto j+Wi\) as an order isomorphism, but this particular
map need not preserve sums (carry). Instead \(j+di\mapsto j+4Wi\)
is a Freiman 2-isomorphism and also preserves the order of the
actual differences: the absolute \(j\)-coefficient arising in
a comparison of two differences is at most \(2(W-1)\).
The short image difference \(4W\) then represents the true
physical difference \(d\), which is arbitrary. Ordinary
order preservation of \(S\) by itself need not even preserve
the order of \(S-S\); the coordinate construction here does
preserve it but gives no \(d\)-to-\(W\) metric comparison.
A true chord label travels through the induced difference map
as a label, not as a difference of two compressed cubes.
In fact **any** order-preserving Freiman 2-isomorphism of this
whole box into an interval of length \(O(LW)\), with \(L,W\ge2\),
has this defect: \(2\times2\) parallelogram identities and the
three-term progression identities along each axis force its
form \(c+Aj+Bi\). The bound on image span then gives \(B=O(W)\).
For a small example showing the difference-order caveat itself,
the map \((0,1,4)\mapsto(0,3,4)\) is an order-preserving
Freiman 2-isomorphism (both sets are Sidon), but reverses the
ordering of the two adjacent differences.

## 2. Arbitrary partition, contracted difference boxes

Write \(D=\{x^3-y^3:x,y\in B,\ x\ne y\}\). For **any** partition
\(S=\bigsqcup_{\nu=1}^J S_\nu\), assuming \(I\ge2N^3J\), one has
\[
 \sum_{v\in D}\sum_{\nu=1}^J r_{S_\nu-S_\nu}(v)
     \gg_\eta M^{-\eta}\frac{I^2}{N^4J},
 \qquad
 \left|D\cap\bigcup_{\nu=1}^J(S_\nu-S_\nu)\right|
     \gg_\eta M^{-\eta}\frac{I^2}{N^4Jm}.                 \tag{1}
\]
Indeed let \(b_{\mathbf u,\nu}\) be the number of fourth roots
at actual ordered triple \(\mathbf u\) with score in \(S_\nu\).
Then \(\sum b_{\mathbf u,\nu}=I\) and Cauchy gives
\(\sum b_{\mathbf u,\nu}(b_{\mathbf u,\nu}-1)\ge
I^2/(2N^3J)\). Each term counts an ordered pair of distinct fourth
roots. For one ordered pair of distinct levels in the same group,
the nonzero difference has \(O(M^\eta)\) fourth-root lifts; the
first level and one such root then fix the triple score, at cost
\(O(M^\eta N)\). A fixed score difference has at most \(m\)
ordered level pairs over the disjoint groups. This proves (1),
for both signs, using actual differences throughout.

In particular suppose \(S\subset u+\sum_{j=1}^k
d_j[0,L_j-1]\); choose a coordinate presentation deterministically
even if the carrier is not proper. Split each coordinate range
into \(J_j\le L_j\) consecutive blocks of sizes at most
\(\ell_j=\lceil L_j/J_j\rceil\), where
\(J=\prod_j J_j\le \mathcal B/2\).
Then the **one fixed contracted difference box**
\(\sum_j d_j[-\ell_j+1,\ell_j-1]\) contains at least the distinct
chord count in (1). This holds for every such choice of \(J_j\).

The higher-star version keeps actual roots. For fixed \(k\ge2\)
and \(\mathcal B/J\ge2k\), let \(\mathcal R_k\) consist of the
ordered distinct-root patterns \((x_1,\dots,x_k)\in B^k\)
for which some common actual triple places all \(k\) levels
in one partition group. Then
\[
 |\mathcal R_k|\gg_{k,\eta} M^{-\eta}
   \frac{ I^k}{N^{3k-2}J^{k-1}m}.                         \tag{2}
\]
Sum the falling factorials \((b_{\mathbf u,\nu})_k\):
entries below \(k\) carry at most \((k-1)N^3J\le I/2\);
for the others \((b)_k\gg_k b^k\), so convexity gives
the numerator divided by \((N^3J)^{k-1}\).
For one ordered root pattern there are at most \(m\) choices of the
first level; it determines both group and triple score and then
\(O(M^\eta N)\) possible actual triples. This gives (2).

## 3. A quadratic-spacing width test for one long axis

Suppose \(S\subset u+d[0,L-1]+E\), where \(d>0\) is an integer
and \(E\) is any set of integer transverse offsets contained in
an interval of length \(Y\ge0\). This allows general small-physical
transverse packets of any presentation rank. For \(1\le J\le L\),
split just the \(d\)-axis into \(J\) blocks of length at most
\(\ell=\lceil L/J\rceil\). Within a group, any positive difference
has the form \(di+\rho\) with \(|i|\le\ell-1\), \(|\rho|\le Y\).

Any true nonzero positive chord in this union has positive ordinary
length \(h\le H=(d\ell+Y)/(3X^2)\) by the strict monotonicity of
the cube on the common positive block. At each fixed \(h\ge1\),
the values
\[
 (y+h)^3-y^3=3hy^2+3h^2y+h^3,\qquad X\le y<y+h\le2X,
\]
have successive spacing at least \(6Xh\) for integer \(y\).
Consequently the absolute number of compatible nonzero chord
values is at most
\[
  C\ell\left(H+(Y/X)\log(2+H)\right).                    \tag{3}
\]
Indeed each long index gives a window of diameter \(2Y\), contributing
\(O(1+Y/(Xh))\) at each \(h\); negative marks double the bound.
For \(H<1\) no chords exist. Equations (1) and (3) apply
with no metric inference from a compressed model.

For a near-filled balanced two-axis box \(E=e[0,W-1]\),
take \(m\asymp LW\) and use \(J\asymp\mathcal B\) as long as
\(\mathcal B\ll L\), with its constant small enough to apply
(1). Then one obtains
\[
 H+(|e|W/X)\log(2+H)
    \gg_\eta M^{-\eta}(R/N^2)^2 W.                      \tag{4}
\]
With \(R=N^{2+o(1)}\), polynomial height \(M=N^{O(1)}\),
and \(|e|\le XN^{-\rho}\) for fixed \(\rho>0\), this forces
\(H\ge W N^{-o(1)}\), hence
\(dL\ge X^2W\mathcal B\,N^{-o(1)}\).
The subpower notation means any sufficiently small fixed
loss can be forced from hypotheses with correspondingly
small losses and by taking the divisor exponent small.
At \(R=N^{1+\delta}\), the coefficient \((R/N^2)^2\) is a
genuine power loss and (4) can become vacuous.

## 4. Three-point shared-star arithmetic, not a pair counting bound

Keep the same setup \(S\subset u+d[0,L-1]+E\).
Given a partition of the \(d\)-axis into \(J\) blocks as above, set
\(H=(d\ell+Y)/(3X^2)\) and assume
\[
 Y<X^2,\qquad d>C_0(XH^3+YH)                             \tag{5}
\]
for a sufficiently large absolute constant \(C_0\).
If a same-group star of one actual triple contains three roots
\(y<y+h_1<y+h_2\), put
\[
 v_j=(y+h_j)^3-y^3=di_j+\rho_j,\quad
 |\rho_j|\le Y,\quad 0<h_1<h_2\le H.
\]
The order is actual root order, equivalent to physical score
order because all roots are positive and the three fixed roots
cancel. There is no inference that the coordinate index itself
is ordered. Direct subtraction gives the exact identity
\[
 d(h_1i_2-h_2i_1)
  =h_1h_2(h_2-h_1)(3y+h_1+h_2)
       +h_2\rho_1-h_1\rho_2.                            \tag{6}
\]
Both \(y,h_j=O(X)\) on the actual block, so (5) makes the right
side strictly smaller than \(d\) in absolute value. The
integer determinant on the left is therefore zero.
As \(v_j\ge3X^2h_j\), \(Y<X^2\), we have
\(i_j/h_j\asymp X^2/d>0\). Write the common ratio in lowest terms
as \(a/b\) with \(a,b\) positive. Then \(b\mid h_1,h_2\),
\(a\ll bX^2/d\), \(b\gg d/X^2\). Equation (6), using
\(h_1+h_2\le2h_2\), implies
\[
 h_1(h_2-h_1)\ll Y/X,\quad
 b\ll\sqrt{Y/X},\quad h_2\ll Y/(Xb).
\]
Indeed \(h_1\) and \(h_2-h_1\) are both positive multiples of \(b\),
so each is at most \(CY/(Xb)\). Substituting into
\(v_1/h_1=3y^2+3yh_1+h_1^2=da/b+\rho_1/h_1\) yields
\[
 |3y^2-da/b|\ll Y/b.                                    \tag{7}
\]
Here \(h_1^2\ll Xh_1\) follows from the actual block, not
from any assumption on the nominal bound \(H\).

Thus a root with two larger roots in its same-group actual star
must be in an explicit, carrier-wide exceptional set \(\mathcal E\)
of integers \(y\in[X,2X]\) satisfying (7) for the stated \(a,b\).
For \(Y<cX\) with sufficiently small absolute \(c>0\),
no such \(b\ge1\) exists. Otherwise the derivative of \(3y^2\)
counts the \(y\)'s at each \(a,b\) by \(O(1+Y/(Xb))\).
Summing integer denominators \(b\ll\sqrt{Y/X}\), each with
at most \(C bX^2/d\) positive numerators, gives
\[
 |\mathcal E|\ll
    \frac{YX}{d}+\frac{Y^{3/2}X^{1/2}}{d}
   \ll \frac{Y^{3/2}X^{1/2}}{d}\qquad (Y\ge cX).        \tag{8}
\]
There is no need to round the numerator bound up: the exact count
is at most its floor. Both implicit constants are absolute.

In any star, **all but its two largest** roots lie in \(\mathcal E\),
not just its smallest root. Apply the preceding argument to each
root with two larger roots in the same star. For one exceptional
root and one level the remaining triple score is fixed, with
\(O_\eta(M^\eta N)\) choices. We conclude
\[
 I\le 2N^3J+C_\eta M^\eta N m|\mathcal E|,\qquad
 |\mathcal E|\ge \mathcal B/J-2.                         \tag{9}
\]
The second inequality follows by taking a largest single
actual star. In particular if \(J\le \mathcal B/4\),
the exceptional set must have both size \(\gg M^{-\eta}R/N\)
on a dyadic slice and size at least \(\mathcal B/J-2\).
A simple sufficient geometry for the second part of (5) is
\[
    Y\le d\ell,\qquad d^2\ell^3\le c_0 X^5,\qquad
    Y\ell\le c_0 X^2                                   \tag{10}
\]
for a sufficiently small absolute constant \(c_0>0\).
This follows by inserting \(H\le 2d\ell/(3X^2)\) into (5).

The no-three-points width \(Y\ll d^2/X^3\) when the determinant
vanishes cannot be replaced by an arbitrarily larger width
pointwise. For example take integers \(X\gg b^2\ge1\),
\(y=X,\ h_1=b,\ h_2=2b,\ d=3X^2b\). The two positive
chords from \(y\) have indices \(1,2\) and errors
\(3Xb^2+b^3,\ 12Xb^2+8b^3\), respectively.
The three scores (with any fixed actual positive cubic triple
added) therefore fit in a three-row packet of width
\(Y\asymp Xb^2\asymp d^2/X^3\), satisfy (5) for \(X/b^2\)
large, and are genuine. This only witnesses the pointwise
scale; their base already belongs to the exceptional set.

## 5. Two critical examples and remaining scope

Assume \(X\asymp N^2\), \(M=N^{O(1)}\), \(0<\delta<1\),
\(R^2m=N^{5+\delta+o(1)}\), and a balanced near-filled packet
with \(m,LW\) the same power and \(L,W=m^{1/2+o(1)}\).
Each strict exponent inequality below allows fixed slack absorbing
subpower factors and divisor estimates.

* **Near-saturated \(R=N^{2+o(1)}\), thin transverse pitch.**
  For \(|e|\le X N^{-\rho}\), \(E=e[0,W-1]\), (4) first
  gives \(d\ge N^{4+\delta-o(1)}\).
  Then \(Y=|e|(W-1)\le N^{2.5+0.5\delta-\rho+o(1)}\),
  \(J\asymp\mathcal B=N^{\delta+o(1)}\),
  \(\ell=N^{(1-\delta)/2+o(1)}\). If
  \(d\le N^{17/4+3\delta/4-\tau}\), for fixed \(\tau>0\),
  all of (10) and \(Y<X^2\) hold. Equation (8) would give
  \(|\mathcal E|\le N^{3/4-\delta/4-3\rho/2+o(1)}\)
  (or the set is empty); equation (9) requires
  \(N^{1-o(1)}\) exceptional roots. Thus the carrier
  cannot occur in this range. Equivalently the physical
  long-axis span must reach \(N^{19/4+5\delta/4-o(1)}\).
* **Low representative height \(R=N^{1+\delta+o(1)}\).**
  Here \(m=N^{3-\delta+o(1)}\) and
  \(\mathcal B=N^{1+o(1)}\). For the narrower transverse
  \(|e|\le N^{1/2}\), \(Y\le N^{2-\delta/2+o(1)}=o(X)\),
  so there are **no** exceptional roots under (5).
  Set \(J\asymp\mathcal B\) with small constant, again
  \(\ell=N^{(1-\delta)/2+o(1)}\).
  Before the determinant is used, fixing one actual triple
  and the ordinary cube gaps gives
  \(I\le N^3(1+(dL+Y)/(3X^2))\), whence
  \(d\ge N^{7/2+\delta/2-o(1)}\) and \(Y\le d\ell\).
  The other inequalities in (10) hold whenever
  \(d\le N^{17/4+3\delta/4-\tau}\).
  Equation (9) is now impossible. Hence in this low \(R\)
  example the physical span must reach
  \(N^{23/4+\delta/4-o(1)}\). The method really does
  cut a subcase at \(R=N^{1+\delta+o(1)}\), without
  deriving near-saturation; the available transverse-pitch
  range changes substantially.

Neither source of inverse information forces a carrier of this
physical shape, transverse width, or near-full density for a
generic marked heavy slice. Higher-star counts alone also do
not make a fixed-root cube concentration dense in a cubic-scale
volume: at near-saturation and target excess \(\delta\),
the guaranteed degree \(\mathcal B/J\) is
\(N^{\delta+o(1)}/J\), whereas a contracted full box can have
\(N^{1+\delta+o(1)}/J\) positions. Their ratio to the square of
the guaranteed degree is \(N^{1-\delta+o(1)}J\). This records
why a previously available near-full rank-two cube-intersection
cut cannot simply be invoked on that count. All bounds here
are conditional marked-carrier restrictions, not a proof of the
unrestricted eighth moment.

