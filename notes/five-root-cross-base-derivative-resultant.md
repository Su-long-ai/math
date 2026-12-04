# High-center replication forces a target-side derivative resultant prime

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved a new target-side routing for the generalized high-center branch. Polynomial auxiliary-center replication can be converted, without fixing a common derivative value, into a native-q divisor of a bounded-degree exact polynomial label depending only on four fixed physical target chords. The exact-zero label is a characteristic-zero carrier; the nonzero label is ready for genuine prime-bank attachment counting. Scalar eighth remains OPEN at the global use of this new label.

This complements the arbitrary-fixed-arity alignment theorem and the
generalized eight-divisor routing.  Its point is different:

* \`4ae2c3c9\` aligns heavy fibres after choosing centers;
* here we first double-count center/base incidences and freeze **two
  horizontal base edges**;
* the same center has the same heavy derivative value on both edges;
* eliminating that unknown value gives two polynomial equations in only the
  center's source chord;
* polynomially many centers force a common modular curve;
* Bézout/subresultants move that obstruction to the four fixed target
  chords.

Thus the unknown derivative colour \(b_e\) disappears.

## 1. Dense center-base incidence

Fix one high-load outer pair and let
\[
 \mathcal C
\]
be a dyadically localized family of \(L\) distinct heavy centers attached to
it.  Every center \(e\in\mathcal C\) comes with one heavy derivative value
\[
 b_e\in G_q
\]
and a base set
\[
 A_e
 =
 \{R\in\mathcal B:
   R+d_*\in\mathcal B,\ 
   \partial_{d_*}F_e(R)=b_e\}
\]
satisfying
\[
 |A_e|\ge K^{1-o(1)}.
 \tag{1}
\]

Count triples
\[
 (e,R,T),
 \qquad
 e\in\mathcal C,\quad
 R,T\in A_e,\quad R\ne T.
\]
By (1), their number is
\[
 \boxed{L K^{2-o(1)}.}
 \tag{2}
\]

There are at most \(K^2\) ordered pairs \((R,T)\), so some pair is contained
in
\[
 \boxed{L K^{-o(1)}}
 \tag{3}
\]
of the heavy base sets.

We may require additionally that the four records
\[
 R,\ R+d_*,\ T,\ T+d_*
 \tag{4}
\]
have four distinct q-columns.  Indeed the forbidden relations between the
q-columns of \(R\) and \(T\) are
\[
 C(T)-C(R)\in\{0,\pm u_q\}.
\]
For every \(R\) and each prescribed q-column displacement there is at most
one \(T\) in the synchronized strip.  Thus, for each center, only \(O(K)\)
ordered base pairs are resonant, versus \(K^{2-o(1)}\) total pairs.
After deleting the resonant triples before the pigeonhole, (3) still holds.

Hence fix one nonresonant ordered pair \((R,T)\) for which (3) centers
satisfy
\[
 \boxed{
 \partial_{d_*}F_e(R)
 =
 \partial_{d_*}F_e(T)
 =
 b_e.
 }
 \tag{5}
\]

No two centers are required to have the same \(b_e\).

## 2. Freeze the four literal target chords

The one-port role convention has only finitely many choices.

Refine the center family in (3) by these finite choices for the four outer
records (4).  A constant fraction remains.  The four target chords are now
literal fixed physical chords
\[
 d_1,\ d_2,\ d_3,\ d_4,
 \tag{6}
\]
where \((d_1,d_2)\) come from \(R,R+d_*\) and
\((d_3,d_4)\) from \(T,T+d_*\).

For one center, refine also to one fixed source-port role.  Its varying
source chord is
\[
 c=(x,y).
\]

Write the physical derivative map for two target chords as
\[
 \mathcal D_{d_i,d_j}(c)
 =
 \left(
   \zeta(c,d_j)-\zeta(c,d_i),
   \frac{\nu(c,d_j)}{\nu(c,d_i)}
 \right)
 \in \mathbf G_a\times\mathbf G_m.
 \tag{7}
\]

Equation (5) becomes
\[
 \boxed{
 \mathcal D_{d_1,d_2}(c)
 =
 \mathcal D_{d_3,d_4}(c).
 }
 \tag{8}
\]

This is the key gain: the target chords are fixed, while the center source
chord varies.

## 3. Two bounded-degree source-chord equations

Work in depressed coordinates
\[
 P_\kappa(X)=X^3+\kappa X.
\]

For a source chord
\[
 c=(x,y),\qquad
 j=x-y,\qquad
 g=P_\kappa(x)-P_\kappa(y),
\]
and target chord
\[
 d=(a,v),\qquad
 r=a-v,\qquad
 h=P_\kappa(a)-P_\kappa(v),
\]
the genuine one-port coordinates are
\[
 \zeta(c,d)
 =
 \frac{r(g-h)}{j-r},
 \tag{9}
\]
and
\[
 \nu(c,d)
 =
 \frac{
 (P_\kappa(a)-P_\kappa(x))
 (j^2Q_\kappa(a,v)-g(a-v))
 }{
 gj\bigl((a-x)Q_\kappa(v,y)-(v-y)Q_\kappa(a,x)\bigr)
 },
 \tag{10}
\]
with
\[
 Q_\kappa(u,w)=u^2+uw+w^2+\kappa.
\]

On the live denominator charts, clear denominators in (8).  We obtain two
bounded-degree polynomials
\[
 F_{\rm add}(x,y;\mathbf d,\kappa)=0,
 \tag{11}
\]
\[
 F_{\rm mult}(x,y;\mathbf d,\kappa)=0,
 \tag{12}
\]
where
\[
 \mathbf d=(d_1,d_2,d_3,d_4).
\]

All coefficients are integer polynomials of bounded degree in the target
roots and in the fixed \(\kappa\), after multiplying by a fixed coefficient
denominator depending only on the original cubic.

## 4. Polynomially many centers force a common curve modulo q

A fixed source chord determines at most \(M^{o(1)}\) physical centers at the
fixed exact nonzero strip level: after the selected source chord is fixed,
the companion pair has one fixed nonzero cubic difference and is
divisor-sized.

The synchronized source is q-root-injective.  Therefore the
\(L K^{-o(1)}\) centers in (3), whenever this quantity is a fixed power,
give the same fixed power of **distinct source-chord residue points**
\[
 (x,y)\in\mathbf F_q^2
\]
satisfying (11)--(12).

The degrees of \(F_{\rm add},F_{\rm mult}\) are absolute.  Hence once the
number of distinct live points exceeds their Bézout product, the two plane
curves share a positive-dimensional component over
\[
 \overline{\mathbf F_q}.
 \tag{13}
\]

Equivalently, their resultant in one source variable vanishes identically:
\[
 \operatorname{Res}_y(F_{\rm add},F_{\rm mult})
 \equiv0
 \quad\text{as a polynomial in }x
 \pmod q.
 \tag{14}
\]

Write its finitely many coefficients as
\[
 \mathcal R_0(\mathbf d,\kappa),
 \ldots,
 \mathcal R_J(\mathbf d,\kappa).
 \tag{15}
\]
After one fixed integral normalization, (14) implies
\[
 \boxed{
 q\mid \mathcal R_j(\mathbf d,\kappa)
 \qquad(0\le j\le J).
 }
 \tag{16}
\]

Thus a high center load produces a **target-side exact integer prime
label**, with no unknown \(b_e\).

## 5. The resultant list is genuinely nontrivial

It remains essential to rule out the possibility that (14) is a formal
identity for every target quadruple.

The exact symbolic regression
\[
 \texttt{experiments/five_root_cross_base_derivative_resultant.py}
\]
uses the fixed target chords
\[
 d_1=(11,7),\quad
 d_2=(13,9),\quad
 d_3=(17,12),\quad
 d_4=(19,14).
 \tag{17}
\]

For this specialization the primitive additive numerator is exactly
\[
 \boxed{
 F_{\rm add}=91(x-y)-300.
 }
 \tag{18}
\]
Hence the additive equality fixes
\[
 y=x-\frac{300}{91}.
 \tag{19}
\]

Substituting (19) into the primitive multiplicative numerator gives a
polynomial
\[
 G_\kappa(x)
\]
with
\[
 \deg_xG_\kappa=13,
 \qquad
 \deg_\kappa G_\kappa=6.
 \tag{20}
\]

The exact gcd in \(\mathbf Q[\kappa]\) of all coefficients of
\(G_\kappa(x)\) as a polynomial in \(x\) is a nonzero constant
(the regression returns \(400\), before irrelevant primitive
renormalization).  Therefore
\[
 \boxed{
 G_{\kappa_0}(x)\not\equiv0
 \quad\text{for every rational }\kappa_0.
 }
 \tag{21}
\]

So for every fixed integral/depressed cubic, the target-side
common-component condition is a proper algebraic condition.  In particular
the finite resultant-coefficient list (15) is not identically zero after
specializing the fixed cubic.

This is an exact symbolic certificate, not a numerical rank sample.

## 6. Exact-zero versus prime-divisor routing

For one fixed physical target quadruple \(\mathbf d\), there are now two
possibilities.

### A. Exact exceptional target carrier

All normalized coefficients vanish as integers:
\[
 \boxed{
 \mathcal R_j(\mathbf d,\kappa)=0
 \quad\text{for every }j.
 }
 \tag{22}
\]

This is a bounded-degree characteristic-zero algebraic carrier in the four
literal target chords.  It is a genuine new exact restriction and may be
sent directly to the existing characteristic-zero carrier / terminal-curve
ledger after the usual component and denominator audit.

No modular-to-exact promotion is being made: (22) is an explicit branch.

### B. Nonzero resultant label

At least one coefficient is a nonzero polynomial-height integer:
\[
 \mathcal R_j(\mathbf d,\kappa)\ne0.
\]
But (16) gives
\[
 \boxed{
 q\mid \mathcal R_j(\mathbf d,\kappa).
 }
 \tag{23}
\]

For a root-scale q-bank, one fixed nonzero polynomial-height integer has
only \(O_P(1)\) eligible q-divisors.  Thus the replicated-center branch has
acquired a genuine **bank-attachable native-q label depending only on the
four target chords**.

This is categorically stronger than the earlier source-chord critical
congruence:
\[
 \mathfrak J_{\rm src}(c;\mathbf d)\equiv0\pmod q,
\]
whose integer value still depended on the moving center source chord.

## 7. Why this avoids the determinant exactification barrier

The earlier determinant audits correctly show that one q-critical source
equation, even together with the native p-data, is too shallow to force an
exact source curve.

No such step is used here.

Instead:

1. many **different physical centers** are first placed on the same two
   fixed base edges;
2. ordinary Bézout over the finite field says the two source equations have
   a common component;
3. elimination transfers the obstruction to the fixed target data;
4. only then do we use the integer resultant coefficient as a q-divisibility
   label.

So the output is not
\[
 q\mid F(c)\Rightarrow F(c)=0.
\]
It is
\[
 \boxed{
 \text{many }c
 \Rightarrow
 q\mid\mathcal R(\mathbf d).
 }
\]

This is fully type-correct at root-scale q.

## 8. Interaction with the generalized eight-divisor strip

The four target outer records in (4) are exactly one two-row substrip of the
generalized aligned heavy-center system.  Their upper/lower pair sums are
eight of the private divisor coordinates already available there.

Hence the target-side label (15) may be pulled back to the same exact
eight-divisor variables by the bounded-degree reconstruction formulas.

If the exact-zero branch (22) is pulled back, the private-prime boundary
test from
\`five-root-eight-divisor-fully-coupled-carrier-barrier.md\`
applies immediately:

* any boundary specialization which is a single nonzero monomial makes the
  exact-zero branch power-small;
* only a fully coupled eight-boundary exact carrier can remain rich.

The nonzero branch (23) instead supplies an actual native-q divisor label
for a bank-average argument.

## 9. Updated P0

The high-center generalized eight-divisor problem now has a new intermediate
routing:
\[
 \boxed{
 \begin{array}{c}
 \text{polynomial center load}\\
 \Downarrow\\
 \text{two fixed nonresonant base edges with many common centers}\\
 \Downarrow\\
 \text{target derivative resultant}\\
 \Downarrow\\
 \begin{cases}
 \text{exact bounded-degree target carrier},\\
 q\mid\text{nonzero target resultant label}.
 \end{cases}
 \end{array}
 }
 \tag{24}
\]

The next highest-value tasks are therefore:

1. **bank attachment:** verify that the original q-positive lower survives
   strongly enough across the root-scale q-bank for the nonzero labels
   (23) to buy a fixed power;
2. **boundary audit:** pull a concrete nonzero resultant coefficient through
   the eight-divisor reconstruction and test its eight private-prime
   boundaries;
3. if the exact branch is fully coupled at every boundary, classify that
   exceptional carrier rather than returning to a naive determinant lift.

This route uses genuinely independent q-divisibility supplied by center
replication and never reintroduces the disproved single-native-prime raw
menu.
