# A fixed rational contour in true paired sums pays the fifth scale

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
