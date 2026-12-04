# The true one-port proportionality rigidity at every good prime

**Proved for the original literal CP20 quotient phase, including split primes.** This supplies a shorter all-prime proof of the bounded-head theorem used in [the three-centre word-energy estimate](https://github.com/Su-long-ai/math/blob/9126a119ffd4c3aa1a1681fb35e0d94123631cb5/notes/support-native-three-center-word-quotient-saving.md) and the [sharp principal Mellin atom](https://github.com/Su-long-ai/math/blob/53d7593dcdb01527c157ebeae555095b0e10ea15/notes/support-cp20-principal-Mellin-rich-components.md). It combines with the split-prime four-profile argument below to extend the original positive both-axis book stock to every sufficiently large good native prime. This does not extend unrelated inert joint-fibre estimates or provide a scalar-eighth proof.

## 1. A literal own-point double zero gives the exact rational differential

Use the native monic depressed cubic \(f(T)=T^3+\kappa T\) over a field of good characteristic \(p\), an absolutely bounded-complexity irreducible target curve \(\mathcal C\) with both coordinates nonconstant, and its original reference phase from a fixed true chord. The actual phase for source \(c=(x,y)\) is, up to the nonzero constant \(j/G\),
\[
 \theta_c(a,b)=\frac{j}{G}\,
    \frac{[f(a)-f(x)] [Q(a,b)-A_c(a-b)]}
         {(a-x)Q(b,y)-(b-y)Q(a,x)},\qquad
 j=x-y,\ G=f(x)-f(y),\ A_c=G/j^2 .
\tag{1}
\]
The same signed native root isolation and physical live chart are used. Vertical/horizontal target curves and curves not descended to the native field are handled by the original bounded physical fibre / Frobenius intersections, not by an assumed different role convention.

Assume proportionality to the reference holds for a family of sources with moving head \(x\). The condition is bounded-complexity algebraic in the source coordinates, by equating the generic values at two points of \(\mathcal C\) and clearing denominators as in the earlier proof. For completeness the first argument in that proof does not require inertness. A generic \(x\) avoids the projected finite zero/pole set of the reference, critical roots, and the finitely many bad places of the target projection. At any target preimage of \(a=x\), the numerator in (1) vanishes and the denominator is \(-(b-y)f'(x)\). Thus every point over the generic \(a=x\) must have \(b=y\). The bounded-degree projected field extension is separable for \(p\) sufficiently large, so this forces degree one and a rational graph \(b=V(a)\); on the moving source family, \(y=V(x)\). Since \(\mathcal C\) descends, so does the graph. We may work over the algebraic closure for the remaining differential argument.

Now work on that same graph near the **own moving point** \(a=x\). The first numerator factor in (1) vanishes to order exactly one. The second also vanishes there, since
\[
        Q(x,V(x))=G/j=A_c j.
\]
This is a literal second numerator zero; treating the whole expression only by its pole order at infinity misses it. The denominator has first derivative at \(a=x\)
\[
        f'(V(x))-V'(x)f'(x).
\tag{2}
\]
If (2) does not vanish generically, the row phase therefore has a true zero at its moving point, while the fixed reference generically is nonzero and finite there. Proportionality forces the rational-function identity
\[
                    f'(V(x))=V'(x)f'(x).
\tag{3}
\]

When \(\kappa=0\), equation (3) gives \(\partial_x(1/V-1/x)=0\). In characteristic \(p\) the kernel of this derivation on the rational-function field is the subfield of \(p\)-th powers. The displayed function has bounded degree \(<p\), so it is constant and \(V(x)=x/(1+c x)\).

When \(\kappa\ne0\), choose the distinct critical points \(\pm a_*\) over the algebraic closure and put \(T(z)=(z-a_*)/(z+a_*)\). Equation (3) says the logarithmic derivative of \(T(V(x))/T(x)\) is zero. Again its bounded degree is \(<p\), so \(T(V(x))=cT(x)\) with a nonzero constant \(c\). Thus \(V\) is Möbius and fixes the two critical points individually. If such a \(V\) is affine, it fixes two distinct finite points and is the identity. In the pure case an affine \(V\) is likewise the identity. The identity is illegal because the original source gap would vanish.

Every remaining \(V\) is therefore a non-affine Möbius map
\[
                       V(x)=\beta+\frac{\ell}{x-a_0},
                 \qquad \ell\ne0 .
\]
At its finite pole \(a=a_0\), for generic sources the ratio (1) tends to \((j/G)Q(a_0,x)\): the target mate dominates and the \(b^2\) factors cancel, leaving \([f(a_0)-f(x)]/(a_0-x)\). At target infinity, the leading coefficient of the order-three phase pole is \((j/G)/(V(x)-\beta)\), since the denominator's quadratic coefficient is \(V(x)-\beta\). If the rows are proportional, the ratio of these two coefficients must be constant along the moving family. It equals
\[
                (V(x)-\beta)Q(a_0,x)=\frac{\ell Q(a_0,x)}{x-a_0},
\]
which has a pole at infinity and is not constant. This is a contradiction. Thus no positive-dimensional proportionality component has moving \(x\). The bounded-complexity locus has only a bounded number of possible actual heads, as required. The proof does not assume that a cubic root of unity is absent.

As a result the rich-component proof of the actual \(O(K^{7/2})\) old principal Mellin atom now holds at all large good primes, with the same companion refinement and the same positive Haar transfer for \(V=1\). The earlier third-moment proof also uses this theorem in precisely the same place. It still does not justify any shifted-atom unrefined comparison.

## 2. The same-book mirror obstruction also holds at split primes

In the [four-profile mirror proof](https://github.com/Su-long-ai/math/blob/f64d32591b6be4bfabf93853078ff28d6cc7cfe9/notes/support-cp20-mirror-four-affine-profiles.md), the ordinary-defect and affine-elimination arguments themselves used only characteristic \(>3\). The one step previously invoking inertness was the nonconstant genuine affine-gap relation \(v=m u+b\). On that relation the two true source midpoint equations read \(x\) rationally in each of \(u,v\) (both nonconstant), by subtraction; hence each requires the corresponding rational square
\[
           (2x-j_i)^2=(4(B_i-\kappa)+4A_i/j_i-j_i^2)/3 .
\]
If \(A_i\ne0\) the pole at \(j_i=0\) is simple, impossible. If \(A_i=0\) but \(B_i\ne\kappa\), the quadratic numerator has two distinct roots over the algebraic closure, still impossible for a rational square. Thus the only possible identities would be \(A_1=A_2=0,\ B_1=B_2=\kappa\). If \(\kappa=0\) these profiles have score zero, forbidden. Otherwise their real source roots are \(y=\omega x,\ z=\omega^2x\) in one of the two orders, for a primitive cube root of unity: the true cofactor \(Q(x,y)=\kappa\) gives \(x^2+xy+y^2=0\), and the two negative roots are distinct. This is the genuine split exception. The native score identity now gives
\[
                       f(w)=x^3-2\kappa x .
\]
On its simultaneously present mirror profile \(f(w)-f(y)=A_3+B_3(w-y)\), with \(B_3\ne0\) by the old live score condition, the left side is linear in \(x\). So \(w=\lambda x+b_0\) is affine in \(x\). Comparing the cubic and quadratic coefficients of \(f(w)=x^3-2\kappa x\) forces \(\lambda^3=1,\ b_0=0\); its linear coefficient gives \(\lambda=-2\), impossible in good characteristic. Therefore the four true profiles have bounded physical fibres also at split primes. This only uses four profiles on the same nested true records; it does not put the first two slopes on a common curve across \(p\)-cells.

The additive-carrier atom argument is unchanged: the reciprocal-hyperbola pole cancellation and the shared-gap head cuts did not use inertness. Combining the extended mirror result with §1 gives the genuine simultaneous \(H\ne0,V\ne1\) source and its positive physical Walsh consequences for all large good root-scale native primes. It does not identify the two alternative shared-head operators, nor allow a later retagging of existing modes. No main scalar conclusion follows.

The [exact regression](../experiments/support-cp20-all-good-prime-ODE.js) exhausts the projectivities satisfying the rational differential in five pure/non-pure finite field cases, checks the finite-pole ratio for every nonidentity solution, and verifies the missing split affine fourth-root branch. It also gives a new literal six-leaf integer CRT book at the split native prime \(q=421\), transverse \(p=131\) and exact vertical level \(t=20629\), with distinct private signed roots and signed cube scores at both marks. One fixed legal role rule gives 360/360 true distinct-centre common-boundary words off both axes. This finite example is not the source of the all-good-prime bound.
