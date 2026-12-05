# Fifth-known menus at full fifth-scale by an intrinsic physical anchor

This is a direct exact weighted Gram on the real \(3+5\) product. The anchor is one of the five already visible roots of each original octet, not a sixth root or a freely sampled external label. For words using at most three selected source columns it allows \(J<n^\delta\) class forecasts at excess \(n^\delta\), and allows arbitrary polynomial-height mixed nuisances depending on two frozen visible roots and all three hidden roots. It is not a proof for unanchored internal-only words or an unrestricted scalar bound.

## 1. Genuine stock and terminal

Let \(X\) be any ordered three hidden positions and \(Y\) the five actual opposite positions, with their original fixed signs. Work on the one-sign injective nonzero tail of a fixed monic polynomial \(f(z)=z^3+\kappa z\). Let \(\mathcal R_S,\mathcal U_S\) be their true internally distinct ordered rosters, opposite at the same exact signed subtotal \(S\). Choose \(r\in\{0,1,2\}\) actual positions in \(Y\), freeze their genuine values \(E\), and use one of its remaining positions as \(a\). For each \(S,E\), the position \(a\) may be selected adaptively from those remaining. Denote the actual source subroster by \(\mathcal U_{S,E}\).

Fix an order \(m\ge2\), and use exact rational power classes in \(\mathbb Q^\times/\mathbb Q^{\times m}\). On the real physical cross edges from \(a\) to \(X=(x_1,x_2,x_3)\), take
\[
 H_{S,E}(a;X)=\prod_{i=1}^3
 (a-x_i)^{b_{i1}}(a+x_i)^{b_{i2}}
 (a^2+a x_i+x_i^2+\kappa)^{b_{i3}}
 (a^2-a x_i+x_i^2+\kappa)^{b_{i4}} .
\tag{1}
\]
The exponents modulo \(m\) are arbitrary functions of \(S,E\). The four generators are exactly equivalent to the four literal raw and cubic score ports, by an invertible integral replacement, since \(f(a)\pm f(x)=(a\pm x)(a^2\mp ax+x^2+\kappa)\). Require:
* \(m=2\): at least one \(b_{ij}\) is nonzero modulo \(m\);
* arbitrary fixed \(m\), pure cubes: the same;
* arbitrary fixed \(m\), nonpure: some raw exponent \(b_{i1}\) or \(b_{i2}\) is nonzero modulo \(m\), **or** some exponent is nonzero modulo the largest power of 2 dividing \(m\).

Let \(W(S,E,X)\) be **any** nonzero rational-valued nuisance with representatives of polynomial height, determined before reading the active coordinate \(a\) and the other live visible roots; no polynomial description of \(W\) is needed. For every full observed \(Y\), allow any list \(\mathcal D(Y)\) of at most \(J\) power classes, with arbitrary dependence on all five coordinates, including \(a\). Count the true private \((X,Y)\) for which
\[
                         [W(S,E,X)H_{S,E}(a;X)]_m\in \mathcal D(Y).
\tag{2}
\]
The bound is
\[
                    \ll L\sqrt J\,n^{5/2}\sqrt{T_*}.
\tag{3}
\]
Here \(L=M^{o(1)}\), with fixed degrees/orders and height constants; \(T_*=\sum_{S,E} U_{S,E} R_{S,E}\) may use original bounded nonnegative source weights and tester weights adapted to \(S,E\). The weights need not depend on \(a\) in any prescribed way on the source, but tester weights are set before reading \(a\). Exact private masks on top of this product may reduce the numerator; the normalization remains the real pre-mask product. In particular taking unit weights gives \(T_*=T=E_8(f(A))\) up to restricting to allowed signed rosters, and (3) saves a power whenever \(T_*\ge n^{5+\delta}\), \(J\le n^{\delta-\eta}\), and the usual subpower loss is absorbed. A genuine word spanning at most three distinct visible \(Y\) columns can be put in this form: freeze the other at most two columns as \(E\), and absorb their whole contribution, the entire hidden triangle, and an arbitrary \(W(S,E,X)\) into the nuisance.

## 2. The intrinsic-anchor pair comparison

Fix \(S,E\). For distinct testers \(X,X'\) with no common actual raw root, equality of their adjusted class at the same \(a\) requires
\[
      \left[\frac{H_{S,E}(a;X)}{H_{S,E}(a;X')}\right]_m
                      =[W(S,E,X')/W(S,E,X)]_m .
\tag{4}
\]
The right side has polynomial height and does not see \(a\). Except for finitely many fixed exceptional raw values, the geometric root sets of the four generators for every actual \(x\) are simple, disjoint within the block, and disjoint across different actual \(x\)'s. The possible cross linear/quad and quad/quad coincidences give the positive-definite equation \(\beta^2+\beta\gamma+\gamma^2+\kappa=0\) for two real signed anchors; equal or oppositely signed raw aliases in distinct blocks are excluded on the one-sign private chart. Internal coincidences give the finite equations in [the four-generator calculation](https://github.com/Su-long-ai/math/blob/01ac3f615fe45c82406ccdc4855abd659f564d33/notes/support-internal-pair-squareclass-classification.md#2-four-generators-exceptional-anchors-and-the-complete-classification).

By the order assumptions in §1 pick a prime \(\ell\mid m\), such that some \(b_{ij}\) is nonzero modulo the exact \(\ell\)-part of \(m\), and such that both copies of a simple root of that generator, from the two genuinely different \(x_i,x'_i\), lie in one permissible field \(K\):
* for a raw generator and any \(\ell\), take \(K=\mathbb Q\);
* for pure cubes and any generator take the fixed Eisenstein field (or \(\mathbb Q\));
* for \(\ell=2\) take the degree-at-most-four multiquadratic field generated by the two quadratic discriminants (or \(\mathbb Q\) if both roots are rational).

Writing those two roots \(\alpha,\beta\), the comparison has actual private exponents \(b_{ij},-b_{ij}\) there. Their valuations are forced to be multiples of \(\ell\) outside \(S_0\), a finite set of places over rational primes of polynomial-height bad integers. Indeed remove primes over all needed nonzero resultants between the private factor and others, denominators of the nuisance, primes of its value, ramification, and \(\ell\) itself. At a remaining prime ideal dividing \(a-\alpha\), every other factor in (4) is a unit. Since \(\ell^{v_\ell(m)}\mid b_{ij}\operatorname{ord}(a-\alpha)\) and \(b_{ij}\not\equiv0\bmod \ell^{v_\ell(m)}\), \(\ell\mid\operatorname{ord}(a-\alpha)\). The same holds for \(\beta\). Resultants with the other factors may be calculated over \(K\), or via norms to a rational integer; it is not necessary to split any other native quadratic over \(K\).

For \(K=\mathbb Q\) or the Eisenstein PID, the support just described permits \(L\) choices of each class in \(K^\times/K^{\times\ell}\) by unique ideal factorization and bounded-order units. For the varying field and \(\ell=2\), the same follows from [the finite ramification and elementary-2 subgroup argument](https://github.com/Su-long-ai/math/blob/1f339727210bdb5fef623ce01517c7f9882a08e1/notes/support-four-visible-triangle-squareclass.md#1-global-populations-of-hidden-triple-classes). There are only \(O(\log M/\log\log(3M))\) underlying support primes because the degree, \(\ell\), and all height exponents are fixed. Choose integral polynomial-height representatives \(d_1,d_2\) from actually occurring \(a-\alpha,a-\beta\) in each class. Then
\[
                      a-\alpha=d_1 u^\ell,\qquad
                      a-\beta=d_2 v^\ell .
\]
The values \(U=d_1u,\ V=d_2v\) are integral by their \(\ell\)-th powers, and all elements have polynomial height. Subtracting reduces to a two-term binomial norm equation with nonzero constant proportional to \(\beta-\alpha\). More explicitly, up to multiplication by one fixed nonzero coefficient and integral scaling it is \(U_1^\ell-c V_1^\ell=C\ne0\). If \(T^\ell-c\) is irreducible over \(K\), take the integer norm in the corresponding degree-\(\ell\) extension of \(K\); if reducible, \(c\) is already an \(\ell\)-th power and a linear factor has principal ideal dividing the fixed \(C\). For the reducibility assertion use a proper factor of degree \(j<\ell\): up to sign its constant is a product of \(j\) roots with \(\ell\)-th power \(c^j\), and \(\gcd(j,\ell)=1\). For norm or factor, the number of possible ideals is \(L\); at fixed ideal polynomial height and fixed field degree leave \(L\) possible units by uniform log-lattice separation. A fixed nonzero linear factor in the reducible case leaves a nonconstant polynomial in the other variable, hence only boundedly many solutions. This proves \(L\) actual values \(a\in A\) for (4). There is no assertion about odd-class rank in a variable quadratic field.

If \(X,X'\) share a real root, a fixed slot of \(X'\) then has an actual specified raw value, so for a fixed \(X\) there are at most \(9L\) such \(X'\) at its exact signed subtotal. A zero binary complement was already removed by internal distinctness and the nonzero one-sign chart. The finite exceptional-hidden-root cases are paid in the same way after fixing their root and slot, not discarded independently for each proposed anchor.

## 3. Charge the real known-five weights, not a supplied sixth anchor

For fixed \(S,E\), each bin of source quintuples at a specified \(a\) has size at most \(Ln^{2-r}\): the \(r+1\) true prescribed roots leave \(4-r\) actual roots, of which one exposes \(2-r\) then reads a genuine nonzero binary complement. This is valid for \(r\le2\). For each observed \(Y\) let \(\nu_Y(d)\) be the true weighted class histogram of its hidden triples with class (2), before any private cross mask. Summing its Gram with source weights at the same \(S,E\), and splitting tester pairs as in §2, gives
\[
                  \sum_{Y\in\mathcal U_{S,E}}w_Y\sum_d \nu_Y(d)^2
            \ll L\big(U_{S,E}R_{S,E}+n^{2-r}R_{S,E}^2\big).
\tag{5}
\]
The first term pays literal overlap and finite exceptional testers. The second puts the \(L\) possible physical anchor values from (4) into that actual source bin budget. No sample independent of the eight roots is formed here, and a mask requiring distinctness or nonzero evaluations can only lower (5).

Cauchy for an arbitrary menu at each \(Y\), then over the true source distribution, bounds the accepted mass by
\[
 \ll L\sqrt J\sum_{S,E}
 \left(U_{S,E}\sqrt{R_{S,E}}
       +n^{(2-r)/2}\sqrt{U_{S,E}}R_{S,E}\right).
\]
Now \(\sum_{S,E}U_{S,E}\le n^5\) and \(\sum_{S,E}R_{S,E}\le n^{3+r}\), since a physical hidden triple determines \(S\) and has at most \(n^r\) possible \(E\)'s. A last Cauchy gives (3) directly. The \(n^r\) cost at the end is exactly balanced by the source-bin exponent \(2-r\). With three frozen roots the bin is merely \(O(L)\), not \(O(L/n)\), so this argument genuinely stops at three involved visible columns. The [five-column integer screen at two small primes](https://github.com/Su-long-ai/math/blob/0d606aec217a0f6b024d9605f8ce98b6557df309/notes/original-five-known-squareclasses-and-private-ternary-packets.md) covers wider native words for a smaller power range of \(J\) at order 2; it is not invoked here.

[Exact regression](https://github.com/Su-long-ai/math/blob/c295adae08bbcdd39acb06104df73b3432e402cc/experiments/support-intrinsic-five-prefix-anchor-gram.js) checks 1,700 genuine \(S,E,\text{word}\) Gram ledgers, 257,520 actual weighted comparisons, and orders \(2,3,4,5\) in pure and nonpure cubics. In particular for \(f(z)=z^3\), \(S=-657\), \(E=(3,20)\), the genuinely source-anchored \(Y=(3,20;9,12,17)\) opposes both disjoint testers \(X=(4,15;16)\), \(X'=(10,23;24)\). The intrinsic \(a=9\) has two actual ordered source completions here. The regression checks the exact conditioning and factor layout, not a numerical estimate for the norm theorem.