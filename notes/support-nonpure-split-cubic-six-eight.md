# Split nonpure raw cubics with total projection degrees \((6,8)\) cannot be native genus three

**Unrestricted scalar fifth-power theorem OPEN.** This is a low-degree geometric receiver for exact original carriers, not a supplier of them. It concerns native Stein degree two on genuine raw degree-nine cubic carriers of the fixed nonpure cubic. The different pair of total degrees \((4,6)\), higher genus, and the unrestricted diffuse case are not handled by this note.

Write \(a=f(x)-f(y)\), \(b=f(z)-f(w)=a-C\), \(C\ne0\), \(f(X)=X^3+\kappa X\), \(\kappa\ne0\). Work over \(F=\overline{\mathbb Q}(a)\) and its algebraic closure. The two actual geometric native components are conjugate over \(F\). Suppose their normalizations both have genus three and the total actual two projection degrees are six and eight. Thus the two degrees of each component are three and four.

## 1. The regular and affected corner grids

Use the first paired directions for the degree-six shore and the second for degree eight. Relative to nine intersections on each true cubic, the first loss is three and the second is one. On the first shore constant-rational conjugacy leaves either all three losses at the rational infinity, or one at each; on the second there is one rational loss only. If the first has rational loss three, an unaffected double corner has total multiplicity three from the highest binary tangent cubic with nonzero end coefficients. Two conjugate components must have equal multiplicities at a constant corner, so this is impossible. In the other case the pure first cubic is proportional to \(A_0=x^3-y^3\) (including the zero form). Substitute \(A_0=a-\kappa(x-y)\); the equation now has upper degree at most two.

At the rational lower infinity \(V_0=(1,1)\), let \(v\) be the local homogenizer, and \(u\) the upper one. The upper \(u^2\), lower \(v^3\) denominator has one lower one-sided factor to remove. After dividing this factor \(v\), the possible linear corner terms are \(Q_{21}(U_i,V_0)v+Q_{12}(U_i,V_0)u\). The pure lower coefficient at \(V_0\) is zero; its angular corrections start at order three there even for \(\kappa\ne0\), by the exact equal-gap expansion. Each of these corner points would be smooth if either linear term were nonzero, yet conjugacy would require both components there. Thus both linear coefficients vanish at all three \(U_i\), as identities in the first direction. This implies \(Q_{21},Q_{12}\) are divisible by the actual \(k=z-w\), as is the pure lower cubic (its value at \(V_0\) is zero). Also \(Q_{02}(V_0)\ne0\): after the just-found vanishing of \(Q_{12}(\cdot,V_0)\), this coefficient is responsible for the loss being exactly one.

At each remaining \(3\times2\) double corner of ordinary lower direction, the initial form is quadratic with nonzero lower end coefficient, and must be a perfect square by conjugacy. After extracting \(k\) this is the same square grid as [the mixed-pair interpolation](https://github.com/Su-long-ai/math/blob/870f4a71fee5e21841b6f171a8c3ca0cff0885b3/notes/support-split-affine-native-cubic.md#2-normalize-the-mixed-pattern-before-counting-poles). One full column determines \(\ell_A\) whose square is the actual first quadratic; the other gives the same linear form up to sign. Fit these two values by one lower linear form \(\ell_B\). The residual lower quadratic is a multiple of \(\varpi_B=z^2+zw+w^2\) by its two nonrational zeros. Put \(R=\ell_A(x,y),S=\ell_B(z,w),T=R+S\). The exact native equation is therefore
\[
           kT^2+Q_2(x,y,z,w)+L_1(x,y,z,w)+h(a)=0,                  \tag{1}
\]
where \(Q_2\) is homogeneous quadratic, \(L_1\) linear and \(h\) affine in the score. Here the linear corrections \(-\kappa j,-\kappa k\) are included in \(L_1\). The form \(\ell_B\) is nonzero at both ordinary nonrational lower directions.

If \(\ell_A=0\), all six ordinary common tangents are \(u=0\), and the upper raw pole order is at least two, against lower order one; then a nonzero first pure part \(Q_{20}(U_i)\) in \(Q_2\) dominates (1). This forces \(Q_{20}=0\), making (1) at most linear in the first raw pair, contrary to total degree six. Thus \(\ell_A\ne0\), and its direction is rational because its square is rational after fixed scaling. It vanishes at no Fermat direction or only at the rational one. If the latter occurs, the same dominant-pole comparison gives \(Q_{20}(U_0)=0\).

## 2. The remaining quadratic and its constant discriminant

At the ordinary upper directions where \(R\) has a pole, \(T\) is finite on each of the two smooth local branches, with \(S=T-R\). In (1) the degree-two pole from \(Q_2\) must cancel on every such direction and both ordinary lower directions. For fixed lower direction \(V_j\) the exact homogeneous identity is
\[
 Q_{20}(P)-R(P)Q_{11}(P,V_j)/S(V_j)
                  +R(P)^2Q_{02}(V_j)/S(V_j)^2=0 .
\]
It follows by evaluating the three upper directions: if \(R=0\) at the rational one the remaining term vanishes by the dominance check above. Interpolating then gives
\[
                         Q_2=T(L_A+L_B)+\lambda\varpi_B           \tag{2}
\]
for fixed linear forms \(L_A,L_B\) in the indicated pairs. One way to see the last step is that \(Q_{20}=R L_A\) follows from one identity, and those two identities force \(Q_{11}=S L_A+R L_B\) at two lower directions, enough for the bilinear identity. The residual pure lower form has the two prescribed nonrational zeros.

We check that \(L_A=pR\) for one constant \(p\). At a rational lower corner, (2) gives a perfect-square tangent form (both components passed the corner, and its \(u^2\) coefficient is the nonzero \(Q_{02}(V_0)\)). For upper direction with nonzero \(R(U_i)\), divide its normalization by that value and put \(p_i=L_A(U_i)/R(U_i)\), \(s_0=S(V_0)\), \(q_0=L_B(V_0)\), \(V_*= \varpi_B(V_0)\). Its discriminant equals
\[
                            (q_0-s_0p_i)^2-4\lambda V_*p_i .
\]
If all three \(R(U_i)\ne0\) and \(L_A\) is not proportional, the \(p_i\) are three distinct numbers. This quadratic cannot vanish there unless \(s_0=q_0=\lambda=0\), contradicting \(Q_{02}(V_0)\ne0\). If \(R(U_0)=0\) and \(s_0\ne0\), at that corner the mixed coefficient \(s_0 L_A(U_0)\) must vanish (the other first coefficient is zero), giving proportionality. If \(s_0=0\), then \(Q_{02}(V_0)=\lambda V_*\ne0\) and the displayed discriminator is linear nonconstant, so it cannot vanish at the two distinct remaining \(p_i\). This proves the claim in all cases.

Set \(U=L_B-p S\). Substitute \(b=k(\varpi_B+\kappa)\) in (2), absorbing constants into \(h\). At the ordinary double corners the terms of first pole order in (1) now give a quadratic for the finite \(T\) with nonzero quadratic coefficient and constant coefficients. Its root must be double (all the roots at this order are constants fixed by conjugacy). The quadratic and linear coefficients depend only on the lower direction; therefore the directional quotient of the upper part of \(L_1\) by \(R\) is the same at the two ordinary upper directions, which determines that linear form. Writing it as \(lR\) gives the exact equation
\[
            (k+p)T^2+UT+\lambda b/k+V-lS+h(a)=0,                  \tag{3}
\]
with \(U,V\) lower linear forms. The actual total degree six over the lower chord now forces the upper map \(R\) to have degree three (degree two would give at most four total points), and the two quadratic roots each supply exactly one of the two components. In particular \(R\) is active at every upper infinity. At the nonrational lower infinities the two quadratic roots have common finite leading constant and difference \(O(v)\), so their discriminant is regular there. At the rational lower infinity, if \(p\ne0\), both leading tangent endpoints are nonzero and the two locally smooth branches give the same leading term of \(T\) of at most a simple pole; their difference is bounded, as is \(k+p\). Thus the discriminant is regular there too. In its expansion the term \(U^2-4p\lambda(\varpi_B+\kappa)\) has its quadratic pole cancelled by the square condition, and the only remaining possible simple pole is from \(V-lS\). Hence \(V-lS\) has zero evaluation on that rational direction, and the constant value of the discriminant there is \(-4\lambda b-4p(\lambda\kappa+h(a))\). If \(p=0\), the rational-corner square condition gives \(U(V_0)=0\); then (3) has regular discriminant there with value \(-4\lambda b\). In either case it has no finite poles (\(b\ne0\) implies \(k\ne0\)) and is therefore an affine constant \(\Delta(a)\) on \(E_b\), with its displayed value. The case of an identically zero or score-constant discriminant is impossible: a repeated root would lower full raw projection degree, and a nonzero algebraic constant square would split the two roots already over \(F\), while the original native equation is integral over \(F\). Indeed each root gives a nonempty upper pullback and must account for a geometric component. Thus \(\Delta(a)\) is nonconstant affine.

## 3. Six or three genuinely unshared critical multiplicities

On each component the upper \(R\) is equated to the lower map
\[
                        \mathcal R_\pm=-S+\frac{-U\pm\sqrt{\Delta(a)}}{2(k+p)}.
\]
The actual total six in the first pair makes \(\deg(R:E_a\to\mathbb P^1)=3\); otherwise the two roots would lift at most four points. The component fills the fibre product, and its stipulated opposite projection degree makes \(\deg(\mathcal R_\pm)=4\). The arithmetic genus is \(1+3\cdot4=13\).

Normalize the lower elliptic by \(b^{1/3}\), \(K=k/b^{1/3},S_0=S/b^{1/3}\). Over finite affine points with \(K\ne0\),
\[
          \mathcal R_\pm/b^{1/3}
             =-S_0\ \pm\frac{\gamma}{2K}b^{-1/6}+O(b^{-1/3}),
                         \qquad \gamma\ne0
\]
since \(\Delta\) is nonconstant affine. The nonpure corrections to normalized chord coordinates start at order \(b^{-2/3}\), so do not affect this jet. If \(S\) is active at the rational lower direction, \(-S_0\) has degree three with three simple poles; it contributes six ramification multiplicities at affine points where \(K\ne0\). If \(S\) vanishes at that direction, \(S\propto k\), and the limiting gap map has at least three ramification multiplicities at its three nonzero affine branch values. In either case the indicated critical points persist with their total multiplicities; the variation \(\gamma/(2K)\) gives a nonzero first-order term at their critical values (a ramified critical-point displacement contributes higher order to the value). The upper normalized branch values are pure leading constants times \((a/b)^{1/3}\), with deformation starting at order \(b^{-2/3}\), hence lack the \(b^{-1/6}\) term. Thus at least three lower ramification multiplicities cannot meet an upper branch value for generic \(a\).

The total lower ramification is eight. At a lower ramified point any target value has at most one upper ramified point, since upper degree is three. The local fibre-product delta for orders \(i\le3,j\le4\) is \((ij-i-j+\gcd(i,j))/2\), at most \(\tfrac32(j-1)\). So the total delta from all common branch values is at most \(\tfrac32(8-3)<10\), insufficient to lower genus thirteen to three. This contradicts the specified two-component native shape.

[Exact regression](https://github.com/Su-long-ai/math/blob/eb9eae7cc76535f0c1de25f2b509db3780aea5fb/experiments/check_support_nonpure_split_cubic_six_eight.py) checks the rational-corner square, the exact primitive discriminant identity and the local delta budget. The unresolved split raw cubic totals \((4,6)\) are not covered.
