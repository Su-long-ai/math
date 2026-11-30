# Target-scale rational predictions without a shared crossed prime

**Proved restricted fifth-power bound.** Keep two actual
eight-distinct blocks of a common exact cubic score, with
nonzero crossed scores. Expose both actual top chords
and one actual first bottom endpoint. If the second true
bottom length is matched by \(J\) supplied bounded-degree
nonconstant **rational functions** of the first true
bottom length, the total number of such pairs is
\(O_\eta(M^\eta J n^5)\). The functions can be chosen
after all five exposed roots. This uses **no** shared
crossed prime, no local unit denominator assumption,
and no assumed equality of resultants. It complements
the smaller \(M^\eta J n^4\) [fully locked cut](fully-locked-horizontal-polynomial-predictors.md),
which more strongly restricts the prediction timing
in order to exploit actual shared residue cells.

## 1. Input and prediction timing

Keep the normalized cubic \(f(X)=X^3+kX\), roots from a
common positive integral piece \(A\) of size \(n\), all of
polynomial height in \(M\). Use
\((x_i,x_i',y_i,y_i')\) and
\[
 u_i=x_i-x_i',\quad v_i=y_i'-y_i,\quad
 U_i=f(x_i)-f(x_i'),\quad
 D_v(y)=f(y+v)-f(y),\quad H_i=u_i+v_i,
\]
as in the fully locked cut. The actual equality is
\[
                 U_1+D_{v_1}(y_1)=U_2+D_{v_2}(y_2)=d.
\]
All true gaps and crossed scores are nonzero.
Let the prediction list be an arbitrary function of
the exposed \((x_1,x_1',x_2,x_2',y_1)\), with no information
from the three other roots. It may also use labels
determined by nonzero differences of the exposed roots:
e.g. true own \(p\mid x_1-y_1\) and real \(q_i\mid u_i\)
have only subpower-many eligible values after the
exposure. It cannot depend on unknown bottom-stride
labels \(s_i\mid v_i\) **unless already determined**
by the exposed data. After all completions, any
such additional true labels cost only divisor multiplicity.

Each list member \(P(V)\in\mathbb Q(V)\) is of bounded
degree and polynomial coefficient height, in reduced
form; we keep the true exact relation
\(v_2=P(v_1)\ne0\), with no pole at \(v_1\).
For example one may predict \(H_2=\Phi(d,H_1)\)
with bounded-degree rational \(\Phi\), even using all
five exposed roots in its coefficients, provided
\[
                 P(V)
  =\Phi(U_1+D_V(y_1),u_1+V)-u_2
\]
is nonconstant and well defined. This excludes forecasts
that inadvertently become constant along the first actual
bottom arc. There is no permission to fit a function to
any of the missing roots.

## 2. Integer quotients and the reverse order for the only troublesome exception

Fix the five roots and a list entry. Write \(G(V)=
U_1-U_2+D_V(y_1)\), a monic integral cubic. At an actual
solution both \(P(v_1)=v_2\) and
\(G(v_1)/P(v_1)=D_{v_2}(y_2)/v_2\) are integers.
Whenever \(v_1\) is determined, \(y_1',v_2\) are known,
and \(D_{v_2}(y_2)=G(v_1)\) is a genuine quadratic
giving at most two \(y_2\)'s; then \(y_2'\) is known too.

* If the reduced rational function \(P=A_0/B_0\)
  has nonconstant denominator, clear both coefficient
  denominators by the same multiplier. At the actual
  \(v_1\), the integer denominator divides the integer
  numerator and hence the nonzero resultant of the
  coprime integral polynomials. A polynomial-height
  nonzero integer has divisor-many signed divisors, and
  each value of the nonconstant denominator has
  boundedly many preimages. This uses only integrality
  of \(v_2\), and gives \(M^{o(1)}\) completions.
* Now \(P\) is a nonconstant polynomial. If \(P\) does
  not divide \(G\) over \(\mathbb Q[V]\), use the second
  integer quotient: cancel the rational gcd of \(P,G\),
  clear both denominators, and apply the same resultant
  proof to its nonconstant reduced denominator.
* If \(P\) divides \(G\) and has degree three, the
  quotient is a constant, so the \(y_2,y_2'\) cofactor
  is fixed. Equation
  \(y_2^2+y_2y_2'+y_2'^2=G/P-k\)
  has only divisor-many actual integer pairs (nonzero
  positive-definite Eisenstein norm), or none if the
  right side is not a positive integer. Each pair
  determines \(v_2\) and hence at most three \(v_1\)'s.

These branches cost \(O_\eta(M^\eta Jn^5)\).
For degree one or two when \(P\) divides \(G\),
**discard the 5-anchor enumeration**. In either case
the monic cubic \(G\) has a rational root, so it has
an **integer** root \(\zeta\); this fact holds regardless
of how \(P\) was chosen on the five anchors. Fix only
the four actual top roots: if \(U_2-U_1\ne0\),
\[
                f(y_1+\zeta)-f(y_1)=U_2-U_1
\]
has divisor-many integer pairs \((y_1,y_1+\zeta)\),
even though the auxiliary root \(y_1+\zeta\) need not
belong to \(A\). Use the nonzero integer gap as a divisor
of the fixed score and a genuine quadratic in the other
coordinate. Therefore only divisor-many \(y_1\)'s
can cause **either** exceptional degree, with no
independence requirement on \(P\)'s coefficients.
Choose \(y_1'\in A\) freely, obtain \(d\), then complete
the second actual nonzero bottom score \(d-U_2\)
by the binary divisor bound. Total cost \(M^\eta n^5\)
irrespective of the forecast menu. If \(U_1=U_2\),
choose the first actual block freely and complete the
second top and bottom scores individually; both are
nonzero, and that degenerate case costs \(M^\eta n^4\).
These exhaust all possibilities, including fractions
that require initial polynomial gcd cancellation.

This is a new place where the stronger timing in the
fully locked proof is unnecessary: there the degree-two
integer root had to be **known before the second top
edge**, to save the genuine light \(B_s\) factor. Here
it is sufficient that an integer root exists, and the
count of the four top roots and an auxiliary score
absorbs that whole obstruction at absolute target
scale.

## 3. Implicit predictions with a nonzero reduced side resultant

The same absolute budget also applies to a list of
**implicit** bounded-degree polynomial predictions
\(\mathcal F(v_1,v_2)=0\) over the five anchors, in
the following nonresonant range. Each \(\mathcal F(V,W)\)
has polynomial coefficient height, is irreducible over
\(\mathbb Q\), and depends on both variables. Require
\(G(V)\nmid \mathcal F(V,0)\) in \(\mathbb Q[V]\)
if \(G\) is irreducible. This holds automatically if
\(\deg_V\mathcal F(V,0)\le2\): the constant-in-\(W\)
polynomial cannot vanish identically, since then
\(W\) would be a factor. One may also factor a supplied
relation and use this statement for any qualifying
two-variable factor; pure horizontal/vertical constant
factors are not covered.

If \(G\) is reducible, it has an integer root and
the **entire** branch costs \(M^\eta n^5\) by the
reverse argument in §2, regardless of the implicit
polynomial. Otherwise the nonresonance assumption
gives coprime \(G(V)\) and \(\mathcal F(V,0)\).
Clear the denominators of \(\mathcal F\). At an
actual solution \(v_2\ne0\), its value divides
both \(G(v_1)\) and \(\mathcal F(v_1,0)\): the latter
follows from \(\mathcal F(v_1,v_2)=0\) modulo
\(v_2\). Hence \(v_2\) divides the fixed nonzero
integer resultant. For each of its divisor choices,
\(\mathcal F(V,v_2)\) is not identically zero
(otherwise \(W-v_2\) is a factor over \(\mathbb Q\));
it gives boundedly many \(v_1\)'s. This proves the
same completion bound. For example, a bounded
power of the second actual length can be prescribed
as a nonconstant quadratic of the first actual
length, including irreducible non-graph relations.
This argument does not eliminate the generic
resonance \(\mathcal F(V,0)\) divisible by \(G(V)\)
for arbitrary implicit predictions. Explicit
rational functions are covered more completely
by §2.

## 4. All genuine algebraic predictions in the whole defect from three anchors

There is a stronger **implicit** cut with an earlier timing.
After exposing only \((x_1,x_1',y_1)\), supply a list of
at most \(J\) fixed-degree, polynomial-height polynomials
\(L(V,H)\) irreducible over \(\mathbb Q\) and depending on
both variables. Keep the true exact \(L(v_1,H_2)=0\).
The total is \(O_\eta(M^\eta J n^5)\), with **no**
nonresonance hypothesis. The coefficients can use real
labels already determined by the three nonzero actual
anchors (such as \(p,q_1\)), not the second top edge or
its unknown labels. This timing is needed for the
following treatment of the resonance, not in §2.

Once both top edges are known,
\(\mathcal F(V,W)=L(V,u_2+W)\) is irreducible
and depends on both variables. It has a nonzero
specialization \(L(V,u_2)\) at \(W=0\), and the
nonzero-resultant count of §3 applies. The reducible
\(G\) sector was already removed at absolute \(n^5\).
For the remaining resonance \(G\mid L(V,u_2)\), work
**before** the top edge is chosen and introduce formal
indeterminates \(U,u\). Divide
\[
     L(V,u)\quad\text{by}\quad
     G_0(V)-U,\qquad G_0(V)=U_1+D_V(y_1),
\]
which is monic in \(V\), in
\(\mathbb Q[U,u][V]\). Its degree-\(\le2\)
remainder is not identically zero: otherwise
substituting \(U=G_0(V)\) would force
\(L(V,u)\equiv0\). Thus one of the three coefficient
polynomials \(R(U,u)\) is nonzero and has bounded degree.
A resonant actual top edge must obey \(R(U_2,u_2)=0\).
The map from its two actual roots to
\((U_2,u_2)\) is dominant over \(\overline{\mathbb Q}\):
for any nonzero length \(u\) the centre form
\[
              4U=u(u^2+3S^2+4k)
\]
takes every algebraic value. The pulled-back
\(R(f(x_2)-f(x_2'),x_2-x_2')=0\) is therefore a
**nonzero plane curve** equation known after the three
anchors and forecast. It contains \(O(n)\) pairs of
actual roots by slicing in one coordinate (the finitely
many identically zero slices also cost \(O(n)\)).
Spend one further factor \(n\) on the first actual
bottom mate \(y_1'\); then \(d-U_2\ne0\) gives
divisor-many second bottom pairs. Thus resonance
itself costs only \(M^\eta J n^3 n n\), at the
target. The proof has not asserted an arithmetic
upper for a general curve in the two remaining
lengths absent a supplied relation.

This applies to forecasts \(L_0(d,H_1,H_2)=0\)
from three anchors: substitute the actual functions of
\(V\) for \(d,H_1\), factor, and use each remaining
irreducible \(L(V,H)\) depending on both variables.
In bounded degree polynomial factor heights are still
polynomial, for example by integer factor height
bounds after a Kronecker substitution that separates
all coefficients of the bounded-degree factors.
A relation that vanishes identically after this
substitution, or a solution on only a univariate
factor, does not fall under the claim.

For example, with
\(N_i=H_i(4d-H_i^3-4kH_i)\), any supplied nonzero
rational multiplier \(c\) in a list of size \(J\)
gives the cut for \(N_2=cN_1\), for **every** \(k\)
in the height range. After substitution the coefficient
of \(H^4\) is \(-1\), so no factor can depend on
\(V\) alone. Substitution of any fixed algebraic
\(H\) leaves the nonzero \(V^4\) coefficient \(-3c\),
because the leading parts of \(D_V(y_1)\) and
\(u_1+V\) are \(V^3\) and \(V\). Thus no factor
can depend on \(H\) alone either, and all factors
are covered. Taking \(c=1\) cuts equal numeric
whole-defect marks; allowing a short adaptive list
of square multipliers cuts those predicted
square-class comparisons. This does not supply a
small list of rational squares for arbitrary equal
squareclasses. The absolute count is for the
unlocked or \(p,d\)-only mean, not the finer fully
locked budget.

## 5. Removal across different rich colours and limits

The count remains valid if both actual blocks must
bear independently chosen crossed labels or distinct
colours; summing all those labels after completion
uses only the nonzero actual gap divisor bounds.
The normalized polynomial can vary in the record after
affine depression and common-sign restriction; only
polynomial heights enter the divisor and coefficient
bounds.

Compare to the true \(p,d\)-only lower
\(\gg T/(P^2(\log n)^{O(1)})\) in the
[two-scale hierarchy](paired-both-open-four-exclusive-primes.md).
For \(T\ge n^{5+\delta}\), \(P=n^a\), global forecast menus
with \(J\le n^{\delta-2a-\xi}\) and a fixed strict margin
can be removed there, even when **all four** crossed
primes are different. One may add such comparisons to
the \(p,d\)-weighted bad-pair budget and hence to its
cross-colour cluster sampling in both directions.
The fully locked predictor theorem separately controls
the internal comparisons at its finer scale; the
coarser global bound cannot be substituted at that scale.

This theorem is a sufficient **predicted-dependence**
cut, not an inference about unpredicted lengths.
A divisor \(v_2\) of the varying integer \(G(v_1)\)
does not automatically constitute a rational function
of \(v_1\) from a small supplied list. Constant functions,
unavailable auxiliary labels, and arbitrary adaptive
divisor choices are not covered.


The [exact finite fixture](../experiments/fully_locked_horizontal_predictor_checks.py)
also checks a true rational predictor with nonconstant
denominator, an implicit resonance with an explicit
nonzero pulled-back top-edge equation, and the two
leading-coefficient tests for whole-mark multipliers.
These are algebra and finite examples, not additional
distribution assumptions.
