# A pure quadratic cover on the original switched score coordinate

This keeps the true first chord score, not a separate
literal endpoint or auxiliary modular colour. It
complements the [physical-source uniform delayed pack](support-uniform-delayed-branch-pack.md)
and the [independent branch bank](support-independent-branch-bank-square-root-sources.md).
The random-pack part on later branches works for
either cubic; the explicit first quadratic is pure.

Use the actual normalized \(P(X)=X^3+\kappa X\),
stored edge \((X,Y,A,B)\), same exact \(t=P(X)-P(Y)+P(A)-P(B)\ne0\),
and original \(a_e=P(X)-P(Y)\). The original pair
has \(p\mid t\), \(q\mid a_e-a_f\ne0\), \(q\nmid t\),
retains the same \(q\)-colours \(a_e,a_e-t\) and
all four original pads. Keep the admissible
smooth physical switch and finite endpoint projection
gates as in the linked notes.

## 1. Delayed branches measured in the original score coordinate

For a first exact edge \(e_0\) and fixed score
\(s\), the virtual physical first endpoints
\((W,U)\) satisfy
\[
            K_{e_0}(W,U)=0,\qquad P(W)-P(U)=s .
\]
There are at most nine finite such pairs for
any finite \(s\). For \(s\ne0\) the second plane
cubic is absolutely irreducible (test a putative
line), and proportionality would force the
forbidden cancelling shape \(A_1=A_2=\alpha-1\).
For \(s=0\) and \(\kappa\ne0\) it has a diagonal
line and the conic
\(3W^2+3W(U-W)+(U-W)^2+\kappa=0\).
The diagonal never lies on the nonzero-level
switch. The conic is irreducible and meets the
diagonal at a finite point, so it cannot be a
component of the switch either. For the pure
cubic the extra zero-score lines are \(U=\omega W\);
substitution is homogeneous of degree three
minus the same nonzero constant, so no line is
a component. These statements also apply in
the corresponding good fields.

The delayed score branch polynomial of a marked
edge followed by a bounded true tail can be
taken as
\[
 \operatorname{Res}_U\!\left(
   Q_{\rm tail}(U),\ \operatorname{Res}_W(
       K_{e_0}(W,U),\,S-P(W)+P(U))\right).
\]
Here \(Q_{\rm tail}\) is the physical finite
branch-transport polynomial in the previous note.
Constant leading coefficients make the two
resultants nonzero, with bounded degree and
polynomial height: one may also take the product
of the linear polynomials in \(S\) over all
finite root pairs. Every root of this exact
score palette leads to a virtual first-endpoint
pair and then to a finite branch on some later
edge of the tail. Points at physical infinity
cannot contribute a delayed branch: the finite
physical endpoint projections have simple
poles there and remain unramified along the
tail. Own ramification of the first score map
is a separate palette, not included here.

Thus the uniform pack proof adapts to this
**same original score base**. For a fixed
interpolation polynomial \(F(a,S)\), and after
the same \(k\) preceding physical edges are
exposed, the mark's exact \(a_e\) and full
profile are already known. For any of at most
\(\deg_S F\) selected scores, find the at most
nine virtual endpoint pairs and transport them
through the already exposed tail prefix.
Then invoke the next-edge rooted physical
exact branch result, exactly as before.
The same trace, conditional pack union, good
q-prime and collective interpolation budgets
apply. The reference palette may include any
preselected polynomial-height bounded
own score-branch support, not just its delayed
part. One can make both finite physical and
score delayed tests uniform in the same pack
by a finite union before picking it. This
still relies on a native contour supplier in
the original graph; it doesn't infer a full
trace upper from disjointness over this base.

## 2. Pure own score: two finite branches determine the true shape

For \(\kappa=0\), with \(r=(U-W)/W\) and \(j=S/t\),
the original score map factors through the
degree-two rational function
\[
            j=-\,\frac{r^2+3r+3}
                        {A_2r^2+3A_1r+3\sigma},
                  \qquad \sigma=\alpha-1 .
\]
The numerator and denominator have no common
root under the retained physical leading
root-of-unity gate: \(r+1\) at such a root
would be a nontrivial cube root of unity and an
infinity slope of the switch. The quadratic
equation in \(r\) has discriminant three times
\[
      \delta(j)=I j^2+2Jj-1,\qquad
      I=3A_1^2-4\sigma A_2,\quad
      J=3A_1-2A_2-2\sigma .
\]
Use good \(q>3\) with \(I\ne0\) and the retained
shape gates. The two score branch values are
distinct and finite (a degree-two tame cover
of \(\mathbb P^1\) has two ramification
contributions). The constant \(-1\) means
the unordered pair of literal branches
determines the coefficients. With
\(u=2L+\alpha-1\) one computes
\[
 J=1-\frac{\alpha}{2}(3u^2+\alpha^2+1),\qquad
 I=1-2J-\alpha^4 .
\]
This fixes \(\alpha^4\), then \(u^2\) for each
admissible \(\alpha\), hence at most eight
genuine shapes. Neither \(j=0\) nor \(j=1\)
is a branch under the genuine gates.

In particular, on a marked pair with the same
two quadratic score branches modulo its actual
\(q\), the reference's **exact** \(I,J\)
supply at most eight **pre-q** algebraic shape
forecasts: take fourth roots of its \(\alpha^4\)
and the displayed square roots. All degrees
and heights are bounded; exclude only attached
coefficient/degree exceptions as in the
[pre-q arc shape catalogue](support-pre-q-arc-source-catalogue.md).
The same original q-row resultant then costs
\(n^{5+o(1)}\) actual atoms globally on that mask.
Alternatively at fixed \(q\) and reference,
for each of the at most eight shapes solve
the two precise virtual first-endpoint equations
at the retained absolute q-colour \(s\ne0\);
there are at most nine endpoint choices each.
That gives the local \(O_k(EQ)\) cost even for
a q-dependent pack, before the original pad
upper bound, when \(Q\ll E n^{-c}\).

## 3. One named score branch and its exact critical diagonal

Put
\[
       h=Y-X,\quad m=A-B,\quad K=A+B-X-Y .
\]
The pure quadratic score branch polynomial in
its unnormalized score \(S\), after multiplying
by \(t^2h^4\), is exactly
\[
 {\cal D}_e(S)=-h^4(S-t)^2-m^4 S^2+
                 mh(3K^2+m^2+h^2)S(S-t).
\]
Both ordinary gaps are nonzero and
\(\gcd(h,m)\mid t\) by the exact binary scores.
A fixed exact algebraic branch \(S_0\ne0,t\)
therefore fixes each of the two gaps up to
\(M^{o(1)}\) possibilities: reduce modulo \(m\)
and \(h\), respectively, and clear algebraic
denominators/norm as in the exact ordinary
branch divisibility. These nonzero bounds
use the actual \(S_0\)'s automatically bounded
degree and height when it hits. With a first
actual root fixed, \(h\) gives its mate, and
fixed \(m\) and the other exact nonzero score
give at most two midpoint choices. Thus this
is a rooted exact one-score-branch bound.

For a bounded-degree polynomial-height
**moving** exact condition \(F(a,S)=0\),
a true first score-branch label on a heavy
fixed-\(t\) carrier requires **both**
\[
                             F(0,0)=F(t,t)=0 .
\]
Indeed modulo \(m\) one has \(a\equiv t\)
and the raw branch polynomial reduces to
\(-h^4(S-t)^2\); the exact common-root
resultant forces \(m\) to divide a power of
\(t\) times \(F(t,t)^2\) if the latter is
nonzero. Pad its degree if it drops at
\(a=t\), as in the virtual-fibre proof.
Mod \(h\) similarly gives \(a\equiv0\),
\(-m^4S^2\) and \(F(0,0)^2\).
In either case a fixed true ordinary gap
and one literal root give \(n^{1+o(1)}\)
edges, by the other chord score fibre.
An irreducible affine line through both
points is \(S=a\).

Even this diagonal is thin. In characteristic
zero, or at good \(q\) on actual unit
\(X,h,m\), the actual \(j=a/t\) is a
quadratic score branch exactly when
\[
 \Phi=(X^2+XY+Y^2)(A+B)
                      -(A^2+AB+B^2)(X+Y)=0 .
\]
For proof, vary \(h\) at fixed \(W=X\)
and fixed \(\alpha,L\), so the derivative
condition on the ratio \(a/t\) is
\(a_h t = a t_h\).
Writing \(b=a-t=P(B)-P(A)\), it gives
\(hY^2 b=a(A^3-B^3-X(A^2-B^2))\).
Cancel the true nonzero \(X,h,m\) to get
the displayed condition. Equivalently
the two cubic cofactors divided by their
respective ordinary sums share value \(R\).
At an exact hit, positivity gives nonzero
ordinary sums and
\[
 t=R(X^2-Y^2+A^2-B^2).
\]
The numerator of reduced \(R\) divides \(t\).
Also \(\gcd(X^2+XY+Y^2,X+Y)\mid X^2\).
So for fixed actual \(X\) the first
cofactor divides \(tX^2\) up to sign;
choose it by divisors, then its actual
mate by a quadratic, then the other chord
by its exact nonzero score. The diagonal
costs \(n^{1+o(1)}\) in the true cell.

The modular diagonal at the **actual**
q-colour is paid globally at fifth scale
as well. If \(\Phi\ne0\) exact, the
original q satisfying \(\Phi\equiv0\)
attaches to this nonzero polynomial-height
integer per first block; at fixed q and
original score colour choose one partner
actual endpoint, its mate modulo q (at
most bounded choices on the whole-q
support), and use the remaining exact
chord score. If \(\Phi=0\) exact, use the
rooted bound at each \(t\) and pair with
the original exact-level populations
whose total is at most \(n^4\).
Attach the original native \(p\mid t\)
and switched \(q\mid a_e-a_f\ne0\) by
divisors. All four pads remain original.
In particular this is not a new prime
chosen to avoid a critical fibre.

## 4. Independent quadratic score tests and the remaining supply

A bank of \(J\) distinct unordered pairs
of quadratic score branches has at least
\((\sqrt{8J+1}-1)/2\) independent
geometric square classes. Indeed identify
a quadratic's branch parity with one edge
joining its two branch values. A spanning
forest has rank equal to vertices minus
components; with rank \(r\), a simple
graph has at most \(r(r+1)/2\) edges.
This gives an actual independent subbank
over the **common score coordinate**, not
over unaligned literal sources. It can be
used in the bounded-moment argument of
the linked independent bank: for \(r\)
independent squareclasses, any nonempty
squarefree product is nonsquare over the
algebraic closure, so its quadratic
character has a Weil bound in each fixed
moment. At most four colour values can
have more than half the discriminants
zero, by the degree-two root count.
Consequently for a fixed selected bank,
the \(q\)-colours at which every quadratic
has an \(\mathbb F_q\)-rational fibre
number \(O_m(q/r^m+\sqrt q)\), in fixed
even moment \(2m\). A rational point of
a true physical cover implies this
quadratic condition. Ramified fibres need
not be silently treated as empty.

This conclusion needs a bank chosen
without already selecting the one score
it is to predict. The original weighted
overlap only supplies banks inside its
same-q-score buckets; that choice alone
does not give a weighted saving from the
above bound. Likewise the virtual
two-point cut does not remove arbitrary
nonlinear moving rational-score carriers.
The scalar eighth bound is still open.

[Exact original-score identity and true critical branch regression](../experiments/check_support_pure_score_quadratic_decoder.js).
