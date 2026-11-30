# Polynomial predictions of ordinary defect in the fully locked both-open square

**Proved target-scale cut, not a generic coupled mean.**
In the [two-open-axis inverse](forced-both-open-supercritical-crossed-product.md),
the fully locked pairs at one common exact \((p,q,s,d)\)
with equal whole ordinary defect \(H\) have total
\(O_\eta(M^\eta n^4)\) across all labels. In fact the
same bound, times \(J\), holds for a list of \(J\) genuinely
nonconstant **polynomial predictions**
\(H_2=\Phi(d,H_1)\) supplied after the first actual \(q\)-edge
and one actual own bottom endpoint, before the other
five roots. This is below the true fully locked lower
when the own prime is sufficiently small and both crossed
scales are sufficiently close to \(\sqrt n\). It also
allows **internally diverse** exact ordinary defects
inside the rich colours of the \(p,d\)-only hierarchy.

This is not a theorem asserting that such a prediction
exists for typical pairs. Its sector has no need of
the simultaneous global product or quadratic class
conditions in the [different-colour hierarchy](paired-both-open-four-exclusive-primes.md).

## 1. Actual labels, the quantifiers on predictions, and transport

Work in positive integral depressed coordinates
\(f(X)=X^3+kX\) with polynomial-height \(k\) and roots,
on one common-sign piece if the polynomial was normalized.
Use two eight-distinct actual blocks, each in the orientation
\((x_i,y_i';y_i,x_i')\), \(i=1,2\). Put
\[
 \begin{split}
 &u_i=x_i-x_i',\qquad v_i=y_i'-y_i,\qquad S_i=x_i+x_i',
       \qquad H_i=u_i+v_i,\\
 &U_i=f(x_i)-f(x_i'),\qquad D_v(y)=f(y+v)-f(y),\\
 &d=U_i+D_{v_i}(y_i),\qquad q\mid u_i,\quad s\mid v_i,\quad
       p\mid x_i-y_i,\ y_i'-x_i'.
 \end{split}
\]
Assume both-open \(qs\) units on \(d\), so \(s\nmid u_i\);
the two crossed scores in each block are nonzero
(\(U_i\equiv d\bmod s\), \(D_{v_i}(y_i)\equiv d\bmod q\)).
The primes are in their bands \(P,Q,S\), with \(s>3\).
For each \(q,s\) use a **common** subset of the original
input on which \(x^2\bmod qs\) is injective, and the
original light \(q\)- and \(s\)-row caps
\(B_q\ll M^\eta n/Q,\ B_s\ll M^\eta n/S\).
These deletions can be completed before any choice of \(p\):
take the common complement of the squared- and score-cell
bad set \(D_{q,s}\) and the \(q,s\) ordinary heavy rows,
all defined on the original input. The score-injective part
is only needed below for the shared-vertex pruning. Every more restrictive retained set
is inside this common one. In particular do not take a union
of separately chosen injective sets as \(p\) varies.

Expose exactly \((x_1,x_1',y_1)\) and the labels \(p,q,s\).
For these data one may supply an arbitrary list of at most
\(J\) polynomials \(\Phi(D,H)\in\mathbb Q[D,H]\) of one
bounded degree and polynomial coefficient height. A
realized list member must have denominators that are units
modulo \(s\). Along the not-yet-exposed first bottom chord
put
\[
             P_0(V)=\Phi(U_1+D_V(y_1),u_1+V).
\]
Require that the realized \(P_0\) have positive degree
as a rational polynomial in \(V\); \(\Phi\) can formally
depend on its two arguments even when this condition
fails. The prediction is the exact equality
\(H_2=\Phi(d,H_1)=P_0(v_1)\).
The coefficients may depend on all three exposed roots and
their labels, but may **not** be chosen after seeing
a second-block root or the unexposed \(y_1'\). In particular
a predictor can include the exact \(d\) as a polynomial
argument, not as a known input at the moment of choosing
its coefficient list.

Because \(s\mid v_1,v_2\), the second \(q\)-length residue
is prescribed:
\[
          u_2\equiv P_0(0)\pmod s .
\]
It must be a unit. Since \(U_2\equiv U_1\bmod s\), the
true difference identity
\[
                 4U_2=u_2^3+3u_2 S_2^2+4k u_2
\]
allows at most two residues for \(S_2\bmod s\).
Thus the ordinary classes of both \(x_2,x_2'\) modulo \(s\)
lie in a list of at most two ordered pairs. In each pair
choose \(x_2\) in its actual light row in at most \(B_s\)
ways. Its mate \(x_2'\) then has its prescribed \(s\) class
and the \(q\) class of \(x_2\); there is at most one actual
mate in the common retained set by injectivity of squared
\(qs\)-cells. This is \(O(B_s)\) actual second \(q\)-edges,
**not** \(B_s^2\).

When \(H_1=H_2\) specifically, one can see this as a square
residue rectangle on the first and second \(q\)-edges.
At \(s\) the lengths coincide, \(S_2=\pm S_1\), and the
two top endpoints have either their matching residues or
the negatives of the swapped residues. In both cases the
four exposed top roots have the two repeated squared
\(s\)-columns and the two ordinary \(q\)-rows, with uniqueness
of each \(qs\)-cell.

## 2. Exact completion without a free remaining ordinary length

Fix a pair of candidate top \(q\)-edges. Let
\[
             F(V)=P_0(V)-u_2,\qquad
             G(V)=U_1-U_2+D_V(y_1).
\]
Then \(G\) is a monic cubic, with coefficient of \(V^2\)
equal to \(3y_1\), while the nonconstant coefficients of
\(F\) are already known **before** the second \(q\)-edge.
At a genuine completion,
\[
   v_2=F(v_1)\ne0,\qquad
   \frac{G(v_1)}{F(v_1)}
    =\frac{D_{v_2}(y_2)}{v_2}
    =y_2^2+y_2 y_2'+y_2'^2+k\in\mathbb Z.          \tag{1}
\]
This holds whether \(v_i\) is positive or negative. The
quotient, not just modular coincidence of \(F,G\), is
essential. The following cases cover all nonconstant
\(F\).

**The reduced denominator is nonconstant.** Divide \(F,G\)
by their rational polynomial gcd. They cannot have a common
zero at the actual \(v_1\), since \(F(v_1)\ne0\). Multiply
both reduced polynomials by a common denominator to make
them integral, say \(F_*,G_*\). All heights are polynomial:
bounded-degree rational gcd, quotient and denominator
operations preserve this bound, for example by the Euclidean
algorithm or polynomial factor height bounds. When
\(\deg F_*>0\), (1) gives \(F_*(v_1)\mid G_*(v_1)\).
The nonzero integral resultant of the two coprime polynomials
is a polynomial-height integer combination of their
evaluations by the Sylvester identity. Hence \(F_*(v_1)\)
is a signed divisor of that resultant. Each divisor gives
at most \(\deg F_*\) choices of \(v_1\). This is
\(M^{o(1)}\) completions before the final actual test:
\(y_1'=y_1+v_1\) and \(v_2\ne0\) are fixed, and
\(D_{v_2}(y_2)=G(v_1)\) is a genuine quadratic in \(y_2\).

**The reduced denominator is constant.** Now \(F\) divides
\(G\) in \(\mathbb Q[V]\), so \(m=\deg F\) is \(1,2\)
or \(3\).

* If \(m=3\), the ratio \(G/F\) is a fixed rational
  constant. Thus the second actual endpoints in (1)
  satisfy a fixed nonzero positive-definite Eisenstein
  norm \(y_2^2+y_2 y_2'+y_2'^2\) after subtracting \(k\).
  If the prescribed value is not a positive integer there
  are no completions; otherwise there are divisor-many
  representations as a binary norm. They determine \(v_2\),
  and \(F(v_1)=v_2\) gives at most three choices.
* If \(m=2\), write \(G(V)=(V-\zeta)F(V)/F_2\), with
  \(F_j=[V^j]F\). The \(V^2\) coefficient gives
  \(\zeta=F_1/F_2-3y_1\), **known before choosing the
  second top pair**. Hence \(G(\zeta)=0\) pins
  \(U_2=U_1+D_\zeta(y_1)\). A realized \(U_2\) is a
  nonzero integer, so there are only \(M^{o(1)}\) possible
  second \(q\)-edges by the binary cubic-score divisor bound.
  Instead of the \(B_s\) factor for the second top edge
  of §1, now spend it on choosing \(y_1'\) in its actual
  \(s\)-row. This fixes \(d\); the second nonzero bottom
  score \(d-U_2\) then has divisor-many lifts. The same
  aggregate bound \(O(M^\eta B_s)\) per first three
  anchors and predictor holds on this degree-two exceptional
  branch; it would be wrong to spend both \(B_s\)'s.
* If \(m=1\) let \(\zeta\) be the root of \(F\),
  \(r=1/F_1\ne0\), \(z=y_1+\zeta\), \(v=v_2\ne0\),
  and \(Z=2y_2+v=y_2+y_2'>0\). Since \(G(\zeta)=0\)
  and \(v_1=\zeta+rv\), the exact equality reduces to
  \(D_v(y_2)=D_{rv}(z)\). Set \(L=4r^3-1\ne0\)
  (a rational cube cannot equal \(1/4\)). It gives
  \[
     3 Z^2=L v^2+12r^2 z v+12r z^2+4k(r-1),
  \]
  hence the [checked ring identity](../GoldbachResearch/CrossedNormResultantAlgebra.lean)
  \[
      (L v+6r^2 z)^2-3L Z^2
       =4(1-r)\{3r(1+r+r^2)z^2+kL\}.             \tag{2}
  \]
  For a nonzero right side, clear polynomial-height
  denominators and apply the uniform
  [inhomogeneous binary norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform);
  the linear coordinate change is injective, so there
  are only \(M^{o(1)}\) actual \((v,y_2)\). On the zero
  side, since \(Z\ne0\), \(3L=w^2\) for a rational \(w\).
  But then \(r^3=(1+w^2/3)/4\) is the sum of the cubes
  of \((1+w/3)/2\) and \((1-w/3)/2\). Exponent-three
  Fermat over \(\mathbb Q\) forces one summand zero,
  and \(r=1\). In this case the first quadratic identity
  gives \(2y_2+v=\pm(2z+v)\). The plus sign means
  \(y_2'=z+v=y_1'\), and the minus sign means
  \(y_2=-(z+v)=-y_1'\). Neither can occur for the
  positive eight-distinct actual roots. Thus no
  norm-zero exception remains.

**Separable second-edge correction.** The same proof
allows each list entry to be a pair of bounded-degree,
polynomial-height polynomials \((\Phi,\Psi)\) and to
predict \(H_2=\Phi(d,H_1)+\Psi(U_2,u_2)\). Require
unit denominators at \(s\) and that
\(W-P_0(0)-\Psi(U_1,W)\) is a nonzero polynomial
modulo \(s\). Its boundedly many roots replace the one
prescribed \(u_2\) residue in §1. In the exact step
replace \(F(V)\) by \(P_0(V)+\Psi(U_2,u_2)-u_2\);
none of its nonconstant coefficients changes, including
in the degree-two exceptional branch. This includes
linear combinations of the second true ordinary and
cubic top labels and other genuinely separable corrections.
It does not allow an arbitrary dependence on the second
top data: in particular the degenerate residue identity
in \(W\) would no longer provide transport.

For the special equal-defect prediction \(\Phi(D,H)=H\)
there is also a shorter final step. Once the two actual
top edges and \(y_1\) are exposed, the remaining signed
bottom triple has fixed ordinary and pure-cubic sums
after subtracting \(k\) times its signed sum. Its three
pair sums have prescribed nonzero product and determine
the triple, giving the same divisor-sized completion.
The general polynomial theorem needs the additional
exact completion argument above.

## 3. Total budget and internal diversity

At fixed \(q,s\), there are at most \(nB_q\) first actual
\(q\)-edges, then \(n\) choices of \(y_1\). Its actual
nonzero gap from \(x_1\) determines only divisor-many
eligible \(p\)'s, even if the prediction list depends on
\(p\). For each list member the remaining choice count
is \(O_\eta(M^\eta B_s)\), from ordered transport and
the completion, or from the reverse order in the
degree-two exceptional case. Thus the **sum over
all labels** is
\[
          O_\eta\!\left(M^\eta J n^4\right)
\]
by the real \(B_q B_s\) caps and the \(O(QS)\) choices of
\(q,s\). No uniform distribution or real-size interval
for the actual ordinary differences is used. The proof
works at every polynomial density and for affine-depressed
fixed cubics by choosing the common signed integral piece
and omitting primes dividing the affine scale.

Compare with the true fully locked lower
\(L_{\rm full}\gg T/(P^2QS(\log n)^{O(1)})\)
and \(T\ge n^{5+\delta}\) in the inverse. At
\(P=n^a,Q=n^b,S=n^{b'}\), the cut is negligible for
\[
             J\le n^{\,1+\delta-2a-b-b'-\xi}
\]
with a fixed strict margin \(\xi>0\) and appropriately
small divisor losses. This is nonempty for tiny \(a\)
and \(b,b'>1/2\) close to \(1/2\). It uses the fully
locked normalization; relabelling its saving as an
unlabelled \(p,d\)-only upper would be incorrect.

One can demand the stronger absence of these predictions
**inside** each selected rich colour of the two-scale
hierarchy, without discarding the outer mixed lower.
Let \(K_j\) be the full-label profile and \(Bad_j\) the
number of same-colour ordered pairs matched by one of the
predictions or having equal \(H\) or a shared root. The
shared-root cost is \(O_\eta(M^\eta n^4/P)\) in the sum:
a specified root at an exact full label and level pins its
crossed mate by score \(qs\)-injectivity, then the other
binary score gives divisor-many completions. This is the
ordinary [one-root transport bound](forced-both-open-supercritical-crossed-product.md#3-exact-residue-transport-forces-low-one-root-degree).
Include \(\Phi(D,H)=H\) in the prediction list and just
increase \(J\) by one. Discard colours with
\(Bad_j>\rho K_j^2\), where \(\rho=n^{-c}\) for a fixed
sufficiently small \(c>0\). The removed \(\sum K_j^2\)
is at most \(O_\eta(M^\eta Jn^4/\rho)\).
Their original mixed mass is at most
\[
 O_\eta\!\left(
    \sqrt{M^\eta J n^4\, QS\,T/\rho}\right)
\]
by Cauchy against the original outer coefficient
(the summed outer squared norm is \(O(QS\,T)\), by the
divisor bound on \(p\mid d\)). This is \(o(T/P)\) within
the same strict exponent margin with room for \(\rho^{-1}\).
Consequently one may run the existing \(p,d\)-only
rich-colour extraction on the surviving mixed mass.
Each selected internally rich colour still has a
power-size subset avoiding that family of affirmative
predictions in both directions: the undirected bad
graph has \(O(\rho K_j^2)\) edges, so a power-size
independent set exists, or the cluster sampler of the
hierarchy can impose it by a union bound. For the joint
cluster sampler, each drawn pair of positions in one
colour has probability \(O(\rho)\) to meet the bad
relation, from the conditional uniform choice among at
least half its blocks; take the cluster sizes small
against the fixed margin. Root/score/resultant separation
and cross-colour class restrictions can be imposed
simultaneously as before. In particular distinct whole
\(H\)'s are now forced **within** each rich colour,
not just between certain different ones.

**Pure-cube class consequence, now also inside each
colour.** In a surviving full colour at exact \(d\), write
\(K_{j,H}\) for its exact ordinary profile and \(K_{j,e}\)
for its [whole-defect squareclass](both-open-whole-defect-squareclass.md)
profile. The included equal-\(H\) and overlap bad pairs
ensure \(\sum_H K_{j,H}^2\le \rho K_j^2\). At exact
\((d,e)\) the whole-defect arithmetic gives only divisor-many
\(H\)'s, so Cauchy gives
\[
       \sum_e K_{j,e}^2 \ll_\eta M^\eta\sum_H K_{j,H}^2,
       \qquad
       \max_e \frac{K_{j,e}}{K_j}\ll_\eta M^\eta \sqrt{\rho}.
\]
This is a **per-colour** bound, not just a bound on the
global \(p,d\) average. In the same cluster sampler, after
fixing its chosen colours, sample the positions in a
definite order with the usual actual root/score exclusions
that retain at least half of the relevant rich colour.
For any relation among squareclasses at at most a fixed
\(k_0\) distinct selected positions, condition on the
earlier draws. The last participating position needs one
specified rational squareclass; its conditional chance
is at most \(2\max_e K_{j,e}/K_j\) even if some previous
positions belong to that **same** colour. The union bound
over all such relations permits power-size clusters with
no such nontrivial multiplicative relation among their
selected positions. Take the cluster sizes small against
this and the earlier margins. In particular each colour's
two true primes must each split the many distinct actual
whole-defect classes of that colour. Neither this adaptive
simultaneous splitting nor the polynomial cuts alone give
a contradiction for the generic remaining mean.

This gives neither an automatic polynomial predictor nor
an upper on all the remaining many distinct defects.
The height/degree theorem is explicitly for predictors
with nonconstant \(P_0(V)\), with unit denominators at
the real \(s\), and list data available before the second
top edge. A condition chosen using the missing roots
does not count as a prediction.

## 4. A genuine finite local fixture

At \((p,q,s)=(5,11,13)\) in pure cubes take the two
ordered \((x_i,x_i',y_i,y_i')\) arrays
\[
                (3,311,83,161),\qquad (1,23,301,93).
\]
They have the same \(d=-26478710\) and \(H=-230\), with
different actual top lengths \(-308\) and \(-22\).
Both are open at \(11,13\), satisfy all four stated
ordinary congruences, and their eight actual squared
cells and score cells modulo \(143\) are distinct.
Their top centres are *negatives* modulo \(13\), so the
reflection branch of transport really occurs. This is
only a check of the arithmetic and transport; it is not
a scale-free lower. The separate
[finite exact checks](../experiments/fully_locked_horizontal_predictor_checks.py)
also exercise the degree-two and degree-three completion
branches.
