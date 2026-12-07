# Regular native gap functions on a rational one-pole Stein base

**Unrestricted \(E_8\) remains open.** This is an exact receiver for a *supplied true surface*, not a source of surfaces or of regular gap functions.

Use the notation of [the rational Stein reconstruction](https://github.com/Su-long-ai/math/blob/657131a6b74cf26c39cb66519da9cf6df1a9ccd8/notes/support-native-rational-stein-poles.md) and [the one-pole score bound](https://github.com/Su-long-ai/math/blob/dbf5d948253d73730e02aa7f2a72a1fb78195c6f/notes/support-native-rational-one-pole-score.md). In particular on a bounded-degree geometrically integral raw surface \(S\),
\[
        a=f(x)-f(y)=P(t),\qquad b=f(u)-f(v)=a-C,\qquad k=u-v,
\]
with \(C ab\ne0\), \(f(w)=w^3+\kappa w\), \(t\) a rational parameter on the actual genus-zero Stein base, and \(P\in\mathbb Q[t]\) of degree \(m\). The four raw integers lie in \(A\), \(|A|=n\), height at most \(M\), \(L=M^{o(1)}\). All statements below price \(O_{\kappa,D}(Ln)\) true rows per \(C,S\).

* If, on either side, the score is in one fixed rational squareclass or is \(P(t)=B+f(R(t))\) for a rational function \(R(t)\) of bounded degree and polynomial height, the surface pays. For pure \(\kappa=0\) the outer \(f\) may be replaced by any nonzero rational multiple of a cube: \(P(t)=B+A R(t)^3\).
* Suppose \(m\) is coprime to three, or \(m=3\). Suppose the actual lower gap \(k\) belongs to \(\mathbb Q(x,y,t)\). For **each** of the two generic exposed heads \(x\) and \(y\), assume that at least one of \(k,b/k\) has no finite pole outside \(b=0\) on the corresponding smooth affine upper curve. The choice is allowed to differ between the two exposed heads. Then the surface pays. In particular a regular polynomial formula for \(k\) in these three variables suffices. A general rational \(k\) with a finite pole and a finite zero away from \(b=0\) on an exposed-head curve is not covered.

The second hypothesis is stronger than simply knowing a quadratic deck involution: inversion over a nontrivial Stein field can put \(k\) in \(\mathbb Q(x,y,t)\), but that by itself does not settle the pole property. These are true integer receivers, not modular implications.

## 1. Three directly payable score shapes

With true head \(x\) fixed, let \(j=x-y\), \(Q=x^2+xy+y^2+\kappa\). A given signed squareclass of \(a=jQ\) splits into \(L\) possible squareclass pairs for \(j,Q\): outside the fixed class and \(3x^2+\kappa\), their valuations cannot both be positive since \(\gcd(j,Q)\mid3x^2+\kappa\). The finitely many exceptional heads \(3x^2+\kappa=0\) are \(Ln\) in total. For each remaining cofactor class \(Q=d r^2\) the equation
\[
                 (2y+x)^2-4d r^2=-3x^2-4\kappa
\]
has \(L\) bounded-height solutions by factorization or the quadratic ideal norm; a zero right side concerns finitely many heads again. For nonsquare \(d\), bounded-degree ideal divisors and the uniform unit-log packing are exactly as in the cited two-pole norm receipt. The remaining actual score fixes the other chord at cost \(L\).

Next let \(a=B+f(R(t))\), \(r=R(t)\). Near a true row this rational function can be evaluated except at the finitely many score values of its pole images, already paid. Fix actual \(x\), \(D_x=f(x)-B\). Then
\[
 f(y)+f(r)=(y+r)(y^2-yr+r^2+\kappa)=D_x.
\]
The denominator of the rational \(r\) is bounded divisibly by the fixed denominator of \(B\), since \(f(r)=a-B\) and \(f\) is monic integral. Clear this denominator in the two factors; if \(D_x\ne0\), the first factor now has divisor-many possibilities, each leaving a quadratic. The finitely many zero heads cost \(Ln\) in total. This covers nonzero affine constants \(B\).

For the pure score \(a=B+A R(t)^3\) with \(A\ne0\), write \(D_x=x^3-B\), \(r=R(t)\). The true \(y^3+A r^3=D_x\) gives the honest elliptic coordinates
\[
              H=-4Ayr,\qquad Y=4A(y^3-Ar^3),\qquad
              Y^2=H^3+16(A D_x)^2 .
\]
If \(D_x\ne0\) the point \((0,4 A D_x)\) is rational of exact order three by its horizontal triple tangent. All actual affine points and this model have polynomial height (already the rational root theorem bounds \(r\) from \(a\)). By [Dujella, Theorem 1.1/Corollary 1.3](https://arxiv.org/pdf/2312.03655), choose \(B_0=M^{O(1)}\) large enough for both the affine coordinate bounds and \(B_0\ge e^{\max(h(E),e)}\). There are \(L\) such rational points. Their second coordinate reads \(y^3\), and the other chord lifts by its exact nonzero score. The zero-head exception is handled as above. The same arguments apply on the other side, using \(b=a-C\).

## 2. The fixed-head ring and its units

For fixed generic \(x\) use \(\mathcal R_x=\mathbb Q(x)[y,t]/(f(y)+P(t)-f(x))\). This affine curve is smooth: simultaneous finite critical values of \(f\) and \(P\) cannot sum to the transcendental \(f(x)\). Its projective normalization is geometrically integral when \(3\nmid m\), since the pole order \(m\) at \(t=\infty\) forces ramification index three for the monic cubic in \(y\), and hence one geometric point above infinity. That is its only boundary point. Thus \(\mathcal R_x^\times=\mathbb Q(x)^\times\).

For \(m=3\), translate the parameter to depress \(P(t)=A t^3+B_1t+B\). If any finite complex \(x_0\)-fibre is reducible, its plane cubic has an affine line component (the homogenization has no line at infinity), and the line must be \(y=\lambda t\) by matching quadratic terms. The coefficients give \(\lambda^3=-A\), \(\kappa\lambda+B_1=0\), and \(B=f(x_0)\). If \(\kappa\ne0\), \(\lambda\) is rational and \(P(t)=B+f(-\lambda t)\); if \(\kappa=0\), \(B_1=0\) and \(P(t)=B+A t^3\). Both are already paid in §1. Otherwise all finite fibres are geometrically integral and reduced. In the full affine surface \(W:f(x)-f(y)=P(t)\), any rational function which is a unit on the generic \(x\)-fibre has divisor supported on whole finite \(x\)-fibres. These can be absorbed by a rational function of \(x\) (one factor per closed base point). The full projective cubic \(W\) is normal: its affine singularities are a finite critical locus, and its boundary \(x^3-y^3-A t^3=0\) is smooth with no ambient singularities there. Its boundary is geometrically integral. A principal divisor supported on that one projective boundary curve is zero (intersect with an ample divisor), and an everywhere regular invertible function on the proper surface is constant. Thus again the generic fixed-head ring has only constant units. For the other exposed head \(y\) use \(f(x)-P(t)=f(y)\); the calculation is identical, including the aligned-cubic exception. The ambient plane in the two upper roots is dominant throughout.

Finally every irreducible factor \(p_i(t)\) over \(\mathbb Q\) of \(b=P(t)-C\) remains a prime element of \(\mathcal R_x\). Indeed after quotienting by \(p_i\), the equation is \(f(x)-f(y)=C\) over the corresponding constant extension, an absolutely irreducible plane cubic. No line can be a component because matching its leading terms forces a cube-root slope, a zero intercept from quadratic terms, then \(C=0\). This fact applies equally in \(\mathcal R_y\).

## 3. Exact integer factoring along the common score divisor

Choose \(K=k\) or \(b/k\) according to which is permitted on the chosen exposed-head curve, and multiply \(K\) by a high enough bounded power of \(b\) to obtain a regular function \(K_0\in\mathcal R_x\). All divisorial orders are bounded by the fixed degrees of the maps. At actual rows \(K_0\) is an integer divisor of a fixed power of the nonzero integer \(b\). Since the smooth affine ring is normal and each \(p_i(t)\) generates its prime ideal, divide out all powers of these prime elements:
\[
                    K_0=K_1\prod_i p_i(t)^{e_i}.
\]
Here \(K_1\) is regular and has no common zero with \(b\) on the generic affine curve. The absence of a common zero follows after algebraic closure as well, because a common geometric zero would yield the corresponding closed prime of the generically smooth curve.

The raw rational \(t\) has denominators dividing a single integer \(D_0\) of polynomial height: clear coefficients of \(P\) and use that any rational root of the specialized polynomial \(P(T)-a\) has denominator dividing its fixed leading coefficient. Set \(s=D_0t\in\mathbb Z\). Specializing a good true \(x\), clear all fixed rational coefficient denominators in the formulas and the coprimality identity on the affine curve over \(\mathbb Q(x)\). Then the integer readout of \(K_1(x,y,s)\) divides a fixed nonzero multiple of a power of \(b\): multiply by the cleared values of the \(p_i(s/D_0)\) to recover a fixed multiple of \(K_0\). The coprimality identity shows it divides one nonzero integer depending only on the exposed \(x\) and the surface. This integer has polynomial height. If \(K_1\) is nonconstant on the generic fixed-head curve, then it and its specializations outside finitely many heads have bounded-degree fibres, so the \(L\) signed divisor values read \(y,s\) in \(L\) choices. The exact lower chord score then reads the other pair with \(L\) choices. The excluded heads cost \(Ln\) by choosing their actual mate before the lower chord divisor.

Here are details ensuring that the specialized polynomials and coprimality identities really have bounded degrees and polynomial heights even for an initially unbounded-height surface. The rational Stein reconstruction already gives this for \(P,t\); adjoining \(a=P(t)\) makes the chosen graph over the raw surface a bounded-degree component finite over \(S\). For every bounded integer \(\lambda\), the image in \((x,t,k+\lambda y)\) is a bounded-degree hypersurface. Its equation has polynomial height by actual point interpolation as in the two-pole note: a second independent equation would cut a bounded-degree curve **on the integral graph**, giving \(O_D(n)\) true raw rows since that graph is finite over the original surface. This argument does not require finiteness of this new projection. Over \(\mathbb Q(x,t)\) the field of the upper curve is cubic generated by \(y\), separable and geometrically integral in the current non-aligned cases. From the monic equation for \(k+\lambda y\), Newton identities give its power traces in this cubic field (multiply by \(3/d_\lambda\) if its minimal equation has smaller degree \(d_\lambda\)). Interpolating in at most four bounded \(\lambda\)'s gives \(\operatorname{Tr}(k y^j)\), \(j=0,1,2\), from the coefficients of \(\lambda^j\) in \(\operatorname{Tr}((k+\lambda y)^{j+1})\). The invertible trace matrix of \(1,y,y^2\) then recovers the rational coefficients of \(k\) in this basis, with bounded degrees and polynomial heights. The same holds for \(b/k\) by matrix inversion. For a regular function, reducing the monic equation of \(y\) shows that these coefficients are polynomial in \(t\) over \(\mathbb Q(x)\); hence division by the powers of the \(p_i\) is polynomial division. The affine coprimality identity is elementary here: take the \(y\)-resultant of the monic equation of \(y\) and \(K_1\) over \(\mathbb Q(x)[t]\). Its evaluation at each root of \(b\) is nonzero (the monic equation keeps the full specialization in degree three). Combine its Sylvester identity with the ordinary univariate Bézout identity for this resultant and \(b(t)\). These fixed-size minors provide polynomial-height denominators and only finitely many bad specializations.

The only way this exposure does not pay is \(K_1\in\mathbb Q(x)^\times\), in which case
\[
                   k=q_x(x)\prod_i p_i(t)^{e_x(i)}
\]
with possibly negative exponents (undo the multiplication, or take \(b/K\) if \(K\) was the cofactor). Repeat for the exposed \(y\). If it too escapes, the exponents are the same: they are the valuations along the dominating prime divisors \(p_i(t)=0\) on the upper surface, each with both upper raw coordinates dominant. It follows that \(q_x(x)=q_y(y)\), hence they are constant because \(x,y\) are algebraically independent. Now \(k\) is a function of \(t\) alone. For fixed \(t\) the lower score is \(b=P(t)-C\), and the corresponding midpoint satisfies a monic quadratic after reading its gap. Algebraically this means the lower chord image has dimension at most one. It is therefore already paid by choosing that true pair and reading the other score. This completes the receiver without a rationality or height assumption on the hidden lower midpoint.

Regression: [check_native_regular_gap_stein.py](../experiments/check_native_regular_gap_stein.py).
