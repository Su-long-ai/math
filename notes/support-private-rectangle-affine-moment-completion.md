# Private rectangle completion at unequal or moving lower moments, from one genuine split prediction

**An arithmetic cut for any original hard rectangle dyad.** On the actual four-edge witness stream in the [original induced-necklace reduction](support-induced-true-score-necklace-with-holes.md), suppose the eight witness roots are distinct. The alternating cubic score sum is zero, as always. Unlike the [equal-moment balanced-split result](support-private-rectangle-balanced-split-prediction.md), the ordinary and quadratic moment differences now need **not** vanish or even be constant. Fix three roots on one alternating shore. If its two actual lower-moment defects and one *opposite* balanced ordinary split are prescribed affine functions of its unread fourth root, with the split nonconstant, there are \(M^\epsilon\) true completions per actual triple and prediction. The coefficients may be chosen after reading those three roots, have polynomial height, and be selected from subpower-many predicted triples of affine functions. Hence this entire class has \(M^\epsilon n^3\) real codes in all original \(U\)-dyads together. No change to the ambient difference support, extra scalar summation, or hypothetical movement of actual roots is used. This does not supply those prediction menus for unrestricted original rectangles.

## 1. Exact nonlinear data, affine prediction and the one divisor

Use the [two-arc convention](support-induced-necklace-witness-half-moment-transfer.md): the oriented complementary witnesses in order are \((u_i,v_i)\), \(i=0,1,2,3\), giving \(\mathbf x=(u_0,v_1,u_2,v_3)\), \(\mathbf y=(v_0,u_1,v_2,u_3)\). Thus \(\sum P(x_i)=\sum P(y_i)\), and the ordered witnesses alone reconstruct the original code, without first knowing the ancestor \(t\). The choice of which left root is last and which split on the right is used costs only finitely many orderings. Write \(z=x_4\), \(p_j(\mathbf x)=\sum_i x_i^j\) and analogously on the right. The hypothesized *joint* prediction, made with only \(x_1,x_2,x_3\) read, is
\[
 h(Z)=p_1(\mathbf y)-p_1(\mathbf x),\qquad
 q(Z)=p_2(\mathbf y)-p_2(\mathbf x),\qquad
 a(Z)=y_1+y_2-y_3-y_4
\]
at \(Z=z\), where \(h,q,a\in\mathbb Q[Z]\) have degree at most one and \(a\) has nonzero slope. No equation is asserted at hypothetical points outside the qualifying selections. For a general fixed cubic \(P(X)=c_3X^3+c_2X^2+c_1X+c_0,\ c_3\ne0\) clear coefficients if necessary. Equal cubic score fixes the pure degree-three moment difference as \(-(c_2q+c_1h)/c_3\). In particular the three proposed right moment polynomials have the shapes
\[
 s(Z)=\sigma Z+s_0,\quad
 r(Z)=Z^2+r_1Z+r_0,\quad
 v(Z)=Z^3+v_1 Z+v_0.
\]
The absence of a quadratic term from \(v\) is important. If, for instance, a genuine quadratic defect were allowed, the last argument would not apply as stated.

On the true right pair partition let \(U=y_1+y_2,\ V=y_3+y_4,\ X=y_1-y_2,\ Y=y_3-y_4\). The first and split predictions define the rational affine polynomials \(U=(s+a)/2,\ V=(s-a)/2\). The moment equations become exactly
\[
 X^2+Y^2=B:=2r-U^2-V^2,\qquad
 U X^2+V Y^2=C:=\tfrac13(4v-U^3-V^3).
\]
If \(a(z)=0\), recover the at most one candidate \(z\) immediately. In general for any fixed \(z\) the whole right moment list determines only \(M^\epsilon\) true right quartets. Indeed, its Hadamard product is determined by these moments as in the previous note; the product is either nonzero and divisor-many, or zero and two reflected pairs with fixed sum of squared radii. If the radii are both zero there is only one quartet. The same observation deals with any other bounded list of exceptional \(z\)'s.

At \(a(z)\ne0\) put \(F=C-VB\); then \(X^2=F(z)/a(z)\). Clear a single common rational denominator to view numerator and denominator as integer polynomials, retaining the exact integral ratio \(X^2\). Unless \(a\mid F\) as polynomials over \(\mathbb Q\), the nonzero resultant is divisible by the evaluated integral denominator at every possible \(z\). It has polynomial height. Divisor counting gives \(M^\epsilon\) integers \(z\), since the integral denominator is nonconstant linear. After fixing each \(z\), one recovers both squared gaps from the two displayed equations (at most four sign choices). There is no separate divisor for an invented anchor or for a modulus.

## 2. When the division is exact, one genuine sign is enough

In the remaining branch define \(Q_X=F/a,\ Q_Y=B-Q_X\). Both have degree at most two and have polynomial-height coefficients; set \(\alpha=[Z^2]Q_X,\ \beta=[Z^2]Q_Y\). We do not assume that either quadratic is a square polynomial. If \(\alpha<0\) or \(\beta<0\), use that equation. With nonzero discriminant the elementary [uniform quadratic norm proof](support-private-rectangle-balanced-split-prediction.md#3-the-one-factor-case-needs-a-genuine-quadratic-norm) costs \(M^\epsilon\) integers \(z\). With zero discriminant the negative leading coefficient makes that polynomial nonpositive on the real line, and zero at at most one point. This also works for negative or mixed actual root ranges.

Suppose instead both \(\alpha,\beta\ge0\). Write \(u=[Z]U,\ w=[Z]V\) and take the four real numbers
\[
 s_i\in\left\{(u+\sqrt\alpha)/2,\ (u-\sqrt\alpha)/2,\
             (w+\sqrt\beta)/2,\ (w-\sqrt\beta)/2\right\}
\]
with multiplicity. The polynomial identities \(Q_X+Q_Y=B\) and \(UQ_X+VQ_Y=C\) imply exactly
\(\sum s_i^2=1,\ \sum s_i^3=1\), by reading the original moment equations in degrees two and three. In particular \(|s_i|\le1\), and \(s_i^2-s_i^3=s_i^2(1-s_i)\ge0\) for each real \(s_i\). Equality of the sums forces every \(s_i\) to be 0 or 1 and precisely one to be 1. After interchanging the two right pairs, \(U=Z+u_0,\ V=w_0,\ \alpha=1,\ \beta=0\). The slope of \(a\) is necessarily \(1\) or \(-1\) before that interchange, and \(\sigma=1\); there are no other real leading patterns.

Now \(Q_X\) is monic quadratic. If its discriminant is nonzero the same norm estimate finishes. Otherwise \(Q_X=(Z+c_0)^2\), so the first pair consists, unordered, of \(z+c\) and a constant, for fixed rational \(c\). The other pair has constant sum and squared gap \(Q_Y\) of degree at most one, so its pure cubic moment is \((w_0^3+3w_0Q_Y)/4\), also of degree at most one. Comparing with \(v(Z)=Z^3+v_1Z+v_0\), if \(c\ne0\) the discrepancy has nonzero coefficient \(3c\) at \(Z^2\) and there are at most two actual \(z\)'s; if \(c=0\) the true right pair contains the physical left root \(z\), forbidden by privacy. This last case cannot be discarded just by saying the square lemma gives a power: parametric families with this shared root really exist.

The resulting \(M^\epsilon n^3\) bound charges one actual triple and whatever joint menu was genuinely supplied from it. In the [code comparison](support-induced-true-score-necklace-with-holes.md#literal-code-anchor-price-and-true-scale-budget) this is already \(\ll M^\epsilon nU^2\) for every hard rectangle dyad. A constant known split is not covered by the above argument with moving defects; the constant fixed-moment case is treated in the previous note. A split inferred by first reading a right vertex or by allowing a list indexed by both unread roots is not a valid menu in this argument.

[Exact regression](../experiments/check_support_private_rectangle_affine_moment_completion.js) checks independently scaled determinant and moment identities, the real leading-sign test on bounded rational slopes, and a genuine twelve-root pure-cube four-cycle with ancestor \(t=15255\notin V,\ 113\mid t\), true signed raw/score injectivity, and both lower-moment differences nonzero. Its affine formulas are conditioned predictions, not consequences of the original scalar. It also exhibits the surviving nonprivate parabolic family \((3,4,5,m^2)\) versus \((6,m^2,m,-m)\): equal cubic score, affine lower-moment defects and an affine split, showing why the final shared-root exclusion is needed. The unrestricted scalar bound and general rectangle budget remain open.
