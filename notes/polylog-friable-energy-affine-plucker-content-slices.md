# Translated high-Plücker slices of a genuine balanced rank-three fibre

19 December 2026 UTC. **A local deletion in the strict third factorial
moment, not an estimate for the general rank-three fibre or a proof of
S01.** The new bound is for translated slices at large Plücker height.
It does not assume that a point is primitive inside an affine slice
or that subtracting one anchor preserves smoothness.

## 1. Uniform translated lattice slices

Freeze \(\smash{y\le C(\log N)^{3/2}}\). Let \(L\subset\mathbb Z^2\)
be a full-rank lattice of index \(B\) with two independent vectors of
length \(O(N)\). In any affine coset of \(L\), the number of points
\((x,y_1)\in[1,N]^2\) with both coordinates actually \(y\)-smooth is
\[
          \ll N^{o(1)} (1+N^2/B)^{7/17}.                         \tag{1}
\]
The constants are uniform in the coset and lattice, with the
fixed constants in the height and cutoff conditions understood.

Choose a reduced basis \(e_1,e_2\) of \(L\). Its lengths are
comparable to the two successive minima, both \(O(N)\), and its
angle is bounded away from \(0\) and \(\pi\). For example, lift the
generator of the perpendicular projection to \(\mathbb R e_1\)
with parallel component at most \(\|e_1\|/2\), where \(e_1\) is a
shortest nonzero vector. If the coset meets the physical box, anchor
at any one integer point of that intersection. The two coefficient
ranges of the entire integer intersection then have lengths
\(O(1+N/\|e_i\|)\). Their rectangular product has size
\[
             J\ll (1+N/\|e_1\|)(1+N/\|e_2\|)\ll 1+N^2/B .
\]
The entire coefficient rectangle, not only the retained smooth
points, has physical horizontal and vertical diameters \(O(N)\).
This uses the two short independent vectors of \(L\), not two
independent vectors in the translated slice itself.

Let \(m\) be the positive gcd of the horizontal coordinates of \(L\)
and \(d\) the least positive vertical period. Then \(md=B\) and
\(m\ll N\). If \(d\le N\), count smooth \(x\) in the actual AP
of step \(m\), and for each such \(x\) count smooth \(y_1\) in an
actual AP of step \(d\). The
[one-dimensional progression bound](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
gives \(N^{o(1)}(1+N/m)^{1/3}(1+N/d)^{1/3}\), which is at
most \(N^{o(1)}(1+N^2/B)^{1/3}\).

If \(d>N\), divide each of the two coefficient intervals into a
bounded number of consecutive pieces so that each basis contribution
has vertical diameter less than \(d/3\) on one piece. This is
possible since the original diameters are \(O(N)\); when one
individual step is already at least \(d/3\), that interval has
bounded length and can be split into singletons. On each resulting
rectangle the projection to \(x\) is injective on **the whole
integer rectangle**: different points with the same horizontal
coordinate have vertical distance at least \(d\). Hence the
horizontal coordinates form a proper integer box of size \(O(J)\).
Apply the
[real rank-two smooth box bound](polylog-friable-energy-integer-rank-two-mixed-sum.md)
on that projection, with the ordinary progression bound if a
coefficient interval has size one. The bound counts the horizontal
smooth values truncated to \([1,N]\); extra points of the proper
box outside that interval cause no difficulty. Each value determines
at most one point of the rectangle. This proves (1).

## 2. Actual rank-three balanced fibres and their common content

Let \(H=N^2\) and use only actual strict cross-coprime words
\[
       n_1-n_2=n_3-n_4\ne0,\qquad (n_1n_2,n_3n_4)=1 .
\]
In the balanced chart choose each genuine factor \(a_i\) by the
first prefix reaching \(N\), with a fixed order on prime factors.
Write \(n_i=a_i u_i\), where \(N\le a_i\le yN\) and
\(1\le u_i\le N\); the \(u_i\) are still in the actual frozen stock.
The chart only counts words for which all four factors can be
chosen, so in particular it does not add words with \(n_i<N\).
Keep the exact label vector \(A=(a_1,a_2,a_3,a_4)\) fixed and
write \(c=(a_1,-a_2,-a_3,a_4)\). Let \(\mathcal U_A\) be the set
of genuine ordered cofactor rows at this exact \(A\), and \(R_A\)
its size. Every row is primitive, since a common divisor of
its four entries would divide all four physical roots. Two
different rows \(u,v\in\mathcal U_A\) are linearly independent:
they are positive primitive integer vectors, so proportionality
would make them equal.

Set
\[
   P=\operatorname{span}_{\mathbb Q}(u,v)\cap\mathbb Z^4,\quad
   b=\gcd_{i<j}|u_i v_j-u_j v_i|,\quad
   B=\max_{i<j}|u_i v_j-u_j v_i|/b .
\]
For a pair of coordinates attaining \(B\), the projection of \(P\)
has index \(B\) in \(\mathbb Z^2\) and is injective on its real
plane. Indeed a basis of the saturated \(P\) has primitive wedge,
with absolute determinant \(B\) on the chosen coordinates. The
projected lattice has two independent \(O(N)\) vectors, the
projections of \(u,v\). Consequently (1) bounds the number of
actual cofactor rows \(w\) in **each** affine \(P\)-slice by
\[
                   \ll N^{o(1)}(1+N^2/B)^{7/17}.                 \tag{2}
\]
Indeed the projected coordinates of \(w\) are still actual positive
smooth integers bounded by \(N\), and recover \(w\) inside its
affine plane. Their differences are not assumed smooth.

The lattice \(\Lambda=c^\perp\cap\mathbb Z^4\) is saturated of
rank three. Since \(P\) is also saturated, extend a basis
\(p_1,p_2\) of \(P\) to \(p_1,p_2,w_0\) in \(\Lambda\), and
then to a unimodular basis of \(\mathbb Z^4\). A cofactor
row \(w\) has integer quotient coordinate \(s\) on \(w_0\)
modulo \(P\). If \(g_3\) denotes the gcd of all four
three-by-three minors of the actual three-row matrix, then
\[
                            g_3=b|s|.                           \tag{3}
\]
In that basis the first two rows have a two-by-two determinant
of absolute value \(b\), and the third row has third coordinate
\(s\). The ideals generated by the minors are unchanged by a
unimodular basis change. In particular a given positive
content gives at most two affine slices, and \(s=0\) is
the separate rank-two slice. For \(s\ne0\), the primitive signed
cofactor vector is \(\pm c\), because it is normal to three
independent rows and \(c\) is primitive. Thus (3) tracks the
shared content of the four genuine smooth normal coordinates,
not four independent residue conditions.

## 3. Strict local deletion and its limits

Allow any menu of positive contents of size at most \(N^\delta\)
fixed from the actual \((A,u,v)\) **before** choosing the third
row. For example, require \(g_3\le N^\delta\), or require
\(0<|s|\le N^\delta\) and use (3). On a pair with \(B\ge
N^\zeta\), \(0<\zeta<2\), the number of rank-three third rows
in this menu is at most
\[
                           N^{\delta+(2-\zeta)7/17+o(1)}.         \tag{4}
\]
The bound permits different actual menus on different anchored
pairs, but it is not an existential menu reselected from the
third row. If \(R_A\ge N^\theta\) and
\(\delta+(2-\zeta)7/17<\theta\), the total covered ordered
triples is \(N^{-c_0+o(1)}\sum_A R_A^3\), with
\(c_0=\theta-\delta-(2-\zeta)7/17>0\). Here the sum is over
the tested genuine rich labels; per label there are at most
\(R_A^2\) ordered anchor pairs, and the baseline strict
factorial count is \(R_A(R_A-1)(R_A-2)\asymp R_A^3\).
The rank-two slice is not included in this count of rank-three
covered triples. This is also a dispersion bound: a high-\(B\)
anchor through a rich label needs many distinct contents if
it sees a positive fraction of the true third rows.

For example, \(\theta=1/6-.005,\ \zeta=1.8,\ \delta=.06\)
gives a covered third-row exponent \(.142353\ldots<\theta\).
The actual balanced label menu has size at most \(N^{4/3+o(1)}\),
so in a chart with \(N^{3/2-o(1)}\) actual words the labels of
degree below this \(\theta\) are negligible at the first moment.
There is no corresponding argument forcing large \(B\) or the
stated small content menu on its rich rows.

For an exact finite arithmetic check, at \(N=60\), \(H=3600\),
\(y=\lfloor(\log H)^{3/2}\rfloor=23\), the fixed ascending
greedy rule permits
\[
  A=(64,64,147,81),\qquad
  u=(55,40,17,19),\quad v=(32,8,11,1),\quad w=(40,19,13,7).
\]
The physical gaps are \(960,1536,1344\) and every word is
strict cross-coprime. The first pair has \(b=1,B=840\); the
signed cofactors of the triple are \((-64,64,147,-81)\),
so \(g_3=1=|s|\). This is an illustration of a translated
high-index slice and a nonzero content, not asymptotic
evidence or a coverage statement.

The earlier
[large-Plücker origin cap](polylog-friable-energy-balanced-plane-height.md)
has a better exponent for its primitive homogeneous chart,
but explicitly does not treat arbitrary high-index affine
translates. It is not replaced by (1). The general
intermediate-plane and wide-content rank-three contributions
remain unbounded at the required scale.
