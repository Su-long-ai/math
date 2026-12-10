# Positive scalar quartet levels: Hadamard plane bounds, and a sharp parabolic boundary

This is an undilated integer count at the original shared score \(H\), without any prime, amplitude, ordinary progression, or predicted individual root. It gives globally summable subfamilies of the original eighth count, but does not supply a covering forecast on the general excess.

Make the fixed depression and integer-affine change of raw coordinates and write \(f(z)=z^3+\kappa z\). Work on its positive wing, with \(z\in E\subset[1,M]\); take out the fixed finite initial roots if needed so that \(f(z)>0\) and is strictly increasing. For a fixed original cubic this removal costs \(L n^5\) unmarked (one prescribed physical root costs \(\int |F|^7\le T_4^{1/4} T_8^{3/4}\ll L n^5\) from the cubic difference bound \(T_4\ll L n^2\) and the trivial \(T_8\le n^4 T_4\)). A negative original leading coefficient is handled by the sign change after depression. As usual \(n=|E|, L=M^{o(1)}\). Write \(m_H=\#\{\mathbf z\in E^4:\sum f(z_i)=H\}\), so \(T_8=\sum_H m_H^2\). On a positive level all its raw inputs have height \(M_H=\min(M,O_f(1+H^{1/3}))\).

## 1. True plane slices and the improved Hadamard line slices

For **any** affine two-plane in the four original raw coordinates, the number of positive integer quartets on that plane at exact score \(H\) is
\[
                         \ll L M_H^{1/2}.                            \tag{1}
\]
If the leading binary cubic of \(\sum f(z_i)\) on the plane has nonzero discriminant, this improves to \(L M_H^{1/3}\). Neither assertion uses density, common placement, or any uniform bound on arbitrary plane sections of the input. If the plane has fewer than three affinely independent actual points on the level, it has at most two actual points: strict convexity along any line in the positive orthant forbids three same-height points. Otherwise those three actual integer points specify a rational plane of polynomial height. Parametrize the plane by two independent **actual raw coordinates**, so both parameters range over intervals of lengths \(O(M_H)\), regardless of the formula for its other coordinates.

Here is the counting argument, including its real degeneracies. The plane cut of the original level has degree at most three. Its Hessian at each actual positive point is strictly positive definite on the plane: along any nonzero true direction \(d\) the second derivative is \(6\sum_i z_i d_i^2>0\). Therefore:
* No real line component can contain a positive point. A factor of degree two with nonsingular homogeneous quadratic part has only \(L\) candidate integer points in polynomial-height windows by completing the square, followed by the quadratic norm/divisor bound (split or nonsplit). If its norm constant is zero it gives at most a point or a pair of real lines; those lines again carry no physical points. If the whole equation drops to degree two, positivity at a true solution implies its constant Hessian is positive definite, so this case is already bounded by \(L\).
* If an absolutely irreducible cubic remains, use [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) at cost \(L M_H^{1/3}\). An absolutely irreducible conic costs \(L M_H^{1/2}\) by the same theorem, but in the indicated nonsingular-leading-cubic case its homogeneous part is nonsingular: it divides the highest cubic with three distinct complex projective factors. The norm bound then applies. All rational factors have polynomial height by the fixed-degree factor height bound. For an irreducible rational polynomial which splits geometrically, an integer point lies on all conjugates of its factor (at most a bounded number of points unless a common factor); for reducibility of degree two or three this is just the intersection of distinct factors. There is no uncontrolled constant depending on the choice of plane.

Now write the **actual** Hadamard readings
\[
 S=z_1+z_2+z_3+z_4,\quad u=z_1+z_2-z_3-z_4,\quad
 v=z_1-z_2+z_3-z_4,\quad w=z_1-z_2-z_3+z_4 .
\]
The exact identity is
\[
              16H=S^3+3S(u^2+v^2+w^2)+6uvw+16\kappa S.               \tag{2}
\]
An arbitrary affine **line in \((u,v,w)\)** has at most
\[
                              L M_H^{1/3}                             \tag{3}
\]
original positive quartets at score \(H\). If the values of \((u,v,w)\) are fixed, any two corresponding raw tuples differ by a common translation, and therefore have different scores on the increasing wing; there is at most one at this actual \(H\). Thus when there are at least two points on the line, it is determined by two actual integer Hadamard readings and has polynomial height. Take one varying Hadamard coordinate \(t\) as the genuine integer parameter and write \((u,v,w)=b+t d\). The other genuine parameter \(S\) is integer, both lying in physical boxes of size \(O(M_H)\). The highest binary cubic in (2), after restriction, is
\[
               S^3+3\|d\|^2 S t^2+6d_1d_2d_3t^3 .
\]
It has nonzero discriminant: with \(t=1\) it is a depressed cubic with positive linear coefficient, one real root and two distinct complex conjugates. In the reducible line-times-conic branch any remaining conic has positive definite leading quadratic, so gives only \(L\) points. This proves (3) even for arbitrary real line forecasts. The lopsided affine plane estimate [Heath–Brown, as stated in Browning–Heath-Brown equation (3)](https://arxiv.org/pdf/math/0506497) improves the absolutely irreducible case to \(LW^{1/3}\) when the varying Hadamard coordinate is restricted to a genuine interval of length \(W\) and \(S\) lies in an interval of length at most \(O(M)\). Indeed the latter variable has nonzero \(S^3\) coefficient after either translation; if \(S\) is itself shorter, the ordinary square bound is at least as good. This does not allow an arbitrary short window in \(S\) to be treated as short in the varying Hadamard coordinate when the coefficient of \(t^3\) vanishes.

## 2. A direct charge on original four-against-four counts

Given any entire left original quartet of score \(H\), predict arbitrary \(J_H\) Hadamard lines for the right true quartet, independently for each left quartet. By (3) the number of accepted **original** eight-root records is at most
\[
                      L\sum_H m_H J_H M_H^{1/3}.                     \tag{4}
\]
If merely arbitrary two-planes in the four raw variables are offered, replace the exponent by \(1/2\), with useful discriminant-dependent improvement above. In particular at \(M\asymp n^2\), (4) covers \(J_H\lesssim n^{1/3}\) conditional predictions for the full \(L n^5\) budget, with no additional revealed right root.

One numerical forecast can encode \(L\) such lines. Take two independent integer-affine forms \(A,B\) in \((u,v,w)\), with polynomial-height coefficients, and forecast their **nonzero** product. The product divisor list determines the \(L\) possible actual pairs of values of \(A,B\), each specifying a line. The same is true of an arbitrary nondegenerate binary quadratic norm prediction in \((A,B)\) at nonzero norm, or a translated irreducible ellipse or nonparabolic hyperbola with coefficients of polynomial height. Even genuinely arbitrary real coefficients on an irreducible ellipse/hyperbola are permitted here: five distinct actual integer points (no three collinear) determine its projective equation via a fixed-minor interpolation of polynomial height; cases with at most four points are harmless. A split zero norm or zero product is not a free forecast of two simultaneous values.

For example, for the two **same-sign** pairs the individual within-pair gaps are \(j=z_1-z_2\), \(k=z_3-z_4\), different from the directed score-chord gaps obtained by reflecting a negative shore. Then \(j^2-k^2=vw\), so (4) prices arbitrary short lists of actual nonzero squared within-pair gap imbalance. Directly, fixing \(j^2-k^2\ne0\) determines \(L\) gap pairs by factoring \((j-k)(j+k)\). The two raw pair sums \(s,t\) then genuinely satisfy
\[
     s^3+(3j^2+4\kappa)s+t^3+(3k^2+4\kappa)t=4H.
\]
For \(H\ne0\) this binary cubic is absolutely irreducible: a possible complex line factor would have \(t=-\zeta s+c,\ \zeta^3=1\), but its quadratic coefficient forces \(c=0\), and its constant forces \(H=0\). The price again \(L M_H^{1/3}\). In this particular fixed matching, the case \(j^2-k^2=0\) directly costs \(L n^5\) unmarked over all \(H\): fixing three of its four true raw roots determines the fourth up to the two signs, so at most \(O(n^3)\) possible actual quartets; each score has at most \(Ln^2\) opposing quartets by two-root fixation and the binary sum factorization. Do not import that zero-level charge to zero loci with arbitrary adaptive coefficients.

A related genuine inverse is immediate: if \(T_8\ge n^{5+\delta}\), actual levels with \(m_H\ll n^{1+\delta}\) account for at most a small fixed fraction (pick the constant using \(\sum m_H=n^4\)). On every remaining heavy physical level, for **every** choice of two independent Hadamard projections, the number of true joint labels is \(\gg m_H/(L M_H^{1/3})\), by (3), hence at least \(n^{1/3+\delta}/L\) at critical height. This is a necessary dispersion of the true level itself, not a supply of a short menu or an upper on the rest.

## 3. A sharp critical-height obstruction for arbitrary raw planes

The \(1/2\) in (1) cannot be replaced by \(1/3\), even at an actual positive level with **all raw roots private**, polynomial critical height \(M\asymp n^2\), and two genuine independent affine readouts. Choose large \(N\equiv0\bmod5\), integer \(0.26N\le t\le0.28N\), and put
\[
 q=\frac{13N^2}{5}-10t^2,\quad w=5Nt,\qquad
 \mathbf z(t)=(q+w,\ q-w,\ 2N^2-q,\ 3N^2-q).
\]
All four roots are positive, with four disjoint size ranges: the first roughly \(3.23N^2\), the second in \([0.416,0.624]N^2\), the third in \([0.076,0.184]N^2\), the fourth in \([1.076,1.184]N^2\). Each coordinate is strictly monotone on the parameter interval. Thus the actual alphabet of all these roots has \(n\asymp N,\ M\asymp N^2\), and every row is private. Two true affine readouts are \(S=5N^2\) and \(z_3-z_4=-N^2\), with nonzero fixed product. At \(H=35N^6+5\kappa N^2\), the exact score equation on this raw plane is
\[
                   3q(2w^2+5N^2q-13N^4)=0.
\]
The real line factor \(q=0\) has no positive point, as predicted; the real conic is a parabola that has \(\asymp\sqrt M\) actual private integer points. This also explains why retaining the nonsingular-leading-cubic gate in the improved case is not cosmetic. It is only one rich level of size \(\asymp n\), not a counterexample to the main eighth-moment bound.

Ordinary integral Markoff descent does not replace the above argument: normalizing (2) gives rational coordinates \(-2(u,v,w)/S\), not fixed integral Markoff variables. Unscaled Vieta changes \(w\) to \(-2uv/S-w\). The actual quartet \((1,2,4,8)\) has \(S=15,(u,v,w)=(-9,-5,3)\); its three individual mutations are \(11,43/5,-9\). Each enlarges the absolute value of the changed coordinate, one is nonintegral, and the \(w\)-mutation leaves the genuine positive raw orthant. Standard Markoff integral descent therefore neither preserves the needed alphabet nor gives a uniform count for these actual positive original levels.

## 4. Exact true-root regression

[GitHub Actions 48615134111](https://github.com/Su-long-ai/math/actions/runs/48615134111), job 149397783981, passed [the full exact source](https://github.com/Su-long-ai/math/blob/ba0898dc63c1e1c0d1bf7552df651516352d7ace/experiments/support-positive-hadamard-plane-forecast-and-sharp-parabola.py): 335,790 full positive Hadamard/paired-score identity rows, 3,000 mixed rational affine slices, and three actual disjoint-root parabolic families at \(\kappa=0,-7,13\). The largest finite panel has 2,004 original alphabet roots and 501 private positive quartets on the same raw plane and original level. These arithmetic checks do not claim to test the asymptotic determinant theorem or an unrestricted \(n^5\) upper.

## 5. Unmarked global charge for the entire two-active parabolic family

There is one geometric family which does not require predictions at all. Take the union over all rational raw two-planes whose score-$H$ plane cut factors as an affine line and an irreducible parabola, with exactly two active coordinates in the line direction. The plane and coordinate permutation may be chosen after seeing the actual octet. Then all positive quartets in this union number at most $Ln$ at each $H$, and attaching an arbitrary opposite original quartet of score $H$ costs
\[
                       \sum_H (Ln)\,m_H\ll Ln^5.                       \tag{5}
\]

To see this, the line factor is rational: the irreducible real parabola remains geometrically irreducible, so the unique linear factor is Galois invariant. Its rational direction, up to permutation and rescaling, is $D=(1,-1,0,0)$, since only two coordinates are active and their two cubes have sum zero. The quadratic term of the score along this line forces the first two coordinates of its basepoint to sum to zero, so write the line $(t,-t,c,d)$. Its constant term gives
\[
                     H=c^3+d^3+\kappa(c+d).
\]
Let $U$ be the repeated leading direction of the parabola. It is rational because the quadratic leading part of the rational parabola has rank one. The leading restricted binary cubic has the line direction as one simple root and $U$ as a double root (the coincident-direction case is excluded below). More explicitly, if the directions were equal, the cubic and its derivative in any in-plane direction $V$ would vanish at $D$, giving $\sum D_i^2 V_i=V_1+V_2=0$. In that case $z_1+z_2=0$ identically on the plane, eliminating all positive points. Discard this case. Therefore
\[
                 \sum_i U_i^3=0,\qquad
                 \sum_i U_i^2 D_i=U_1^2-U_2^2=0 .
\]
If $U_1=-U_2$ (including both zero), then $U_3=-U_4$ and the entire homogeneous cubic vanishes on the plane, contrary to its having exact degree three. Otherwise $U_1=U_2=a\ne0$. The classical Euler theorem on the impossibility of a nonconstant three-term arithmetic progression of rational cubes gives $U_3=U_4=-a$ from $U_3^3+U_4^3=-2a^3$. See [Euler, Elements of Algebra, Part II §247](https://www.hlevkin.com/hlevkin/90MathPhysBioBooks/Math/Euler/ElementsOfAlgebra_LeonhardEuler_Edition2015.pdf#page=403), and clear denominators to pass from integers to rationals.

Thus, in physical coordinates, the plane is exactly
\[
                      (y+t,\ y-t,\ c-y,\ d-y).
\]
Any true positive integer point makes $y=(z_1+z_2)/2>0$ and makes $2c=2z_3+2y$, $2d=2z_4+2y$ positive integers. Since
\[
             8H=(2c)^3+(2d)^3+4\kappa(2c+2d),
\]
the positive integer $2c+2d$ divides the nonzero integer $8H$. At each divisor, the product, hence the two integers up to order, is fixed by the sum of their cubes. This produces only $L$ candidates for the actual plane, up to the constant number of raw permutations. On each plane one actual root $z_3$ reads $y$ and $z_4$, and fixing the exact score gives a quadratic in $t$ with nonzero coefficient $6y$, at most two completions. This proves (5).

Fermat's cubic theorem rules out exactly three active coordinates in a rational line direction with zero cube sum. The four-active direction case is not treated by (5), and the irreducible-cubic plane cuts and quartets with no common cut remain outside this unmarked global charge.
