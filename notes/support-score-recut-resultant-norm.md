# Exact norm certificates on all physical score recuts, and an unconditional fifth-scale discriminant-zero sector

Let \(A\) be the original true root set, \(|A|=n\), height \(M\le n^C\), with \(L=M^{o(1)}\). Work on the positive, strictly score-injective tail for the fixed cubic; all eight roots in the record are different and the literal signed scores are nonzero. These are genuine original octets, not Fourier copies or arbitrary scores supplied after the fact.

On any actual four-plus-four recut, orient the two signed score rows \(u=(u_i)\), \(v=(v_i)\) so that \(\sum u_i=\sum v_i=t\) as an integer. Write
\[
 P(X)=\prod_i(X-u_i),\quad Q(X)=\prod_i(X-v_i),\quad R=P-Q.
\]
The literal 16-crossing **signed score** resultant \(\mathcal R=\prod_{i,j}(u_i-v_j)\) is nonzero. The scalar equality is exactly what makes \(\deg R\le2\). The following uses the whole actual resultant, not a substitute for the separately defined B09 curvature/denominator.

## 1. Forced and compatible exact quadratic norms

For \(R(X)=aX^2+bX+c\), \(a\ne0\), let \(\Delta=b^2-4ac\).
\[
 \mathcal R=\operatorname{Res}(P,Q)=\operatorname{Res}(P,R)
       =a^4\prod_{R(\rho)=0}P(\rho).
\]
The first sign is positive because there are four roots of \(P\). Thus for nonsquare \(\Delta\) the literal resultant is a norm from the actual field \(\mathbb Q(\sqrt\Delta)\), multiplied by a square; for distinct rational roots use the split quadratic algebra. In particular if \(\Delta=0\), \(\mathcal R\) really is a nonzero rational square. This is a char-zero statement at every actual recut, unlike requiring a field-square residue at one selected prime.

There is an exact inter-cut compatibility. Exchange \(u_i=\alpha\) from the first shore with the actual signed \(-v_j=-\beta\) from the other shore; the two new effective signed score rows have common exact subtotal \(t-\alpha-\beta\). Then
\[
   R_{\mathrm{new}}-R=(\alpha+\beta)
     \left(\frac{P}{X-\alpha}-\frac{Q}{X-\beta}\right).
\]
The parenthetical polynomial has degree at most two. The corresponding discriminants therefore agree modulo the same actual edge number \(\alpha+\beta\). Also at a prime that divides that edge number, \(R(\alpha)=0\bmod p\), so a live quadratic discriminant is split there. This last local sign is a *tautology of the true collision gate*, not a centered signed coefficient. The field \(\mathbb Q(\sqrt\Delta)\) generally depends on late roots; compatibility alone does not create an early field/prime menu.

## 2. An unconditional count when the quadratic has a repeated root

The **original** octets with \(\Delta=0\) and \(a\ne0\) on any of the finitely many true recuts cost \(Ln^5\), without a fixed-power excess assumption.

Expose the actual four roots of the first shore and only **one** signed target root score \(v\) on the other, at cost \(n^5\). Since \(\Delta=0\), \(R(X)=k(dX-e)^2\) for primitive coprime integers \(d,e\) and a nonzero integer \(k\): the repeated root is rational and the primitive square polynomial is primitive over \(\mathbb Z\). The squareclass of \(k\) is now exactly that of \(P(v)\ne0\), known from the exposed five actual roots. Every other genuine target score \(z\) satisfies
\[
                           P(v)P(z)\in\mathbb Q^{\times2}.
\]
This is one fixed smooth quartic elliptic curve over \(\mathbb Q\), with all four distinct rational roots of \(P\) retained. Explicitly put \(c_0=P(v)\), fix one known root \(\alpha_0\) of \(P\), and write \(w^2=c_0P(z)\). The substitution \(x=(z-\alpha_0)^{-1}\), \(Y=w x^2\) gives
\[
 Y^2=c_0\prod_{i=1}^3 (1+(\alpha_0-\alpha_i)x).
\]
If \(b_0=c_0\prod_{i=1}^3(\alpha_0-\alpha_i)\ne0\), scaling \(X=b_0x,\ Z=b_0Y\) makes the cubic monic, and its rational roots give nonzero rational two-torsion. Removing the quadratic term is a polynomial-height rational shift, and the point/model heights are polynomial in \(M\). [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032#page=2) applies uniformly at \(B=M^{O(1)}\) chosen large enough for both height thresholds. Thus there are only \(L\) possible actual \(z\)'s; each reads at most three original raw roots. This gives \(L\) completions after the five early roots. Constant nonzero \(R\) is easier (\(P(z)=R\) at all targets), and \(R=0\) violates the private score chart. Weighting by bounded original individual row weights does not worsen the count.

The larger degeneration \(a=0\) is also paid directly: the second elementary symmetric function of the signed score quartet is equal on both shores. At fixed \(t\) and that symmetric function the original one-shore counts are at most \(Ln\). Expose one raw root, so the remaining three integer signed scores \(x,y,z\) have fixed sum \(S\) and square sum \(H\); then
\[
             (3x-S)^2+3(y-z)^2=6H-2S^2\ne0.
\]
The definite quadratic norm gives \(L\) ordered score triples. Summing the original squares over all such actual \((t,e_2)\) costs at most \(Ln^5\). A short per-first-shore menu for the opposite \(e_2\) has the same counting consequence, but is not supplied by this norm proposition.

## 3. General polar curve and its honest torsion limitation

If an exact \(\Delta\) is supplied, there is an explicit curve after the same five-root read, even without choosing a decomposition of \(R\). For two true target scores \(v,z\), the polar bilinear expression
\[
  Y=2avz+b(v+z)+2c
\]
gives the exact identity
\[
              Y^2=4P(v)P(z)+\Delta(z-v)^2 .
\]
If the quartic on the right is squarefree and its Jacobian has rational two-torsion, the same uniform elliptic bound pays the early \(\Delta\) forecast in that branch (there is a rational base point at \(z=v\), \(Y=2P(v)\)). If it has repeated roots but is not a scalar square polynomial, its squarefree part has degree at most two and precisely two roots in characteristic zero. Separating square factors and using the nonzero quadratic norm pays this branch as well, including exact zeros of the discarded factors. The apparent scalar-square branch, if it has any nonzero true square values, is itself a rational square polynomial. For nonzero \(\Delta\), at all four known \(\alpha_i\) its square root equals \(\pm\delta(\alpha_i-v)\) with \(\delta^2=\Delta\in\mathbb Q^{\times2}\). The two factors given by subtracting/adding \(\delta(z-v)\) therefore assign two known roots to each and have the same leading coefficient. At \(z=v\) the factors agree, so the two monic quadratic factors of \(P\) must agree in value there. Each distinct \(2+2\) factorization offers at most one such \(v\), reading only \(O(1)\) exceptional first target scores per first shore; each costs \(Ln\) rows by the ordinary exact binary-complement bound. No square-polynomial estimate for an arbitrary late field is being assumed.

Crucially, for a general smooth polar quartic rational torsion is **not forced** even by a true, all-private cubic octet. Take the pure positive four-plus-four level \(15661\) represented by the actual raw quartets \((1,2,3,25)\), \((11,15,16,19)\). With the target score \(v=1331\), the actual discriminant is \(-9278328986237444814576\). The polar quartic is smooth with good reductions at 11 and 17, its point counts being 13 and 23, respectively. These two prime-to-characteristic torsion injections exclude every prime-order rational torsion point (also exclude 11 via 23, and 17 via 13). So one cannot use a rational 2-torsion bound, or replace it by an arbitrary fixed torsion theorem, for all supplied \(\Delta\) values. This example involves real exact raw quartets, not a generic-coefficient simulation.

The open need is to force any suitably early score second-moment/discriminant restriction from the original positive excess, or find a main bound for the genuinely torsion-free smooth polar curves above. The repeated-root proof does not itself make its hypothesis typical. The unrestricted \(Ln^5\) assertion remains OPEN.

[Exact runnable regression](../experiments/check_support_score_recut_resultant_norm.py) checks 35 true recuts, 560 true swaps and 560 polar identities on the same pure cubic octet, the synthetic repeated-root integer-score identity, and both finite good reductions of the actual torsion-free polar curve.

**Follow-up.** [Every early exact Δ is now payable at critical height](./support-signed-score-discriminant-surface.md), by a degree-54 raw surface of general type rather than polar torsion. The original all-private cube fixture is even stronger as a torsion obstruction: all 280 choices of oriented cut and first target slot give smooth torsion-free polar quartics, with paired good reductions below 100 in the expanded regression. Thus no reorientation repairs the torsion shortcut. There is still no forced early exact-Δ forecast on the general positive stock.
