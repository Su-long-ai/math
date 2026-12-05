# The nonpure depressed level's intermediate Jacobian: explicit varying factors

For \(t\ne0\) a smooth literal level of the common depressed cubic \(f(x)=x^3+\kappa x\), absorb the four actual signs and put
\[
 V_{\kappa,t}: \quad \sum X_i^3+\kappa W^2\sum X_i=tW^3.
\]
Write its algebraic intermediate Jacobian as \(J_{\rm alg}(V_{\kappa,t})\) (the Albanese of its Fano surface, with the line-incidence identification). Then over \(\mathbb Q\) it is isogenous to
\[
          E_{\kappa,t}^{\,3}\times J(C_{\kappa,t}),\qquad
 E_{\kappa,t}:\quad y^2=x^3-12\kappa x^2-432t^2,\qquad
 C_{\kappa,t}:\quad Y^2=(H(X)-1)(H(X)-4),\quad H(X)=16tX^3-16\kappa X^2.
 \tag{1}
\]
Here \(C_{\kappa,t}\) is smooth projective of genus 2 after completion. Its Jacobian has a genuine rational point of exact order 3. This is a description of the actual abelian receiver needed to extend the pure bounded-height argument, **not** an arithmetic \(M^{o(1)}\) bound for these varying abelian factors. At the genuine separated level \((\kappa,t)=(1,10)\) the surface factor is geometrically simple and the elliptic factor has no torsion even over \(\mathbb Q(\zeta_3)\). Thus the elementary five-elliptic-factor/3-torsion Fermat transfer cannot simply be reused.

## 1. Project from a rational boundary line, including every singular-fibre branch

Use the Hadamard coordinates
\[
 U=X_1+X_2+X_3+X_4,\quad
 v=X_1+X_2-X_3-X_4,\quad
 w=X_1-X_2+X_3-X_4,\quad
 s=X_1-X_2-X_3+X_4 .
\]
The exact transformed equation is
\[
 U^3+3U(v^2+w^2+s^2)+6vws+16\kappa UW^2-16tW^3=0.
\]
Project from the boundary line \(U=v=W=0\); the blow-up along this line gives the conic bundle over \([U:v:W]\in\mathbb P^2\). In the plane with those three coordinates multiplied by \(\lambda\), divide out the fixed line \(\lambda=0\). In coordinates \(r=w+s,\ d=w-s,\lambda\), the residual conic is
\[
 \frac32(U+v)r^2+\frac32(U-v)d^2+G(U,v,W)\lambda^2=0,\qquad
 G=U^3+3Uv^2+16\kappa UW^2-16tW^3. \tag{2}
\]
Thus the discriminant is the two lines \(U\pm v=0\) and the cubic \(G=0\), not a generic smooth quintic. The two lines meet at \([0:0:1]\), away from \(G=0\) since \(t\ne0\). The cubic is smooth at its sole point \(U=0\), namely \([0:1:0]\), by the \(U\) derivative. Over \(U\ne0\) the cubic is \(y^2=(H(X)-1)/3\), \(X=W/U,y=v/U\). The two lines meet it transversely, each in three distinct points, if \(H-4\) is separable. The only possible degenerations of the two cubics \(H-1,H-4\) occur at \(t^2=-64\kappa^3/(27a)\), \(a=1,4\), by comparing \(H-a\) with its derivative; these are precisely the possible nonzero singular scores from sums of four critical values of \(f\). Our smooth-level hypothesis therefore gives a stable seven-node discriminant. The total conic bundle is smooth as it is the blow-up of smooth \(V_{\kappa,t}\) along a smooth line.

At each node two diagonal coefficients vanish transversely and the third is a unit. Locally the two component-line slopes \(u,v_0\) have \(u v_0=0\), with the discriminant coordinates proportional to \(u^2,v_0^2\), by factoring the rank-one conic after normalizing its unit coefficient. Hence each node has one nodal preimage and each normalized branch is ramified. This is the pseudo-double cover required by the reducible discriminant theorem, not an étale cover of the seven-node curve. See [Casalaina-Martin–Marquand–Zhang, arXiv:2210.14397, §2.1–2.2](https://arxiv.org/pdf/2210.14397) for this geometry/projection including a rank-two split conic component, and [Nagel–Saito, arXiv:0806.1507v2, introduction and Theorem 1](https://arxiv.org/pdf/0806.1507) for the normalized component Prym motive decomposition over the ground field for a smooth projective conic bundle with nodal discriminant.

## 2. Normalized covers and the exact isogeny

On either line \(v=\pm U\), its normalized component-cover in (2) is
\[
 z^2=-G/(3U^3)=(H(X)-4)/3 .
\]
There are four branch points including \(U=0\), the intersection of the two discriminant lines. The base line is rational, so each such Prym is this elliptic curve, isomorphic to \(E_{\kappa,t}\) via \((x,y)=(12tX,18tz)\).

On \(G=0\) the normalized component-cover is
\[
 y^2=(H(X)-1)/3,\qquad z^2=y^2-1=(H(X)-4)/3 .
\]
Indeed at \(G=0\), the two component lines in (2) have \((r/d)^2=-(U-v)/(U+v)\), equivalent by multiplying by \((1+y)^2\) to \(z^2=y^2-1\). There are six ramification points on the elliptic curve \(E_1:y^2=(H-1)/3\): the three finite roots of \(H-4\), with two points over each root. Its infinity has pole order two for \(X\) so adds no ramification to \(z^2=(H-4)/3\). The normalized cover has genus 4.

The latter is also the Klein-four fibre product of \(E_1\) with the \(z\)-elliptic curve over \(X\). Their two independent Kummer classes have different finite simple branch sets. The three index-two quotients are \(E_1,E_{\kappa,t},C_{\kappa,t}\) (for the last use \(Y=3yz\)); their dimensions \(1+1+2=4\) exhaust the cover. Pullbacks from the three quotients give an isogeny: their \(H^1\) components lie in distinct characters of the Klein group, and each pullback is injective up to the degree-two norm. The involution \(z\mapsto-z\) fixes \(E_1\) and acts by minus on the other two summands, so the Prym over \(E_1\) is isogenous to \(E_{\kappa,t}\times J(C_{\kappa,t})\).

The pseudo-double-cover Prym is isogenous to the product of the Pryms of the normalized component covers, as in [Casalaina-Martin–Marquand–Zhang §2.1](https://arxiv.org/pdf/2210.14397), citing Beauville. There is no hidden abelian contribution from gluing nodes; the generalized Jacobian tori come from the same dual graph and the norm on the torus is an isogeny. Alternatively Nagel–Saito directly gives \(h^3(\widetilde V)\) as the sum of the three normalized anti-invariant \(h^1\) motives with Tate twist because \(H^1(\mathbb P^2)=0\). Blowing up the rational line makes no change to \(h^3(V_{\kappa,t})\). The latter motive is algebraic over \(\mathbb Q\), and the Fano cylinder identifies \(H^1(\operatorname{Alb}F(V))\) up to the appropriate Tate twist with \(H^3(V)\) by the cubic threefold line-incidence theorem, compatibly with Galois (the incidence is defined over \(\mathbb Q\)). This gives the claimed ground-field isogeny, either through the induced algebraic line-incidence homomorphisms, or by the resulting isomorphism of rational Tate modules and Faltings's isogeny theorem. The geometric isogeny also follows directly from the Beauville Prym/intermediate-Jacobian isomorphism in the cited §2.1. No principal polarization is identified with the product polarization in (1).

On \(C=C_{\kappa,t}\),
\[
 (2H-5+2Y)(2H-5-2Y)=9 .
\]
The two smooth infinity points are rational, since the leading sextic coefficient is a rational square. The first factor has a pole of order three at one infinity, and a zero of order three at the other, with no further zeros or poles. Thus the infinity difference is nonzero rational 3-torsion (a principal difference of two distinct points would give a degree-one map from this genus-2 curve to \(\mathbb P^1\)). This gives an explicit rational torsion label, but the elliptic Dujella theorem does not apply to the full dimension-two Jacobian.

## 3. A true nonpure level obstructs the pure arithmetic transfer

For \(\kappa=1,t=10\) the raw quadruple \((24,47,-2,-49)\) has separated physical roots and score 10. At 11 the genus-2 curve has good reduction; its point counts, including the two points at infinity, are
\[
       \#C(\mathbb F_{11})=11,\qquad \#C(\mathbb F_{121})=93.
\]
Thus its Frobenius polynomial is \(T^4-T^3-14T^2-11T+121\). A Frobenius root \(\pi\) generates the CM extension \(K=\mathbb Q(\pi)\) of its real subfield \(K^+=\mathbb Q(\sqrt{145})\), since \(u=\pi+11/\pi\) satisfies \(u^2-u-36=0\) and \(\pi\) is a root of \(T^2-uT+11\). Both conjugates of \(u^2-44\) are negative. Their product is \(20\), not a square in \(K^+\), so \(K=K^+(\sqrt{u^2-44})\) is not Galois: normality would force the ratio of the radicands to be a square in \(K^+\), and hence their product to be a square. The irreducible quartic is ordinary by its 11-adic Newton polygon (slopes 0 and 1). The only possible quadratic subfield of the non-Galois quartic is its real one. If a power \(\pi^m\) were in that real subfield, then \(\pi^m=(11/\pi)^m\) would force an 11-adic valuation \(1/2\) for \(\pi\), impossible. Thus all powers generate \(K\); Frobenius remains irreducible over every finite field extension and the reduction is absolutely simple. Geometric elliptic factors in characteristic zero would persist after a finite good reduction extension, so the original \(J(C)\) is geometrically simple as well.

The elliptic factor \(E_{\kappa,t}\) at this same level has \(\#E(\mathbb F_{11})=15\), \(\#E(\mathbb F_{13})=19\). Over \(\mathbb Q(\zeta_3)\) the first prime is inert and gives \(\#E(\mathbb F_{121})=135\), while the second splits and gives 19. Prime-to-residue-characteristic torsion injects into the corresponding good reduction; these two reductions exclude every torsion prime, including 11 and 13 by using the other one. Thus this actual elliptic factor has no torsion over the fixed cyclotomic base used in the Fermat argument. This is a specific obstruction, not a claim that every nonpure \(E_{\kappa,t}\) is torsion-free or that no different uniform height bound is possible.

[Regression](../experiments/support_nonpure_conic_prym_isogeny.js) checks the exact Hadamard and residual conic identities, the live quadruple, and both finite-field counting certificates: 6,615 exact Hadamard identities, 15,625 residual conic restrictions and 2,001 torsion norm identities. The remaining arithmetic problem for nonpure ruled carriers is whether the **actual** bounded-height intermediate-Jacobian images can be priced on these varying factors, or more cheaply via their joint geometric restrictions. Nothing here forces a conic or twisted carrier on arbitrary original scalar excess.
