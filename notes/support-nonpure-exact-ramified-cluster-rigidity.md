# Exact non-pure ramified cluster rigidity at arbitrary positive depth

This strengthens the [depth-one two-digit result](support-nonpure-depth-one-ramified-branch-digits.md). A whole **exact unordered branch cluster** at a fixed \((p,t,\beta)\) determines the normalized switch shape up to two choices in characteristic zero, not merely modulo \(p\). At odd depth a single shared exact branch in that cluster already forces the comparison. It applies to the true rows, but does not force two growing cycles to share such a branch.

## 1. Symmetrize the branch digits, removing the depth restriction

Use the same exact non-pure switch with physical moments \(H,C,D\), and a fixed actual native prime \(e=v_p(t)>0\) such that \(p\nmid 6\kappa H C D\mathcal D\), where \(\mathcal D=9C^2-12HD\). Set
\[
                   c=C/H^2,\qquad d=D/H^3,\qquad u=Hr.
\]
Then the exact switch source equation becomes
\[
                   d u^3+3b c u^2+(3b^2+\kappa)u=t .
\]
Choose a single \(\beta\) with \(3\beta^2+\kappa=0\) in an unramified extension of \(\mathbb Q_p\), and choose \(\pi^2=t\). The exact critical equations at \(b=\beta+\pi U,u=\pi V\), after dividing by \(\pi^2,\pi\) respectively, are
\[
\begin{aligned}
 3(\beta+\pi U)cV^2+(6\beta U+3\pi U^2)V+\pi dV^3&=1,\\
 6(\beta+\pi U)cV+(6\beta U+3\pi U^2)+3\pi dV^2&=0 .
\end{aligned}
\]
At \(\pi=0\), \(U=\ell,V=-\ell/c\) with \(\ell^2=-c/(3\beta)\), and the two-variable Jacobian is a unit. Formal Hensel gives paired exact branches \(b_\pm\) with \(v_p(b_\pm-\beta)=e/2\). The same expansions as in the depth-one calculation give
\[
 b_\pm=\beta\pm\ell\pi+m\pi^2+O(\pi^3),\qquad
                  m=d/(18\beta^2c).
\]
Here \(\pi\) is a formal deformation parameter with fixed coefficients from the edge, then specialized to the actual square root of \(t\). No use was made of \(e=1\), and the two bases remain disjoint. The exact residue-simple pair outside the critical clusters is likewise unchanged under positive depth. In particular all six true branch values remain simple under the displayed units.

Instead of computing a second digit of one root by subtracting a first-digit lift, use the symmetric pair coordinates
\[
        U_\beta=\frac{(b_+-b_-)^2}{4t},\qquad
        V_\beta=\frac{b_++b_--2\beta}{2t}.
\]
Both are integral and to first \(p\)-adic order give the pair \((-c/(3\beta),\,d/(18\beta^2c))\). This definition works even at high depth. At odd \(e\), adjoining \(\sqrt t\) to a common unramified field containing the constants is ramified of degree two, with automorphism \(\pi\mapsto-\pi\). It exchanges the two clustered branches for each of the compared edges. Consequently one exact common \(b\) reducing to this \(\beta\) implies equality of the **whole** unordered pair. At even \(e\) one has to compare the pair or separately verify a conjugation exchanging it; a single root need not suffice.

## 2. Exact injectivity, not just recovery modulo p

On any unit residue ball of \(c,d\), the symmetric pair map is exactly the triangular leading map followed by a strict-small perturbation. Here are the details to avoid mistaking a mod-\(p\) computation for an exact claim.

Choose any actual center \(c_*,d_*\) in the ball and an unramified field \(K_0\) containing \(\beta\) and \(\sqrt{-c_* /(3\beta)}\). Apply formal implicit Hensel to the two equations at \((\pi,c-c_*,d-d_*)=(0,0,0)\). The unit Jacobian gives power series for \(U_+,V_+\) with coefficients integral in \(K_0\): recursively the same unit matrix solves each degree. They converge at the actual parameters, since all three perturbations have absolute value \(<1\). The other sign satisfies \(U_-(\pi)=-U_+(-\pi)\), similarly for \(V\), directly by replacing \(\pi\) by \(-\pi\) and leaving \(b,u\) fixed. Therefore
\[
 U_\beta=\big((U_+(\pi)+U_+(-\pi))/2\big)^2,\qquad
 V_\beta=(U_+(\pi)-U_+(-\pi))/(2\pi)
\]
have integral power series in \(t=\pi^2,c-c_*,d-d_*\). The first constant terms are exactly \(-c/(3\beta)\) and \(d/(18\beta^2c)\) as analytic functions on the ball; the remaining terms are \(t\) times integral power series.

The leading map \((c,d)\mapsto(-c/(3\beta),\,d/(18\beta^2c))\) is an isometry in maximum norm on the unit ball. Both map and inverse are 1-Lipschitz using the unit denominators; in the inverse, recover \(c\) first and then multiply the second coordinate by \(18\beta^2c\). An integral power series is 1-Lipschitz on the residue ball, by comparing its monomials termwise, and multiplication by \(t\) makes it strictly contracting. Thus the full pair map is still an isometry on that ball. Equality of exact \((U_\beta,V_\beta)\) first puts \(c,d\) in the same residue ball by the leading triangular map, and then implies equality **over \(\mathbb Q_p\)**. For actual rational coefficients this is equality over \(\mathbb Q\). The isometry also preserves congruence precision: if both normalized pair invariants agree modulo \(p^r\), then \(c,d\) agree modulo \(p^r\). In the physical height box of size \(B\), the differences \(C/H^2-C'/H'^2\) and \(D/H^3-D'/H'^3\) have numerators \(O(B^4)\) and \(O(B^6)\) over \(p\)-unit denominators. Thus \(p^r\gg B^6\) is one sufficient finite-precision threshold for exact equality.

## 3. Exact shape partners cost subpower without a free physical anchor

From fixed exact \(c,d\) we have \(A_1=c(\alpha-1)^2,\ A_2=d(\alpha-1)^3\). The [exact shape identity](support-nonpure-two-value-rooted-capture.md) reduces again to a quadratic in \(s=\alpha-1\) after removing \(s^2\). The exceptional identically zero coefficients \(c=-1,d=1\) would give \(\mathcal D=-3H^4\), hence the true cross-gap product \(K=0\); actual distinctness forbids this in characteristic zero. Thus there are only two exact possible \(\alpha\)'s and then \(L\) is fixed. For each attained exact shape, clear its polynomial-height fixed denominators in
\[
        t=h\{A_2h^2+3A_1 Xh+(\alpha-1)(3X^2+\kappa)\}.
\]
The nonzero true gap \(h\) divides the cleared fixed \(t\), hence takes only divisor-many choices. Then \(\alpha-1\ne0\) makes this a quadratic in the actual physical anchor \(X\), giving at most two possibilities. The four actual roots are determined by \(X,h,\alpha,L\). In particular a prescribed exact **whole cluster pair** gives only \(O_\eta(M^\eta)\) partner rows at common \((p,t,\beta)\) with no count of free physical anchors and no need for root injectivity modulo \(p\) for this reconstruction. For odd depth the same conclusion holds for one prescribed exact branch in that cluster. Comparing pairs of actual native rows in this very special sector then costs only \(n^4M^{o(1)}\), by exposing the first full quartet and attaching \(p\mid t\). This is not a bound on rationally independent clustered branches or on their aggregate across arbitrary profiles.

[Exact regression](../experiments/check_support_nonpure_cluster_isometry.py) verifies the formal sign symmetry and the explicit leading map and shape thresholds. The usage is restricted to shared exact branch data; a p-adic match in only finitely many digits does not force exact equality without an independent height/precision argument.
