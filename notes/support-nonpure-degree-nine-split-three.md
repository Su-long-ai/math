# Three split nonpure native components cannot be genus three on a raw cubic

**Unrestricted scalar fifth-power theorem OPEN.** On a supplied geometrically integral raw degree-nine cubic carrier for the actual nonpure cubic, this eliminates the **native Stein degree three** part of the remaining coprime genus-three branch. It does not handle degree-two Stein on raw cubics. The integral native case and the split affine quadric case were treated separately.

Use \(f(t)=t^3+\kappa t,\ \kappa\ne0\), \(a=f(x)-f(y), b=f(z)-f(w)=a-C,\ C\ne0\), and work over \(F=\overline{\mathbb Q}(a)\). There are three geometric generic components, conjugate over \(F\), assumed to normalize to genus three. The actual nonpure primitive degrees are coprime and \(\ge2\) by the [polarized cut](https://github.com/Su-long-ai/math/blob/149f37cc05aaaf946c2ca090e5f2cf95394b16eb/notes/support-native-genus-three-polarization-inertia.md). Since each projection has total raw degree at most nine, the only possibility is that each component has actual degrees \(2,3\) (up to shore exchange). Hence the two totals are \(6,9\).

## 1. The actual \(2\times3\) boundary forces a regular linear sum

Use the first direction for loss three of its nine potential intersections and the second for no loss. At degree nine the highest pure-pair cubic forms are nonzero; otherwise the corresponding total degree is at most six, and on the loss-three side with zero pure form the comparison below is exactly the all-simple loss case. The losses at the three Fermat infinity directions are constant-rational-conjugate. The only possibilities for loss three are one at each, or three at the sole rational direction.

If all three first directions lose one, the first pure form is proportional to \(A_0=x^3-y^3\) (including zero). On the native fibre replace \(A_0=a-\kappa(x-y)\); the top terms then have upper degree at most two. At every double corner the local leading form is a quadratic containing the nonzero highest opposite coefficient. Thus these are actual corners of total multiplicity two. Three conjugate components would all pass a constant corner, impossible.

If all three losses are at the rational first direction \(U_0=(1,1)\), the upper angular corrections there start at order three in the homogenizer, by the literal equal-gap identity. Consequently the coefficients of orders zero, one and two in the homogenization in the first pair vanish at that direction when the second chord is generic. Their degrees in the opposite coordinates are at most two, so they vanish as polynomials, not only on the opposite generic cubic. In particular every positive first-pair part of the top form is divisible by the genuine gap \(j=x-y\); also the first-dependent lower terms vanish at that projective direction.

At the six unaffected double corners the initial cubic is
\[
                       Q_3(vU_i,uV_j).
\]
Its end coefficients are nonzero. All its tangents are constant; Galois conjugacy fixes the corner and each such tangent, so all three components have the same tangent and multiplicity one. All six binary cubics are perfect cubes. The short \(2\times3\) cube grid suffices here. In each row choose \(\alpha_i^3=Q_{30}(U_i)\), using the coefficient \(Q_{21}\) to determine a linear \(\ell_{B,i}\) whose cube gives the three values of \(Q_{03}\). The \(Q_{12}\) values are \(3\alpha_i\ell_{B,i}(V_j)^2\). Because \(Q_{12}=j R_2(z,w)\), their row ratio is independent of \(j\)'s direction; more explicitly the fixed ratio across the two upper directions is \(j(U_1)/j(U_2)\) at every lower column. The two \(\ell_{B,i}\)'s agree up to a common cube-root phase: the square of their ratio is constant at the three lower points, as is its cube, so the ratio itself is constant. After adjusting the row roots, take a common \(\ell_B\); then \(\alpha_i/j(U_i)\) is constant. Let \(\ell_A\) be this constant times \(j\). It follows by interpolation that
\[
           Q_3=(\ell_A+\ell_B)^3+\mu A_0+\nu B_0,\qquad B_0=z^3-w^3 .
\]
Indeed \(Q_{12}\) is already determined, \(Q_{21}\) agrees at the two nonrational directions and vanishes at the rational direction on both sides, and each residual pure binary cubic vanishes at its three directions. The fixed \(\ell_B\) is nonzero at all three lower infinity directions.

The exact \(T=\ell_A(x,y)+\ell_B(z,w)\) has no poles on the compact normalization of any component. Its poles cancel along every common tangent at the six unaffected double corners. There are no double corners on the rational loss-three row: after dividing out the upper one-sided factor of order three, the nonzero opposite pure cubic coefficient survives at lower infinity. At that upper rational infinity with finite lower mate the literal gap tends to zero, so \(T\) is finite. All other one-sided infinities are absent by their nonzero pure leading values. Thus \(T\) is constant \(\rho\) on each component, and \([F(\rho):F]\le3\) since the constants so obtained are permuted with the three components.

## 2. The zero branch tests a concrete moving conic

The component fills the fibre product of the actual upper degree-two gap map and the lower degree-three linear map obtained from \(\ell_B\) and the constant \(\rho\). Its arithmetic genus is seven. The only singularities are joint ramification of the upper simple double cover and the lower map (the local node or ordinary cusp, delta one each), at most one for each of the four upper branch values since the lower degree is three. Genus three therefore requires that **all four** upper branch values be shared. In particular at upper gap zero, \(\rho\) must be a genuine lower critical value.

Write lower \(k=z-w,\ S=z+w,\ \ell_B=\alpha(S+r k)\) with \(\alpha\ne0\) by the active rational infinity. The critical locus of this affine linear function on the actual lower cubic, before fixing \(b\), is the conic
\[
                   S^2-2r kS+k^2+4\kappa/3=0 .
\]
For \(r\ne\pm1\) it is nonsingular. At each of its two infinite directions the lower score has pole order three: if the score leading coefficient \(1+3(S/k)^2\) vanished, the conic relation would make \(\ell_B\) vanish at that Fermat infinity, impossible. Thus its function field has degree six over \(\overline{\mathbb Q}(b)\). Put \(v_0=S+r k\), which is a degree-two linear function on the conic (it also has a simple pole at each of its infinite directions). In fact \(b\) is not in the field \(\overline{\mathbb Q}(v_0)\). Substituting \(S=v_0-rk\), the conic relation is
\[
            (1+3r^2)k^2-4r v_0 k+v_0^2+4\kappa/3=0 .
\]
Here \(1+3r^2\ne0\) by the nonzero infinity evaluations. The remainder of the true score \(4b=k(k^2+3S^2+4\kappa)\) in this quadratic relation has coefficient of \(k\)
\[
                  2\left((1-r^2)v_0^2/(1+3r^2)+4\kappa/3\right),
\]
not identically zero. Since the conic field is quadratic over \(\overline{\mathbb Q}(v_0)\), adjoining \(b\) gives that whole field. Hence the actual critical value has degree **six** over \(\overline{\mathbb Q}(b)=F\), contradicting \([F(\rho):F]\le3\).

If \(r=\pm1\), the lower linear map is a nonzero multiple of a single actual raw root. Its critical values, normalized by \(b^{1/3}\) at \(b=\infty\), tend to one constant multiple \(\lambda\mu_3\): to be critical the other actual root is stationary for \(f\), so the varying root satisfies its cubic with score \(\pm b\) plus one of two fixed constants. The shared zero branch would force \(\rho/b^{1/3}\to \lambda\zeta_0\) for one \(\zeta_0\in\mu_3\). The three other upper branch values are the actual roots of \(j^3+4\kappa j=4a\), times the fixed nonzero coefficient \(c\) in \(\ell_A=cj\). If all three were shared, the three distinct limits
\[
                     \lambda\zeta_0-c\,4^{1/3}\zeta,\qquad \zeta\in\mu_3
\]
would form the set \(\lambda\mu_3\). Their sum is \(3\lambda\zeta_0\ne0\), whereas the latter sum is zero. This contradiction also covers the one-root case.

This pays the actual three-component split native genus-three branch on raw cubics. The [exact regression](https://github.com/Su-long-ai/math/blob/bbad8432d917efc807dffa48746b7972fb018622/experiments/check_support_nonpure_degree_nine_split_three.py) checks the loss-three alternatives and exact conic remainder. The raw cubic two-component \(\bigl([F_0:\mathbb Q(a)]=2\bigr)\) case and higher native genus remain separate.
