# Arbitrary rational raw-root curves are thin in a whole actual curvature color

**Unrestricted cubic E8 is OPEN.** In the genuine growing-second-conductor branch, each fixed true old \((D_0,t)\), actual \(D_1\), and whole \(D_1\) first-chord curvature color has only a subpower number of true rows on **any one** bounded-degree geometrically rational raw upper-pair curve. The curve can be chosen after seeing the actual conductor, color and roster. No coefficient-height assumption is needed. For the one-puncture case the new ingredient is a uniform p-adic disk argument that does not assume the chosen curve has good reduction at any factor of \(D_1\). There is no small carrier supplied on the counterexample stock.

## 1. Actual cell and statement

Use [the actual growing second conductor](https://github.com/Su-long-ai/math/blob/eeca88ca7b45b78d67107c65acb61a2203fa554f/notes/original-two-growing-banks-and-curvature-fields.md). In a whole retained cell, \(D_1\) is squarefree, its \(k=O(\sqrt{\log n})\) distinct factors have size \(\exp(\sqrt{\log n})\) up to fixed factors, we may keep the whole-\(D_1\) raw isolation of [the same underlying eligibility lemma, §2](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) by imposing it on actual roots before the color, and the first-chord curvature of every true row is the same \(K\bmod D_1\). Each \(p\mid D_1\) has \(K^2-\kappa\ne0\bmod p\), by the actual unary screen. Thus each true first chord \((X,Y)\) in this cell has
\[
       X^2+XY+Y^2+KX-KY+\kappa=0 \pmod p                         \tag{1}
\]
on the smooth nondegenerate affine conic of that color at that actual factor. Use a fixed polynomial-height integer lift for \(K\bmod D_1\) if needed, but its size never enters the local lemma. The per-root whole-\(D_1\) isolation loss is \(o(1)\) over the genuine conductor family, hence can be imposed in its same early averaging. If only the cold cap \(L(1+n/D_1)\) was initially used, the proof below instead adds an \(L^2\) multiplicity on upper chords, leaving the fixed-degree theorem unchanged because \(D_1>n\). Exact old \(t\), not a congruence for the alternate level, reads the opposite physical head-tail chord at subpower divisor cost.

**Theorem.** For a fixed geometric degree \(d\), on any one geometrically integral rational curve in the raw \((X,Y)\) plane the whole actual cell contains \(M^{o(1)}\) true rows, uniformly in that curve. Bounded unions follow by summing the one-curve bound. No conditioning on a successful per-target squareclass is used. If the given curve has just one geometric infinity place and degree \(d\) varies, a bound on **distinct upper chords** is
\[
                      O(d^2)+(4d)^{\omega(D_1)},                \tag{2}
\]
provided every actual \(p\mid D_1\) is greater than \(2d\); harmless \(O(d^2)\) refines to \(0\) for a smooth curve defined over \(\mathbb Q\). Thus even one-puncture curves with \(\log d=o(\sqrt{\log n})\) are thin. This does not extend the growing-degree assertion to the multi-pole lemma.

## 2. Uniform local disk lemma, including arbitrarily bad coefficient denominators

Let \(X(T),Y(T)\) be polynomials over \(\mathbb Q_p\) of degrees at most \(d\), and \(C(U,V)\in\mathbb Z_p[U,V]\) of degree two whose reduction is an affine conic with two distinct geometric infinity points, geometrically smooth and integral. If \(p>2d\), the simultaneously realized pairs
\[
 (\overline{X(T)},\overline{Y(T)})\in\mathbb F_p^2,\quad
 T\in\mathbb Q_p,\quad X(T),Y(T)\in\mathbb Z_p,\quad C(X(T),Y(T))\in p\mathbb Z_p
\]
are at most \(4d\) (at most one in the entirely constant case). There is no integrality assumption on the coefficients of \(X,Y\).

For a nonconstant polynomial \(P=a\prod_{i=1}^m(T-\alpha_i)\) over the algebraic closure of \(\mathbb Q_p\), the set \(\{|P|\le b\}\), \(b>0\), is a union of at most \(m\) closed disks. If \(\alpha_i\) is a closest root to a given \(T\), then for each \(j\)
\[
 |T-\alpha_j|=\max(|T-\alpha_i|,|\alpha_i-\alpha_j|).
\]
When the two quantities in the maximum are equal, a strictly smaller \(|T-\alpha_j|\) would contradict that \(i\) was closest. Thus the admissible radius around \(\alpha_i\) is determined by a nondecreasing product, strictly increasing on positive radii because it contains the factor \(|T-\alpha_i|\). Conversely the entire resulting disk around \(\alpha_i\) is in the sublevel set by the ultrametric inequality. Constant polynomials give an empty set or the whole field.

Apply this to the three polynomials \(X,Y,C(X,Y)\) with radii \(1,1,p^{-1}\). After intersections, if any of the lists is nonempty and has finite disks, the total set is a union of at most \(d+d+2d\) such disks: any disks meeting are nested and a nonempty intersection of a choice from the three lists equals the smallest one. The list of all possible resulting disks is therefore a subset of the union of the three original lists. Intersect each with \(\mathbb Q_p\); if the intersection is nonempty it is a closed \(\mathbb Q_p\)-disk \(T_0+p^a\mathbb Z_p\) for some \(T_0\in\mathbb Q_p,a\in\mathbb Z\), by discreteness of the value group. If all three polynomials used are constant, the original conclusion holds directly.

On each disk substitute \(T=T_0+p^a z\). The two resulting polynomials have p-integral coefficients, since they take integral values at \(d+1\) distinct classes \(z=0,\dots,d\bmod p\) and the Vandermonde determinant is a unit. Their reductions give a polynomial map over \(\mathbb F_p\), and the composition with the conic polynomial vanishes at every \(z\in\mathbb F_p\). Its degree is at most \(2d<p\), hence it is a polynomial identity. Over \(\overline{\mathbb F}_p\) the affine conic is linearly equivalent to \(UV=C_0\ne0\): its degree-two leading part has two distinct linear factors, and completing the affine square and then changing linear basis gives this form. A pair of polynomials with nonzero constant product are both constant. Hence each actual disk contributes at most one residue pair. This is why loss of good reduction of the **carrier**, as opposed to smoothness of the measured **conic**, is immaterial.

## 3. One puncture and several punctures on the actual cell

More than \(d^2\) integer points force the plane curve to be defined over \(\mathbb Q\): vanishing on these points is a rational linear system for coefficients of degree at most \(d\), and by Bézout every such polynomial is proportional to the curve equation, so the resulting one-dimensional kernel has a rational generator. Otherwise \(d^2\) already suffices. On a \(\mathbb Q\)-defined carrier its normalization has genus zero. A single geometric infinity place is Galois-fixed, therefore a rational point on the normalization; thus the normalization is \(\mathbb P^1_{\mathbb Q}\). Choose that place as parameter infinity. Both affine coordinates are then polynomial in the one rational parameter and have degree at most \(d\) (each pole divisor is bounded by the pullback of the line at infinity of degree \(d\)). Every smooth genuine finite integer point arises at one finite rational parameter. The at most \(O(d^2)\) singular points are treated separately, without asserting rational parameters for their branches.

Apply §2 at each actual \(p\mid D_1\), with (1) as the smooth conic. At most \(4d\) upper-pair residue choices per actual factor give at most \((4d)^{\omega(D_1)}\) via CRT. The entire \(D_1\)-raw injectivity now reads the actual upper chord. Exact t completes the opposite chord at subpower cost. This is (2) and the fixed-degree theorem's genuinely new case. It does not grant raw injectivity modulo any individual factor.

If there are two or more geometric infinity places, the archived [height-free multi-pole upper](https://github.com/Su-long-ai/math/blob/3fb239d93ce8dd6f27dd7af741ec23fd6e855cb6/notes/height-free-multipole-rational-curve-count.md) already gives \(M^{o(1)}\) actual integral upper pairs without any conductor. It applies to this same fixed-degree curve, not to an unspecified union. No simultaneous good-reduction assumptions are thereby added.

In particular every smooth degree-1 or degree-2 carrier is paid. An adaptive polynomial graph of bounded degree is also paid even when its rational coefficients have denominators involving every actual factor. The statement does not say that a positive-genus carrier behaves like a rational curve.

## 4. Precise positive-genus local obstruction

For \(f(z)=z^3\) the actual source \((1,2)\) has \(K=7\). For any nonzero integer \(D\) consider the **characteristic-zero** curve
\[
 F_D(X,Y)=X^2+XY+Y^2+7X-7Y-D(X-1)^3=0 .
\]
It contains the actual source point, has unique projective infinity \([0:1:0]\) which is smooth (the \(Y^2Z\) coefficient in its homogeneous equation is one), and is a nonsingular genus-one cubic. Indeed with \(U=X-1\) the discriminant in \(Y\) is \(4D U^3-3U^2-48U+4\), of nonzero discriminant \(432(49+4192D-16D^2)\) (its bracket is \(1\bmod16\)). Thus it has just one geometric infinity place but at every \(p\mid D\), \(p>7\), its reduction is the *entire* smooth actual curvature conic. Every conic residue point even lifts in \(\mathbb Z_p^2\) to the original cubic, by the smooth partial derivative and Hensel. This only defeats a local constant-fibre extension to positive genus. It is not an example of many genuine bounded integer points or of original scalar excess.

[Regression](../experiments/check_support_growing_curvature_one_pole.js) exercises a rational cubic with genuine p-adic coefficient poles, and the separate genus-one descent example with smooth lifts. Both are diagnostic; the all-p proof is §2.
