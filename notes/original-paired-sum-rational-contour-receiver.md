# True paired-sum curves as a source-adaptive fifth-scale receiver

**Strongest statements (§§6–7).** After seeing each actual source four-word,
it suffices to supply \(L\) bounded-degree curves in the two true target
paired sums. The resulting captured count is \(O(M^\epsilon(1+L)n^5)\)
at **all** heights, not merely at \(M\asymp n^2\). This asserted
supply is still absent for the general problem. Section 7 allows either
true factor of each dyad score, and a further score/root reading under
an explicit coprimality test. The preceding fixed
contour and line approaches are retained below for their independent
pencil and real-geometric forms.

**Proved conditional receiver.** Let \(f\) be a fixed integral
cubic, \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\). On each ordered
four-word use the two actual paired sums \(u=x_1+x_2\), \(v=x_3+x_4\).
Given a **single fixed nonconstant rational function**
\(\Psi(U,V)=A(U,V)/B(U,V)\) of bounded degree over \(\mathbb Q\), charge
only the original equal-score octets for which \(\Psi(u,v)\) is defined
on both sides and has the same exact rational value. Their count is
\[
     \ll_{f,\deg\Psi,\epsilon} M^\epsilon
        \bigl(n^5+n^4\sqrt M+n^3M\bigr).                    \tag{1}
\]
In particular it is \(M^\epsilon n^5\) at critical height
\(M=n^{2+o(1)}\) (adjust \(\epsilon\)). The coefficients of \(\Psi\)
may move with \(M\). There is no low-fold or raw-energy assumption.
This includes a fixed ratio of paired sums, even though its level
lines have varying slope. It does **not** assert such an invariant
of the unrestricted stock.

## 1. Choosing the two paired sums gives a finite exact receiver

Put \(d=x_1-x_2\). The actual pair score satisfies
\[
 4\bigl(f(x_1)+f(x_2)\bigr)
   = 8f(u/2)+(3a u+2b)d^2 ,
\]
where \(a,b\) are the cubic/quadratic coefficients of \(f\).
Thus fixed \(u,v\) and fixed total score \(z\) give one diagonal
conic in the two integer differences. Its nonzero level with both
quadratic coefficients nonzero gives \(O_{f,\epsilon}(M^\epsilon)\)
possibilities, uniformly in \(u,v,z\). This uses the
[norm-equation bound](original-nonaffine-rational-score-chart-gate.md#4-fixed-degree-implicit-charts-including-all-irreducible-conics),
including the indefinite case.

Here is a separate payment for all degenerate target words.
Depress \(f\) about \(\xi=-b/(3a)\), and set \(C=2f(\xi)\).
For the binary score at \(s\ne C\), the integer depression
\(r=3a x+b\) factors it, up to a fixed scale, as
\((r_1+r_2)(r_1^2-r_1r_2+r_2^2+\kappa)\ne0\).
It has \(O(M^\epsilon)\) representations by the divisor bound.
At \(s=C\) it has \(O(n)\), via reflected pairs and a bounded
positive-definite level. Consequently any one four-score \(z\)
has \(O(M^\epsilon n^2)\) words: sum the binary counts against
their complement, separating the at most two central scores.

A target dyad with sum \(2\xi\) gives score \(C\) and has at most
\(n\) choices. If \(z\ne2C\), its complement is a noncentral binary
score, costing at most \(M^\epsilon n\) targets per source word.
At \(z=2C\) the fixed four-score cap suffices on both sides.
Otherwise degenerate means the diagonal conic has level zero.
Its midpoint equation is \(2f(u/2)+2f(v/2)=z\). For \(z\ne2C\)
apply the same binary divisor argument to the integral cubic
\(8f(U/2)\); there are \(O(M^\epsilon)\) midpoint pairs, each
with \(O(n)\) actual target words (fix the first root to determine
its dyad, then solve the second square reading). At \(z=2C\) the
fixed four-score cap again suffices. Thus any octets with a
degenerate shore cost \(O(M^\epsilon n^5)\) in total.

## 2. Nonlinear components and affine energy

Use only the remaining words. For a rational reading \(e\)
a level is \(A(U,V)-e B(U,V)=0\), degree bounded in terms of
\(\deg\Psi\). It is nonzero because \(\Psi\) is nonconstant.
On absolutely irreducible degree \(\ge2\) components
[Bombieri--Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf)
gives \(O(M^{1/2+\epsilon})\) paired-sum points.
A rational irreducible component that splits geometrically
contributes only intersections of its conjugates, hence \(O(1)\)
rational points. A line that has at most one genuine paired-sum
point is also harmless. For each source word its exact level
supplies only a bounded number of those components and hence
\(O(M^{1/2+\epsilon})\) remaining target words by §1. This costs
\(O(M^{1/2+\epsilon}n^4)\) on either shore.

For a fixed integer linear coordinate \(c u+d v\) with both
\(c,d\ne0\), the energy of the score and this coordinate is
\[
 \int_{\mathbb T^2}|F_c(\theta,\lambda)|^4
                    |F_d(\theta,\lambda)|^4\,d\theta\,d\lambda,\qquad
 F_j=\sum_{x\in X}e(\theta f(x)+\lambda j x).
\]
Cauchy and the Haar-preserving integer multiplication of
\(\lambda\) bound this by the eighth moment for \((x,f(x))\).
The integer change \(r=3ax+b\) shows equality of the raw first
sum and \(f\)-sum is equivalent to equality of the \(r\)-sum
and \(r^3\)-sum. Split positive and negative \(r\) by
Minkowski (the negative part uses \((\theta,\lambda)\mapsto
(-\theta,-\lambda)\)); \(r=0\) costs at most one term.
[Lai--Wu v2, Theorem 1.1](https://arxiv.org/html/2611.32210v2)
then gives \(O(M^{7/15+\epsilon}n^4)\), with no size bound on
the nonzero integer coefficients \(c,d\). One may instead use
the sixth/tenth-moment interpolation from
[Hughes--Wooley](https://arxiv.org/abs/1911.12262)
for \(O(M^{1/2+\epsilon}n^4)\).

For an axis coordinate, equality of \(u\) on paired shores
costs \(O(M^\epsilon n^4)\) directly. Group two ordered dyads
with common \(u\) by their score contrast \(h\). At \(h\ne0\)
the identity
\[
 4h=(3au+2b)(d_1-d_2)(d_1+d_2)
\]
makes the number of genuine contrast records \(O(M^\epsilon)\)
by signed divisor counting and determination of the four roots
from \(u,d_1,d_2\). At \(h=0\) the noncentral dyads contribute
\(O(n^2)\) via bounded multiplicity and the central row at most
\(n^2\). Convolution with the score contrast of the other two
dyads has total \(n^4\) mass and zero mass
\(T_4(X)\ll M^\epsilon n^2\), by the ordinary binary divisor
estimate. This proves the axis payment.

## 3. Rational levels have only a finite remainder and at most one pencil

Keep a line component only if it contains at least two genuine
integer paired-sum points in the box where \(B\ne0\), as the
others were paid in §2. It then has integer primitive coefficients
of polynomial height. Every such geometric line belongs to only
one value \(e\), since otherwise \(B\) would vanish there.

If only one level has such lines, there are boundedly many.
If every two lines from distinct levels are parallel, all lines
are parallel (use one line from each of two different levels).
Their individual score energies sum to at most the total energy
of the common fixed linear coordinate, paid in §2.

Otherwise take two nonparallel lines from distinct rational
values. Their intersection \(O\) is a rational point of polynomial
height and a basepoint \(A=B=0\). In fact *any* two intersecting
lines from distinct values must meet at a basepoint. Since the
numerator and denominator are coprime, there are only
\(O_{\deg\Psi}(1)\) such points by Bézout. Every line at another
level which is not through \(O\) therefore either joins two
different basepoints on the two chosen lines or is parallel to
one and meets the other at a basepoint; there are only boundedly
many such lines. Add the at most \(2\deg\Psi\) lines at the two
chosen levels to the finite remainder. Any individual remainder
line is paid by the fixed linear coordinate energy in §2.
It remains to pay arbitrary lines through the one rational
pencil centre \(O\).

For each level \(e\), each score \(z\), split its ordered-word
count among its at most \(\deg\Psi\) rational lines, breaking
ties. Cauchy bounds the squared total by \(\deg\Psi\) times the
sum of the individual squared line counts. Thus there is no
assumption that the two shores use the same line in their level.

## 4. Exact pencil payment in physical integers

Write \(O=(A_0/D_0,B_0/D_0)\), with integral \(A_0,B_0,D_0\)
and \(D_0>0\) of polynomial height. Exclude the two axis lines
through \(O\) (paid in §2), so each genuine paired sum on any
remaining pencil line has both signed shifts
\[
 U'=D_0u-A_0,\qquad V'=D_0v-B_0
\]
nonzero. Split into dyadic shells \(R\le\max(|U'|,|V'|)<2R\).
There are \(O(\log M)\) shells. Put \(g=\gcd(U',V')>0\).
The primitive integer direction length in supremum norm is
\(\max(|U'|,|V'|)/g\). Thus on its whole line in the box there
are \(O(1+Mg/R)\) integer paired sums. The exact score count on
this line for any \(z\) is \(O(M^\epsilon(1+Mg/R))\) by §1.
For each source word at this paired sum this bounds the number
of equal-score target words on its line. Hence the sum of
individual line energies is bounded by \(M^\epsilon\) times
\[
 n^4+\sum_{\text{shells }R}\frac{M}{R}
              \sum_{(u,v)\text{ in shell}} r(u)r(v)\,g ,
 \qquad r(u)=\#\{(x,y)\in X^2:x+y=u\}.                    \tag{2}
\]
This expression overcounts by using *all* paired sums in a shell.

Use \(\gcd(U',V')=\sum_{d\mid U',\,d\mid V'}\varphi(d)\).
For the shell upper bound take the enlarged separate intervals
\(0<|D_0u-A_0|,|D_0v-B_0|<2R\). Let \(R_{d,u}\) and \(R_{d,v}\)
be their raw pair weights subject to \(d\) dividing the
respective shifted coordinate. For fixed first root \(x\), its
companion is restricted to an interval of length \(4R/D_0\)
and, when solvable, one integer residue modulo
\(d/\gcd(d,D_0)\). Hence
\[
 R_{d,u}\ll n\left(1+\frac{R\,\gcd(d,D_0)}{D_0d}\right),
 \qquad \frac{M d}{R}R_{d,u}\ll nM
 \quad (d\le2R).
\]
On the other side \(\sum_d R_{d,v}\ll_\epsilon M^\epsilon n^2\)
by the divisor count for the nonzero, polynomial-height
shift \(V'\). Thus each shell costs \(O(M^\epsilon n^3M)\).
Absorb the logarithmic number of shells in \(M^\epsilon\) and
combine with §§1--3. This proves (1) on the actual integers;
there is no reduction from a modular strand to a physical line.

**Boundary.** Nonconstancy and exact conservation of one
single low-degree rational function on both shores are substantial
hypotheses. Approximate residue directions, target-chosen slope,
and separate changing functions on source and target do not give
this receiver. We have not supplied the conserved contour for
any general excess stock.

## 5. Stronger: source-adaptive paired-sum curves, with no affine exception

The fixed-contour proof is not the limit of the receiver. **For each
actual source four-word separately**, allow a list of \(L\) arbitrary
realized rational-coefficient plane curves of degrees bounded by
\(D_*\) in the *target* paired sums \(u,v\), with no requirement that
another source use the same curves or level. Only count original
target words lying on at least one supplied curve. The resulting
bound is
\[
        O_{f,D_*,\epsilon}\bigl(M^\epsilon(
                  n^5+L n^5+L n^4\sqrt M)\bigr).
        \tag{3}
\]
Thus \(L=M^{o(1)}\) suffices at \(M=n^{2+o(1)}\). The rational
contour equality above is the one-curve special case
\(A(U,V)-\Psi(u_{\rm src},v_{\rm src})B(U,V)=0\). The proof that
follows does not need the bivariate restriction theorem or any
information on shared levels. It is a different, source-local
divisor argument.

We again pay degenerate scopes globally as in §1. Also remove
the entire exceptional total score \(z=2C=4f(\xi)\), at
\(O(M^\epsilon n^4)\) by the fixed four-score cap. The nonlinear
curve components are paid per source by §2, so consider one
rational affine line with at least two actual integer points.
Take its primitive form \(A_1 u+B_1 v=C_1\); its coefficients
have polynomial height from the two points. An axis line, say
\(u\) fixed, has \(O(M^\epsilon n)\) exact-score targets: choose
one member of its dyad, which determines the other, and use
the binary divisor count for the complementary dyad. If that
complementary score is central, at most two choices of the first
member produce it unless the fixed dyad is itself central; the
latter case is already paid or has a noncentral complement.
A line with at most one actual paired-sum point is even simpler.

Suppose \(A_1B_1\ne0\). Fix the first target root \(x\in X\).
Now \(u(v)=(C_1-B_1v)/A_1\) and the second target root is
\(u(v)-x\). The second dyad difference \(d\) satisfies
\[
 A_1^3(3av+2b)d^2=G_x(v),\qquad
 G_x(T)=4A_1^3\{z-f(x)-f(u(T)-x)-2f(T/2)\}\in\mathbb Z[T].
\]
This is a polynomial of degree at most three. Let
\(v_c=-2b/(3a)=2\xi\). Outside the already paid second central
dyad, \(3av+2b\) is a nonzero integer. By polynomial remainder
modulo this same integer it divides the *fixed integer*
\[
                      K_x=(3a)^3G_x(v_c).
\]
Indeed \((3a)v\equiv-2b\) modulo \(3av+2b\); multiplying the
evaluation of a polynomial of degree at most three by
\((3a)^3\) clears all denominators. The height of \(K_x\) is
polynomial. If \(K_x\ne0\), the divisor estimate gives only
\(O(M^\epsilon)\) values of \(v\); \(u(v)\) and the other
three target roots then have at most two possibilities each
\(v\), by the one square equation.

Finally \(K_x=0\) means
\[
 f(x)+f(u(v_c)-x)=z-2f(\xi).
\]
The expression on the left, as a polynomial in \(x\), is
quadratic with leading coefficient \(3a u(v_c)+2b\).
If it is constant, then \(u(v_c)=v_c\) and the constant
is \(2f(\xi)\), contrary to \(z\ne4f(\xi)\).
Thus at most two raw roots \(x\) are exceptional. For each
one choose its first dyad companion in at most \(n\) ways;
this determines \(v\), and the remaining square again has
at most two solutions. The whole moving line is therefore
paid by \(O(M^\epsilon n)\) targets, uniformly in its slope.
This gives (3). Neither a source-only such curve nor a
fixed conserved contour is supplied by the original score
equation alone.

## 6. A resultant removes the height restriction for every adaptive curve

In the setting of §5 the answer improves to
\[
                        O_{f,D_*,\epsilon}\bigl(M^\epsilon(1+L)n^5\bigr).
\]
There is no \(n\)-versus-\(M\) hypothesis. No determinant-method
point count, restriction theorem, or supplied line factorization is
needed. Again remove the total score \(z=4f(\xi)\) globally using
the fixed four-score cap. Separately pay degenerate central target
dyads: with one central dyad and this total score excluded its
complement is noncentral, so costs \(O(M^\epsilon n)\) per source.

First replace a supplied curve by a polynomial of the same degree
bound with **integer coefficients of polynomial height**, retaining
all of its actual paired-sum points in the box. Take the rectangular
evaluation matrix of monomials \(U^iV^j\) of degree \(\le D_*\) at
these integer pairs. By the supplied relation it has deficient rank.
Pick a maximal independent row set, solve the homogeneous
system by minors (or an unused zero column), and clear denominators.
The row entries are polynomially bounded, there are a bounded
number of columns, and the new nonzero polynomial vanishes on
all the same points, possibly more.

Any factor in one variable which passes through one of the true
integer pairs can be replaced here by its numerical axis
\(U=u_0\) or \(V=v_0\), and paid by §5. Strip these factors, plus
\(V-v_c\) if it is present with \(v_c=2\xi\) nonintegral, by
synthetic division and clearing the fixed denominator. The
coefficient height stays polynomial. The remaining polynomial
\(C_*(U,V)\), if it is nonconstant, has no identically zero
horizontal or vertical specialization at an integer hit, and
\[
                 C_0(U)=(3a)^{D_*} C_*(U,v_c)\in\mathbb Z[U]
\]
is nonzero.

Fix the actual first target root \(x\in X\), and put
\[
 G_x(U)=4(3a)^3\{z-f(x)-f(U-x)-2f(\xi)\}\in\mathbb Z[U].
\]
For an actual surviving pair of paired sums \(u,v\), apply
remainder modulo \(D_v=3av+2b\ne0\) to the original equations.
The chart \(C_*(u,v)=0\) implies \(D_v\mid C_0(u)\).
The true target score equation makes
\(4[z-f(x)-f(u-x)-2f(v/2)]\) a multiple of \(D_v\)
(the second dyad difference squared), so it also implies
\(D_v\mid G_x(u)\). These are divisibilities of genuine
integers: in each polynomial evaluation use
\((3a)v\equiv-2b\pmod{D_v}\), then clear the indicated bounded
power of \(3a\).

When \(C_0\) is a nonzero constant it already bounds the choices
of \(v\) by the divisor estimate. Otherwise, if
\(R_x=\operatorname{Res}(C_0,G_x)\ne0\), the integral resultant
identity gives \(D_v\mid R_x\); all degrees are bounded and
\(R_x\) has polynomial height. Hence there are \(O(M^\epsilon)\)
possible \(v\), then \(O_{D_*}(1)\) possible \(u\) from
\(C_*(U,v)=0\), and at most two choices for the last pair via the
same square equation.

If \(R_x=0\), some complex root \(\tau\) of \(C_0\) obeys
\[
                    f(x)+f(\tau-x)=z-2f(\xi).
\]
Unless \(\tau=2\xi\) this is a genuine quadratic in \(x\),
so yields at most two actual integers per \(\tau\).
At \(\tau=2\xi\), it would require the removed score \(z=4f(\xi)\).
Thus there are only \(O_{D_*}(1)\) exceptional \(x\)'s. For
each choose its companion in at most \(n\) ways, giving its
actual \(u\). Now there are only \(O_{D_*}(1)\) possible \(v\)
by the absence of an axis component through a true point, and
again at most two second dyad solutions. Altogether any one
curve has \(O(M^\epsilon n)\) targets per source. This proves
the upgraded bound and also upgrades (1) for every rational
contour.

The same divisor argument allows a weaker source-side
certificate: a nonzero bounded-degree integer polynomial
\(C_0(U)\) of polynomial height with
\(3av+2b\mid C_0(u)\), instead of a true curve. For this
version one must additionally bound the *actual* \(u\)-lifts
per \(v\) by \(M^\epsilon\) in the nonexceptional case, e.g.
if every root of \(C_0\) modulo each prime dividing
\(|3av+2b|\) is simple and \(|3av+2b|\asymp M\):
Hensel and CRT give at most \(D_*^{\omega(|3av+2b|)}\)
residue classes and only \(O(1)\) lifts per class. For exceptional \(x\) one fixes \(u\) by
its true first dyad; any \(u\) with \(C_0(u)\ne0\) gives
divisor-many \(v\), and the \(O(1)\) roots \(C_0(u)=0\) give
at most \(O(M^\epsilon n)\) by the binary score estimate after
that dyad is fixed. Both variants still need genuine
pre-target supply; a polynomial inferred from the same
already examined target is not a certificate.

## 7. Either true dyad factor, and an extra score reading

The same all-height receiver can use either of two different
algebraic readings of each dyad, rather than just its sum.
It also allows one of the four actual target roots to enter
the early rule through a bounded-degree formula.

Write \(f(t)=at^3+bt^2+ct+e\), replace the alphabet by
\(3aX+b\), and remove the constant in \(27a^2f\). Thus in
this section use \(F(t)=t^3+(9ac-3b^2)t\). Put
\[
 A(x,y)=x+y,\qquad B(x,y)=x^2-xy+y^2+9ac-3b^2,\qquad
 F(x)+F(y)=AB .
\]
The two factors determine the ordered pair up to interchange,
even over \(\mathbb C\), since they determine its sum and product.
Choose either factor \(P\) on the first target dyad, either factor
\(Q\) on the second, and write \(W=QQ^*\) for the true second
dyad score. Here stars denote complementary factors. At total
score \(z\), the part \(z=0\) and the targets with a zero dyad score
are paid as in §6. On other targets all four factors are nonzero.

An early menu of \(L\) bounded-degree curves \(C(P,Q)=0\) for
each source costs \(O_{f,D,\epsilon}(M^\epsilon(1+L)n^5)\),
for each of the four factor choices. More generally the same
bound holds on early charts \(C(X,P,Q,W)=0\) (where \(X\)
will be the first true target root), provided
\[
  \gcd_{\mathbb C(X)[Y]}
  \bigl(C(X,P(X,Y),0,0),\,F(X)+F(Y)-z\bigr)=1.       \tag{9}
\]
If \(C\) has no explicit \(X\), a sufficient condition is
\(C(P,0,0)\not\equiv0\). For a two-factor curve one may
always strip a vanishing \(Q=0\) axis to meet it, without
removing any surviving targets. A general chart can fail (9);
a formula for the late root **must** pass this coprimality
test, not merely be nonzero before specialization.

To see the sufficient condition, any common root would give
\(P=\tau\) for one of the finitely many roots of \(C(P,0,0)\)
and \(P^*=z/\tau\). The case \(\tau=0\) is excluded by \(z\ne0\).
Each such pair of factors allows at most two actual or complex
ordered first dyads, so cannot support generic \(X\).

The height reduction from §6 still applies while preserving
(9). Take a small-integer kernel basis of the evaluation
matrix on the true chart points. For each irreducible factor
of \(F(X)+F(Y)-z\) over \(\mathbb C(X)\), the condition that
this factor divide the specialized chart is a proper linear
subspace of the coefficient kernel (the supplied chart
avoids it). To avoid all these subspaces, combine the basis
vectors with coefficients \(1,s,s^2,\ldots\) for one bounded
integer \(s\): each forbidden subspace excludes only a
bounded number of \(s\)'s. Thus all later coefficients have
polynomial height, uniformly in the original chart.

Fix the true first root \(x\). Let \(R(X)\) be the resultant
in \(Y\) of the two polynomials in (9), taken over
\(\mathbb Z[X]\) by their actual degrees before specializing
\(X\). It is a nonzero bounded-degree integer polynomial.
For a true target with first companion \(y\), the common
divisor \(Q\) divides both specialized polynomials at
\((x,y)\), because \(W=QQ^*\), and hence divides \(R(x)\)
by the integral resultant identity. The \(O_D(1)\) exceptions
\(R(x)=0\) are paid by choosing the actual \(y\) and applying
the noncentral binary score divisor bound on the remaining
dyad. For other \(x\), choose \(Q\mid R(x)\) in
\(O(M^\epsilon)\) ways. The polynomial
\[
        C\bigl(x,P(x,Y),Q,z-F(x)-F(Y)\bigr)
\]
then determines \(y\) up to bounded possibilities, unless it
is identically zero in \(Y\). Once \(y\) is known, both last
dyad factors are fixed and recovery is up to interchange.

To pay the identically-zero cases, pick any nonzero coefficient
\(E(X,Q)\) in \(Y\) of the same expression before specializing
\(X,Q\). Such an \(E\) exists: if that full expression were
identically zero, specializing \(Q=0\) and working modulo
\(F(X)+F(Y)-z\) would contradict (9). Thus these cases lie on
one early mixed curve involving the true first root and the
selected last dyad factor. Any bounded-degree mixed curve
\(E(x,Q)=0\) is itself an all-height fifth-scale receiver.
Strip numerical axes (pay them by fixing a first root or
by fixing a dyad factor, then choosing one companion and
using the binary score divisor bound), and strip \(Q=0\).
Now \(E(X,0)\) is nonzero. Fix the true **second** root \(y\)
and take the resultant in \(X\) of \(E(X,0)\) with
\(F(X)+F(y)-z\). It is nonzero for all but boundedly many
\(y\): for each fixed root \(\tau\) of \(E(X,0)\) the
equation \(F(y)=z-F(\tau)\) has at most three solutions.
Outside the exceptions, the divisibility by \(Q\) first
gives divisor-many \(Q\)'s, then the mixed curve gives
boundedly many \(x\)'s, and \(W/Q\) fixes the remaining
factor. Exceptions are paid by choosing \(x\) and using
the binary score bound. These arguments cost
\(O(M^\epsilon n)\) for each early menu item, with no
positivity or height-ratio assumption.

No matching menu in either of these enlarged classes is
supplied by this proof. In particular, adding the two raw
swap-difference marks and then squaring can produce an
equation which vanishes on \(Q=W=0\); that operation alone
does not pass (9).

## 8. True projection fibres and same-native adaptive conic pencils

There is also a uniform **true fibre cap**, regardless of how many
different native score readings the fibre could carry. At fixed
integer score \(z\) and a fixed quadratic factor \(B\) of either
dyad, the full word has \(O(M^\epsilon)\) true lifts, outside the
zero-score cases already paid. Indeed
\((2x-y)^2+3y^2=4(B-\kappa)\) gives divisor-many first pairs
(including their order), and the other dyad has a fixed nonzero
integer score. For two prescribed raw sums \(U,V\), use
\[
 3U d_1^2+3V d_2^2=4z-U(U^2+4\kappa)-V(V^2+4\kappa),
 \qquad d_i=\text{true pair difference}.
\]
On a common-sign tail this definite norm gives the same bound.
For a signed alphabet the nonzero right side has the same bound
via a split or real quadratic norm. The possibly larger split
zero fibres lie on the explicit bounded-degree curve given by
vanishing of the right side, and its whole contribution is
already paid by §6.

These norm counts are uniform in polynomial-height integer
coefficients. For a binary norm equation with nonzero right side,
the corresponding algebraic integer generates an ideal dividing
the ideal of its nonzero integer norm. There are divisor-many
ideal choices; for each, the generators differ by units. In a
real quadratic field the two real conjugates are polynomially
bounded and their product is a nonzero integer, so only
\(O(\log M)\) unit powers fit, uniformly by the lower bound
on a fundamental unit greater than \(1\). The imaginary case has
at most six units and the split case is ordinary factorization.

A useful fixed reading with exact self cost \(O(M^\epsilon n^4)\)
on the whole unmarked true equation is
\([B^r:U^s]\) on a positive tail, for any fixed coprime \(r,s>0\).
Fix the four complementary roots; their score difference fixes
a nonzero first-binary difference \(v\). Equal readings imply
\(B_i=g_B k_i^s,\ U_i=g_U k_i^r\), \(i=1,2\), by normalizing the
two gcds and comparing prime valuations. Then
\(v=g_Bg_U(k_1^{r+s}-k_2^{r+s})\).
The two gcds and \(k_1-k_2\) are chosen by divisors; the remaining
nonconstant fixed-degree polynomial fixes \(k_2\) up to boundedly
many choices. Given its two factors a dyad has at most two lifts.
The \(v=0\) stock costs \(O(M^\epsilon n^4)\) by the ordinary
binary energy. This includes \(B/U^2\) for the nonpure cubic;
it need not be a function of the raw root ratio.

### 8.1. An independently testable pencil in every old cell

Keep the native prime \(p\asymp n\), the **true** four-score \(z\)
and the native first-dyad score tag \(t\bmod p\); do not replace
the true \(z\) with a residue. Normalize the cubic as in §7
and normalize the tag consistently. Suppose the native root
residue loads \(n_r\) obey \(\sum_r n_r^2\le Ln\), where
\(L=M^{o(1)}\) denotes arbitrarily small power losses. As in the
[marked projective estimate](../checkpoints/original-owner-projective-fourier.md),
write \(r_{z,t}\) for the cell size and \(W_p=\sum r_{z,t}^2\)
for the marked stock. Use the positive transformed tail so
that complementary true dyad scores do not vanish. The finite
excluded roots can be charged on typically marked inputs:
the full unmarked stock involving any fixed such root costs
\(Ln^5\) by the binary divisor argument, and marking it at a
typical \(p\) costs \(L(n^5/p+n^4)\) by divisor averaging and
the exact binary-score self. This does not use a maximum residue
fibre bound.

In every cell choose a projective reading on the first two
true roots,
\[
           [N_{z,t,p}(x,y):D_{z,t,p}(x,y)],
\]
where \(N,D\) are linearly independent rational polynomials
of degree at most two and polynomial height. They may depend
on the entire old cell and on \(p\), but not on the subsequently
chosen independent prime \(q\). Require the generic conic in
this pencil to be both nonparabolic and nonsingular, i.e. neither
the discriminant of its homogeneous quadratic part nor the
homogeneous three-variable conic determinant is the zero
polynomial in the projective label. The two determinants have
degrees two and three, hence there are at most five exceptional
members. Undefined \([0:0]\) is contained in one further
nonzero member.

Every ordinary member has \(L\) true ordered prefix roots.
For clarity, write a primitive equation as
\(Ax^2+Bxy+Cy^2+Dx+Ey+F_0=0\); a bounded invertible integral
change lets \(A\ne0\). Set
\(\bar a=4AC-B^2,\ \bar b=4AE-2BD,\ \bar c=4AF_0-D^2\).
The equation becomes
\[
 (2\bar a y+\bar b)^2+
 4\bar a(2Ax+By+D)^2
       =\bar b^2-4\bar a\bar c .
\]
The two hypotheses make \(\bar a\) and the right side nonzero.
Apply the uniform norm bound above. The complementary nonzero
binary score is fixed from the cell \(z\), so the true number
of full owners per exact reading is still \(L\).

The exceptional prefix curves can be deleted
**on this same native ledger** even if chosen separately in
each cell. For \(t\ne0\), the modulus-\(p\) score equation is
\[
 U(U^2+3d^2+4\kappa)=4t .
\]
It is absolutely irreducible for \(p>3\): over
\(\overline{\mathbb F}_p(U)\) the required square for \(d^2\)
has a simple pole at \(U=0\), and the original equation is
primitive in \(d\). A nonzero primitive integral exceptional
conic remains a nonzero polynomial modulo \(p\); it intersects
the cubic in at most six residue pairs by Bézout. The bounded
union selects \(O(1)\) possible ordered true-root residue pairs
per cell. If \(m_{z,t,u,v}\) counts owners with that ordered
residue pair, then
\[
 \sum_{z,t,u,v}m_{z,t,u,v}^2\le
 T_4(\sum_r n_r^2)^2\le Ln^4 .
\]
Indeed fix the four actual prefix roots in a pair of owners;
their remaining pairs have one fixed score difference and thus
at most \(T_4\) choices. Cauchy bounds the exceptional stock
by \(Ln^2\sqrt{W_p}\), regardless of real phase. At \(t=0\),
for a first root residue there are at most three possible
second residue classes, and the reverse degree is also at
most three. Thus there are \(O(\sum n_r^2)\) actual prefixes
with this tag; fixing two such prefixes as above gives
\(W_p(t=0)\le Ln^4\).

After these deletions the exact reading self in the native
cells is at most \(L\sum_{z,t}r_{z,t}\le Ln^4\).
At a typical independent \(q\), divisor-averaging the nonzero
integer projective determinants gives
\[
       \sum_{z,t,a}m_{z,t,a}(q)^2\le L(W_p/q+n^4).
\]
The Cauchy/ordinary operator-norm test in the linked projective
estimate therefore applies to these **old-cell-adaptive**
readings, including its \(O(L(W_p/\sqrt q+n^4\sqrt q))\)
signed bound for any test matrix of norm \(O(\sqrt q)\).
In the true excess regime at \(p\asymp n\), the pruned stock
is already power-smaller than \(T/p\). Frequencies and phases
are still on the stipulated physical displacement. Nothing
forces an oscillatory pencil test for the unperturbed winner.

For example the pencil may use
\([B+\lambda U+\mu:U^2]\) with any rational cell choices
\(\lambda,\mu\) except \((0,-\kappa)\).
The possible exceptional labels are the linearized member
and, at most, a discriminant-zero member. The excluded
isotropic family is instead the fixed raw-ratio shape
\( (x^2-xy+y^2)/(x+y)^2\), whose exact self can be estimated
by the fixed raw-ratio argument when used as one common reading.
