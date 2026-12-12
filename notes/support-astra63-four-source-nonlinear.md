# Four-source nonlinear receivers on one true cubic stock

**Status: receiver only; unrestricted fifth-scale eighth-moment bound remains open.** At one actual prime, a four-root source may choose a polynomial in two genuine target roots, and the target's fourth raw root may choose an arbitrary value of that polynomial. This costs a fixed power of the single-root residue cap on the **original integer equality stock**, not on a new modular population. The same holds for owner-adaptive bounded-degree rational numerators over one common denominator. This extends the [exact four-source linear receiver](https://github.com/Su-long-ai/math/blob/a558a69381441f14b52e52c5941e1df6c3ab1f45/checkpoints/original-four-source-adaptive-linear-row.md) in a different direction, allowing true nonlinear raw scores and avoiding Fourier phases of their nonlinearity.

Fix any integral cubic \(f\), \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|>0\), degree bound \(D\), and prime \(p>D(D-1)\) (take \(p\ge 3\)). Write \(\rho=n^{-1}\max_{a\bmod p}|A\cap(a+p\mathbb Z)|\); the corresponding score residue cap is also sufficient, since equal raw residues give equal score residues. For each real source \(X\in A^4\), choose a nonconstant \(R_X=P_X/Q\in\mathbb F_p(Y_1,Y_2)\) of numerator and denominator degree at most \(D\), where the nonzero denominator polynomial \(Q\) is the same for every source. Choose an arbitrary map \(b_X:A\to\mathbb F_p\). Then, for each \(\varepsilon>0\),
\[
\#\left\{(X,Y)\in A^4\times A^4:
\sum f(X_i)=\sum f(Y_i)\text{ in }\mathbb Z,\quad
Q(Y_1,Y_2)\ne0,\quad R_X(Y_1,Y_2)=b_X(Y_4)\pmod p
\right\}
\ll_{f,D,\varepsilon} M^\varepsilon n^6\rho^{1/4}.
\tag{1}
\]
In particular \(Q=1\) allows arbitrary owner-adaptive polynomials \(\Phi_X(Y_1,Y_2)\), not only sums of polynomials in individual variables. The fourth-root reading is a true \(Y_4\), not just its residue. Arbitrary substock and weights bounded by one satisfy the same estimate. An additive term \(\kappa_X f(Y_3)\) in the polynomial variant is permitted: subtract the original exact total times \(\kappa_X\), absorb the resulting first two score terms into \(P_X\) and the \(Y_4\) term into the response. If this makes the new polynomial constant, no extra constraint remains and (1) is not asserted. If the right hand side is independent of \(Y_4\), the elementary single-fibre argument already gives \(M^\varepsilon n^6\rho\).

## 1. Real combinatorial conventions

For this fixed cubic, every true signed nonzero two-root difference has \(M^{o(1)}\) ordered representations and every true two-root sum has \(M^{o(1)}\) representations, with \(M^{o(1)}\) meaning \(\ll_{f,\varepsilon}M^\varepsilon\) for any \(\varepsilon>0\). The difference divides by \(x-y\) and uses a nondegenerate quadratic in the other root. For the sum, put \(u=x+y,v=xy\); the coefficient of \(v\) is \(-3a_3u-2a_2\), and clearing the remainder after division by this linear polynomial gives a fixed integer divisor target. At the single exceptional total where the divisor target is zero, \(u^2-4v=-u^2/3+O_f(u+1)\), so positive roots force bounded \(u\). A zero coefficient of \(v\) also fixes bounded \(u\). We write \(L\) for a quantity \(M^{o(1)}\), allowed to grow by fixed powers. In particular \(r_3(\sigma)\le Ln\), \(r_4(c)\le Ln^2\); score aliases are at most three.

For fixed true total \(c\), select the *entire pair* \((R,b)\) from one source of total \(c\) maximizing its actual accepted target count. This is not an independent selection of \(R\) for each \(Y_4\). The original count is bounded by \(N=\sum_c r_4(c)g_c\), where \(g_c\) is the candidate count of that selected pair. Put \(\mu_c=r_4(c)/n^4\), so \(\sum\mu_c=1\), \(\max\mu_c\le L/n^2\). For each true target triple \(\mathbf y=(Y_1,Y_2,Y_3)\) of actual sum \(\sigma\), let \(D(\mathbf y)\) be the sum of \(\mu_c\) over all accepted completions \(Y_4\) of this triple, with \(c=\sigma+f(Y_4)\). Then \(\sum_{\mathbf y}D(\mathbf y)=N/n^4\), and
\[
\sum_{\mathbf y}D(\mathbf y)^2\ge \frac{N^2}{n^{11}}.
\tag{2}
\]
For two distinct owners \(c,c'\), the possible shared triple sums are the \(\sigma=c-f(Y_4)=c'-f(Y_4')\) obtained by a **nonzero true signed difference** of the two completions. Hence there are at most \(L\) ordered completion pairs for each \((c,c')\). The diagonal \(c=c'\) contributes \(O(L)\) to (2): there are at most three aliases for a fixed missing score, at most \(Ln^2\) quadruples for each \(c\), and \(\sum\mu_c^2\le L/n^2\).

## 2. A fixed geometric alphabet of component directions for every owner

Work over the algebraic closure \(K=\overline{\mathbb F_p}\); all counted roots remain the original integers. Reduce \(R_c\) first. Decompose \(R_c=h(A_c/B_c)\) with \(A_c,B_c\) coprime and the inner rational function non-composite over \(K\), choosing the identity \(h\) if already non-composite. Such a decomposition is obtained by recursion on the degree: substituting a coprime pair into two coprime binary homogeneous forms produces another coprime pair, and the degree of the composition is the product. For coprimality, any irreducible common divisor would make the reduced images of the inner pair simultaneously zero in the quotient field modulo that divisor; the two outer homogeneous forms have no common point in \(\mathbb P^1\). For the degree claim apply the same reasoning to the top-degree homogeneous pair; if their two evaluated top-degree forms both vanished identically, the outer forms would vanish at a common projective point.

Move a pole of \(h\) to infinity by a fractional linear change of the inner parameter. The new \(B_c\) is a divisor of the reduced denominator of \(R_c\), hence a divisor of \(Q\), up to scalar. In fact the homogenized denominator of \(h\) is a product of linear forms, and the chosen factor after substitution is \(B_c\); no factors cancel by the coprimality observation. If this pullback is a nonzero constant use \(B_c=1\). Only \(O_D(1)\) normalized divisors of \(Q\) are available. Split the selected owners by that denominator \(B\). From now on \(B\) is fixed, and \(Q\ne0\) also ensures \(B\ne0\).

For the inner degree \(d\le D\), the standard Bertini–Krull characterization and [Busé–Chèze, arXiv:0812.4706v2, Introduction and Theorem 16(i)](https://arxiv.org/pdf/0812.4706) give \(O_D(1)\) reducible projective members of the pencil of the non-composite reduced inner function; the theorem uses \(p>d(d-1)\), and the degree-one case is immediate. Homogenize both members to degree \(d\), then use the full degree-\(d\) Newton triangle in their bound for the total reducibility order (with multiplicity). For polynomials alone, [Bodin–Dèbes–Najib, arXiv:0811.4029, introduction (1)–(3)](https://arxiv.org/pdf/0811.4029) supplies the all-characteristic plane-polynomial version. A drop of affine top degree can add at most one finite exceptional parameter; treating it as exceptional is harmless. Infinity is omitted because \(B\ne0\).

The actual inner value \(h^{-1}(b_c(Y_4))\) has at most \(D\) candidates; each corresponding fibre is a plane curve of degree at most \(D\). If one of these (possibly reducible) curves contains the genuine pair, assign that record to one irreducible affine component \(G=0\) containing it. The owner has just \(O_D(1)\) possible labels
\[
\Lambda=\operatorname{span}_K(G,B)\subset K[Y_1,Y_2]_{\le D}.
\tag{3}
\]
Indeed all regular fibres \(A_c-tB\) give the same label, and the finitely many exceptional fibres contribute only boundedly many extra directions. The assigned \(G\) is independent of \(B\) because the pair is not a pole. Two components with different labels cannot be scalar multiples, so affine Bézout permits at most \(D^2\) common ordered residue pairs. Counting the first genuine root in those residues costs \(O_D(n\rho)\), and the two remaining genuine roots in a shared triple with fixed true sum \(\sigma\) have \(O(L)\) possibilities. For each fixed owner and completion only \(O_D(1)\) component choices are possible, even if the chosen component varies among the triples. The off-diagonal part of (2) using different labels is therefore \(O_D(Ln\rho)\) by the nonzero true completion divisor. No lift of a residue root to a unique integer is assumed.

## 3. Each common direction has a true three-root square inventory

Fix a label \(\Lambda\) and choose \(P_\Lambda\) independent of \(B\) in its two-dimensional span. The actual points of any assigned component for this label belong to a level of \(P_\Lambda/B\). For each \(\sigma\), let \(R_\Lambda(\sigma)\) denote the maximum over all \(t\in K\) of the number of triples at that **integer** sum with \(B(Y_1,Y_2)\ne0\), \(P_\Lambda(Y_1,Y_2)/B(Y_1,Y_2)=t\). We claim
\[
\sum_\sigma R_\Lambda(\sigma)^2\ll_D L n^4\rho .
\tag{4}
\]
For a true pair in the level \(t\) denote \(u=f(Y_1)+f(Y_2)\) and its multiplicity \(r_t(u)\). Each pair has only one level. Uniformly \(\sum_u r_t(u)\ll_D n^2\rho\): for the nonzero polynomial \(P_\Lambda-tB\), outside at most \(D\) first-coordinate residues the restriction to the second coordinate is a nonzero polynomial of degree \(\le D\). The exceptional first coordinates and the allowed second coordinates are both charged by the same true cap. This also handles a polynomial independent of one variable.

Majorize the square of the maximum by the sum of squares over \(t\), expand in the exact \(u\)'s, and identify the difference of the two third-root scores. For \(u\ne u'\) the true nonzero divisor bound gives
\[
L\sum_t\Big(\sum_u r_t(u)\Big)^2\ll_D Ln^4\rho .
\]
For \(u=u'\) the at-most-three score aliases give at most \(3n\) original ordered third-root pairs; since \(r_t(u)\le L\), this contribution is at most \(3Ln\sum_{t,u}r_t(u)\le 3Ln^3\), absorbed using \(\rho\ge1/n\). This proves (4) without a claimed congruence-to-integer upgrade.

Let \(\mu_\Lambda\) be the total weight of owners allowing label \(\Lambda\). The sum of these masses is \(O_D(1)\). For each \(\sigma\) let \(k_\Lambda(\sigma)\) be the sum of \(\mu_c\mu_{c'}\) over all ordered pairs of *different* allowed owners with ordered true completions \(Y_4,Y_4'\) and shared triple sum \(\sigma\), dropping the actual acceptance and all component tests. The nonzero signed difference implies \(\|k_\Lambda\|_1\le L\mu_\Lambda^2\). Also \(\|k_\Lambda\|_\infty\le (n\max_c\mu_c)^2\le L/n^2\), since at fixed \(\sigma\) each true completion names its exact owner. Thus the same-label off-diagonal part of (2) is at most a fixed degree-dependent multiple of
\[
\sum_\Lambda\sum_\sigma R_\Lambda(\sigma)k_\Lambda(\sigma)
\le\sum_\Lambda \|R_\Lambda\|_2\|k_\Lambda\|_2
\ll_D L n\sqrt\rho .
\]
Combining the different-label and diagonal bounds with (2) gives (1) within one denominator part. There are only \(O_D(1)\) parts, so this bounds the original stock. The two uses of \(L\) above are absorbed by choosing their \(\varepsilon\)'s sufficiently small.

**Limits.** This does not supply an extra observation independently from the original excess. It expressly allows value selection after the genuine fourth target root, but not an arbitrary numerator after that root. A denominator that changes freely with the four source roots does not generally give a common \(B\), and equality of directions in their quotient pencils is then not the Bézout test used here. A row involving a genuinely nonlinear third raw root does not have the two-root level inventory used in (4). No such reduction is inferred for the two general secant parameters. An exact residue reading is not an arc modulo a prime power. Finite checks under the companion experiment run on true cubic sum fibres, not as proof of the asymptotic inequality.

**Branch regression.** [Run 48996361298, job 150702399717](https://github.com/Su-long-ai/math/actions/runs/48996361298/job/150702399717) passed on four original pure/nonpure cubic stocks at p=17,23. It checked 334,550 distinct-label curve comparisons, 142 true-label square inventories, and both horizontal and vertical exceptional factors. Both pure stocks retained an actual ordered pair of shores with eight distinct roots, not a constructed congruence-only equality.
