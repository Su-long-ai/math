# Fixed-arity simultaneous alignment of heavy centers gives arbitrarily wide private-divisor strips

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved fixed-arity strengthening of the generalized two-center eight-divisor routing. For every fixed number of heavy centers attached to one outer translation, one may align all of their near-linear heavy fibres on one common base set while keeping every horizontal q-column distinct. This produces \(4m\) pairwise outside-mask-prime-disjoint divisor coordinates and \(m\) genuine one-port derivative equations, with no equality assumption on their derivative values. Scalar eighth remains OPEN at elimination of the resulting fixed-arity systems.

This extends \`five-root-high-center-generalized-eight-divisor-routing.md\`
(the commit \`4ae2c3c9\`) from two heavy centers to any fixed arity.

## 1. Input

Work in one synchronized root-private CRT book
\[
 \mathcal B,\qquad |\mathcal B|=K,
\]
with canonical lift coordinate
\[
 \Gamma(R)=(\rho_R,L_R)
\]
and small difference set
\[
 \boxed{
 |\Gamma(\mathcal B)-\Gamma(\mathcal B)|
 =K^{1+o(1)}.
 }
 \tag{1}
\]

Fix one nonzero canonical horizontal direction
\[
 d_*
\]
with exact upper-score translation
\[
 U\ne0
\]
and nonzero q-column jump
\[
 u_q\ne0.
\]

Let
\[
 e_0,e_1,\ldots,e_{m-1}
\]
be any **fixed** \(m\) distinct heavy centers attached to the same outer
translation, where \(m=O(1)\) is chosen independently of \(K\).
For each \(i\), the heavy derivative inverse supplies a value
\[
 b_i\in G_q
\]
and a base set
\[
 A_i
 =
 \{R\in\mathcal B:
   R+d_*\in\mathcal B,\ 
   \partial_{d_*}F_{e_i}(R)=b_i\}
\]
with
\[
 \boxed{|A_i|=K^{1-o(1)}.}
 \tag{2}
\]

The values \(b_i\) are arbitrary and need not coincide.

## 2. Simultaneous translated intersection

Put \(v_0=0\).  For a tuple
\[
 (R_0,R_1,\ldots,R_{m-1})
 \in A_0\times\cdots\times A_{m-1}
\]
define
\[
 v_i=\Gamma(R_i)-\Gamma(R_0),
 \qquad 1\le i<m.
\]

For one translation tuple
\[
 \mathbf v=(v_1,\ldots,v_{m-1}),
\]
let
\[
 N(\mathbf v)
 =
 \#\{R\in A_0:
       R+v_i\in A_i\ \text{for every }i\}.
 \tag{3}
\]

Every ordered \(m\)-tuple of records contributes exactly once, hence
\[
 \sum_{\mathbf v} N(\mathbf v)
 =
 \prod_{i=0}^{m-1}|A_i|
 =
 K^{m-o(1)}.
 \tag{4}
\]

Every \(v_i\) belongs to the difference set in (1), so the number of
possible translation tuples is at most
\[
 K^{m-1+o(1)}.
\]
Therefore some \(\mathbf v\) satisfies
\[
 \boxed{
 N(\mathbf v)=K^{1-o(1)}.
 }
 \tag{5}
\]

This is the fixed-arity analogue of the two-center alignment; no derivative
equation has been used in obtaining (5).

## 3. Simultaneously remove all q-column collisions

Let \(V_i\) be the q-column / upper-score displacement of \(v_i\), with
\(V_0=0\).

For the \(2m\) horizontal record positions
\[
 R+v_i,\qquad R+v_i+d_*,
\]
we need
\[
 \boxed{
 V_i,\ V_i+U
 \quad(0\le i<m)
 }
 \tag{6}
\]
to be pairwise distinct modulo \(q\).

A collision in (6) is equivalent to one of finitely many relations
\[
 V_i-V_j\in\{0,+U,-U\},
 \qquad i\ne j.
 \tag{7}
\]

Count the original ordered \(m\)-tuples before the translation
pigeonhole.  Fix one relation in (7).  Once all records except \(R_j\)
are chosen, the q-column of \(R_j\) is prescribed by the q-column of
\(R_i\).  The synchronized strip contains at most one retained record in
each q-column.  Hence that relation occurs for at most
\[
 O(K^{m-1})
 \tag{8}
\]
ordered \(m\)-tuples.

There are only \(O_m(1)\) relations in (7).  Thus all bad tuples together
contribute only
\[
 O_m(K^{m-1})
 =o(K^{m-o(1)}).
 \tag{9}
\]

Delete them before applying (4).  The surviving good tuples still number
\(K^{m-o(1)}\), so the same averaging gives a translation tuple
\(\mathbf v\) satisfying both (5) and
\[
 \boxed{
 V_i-V_j\notin\{0,\pm U\}
 \quad(i\ne j).
 }
 \tag{10}
\]

Therefore every residue in (6) is distinct modulo \(q\).

## 4. The common physical \(m\times2\) strip

For every base \(R\) in (5), the \(2m\) records
\[
 \boxed{
 R+v_i,\qquad R+v_i+d_*,
 \qquad 0\le i<m,
 }
 \tag{11}
\]
are genuine records of the original synchronized book.

They are pairwise distinct by (10), and global strip root privacy makes all
their physical root sets pairwise disjoint.

Their exact upper pair scores are
\[
 \boxed{
 S+V_i,\qquad S+V_i+U,
 \qquad 0\le i<m,
 }
 \tag{12}
\]
where now \(V_i\) denotes the literal exact score translation associated
with \(v_i\), not merely its residue.

On row \(i\), the genuine derivative equation is
\[
 \boxed{
 \partial_{d_*}F_{e_i}(R+v_i)=b_i.
 }
 \tag{13}
\]

Thus the same varying base score \(S\) supports \(m\) independent physical
center equations on \(m\) translated horizontal edges.

## 5. \(4m\) exact divisor coordinates

For each horizontal row \(i\), define the four transformed binary pair sums
\[
 \sigma_{i,0},\quad \tau_{i,0},\quad
 \sigma_{i,1},\quad \tau_{i,1},
\]
corresponding respectively to the exact pair scores
\[
 S+V_i,\quad S+V_i-h,\quad
 S+V_i+U,\quad S+V_i+U-h.
 \tag{14}
\]

Equivalently index all coordinates by
\[
 (i,\delta,\epsilon),
 \qquad
 0\le i<m,\quad
 \delta,\epsilon\in\{0,1\},
\]
with exact score offset
\[
 c_{i,\delta,\epsilon}
 =
 V_i+\delta U-\epsilon h.
 \tag{15}
\]

The depressed binary identity gives
\[
 D_{i,\delta,\epsilon}
 \mid
 \Lambda(S+c_{i,\delta,\epsilon}),
 \tag{16}
\]
and the usual exact reconstruction formula
\[
 \Delta^2
 =
 \frac{
 4\Lambda(S+c)/D
 -D^2-4\kappa
 }{3}.
 \tag{17}
\]

Because \(q\mid h\), equation (10) implies all \(4m\) offsets in (15)
are pairwise distinct modulo \(q\), except that upper/lower positions in
one record differ by \(h\) and hence have the same q-column.  As integers
they are distinct because \(h\ne0\).

For any two distinct coordinates, a common divisor divides
\[
 A(c'-c).
\]
Define the fixed mask
\[
 \boxed{
 \mathfrak M_m
 =
 A
 \prod_{\alpha<\beta}
 |c_\beta-c_\alpha|.
 }
 \tag{18}
\]
Every factor is nonzero: if the two positions have different q-columns,
their difference is nonzero modulo \(q\); if they are upper/lower positions
of the same q-column, the difference is a nonzero integer multiple of
\(h\).

Hence
\[
 \boxed{\mathfrak M_m\ne0}
 \tag{19}
\]
and it has polynomial height for fixed \(m\).

Therefore
\[
 \boxed{
 \ell\nmid\mathfrak M_m,\ \ell\mid D_\alpha
 \Longrightarrow
 \ell\nmid D_\beta
 \quad(\beta\ne\alpha).
 }
 \tag{20}
\]

So the \(4m\) divisor coordinates have pairwise disjoint outside-mask prime
support inside every base.

## 6. Fixed-coordinate fibres and private primes extend verbatim

The exact fixed-sum argument of
\`support-native-eight-divisor-private-prime-support.md\` uses only

1. the affine score identity
   \[
   4\Lambda(S+c)=D^3+4\kappa D+3D\Delta^2;
   \]
2. the small difference set
   \[
   |\mathcal S-\mathcal S|=K^{1+o(1)};
   \]
3. fixed arity.

Therefore for every one of the \(4m\) coordinates and fixed nonzero integer
\(b\),
\[
 \boxed{
 \#\{S:D_\alpha(S)=b\}
 \le K^{1/2+o(1)}M^{o(1)}.
 }
 \tag{21}
\]

Consequently, relative to any pregiven polynomial-height mask containing
\(\mathfrak M_m\), a near-full family has an outside-mask private prime in
**every one** of its \(4m\) coordinates simultaneously.

Likewise the whole-block valuation-rank and bounded-coefficient
dissociation arguments extend with \(8\) replaced by \(4m\), changing only
constants depending on fixed \(m\).

## 7. Exact-carrier consequence at arbitrary fixed arity

Let
\[
 F(S,D_1,\ldots,D_{4m})=0
\]
be a bounded-degree polynomial-height characteristic-zero carrier containing
\(K^{1-o(1)}\) aligned bases.

For any coordinate \(D_j\), strip the greatest common monomial power of
\(D_j\).  At a private outside-mask prime dividing \(D_j\), one has
\[
 S\equiv -B_0/A-c_j\pmod\ell
\]
and all other \(D_k\)'s are units.

Exactly the same boundary test as in the eight-divisor theorem shows:

> for **every** one of the \(4m\) divisor boundaries, the resulting boundary
> specialization must either vanish identically or contain at least two
> different monomials in the remaining coordinates.

Thus any near-full exact carrier obtained from the \(m\)-center system is
fully coupled at all \(4m\) boundaries.

Since \(m\) is an arbitrary fixed constant, the supplier can request as
many independent private divisor directions as a later bounded-arity
elimination needs.

## 8. What this does and does not solve

This theorem removes a possible arity bottleneck.

The high-center branch is not restricted to two derivative equations or
eight private divisor coordinates.  For every fixed \(m\),
\[
 \boxed{
 \text{\(m\) heavy centers}
 \Longrightarrow
 \text{\(m\) translated derivative equations}
 +\text{\(4m\) private divisor directions}.
 }
 \tag{22}
\]

It still does **not** exactify the native-q derivative equations.  The
values \(b_i\) live in \(G_q\), and an outside-mask divisor prime is
unrelated to \(q\).  Therefore the derivative rational numerators may not
be declared zero over \(\mathbf Z\).

The live use of (22) is instead:

1. a future exactification theorem may choose enough fixed arity before
   applying the private-prime boundary test;
2. a direct modular-incidence theorem may exploit many simultaneous
   translated derivative equations on one common base;
3. any bounded-arity symmetry proposed as a terminal countermodel must
   survive arbitrary fixed widening of the physical strip.

This strengthens the current P0 without reviving the false single-native-
prime short-menu route.
