# Core reduction and pair-sum boundaries for simultaneous rich heads

**Main eighth-moment theorem OPEN.** This follows the [three-/four-head arithmetic alternative](https://github.com/Su-long-ai/math/blob/5684f90c605775623434a3946e5932039ce92652/notes/original-simultaneous-rich-heads-and-early-direction-diversity.md). It makes the head witnesses genuinely rich **on the same retained rows**, excludes some actual genus-one cases independently of cyclic-three projection, and explains why a fully geometric multijoint argument is not enough. There is no \(n^{1+o(1)}\) upper on the remaining integer stock.

## 1. One curve at each head, with large degree on the same core

Let \(T\ge n^{5+\delta}\), and let the concentrated branch have true opposite-weighted mass \(I\ge e^{-O(k)}T\). There are \(h=3\) fixed retained head roles (or all \(h=4\) in pure cubes), with at most \(J\le n^{3b+o(1)}\) carrier choices per exact \((C,x_i)\), where \(b<\delta/100\) and \(k=o(\log n)\). The curve choices are genuine bounded-degree, geometrically integral positive-genus curves on the exact complementary score, with the actual observed witnesses.

Select a designated carrier for each indicated head of every retained row. Independently for each triple \((C,i,x_i)\), keep only one of its at most \(J\) carrier choices by random uniform selection. A row survives all of its \(h\) choices with probability at least \(J^{-h}\), since its roles are different, so some deterministic global selection retains weight at least \(I/J^h\). This makes **one** curve per physical head value and role; it is not a commitment to a global menu independent of \(C\). Now discard scores at which the newly retained unilateral mass \(u_C<n^{1+\delta-3bh-\epsilon}\), for fixed \(0<\epsilon<\delta-3bh\). Their opposite-weighted contribution is at most
\[
                    n^{1+\delta-3bh-\epsilon}\sum_C m_C
                    \le n^{5+\delta-3bh-\epsilon}
                    =o(I/J^h).
\]
At each surviving \(C\) peel any selected curve in any role with current degree below \(u_C/(2hn)\), deleting its still active incident rows. Degree means actual row weight when the initial input is weighted. Each of at most \(hn\) curves is peeled once, and total loss is at most \(u_C/2\). On the remaining core:
* every row still has its \(h\) designated actual curves;
* every used curve has at least \(n^{\delta-3bh-\epsilon-o(1)}\) distinct **simultaneously retained** integer rows, not just outside points from a pre-trim roster;
* every pair of fixed distinct-slot heads has at most \(L=M^{o(1)}\) live completions on that exact \(C\), by the exact binary cubic score divisor rule and the already paid cancellation masks;
* hence each core curve has at least \(n^{\delta-3bh-\epsilon-o(1)}\) distinct actual values in **every** other indicated head slot, dividing its incidence count by \(L\).

All inequalities apply to the genuine same positive opposite-shore weights. This gives a large-minimum-degree, pair-simple up to divisors, typed incidence problem with one bounded-degree curve per retained head. It does not assert that tangent directions at a row are independent, or an upper for the resulting incidence problem.

## 2. A divisor test at finite pair-cancellation boundaries

On one head's signed complementary equation \(f(a)+f(b)+f(c)=K\), put \(s=a+b+c\) and write \(p_1=a+b,\ p_2=a+c,\ p_3=b+c\). The exact relation is
\[
                    3 p_1p_2p_3=s^3+\kappa s-K .
\]
For a true algebraic rich curve \(\Gamma\) in this ternary cubic, take the geometric closure of its plane image \((s,p_i)\), and let \(F_i(s,z)\) be its primitive defining polynomial over \(\mathbb Q\). Assume \(p_i\) nonconstant on \(\Gamma\); the constant nonzero pair sum is the separate flex pencil and is not bounded by this argument. The mask \(p_i=0\) itself is the original signed cancellation branch. The fibre of the projection, at a fixed nonzero \(p_i\), has at most two affine points: the omitted third root is \(s-p_i\), and knowing the sum and cubic score of the pair gives its midpoint discriminant. The same is true for a fixed integral \((s,p_i)\) on the actual chart.

For sufficiently many observed integer points \(F_i\) has polynomial height: distinct plane data, bounded degree, and more than the Bézout intersection bound with any other polynomial of that degree give a one-dimensional minimal-degree evaluation kernel; integer minors bound its primitive coefficients. The projection fibre bound ensures that this uses actual observed points, not a generic low-height assertion. At every true nonzero \(p_i\) on \(\Gamma\),
\[
                  p_i\mid s^3+\kappa s-K,\qquad p_i\mid F_i(s,0).
\]
If the two univariate polynomials have nonzero resultant, \(p_i\) is a signed divisor of one fixed polynomial-height integer. Each such \(p_i\) gives boundedly many \(s\), since otherwise the irreducible plane image would have \(p_i\) constant. Thus the whole curve then costs at most \(L\). The case \(F_i(s,0)\equiv0\) cannot occur here: irreducibility would force \(F_i=z\) up to scale.

After removing the already paid true heads \(K=f(d)\) with \(d\in\mathbb Q\) (monicity gives a fixed-denominator version of the integer divisor argument), the cubic \(s^3+\kappa s-K\) is irreducible over \(\mathbb Q\). Every surviving rich nonconstant pair-sum projection consequently satisfies the exact polynomial identity
\[
                          s^3+\kappa s-K\ \mid\ F_i(s,0).
\]
In particular its plane degree is at least three and it contains all three geometric conjugates of the cancellation boundary in that projection. This is a condition on the *plane closure*. A place giving such a boundary point may have poles in the original affine triple, so this is not a claim that the original curve meets three prescribed finite physical lines. A generic oblique plane section satisfies these projection conditions; they are necessary, not by themselves a global exclusion.

### Independent genus-one exclusions from pair swaps

The degree of \(\Gamma\to(s,p_i)\) after geometric normalization is either one or two. In degree two the unique nontrivial involution is exactly the actual swap of the two summed coordinates. Indeed on the unit open, the unordered pair is read by its sum and product, and the two branches differ by this swap. The involution on a degree-two component is defined over \(\mathbb Q\), not just in a moving quadratic field.

Suppose the source has genus one and choose an actual smooth rational point as origin. If that involution has no fixed points, it is translation by a nonzero rational point of order two, and the [Dujella fixed-field theorem](https://arxiv.org/pdf/2312.03655) bounds the observed polynomial-height points by \(L\). This covers a genus-one quotient, since a degree-two morphism between smooth genus-one curves is unramified. Heights are transferred by the bounded-degree marked normalization as in [the existing elliptic model construction](https://github.com/Su-long-ai/math/blob/b717ea70/notes/support-anchored-genus-one-plane-puncture-cuts.md); a true smooth point supplies the marking.

If **two different** pair-sum projections have degree two, the two true swaps preserve \(\Gamma\) and generate the \(S_3\) action on the signed coordinates there. This is faithful on the curve: if a nonidentity swap acted trivially the corresponding projection could not have degree two, and a three-cycle acting trivially would force the three coordinate functions equal, giving a zero-dimensional \(f\)-score locus. On a genus-one curve the linear parts of the two involutions are in \(\{1,-1\}\). Two translations commute; exactly one minus sign would make their product's linear part \(-1\), impossible for an element of order three. Hence both have linear part \(-1\), and their product is a true translation by a rational point of exact order three. Dujella again pays \(L\). Thus a surviving genus-one carrier has **at most one** degree-two pair-sum projection, whose quotient must have genus zero. This cuts an actual family distinct from the cyclic degree-three projection alternatives. It does not dispose of general curves of larger genus, or even of genus one with all pair-sum projections birational.

## 3. Genuine algebraic, but nonrational, obstruction to a purely geometric incidence upper

The following construction satisfies the pure cubic scalar equation over the reals, with algebraic raw values of degree at most three, **not generally rational or integral**. It also meets the one-menu, pair-simple, high-degree and positive-genus geometry above. Thus that geometry alone cannot prove the requested upper. It does not meet the rational-rank requirement or falsify the target for integer sets.

Let \((X,Y,Z)\) range over an integer \(U\times U\times U\) grid, choose \(B>4U\), and use four integral linear score parts
\[
 \begin{split}
 \ell_1&=B Y+B^2 Z,&
 \ell_2&=B^3 X+B^4 Z,\\
 \ell_3&=B^5 X-(B+B^2+B^3+B^4+B^5)Y,&
 \ell_4&=(B^2+B^4)(B(Y-X)+(Y-Z)).
 \end{split}
\]
They sum to zero. Collisions of an individual score inside the grid occur only along the prescribed directions \(e_1,e_2,e_3,(1,1,1)\), respectively. For the first two use base-\(B\) uniqueness; for the third divide differences by \(B\) and reduce modulo \(B\) first to read \(Y\); for the fourth reduce \(B(Y-X)+(Y-Z)\) modulo \(B\). In particular any two head labels determine the grid point.

Take four sign-separated constants \(c_i\), growing in magnitudes like successive powers of a sufficiently large polynomial in \(U\), with two positive and two negative. Then \(z_i=\sqrt[3]{c_i+\ell_i}\) are real signed algebraic values of polynomial height, their signed alphabets have size \(O(U^2)\), and
\[
                    z_1^3+z_2^3+z_3^3+z_4^3=\sum_i c_i\ne0
\]
for all \(U^3\) grid points. For each fixed head, its grid line yields three affine nonconstant score functions in one parameter. Their zeros can be arranged distinct on all these lines by the separated constant magnitudes (the nonzero slopes are bounded polynomially in \(U\)). The curve given by taking their three cube roots is a geometrically integral complete intersection of two cubics, of degree at most nine in the three raw slots, with positive genus: already the quotient taking **two** of the cube roots is a degree-nine Kummer cover of the parameter line branched with index three at the two distinct finite zeros and at infinity, hence has genus one by Riemann–Hurwitz. Linear score relations determine the parameter from any variable's cube. Each grid row lies on the proper one such curve at each of its four heads. Restricting to a positive fraction of central rows, or using the same peeling argument, makes every used carrier actually intersect \(\gg U\) simultaneous rows. Thus the algebraic analogue can have \(\asymp n^{3/2}\) rows with all of these geometric filters and exact nonzero scalar level.

[Regression](../experiments/check_simultaneous_rich_core_pair_sum.js) exercises the one-menu/core ledger, the exact pair-sum geometric model and the real grid construction separately. The last test deliberately works with **cube values**, and does not reinterpret them as integer roots.

**Next discriminating gate.** A geometric argument using only degree, number of heads, pair-simplicity and large live incidences is not sufficient. A viable next step must use genuinely rational/integer arithmetic of the three independent pair-sum functions (or an actual bound on the rich varying incidence families) while preserving the fixed-\(C\) core. The positive-to-signed problem on the alternative diffuse branch is unaffected.
