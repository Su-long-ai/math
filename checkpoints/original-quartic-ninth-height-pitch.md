# Height–pitch payment for four connected ninth fibres in class four

**Supplied divisors only.** At critical height \(M\le n^{2+o(1)}\)
and fixed excess \(T\ge n^{5+\delta}\), \(\delta>1/12\), this
pays a class-four true-score surface with all four heads
geometrically connected of degree nine, with arbitrary lower terms.
This short resultant argument avoids the coefficient-line case
splits. It does not supply such a surface, cover the other
class-four footprints, or bound the unrestricted scalar moment.

Use signed depressed coordinates \(g(x)=x^3+\kappa x\) and the
true weight transfer of [the four pencils](original-signed-four-pencils.md),
with the actual real two-dimensional crossing and the original
\(r_H,T\). The fixed boundary order is one at every head, since
\(3(4-v_i)=9\). Thus the top defining section on the Fermat
surface is a nonzero scalar times \(\Pi=\prod X_i\). Subtract
the appropriate multiple of the ambient score equation to make
this a polynomial identity at top degree. For a rich rational
supplied surface, bounded-size evaluation minors in this
degree-four gauge give a defining integer polynomial
\[
          P_H=\alpha\Pi+P_3+P_2+P_1+P_0,\qquad \alpha\ne0,
                                  \quad\text{height }M^{O(1)}.
\]
Indeed any additional vanishing section not containing the
surface would have only \(O(n)\) actual grid points on its
proper bounded-degree intersection, below the rich threshold.
This also justifies polynomial-height coefficient reads after
clearing the fixed denominators in the depressed score.

## 1. Primitive full cut, height of its top, and planar projection

At a good actual head anchor \(x_i=x\) of true ternary score
\(K=H-g(x)\), the affine specialization is cubic and defines
a geometrically integral degree-nine curve. Remove any chosen
remaining pure cube by subtracting its coefficient times
the ternary score polynomial. After clearing the fixed
denominators we obtain an integer cut. Put \(d_i(x)\) for
the content of the **full** cut (including all lower
coefficients), and \(Q_i\) for its primitive quotient.
Write \(h_i(x)=\|Q_{i,3}\|\) for the norm of its homogeneous
cubic top, not the height of a top polynomial made primitive
separately. Up to a common fixed scale the coefficient of
the product of the other three raw variables is
\[
                              \frac{\alpha x+U_i}{d_i(x)},               \tag{1}
\]
where \(U_i\) is the specified distinct triple coefficient of
\(P_3\). Passing between the finitely many pure-cube gauges
changes the full content and the top norm by bounded factors:
the subtraction coefficients and its inverse have only fixed
denominators since \(K\) is a true score in a fixed lattice.
Equivalently use the particular omitted pure-cube gauge for
a projection whenever it is needed.

Project to any two raw variables of the ternary curve,
eliminating the third \(w\). Its projective center is the raw
\(w\)-axis at infinity, not on the Fermat cubic. Thus the
projection is finite and the curve's degree is the degree of
the image times the generic map degree. Use the gauge in which
\(w^3\) was removed; the score is monic of degree three in \(w\)
and the cut has \(w\)-degree at most two. Remove the at most
one anchor per level with \(\alpha x+U_i=0\), at cost \(Ln\).
The coefficient of \(w\) is then nonzero of degree at most two
in the two image coordinates (it contains their product).
Initially projection degree is at most three by the monic
score, hence the image has degree at least three. This cutoff
prevents the nonzero \(w\)-coefficient from vanishing identically
on the image; the generic fibre therefore really satisfies a
nonzero polynomial of degree at most two over its function field.
The map degree is then one since it divides nine. The affine
plane image is geometrically integral degree nine. In any
fibre there are at most three true raw lifts by the score.

The plane polynomial is proportional to the resultant of
the affine ternary score and \(Q_i\) eliminating \(w\).
This resultant has total degree at most nine, and its top
is the resultant of the two homogeneous cubic tops. This
follows, for example, by scaling the other variables by a
common parameter, scaling \(w\) correspondingly in the
monic cubic, and taking the coefficient of degree nine in
the product over its three roots. The top resultant is
nonzero: the Fermat cubic is irreducible, and the cut's
nonzero top, with \(w^3\) absent, cannot be a scalar
multiple of it. The same argument on the compact unit
sphere in this fixed gauge shows the norm of the top
resultant, homogeneous of degree three in \(Q_{i,3}\), is
\(\gg h_i(x)^3\) over the reals.

Clearing fixed denominators of the score requires only a
bounded multiplier for the resultant. Its integer content
is uniformly bounded. At any good prime the reduced
ternary score has absolutely irreducible Fermat leading
form and so is itself irreducible for **every** \(K\);
the cut is primitive with \(w^3\) absent. Since the score
is monic, they cannot have a common factor over the
fraction field in the projected variables. Thus the
resultant is not zero as a polynomial mod that prime.
At each of the finitely many bad primes the pairs
\((K,Q_i)\) range in a compact set (the true \(K\)'s lie in
a fixed \(p\)-adic bounded lattice, and the cut coefficient
vector is \(p\)-adically primitive). Their resultant
coefficient vector depends continuously on this pair
and is never zero over \(\mathbb Q_p\):
the homogeneous Fermat leading cubic is absolutely
irreducible in characteristic zero, and the cut has
\(w\)-degree at most two. Compactness therefore bounds
the content valuation uniformly at every such prime.
No bound on the originally supplied real coefficient
height is used. The primitive plane image equation of
degree nine consequently has top norm \(\gg h_i(x)^3\).

## 2. A high top, or two short actual integer rows

Set \(B=M^{3/4}\). If \(h_i(x)\ge B\) at some head of a
credited owner, group by such a head (four choices).
[Ellenberg–Venkatesh, Remark 2](https://math.stanford.edu/~akshay/research/tdd.pdf#page=6)
bounds actual integral points on an irreducible plane
curve of degree \(d\) in a box of size \(M\) by
\[
              O_{d,\epsilon}(M^{1/d+\epsilon}\|F_d\|^{-1/d^2}
                                      +M^\epsilon)
\]
for its primitive defining polynomial. For a fully primitive
version of that remark, first make a bounded integer translate
with nonzero \(F_0\), without changing the top norm or content.
Choose a prime \(B_0\asymp M\) not dividing the polynomial-height
integer \(F_0\), and homogenize to \(\sum_j B_0^j t^{d-j}F_j\).
This form is primitive: for primes other than \(B_0\) scaling
preserves the original content, and at \(B_0\) the constant piece
is a unit. Proposition 1 of the same paper on the points
\([u:v:B_0]\) gives the displayed estimate since the form's
norm is at least \(B_0^d\|F_d\|\). Apply this to the actual
plane image with \(d=9\). Including the at most
three true lifts, the marked owner count per such anchor
is at most
\[
                   L M^{1/9}\,B^{-3/81}+L
                         \ll L M^{1/12}.                                \tag{2}
\]

Otherwise all four primitive top norms of this owner are
at most \(B\). For each head, fix its global pure-cube
gauge before evaluation at the head. After clearing only
the fixed score denominators, let
\(\widetilde Q_i(x;Y)\) denote the integer cut with the
head still a variable. Its coefficient vector is a list
of bounded-degree integer polynomials in \(x\). One of them
is the affine polynomial \(\alpha x+U_i\) of (1)
(up to a fixed global scale, which can be included in
\(\alpha,U_i\)).

Some other coefficient polynomial \(F_i(x)\) is not divisible
by \(\alpha x+U_i\). Otherwise the full global polynomial
\(\widetilde Q_i\) factors by \(x_i+U_i/\alpha\). On the
ambient true score threefold it equals \(P_H\) up to the fixed
scale, since the cube-gauge subtraction was a multiple of
that score equation. The irreducible degree-twelve \(W_H\)
would then be contained either in the vertical hyperplane
or in the remaining polynomial factor of degree at most
three. Neither contains \(W_H\): their intersections with
the score cubic, when proper, have degree at most nine;
the gauge and the nonzero leading quartic also exclude a
remaining score-multiple factor (otherwise the entire cut
is redundant). Thus the fixed integer
\[
                         \mathfrak R_i
                      =\operatorname{Res}_x(\alpha x+U_i,F_i(x))
                          \ne0
\]
is of polynomial height. The full specialized content
\(d=d_i(x)\) divides this integer by the integer Bézout
identity for the resultant. It follows that \(d\) has
only \(L\) possible values even if all stationary cubic
and quadratic coefficients vanish.

For each such \(d\), the low top bound and (1) give
\[
                   \alpha x+U_i\equiv0\pmod d,\qquad
                        |\alpha x+U_i|\ll Bd .
\]
These restrict \(x\) to one integer progression of step
\(d/\gcd(d,\alpha)\) and length \(O(B)\) in its progression
coordinate. The interval in \(x\) of length
\(O(Bd/|\alpha|)\) contains at most \(O(B)\) such steps.
All four heads give this exact restriction, so choose any two
usable slots and delete a different head \(i\). Fix its true anchor and the
actual desired ternary curve. Project to the two usable
slots as in §1, and use each of their \(L\) possible
progressions. Rescale both progression coordinates
independently to true integers of size \(O(B)\).
Irreducibility and degree nine of the plane image are
unchanged under this nonsingular affine change. The
uniform affine curve bound in the box \(B\) yields
\(L B^{1/9}=L M^{1/12}\) such words, including the true
lifts and the subpower number of progression pairs.
The progressions are allowed to depend on the true \(H\)
and the deleted anchor; the estimate holds separately
on every actual marked incidence. Only the actual
short grid is counted, not the full curve outside it.

## 3. Use the improved cap in the true crossing

The coloured high and low cases have the same per-anchor
marked cap \(LM^{1/12}\). If their weighted stock were
substantial, carry out the ordinary four-pencil selection
on that stock (one dyad, then actual rich witnesses).
A chosen rich witness at a given marked incidence has
at least \(r/L\) marked words in the **retained** stock,
so either (2) or the short progressions imply
\(r\le LM^{1/12}\) in that selection. It is not necessary
that the short progressions agree across copies of the
same physical curve, nor that the entire ambient count
on it be small below this cap. The usual repeated-curve
term uses only the inclusion of the selected rich words
in a true resultant chart, which is unchanged.

On the original weight dyad, the second crossing would
contradict
\[
            \frac{Ns^3}{Q_0^2}
       \ge \frac{TR}{Lrn^6}
       \ge \frac{T^2}{Lrn^{10}}
       \ge n^{2\delta-1/6-o(1)} .
\]
This proves the claimed payment. Its high-height step
uses the primary affine integral estimate and an exact
primitive resultant, not a numerical coefficient
calibration. No new finite experiment is claimed.
