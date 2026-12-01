# Strict fixed-level saving on commensurate templates with no rational infinity direction

Use the notation and the degree-six graph lift of [all commensurate centre templates](all-commensurate-centres-fixed-level-affine-degree-six.md). For pairwise distinct positive multipliers \(r_i\), impose the *supplied template* condition that
\[
 \sum_i\epsilon_i r_i^2 v_i=
 \sum_i\epsilon_i r_i v_i^2=
 \sum_i\epsilon_i v_i^3=0                         \tag{A}
\]
has no nonzero rational vector v. This condition is independent of the level d, the fixed cubic's lower coefficients, and the true first-moment label. Then for every exact level the unit-pitch count strengthens to
\[
 O_{P,\eta}\!\left((1+R H^2/G)\,
                 (H+H^3/G)^{\,\gamma+\eta}\right),
 \qquad \gamma=\frac12+\frac1{\sqrt6}<1.            \tag{1}
\]
In particular for \(H\asymp n\asymp\sqrt G\) and bounded multipliers, it gives a definite saving below \(n\) at every level of this template. At \(G\asymp n^2,H\le n^\alpha\) with \(\alpha\ge1\), it still gives the \(M^\eta n\) bound up to \(\alpha=(3+2\gamma)/(2+3\gamma)>1.019\). The same strengthening applies to the [common-pitch independent-residue extension](commensurate-centres-common-pitch-fixed-level.md), simply replacing the last box exponent \(1+\eta\) there by \(\gamma+\eta\). Nothing asserts that condition (A) holds for every template or that these templates occur generically.

For a simple hand-checked example take \((r_1,r_2,r_3,r_4)=(1,3,4,5)\), \(\epsilon=(+,+,-,-)\). If a rational direction existed, take a primitive integer vector and reduce modulo 5. The first constraint gives \(v_3=v_1-v_2\); the second becomes \(2v_1^2+3v_1v_2+4v_2^2=0\) mod 5. Its discriminant \(2\) is a nonsquare, forcing \(v_1=v_2=v_3=0\bmod 5\). The third equation gives \(v_4=0\bmod5\), contrary to primitivity. This avoids a sextic Galois computation.

## Why a projected line cannot spoil the improvement

Fix the actual first-moment level. The source graph surface \(X\subset\mathbb A^4\) of degree six has no \(\mathbb Q\)-defined affine line under (A): such a line has rational direction \((v,z_1)\), and the graph condition rules out \(v=0\). The two leading homogeneous restrictions and the linear label give exactly (A) for \(v\). This applies after the same affine changes as the main graph theorem and also when the quadratic at infinity is singular.

Use one of the bounded integral projections \(\pi_\lambda\) of the previous proof. It extends to a finite birational projective linear projection of the degree-six closure to a sextic hypersurface \(Y\subset\mathbb P^3\), with at most three source affine points over any counted image point. Every \(\mathbb Q\)-defined affine line on \(Y\) must lie in its singular locus. Otherwise the finite birational morphism is an isomorphism over the regular normal open of Y, so the line's generic inverse is a \(\mathbb Q\)-curve of mapping degree one. Its projective closure in \(X\) is a line: the ambient hyperplane class is pulled back unchanged under the linear projection with centre off X, so its degree is \(1\). This contradicts (A).

All original affine points above \(Y_{\mathrm{sing}}\) lie on a bounded-degree affine curve of the source: take any partial derivative of an irreducible degree-six equation of Y that does not vanish identically on Y, pull it back by the projection and intersect with X. The affine singular locus in characteristic zero is contained there and the intersection is proper. The source has no rational lines, and non-rational lines have at most one rational point. The usual coefficient-uniform integral curve bound for the remaining components of degree at least two gives \(O_\eta(B^{1/2+\eta})\) points in the original affine box of size B. This argument counts their source inverse rather than overestimating by all rational points on a projected singular line.

## Count on the regular image

Apply Salberger's surface-cover statement quoted in the proof of [Vermeulen, Proposition 5.1](https://arxiv.org/html/2311.05433v2#S5.SS1) with degree six. In an integral box of size \(O(B)\) it puts all but \(O_\eta(B^{2/\sqrt6+\eta})\) regular points on \(O(B^{1/\sqrt6}\log B)\) geometrically integral bounded-degree affine curves. On the regular image, none of their rational lines can contribute; any nonrational line costs at most one. Every curve of degree at least two costs \(O_\eta(B^{1/2+\eta})\), by the usual uniform integral-curve estimate or bounded integral generic planar projection. Both the leftover-point exponent and the singular-lift exponent are below \(\gamma\). Thus the total source count is \(O_\eta(B^{\gamma+\eta})\). Substitute \(B\asymp H+H^3/G\) and sum actual first-moment values. When \(G\asymp n^2\) and \(H=n^\alpha,\alpha\ge1\), the exponent is \(2\alpha-2+(3\alpha-2)\gamma\), giving the threshold stated in (1).

## Growing primitive multipliers and wider common-pitch windows

The uniform line-free statement is not restricted to subpower \(R\). On a physical shell of size \(M\asymp R G\asymp n^2\), with index width \(H\asymp n\), take \(R\le n^r\) and, in the common-pitch version, \(D\le n^d\). The carry theorem gives a pointwise target whenever
\[
 \gamma+(2+\gamma)r+(1+\gamma)d\le1
\]
with the usual tiny-power allowance. Indeed \(1+RDH^2/G\ll R^2D\) and the integral box size is \(RH+DH^3/G\ll RDn\). The unit-pitch case permits growing multipliers up to exponent \(r=(1-\gamma)/(2+\gamma)\approx0.0315488\); bounded multipliers permit common pitch up to \(d=(1-\gamma)/(1+\gamma)\approx0.0480816\), and physical AP window width \(D H\). Both are supplied structures. The line-free finite mod-5 certificate persists for *all* multiplier quadruples congruent to \((1,3,4,0)\bmod5\), including pairwise distinct comparable multipliers with gcd one and genuinely growing heights.
