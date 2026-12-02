# Exact square-root gap forecasts and critical-prime squareclass pruning

Fixed cubic, nonzero exact two-bridge score. The conclusion is a **near-linear** cap on a jointly specified squareclass and native modular ratio, not an uncolored estimate for B10. In the critical-height main cofactor-phase cell this upgrades the conclusion to: a superlinear physical phase fibre needs a superlinear menu of actual *integer* squareclasses, not just many gap sizes or many modular residues.

## 1. Divisor decoder in the square-root gaps

Use the fixed affine depression from the [two-norm note](support-projected-gap-squareclass-two-norms.md): \(f(Z)=Z^3+\kappa Z\), with all actual integral coordinates of height \(O_P(M)\). Write the two actual ordered chords as \((x,y),(z,w)\), and
\[
f(x)-f(y)+f(z)-f(w)=T\ne0,\qquad
x-y=A u^2,\quad z-w=B v^2,\quad u,v>0
\]
where \(A,B\) are fixed signed nonzero integers of polynomial height. All endpoints are chosen from the prescribed sets of at most \(n\) actual roots; they may be in disjoint books. A true middle with fixed endpoint anchors can be imposed: the decoded first exact score pins its label; this restriction cannot increase the count. We count the physical pairs, not an extra multiplicity of choices for the canonical realization of a label. First suppose both scores nonzero (a nonzero gap with zero score has \(z^2+zw+w^2=-\kappa\), hence only \(O_P(1)\) possibilities).

For a fixed actual first endpoint \(x\), put
\[
F_x(U)=T-f(x)+f(x-AU^2)
     =T-(3x^2+\kappa)AU^2+3xA^2U^4-A^3U^6.             \tag{1}
\]
Then \(F_x(u)=f(z)-f(w)\), an integer divisible by \(v^2\). At any prescribed nonzero difference of \(f\), a literal gap divides the difference and then the midpoint solves a true quadratic. This gives \(M^{o(1)}\) completions uniformly.

**Fixed bounded-degree curve.** If the actual normalized gaps also satisfy a nonzero fixed \(Q(u,v)=0\), \(Q\in\mathbb Z[U,V]\) of bounded degree and polynomial height, the total count is \(O(nM^\epsilon)\). Divide out all \(V\)-factors, since \(v\ne0\). The nonzero polynomial \(Q(U,0)\) and \(F_x\) have a constant-size resultant \(R_x\) (polynomial height in \(M\)); their values at \(u\) are both divisible by \(v\), so \(v\mid R_x\). If \(R_x\ne0\), divisors determine \(v\) subpolynomially. Unless \(Q(U,v)\equiv0\), choose one of its boundedly many roots \(u\), then the first mate and the second exact score are fixed. For the bounded set of \(v\) at which \(Q(U,v)\equiv0\), instead choose the second endpoint \(z\) (\(\le n\)), its mate is fixed, and complete the first exact score by division. Finally \(R_x=0\) requires a root \(r\) of \(Q(U,0)\) with \(F_x(r)=0\). Neither \(r=0\) (since \(T\ne0\)) nor infinitely many \(x\) for one fixed \(r\ne0\) are possible: this is a true quadratic in \(x\), with leading coefficient \(-3Ar^2\). Pay each of the \(O(\deg Q)\) exceptional \(x\)'s by choosing its actual mate in \(\le n\) ways then dividing for the other chord. This proves the assertion, including splitting or reducible \(Q\).

**Endpoint-adaptive linear forecasts.** At each actual first endpoint \(x\), allow a list of at most \(J(x)\) labels \((A,B,a,b,h)\) of polynomial height with \(a,b\ne0\); the choices of \(A,B\) may also change with \(x\). Count just the pairs satisfying \(a u-b v=h\) for one such label. Then the total is
\[
O_{P,\epsilon}\bigl(M^\epsilon(n+\sum_x J(x))\bigr).             \tag{2}
\]
Indeed \(a^6F_x(u)=E_0+bvE_1+v^2L\) with \(L\) integral, where \(E_0=a^6F_x(h/a)\), \(E_1=a^5F'_x(h/a)\). Thus \(v\mid E_0\), or if \(E_0=0\) then \(v\mid bE_1\), using the full \(v^2\mid F_x(u)\). The only remaining possibility has \(r=h/a\ne0\), \(f'(x-Ar^2)=0\), and \(f(x)=T+f(x-Ar^2)\). There are at most six exceptional \(x\)'s determined just by \(f,T\), independently of all the adaptive labels. For each of these \(x\)'s pay \(\le nM^\epsilon\) once overall, by its true mate. In all other cases divisor-many \(v\) and the exact linear relation determine \(u\). Polynomial-height hypotheses here are just numerical bounds; no arbitrary coefficient growth is hidden.

In the split case \(A=-B\) the natural norm factor \(k=u(x+y)-v(z+w)\) is another useful forecast. Each **fixed** \(k\) gives \(O(nM^\epsilon)\) pairs. Put \(G_x(U)=U(2x-AU^2)-k\), so \(v\mid G_x(u)\) in addition to \(v^2\mid F_x(u)\). For nonzero resultant choose \(v\) by division and then use
\[
4F_x(u)+3A G_x(u)^2+A^3v^6+4\kappa A v^2=0
\]
(a true sextic in \(u\), leading coefficient \(-A^3\)). If the resultant vanishes, \(F_x(r)=G_x(r)=0\) and \(4T=A^3r^6+4\kappa Ar^2+3Ak^2\); this allows at most six \(r\ne0\), each fixing \(x\), and pay these as in the fixed-curve cut. The argument also works for a fixed relation \(c\,u(x+y)+d\,v(z+w)=k\), \(cd\ne0\), with arbitrary signed \(A,B\): use \(cU(2x-AU^2)-k\), and the exact polynomial \(4d^2 F_x-3B G_x^2-d^2(B^3v^6+4\kappa B v^2)\). Its sextic coefficient can cancel only when \(4A d^2+3B c^2=0\), in which case its quartic coefficient is \(-4x A^2d^2\ne0\) for \(x\ne0\). Pay \(x=0\) as one exceptional endpoint. Unlike (2), fixed norm-factor forecasts do **not** justify arbitrary adaptation at each \(x\): the exceptional virtual root can move when \(k\) changes.

## 2. A critical native prime ratio genuinely supplies the forecast

**Sharper follow-up:** the [primitive two-seed lattice bound](support-primitive-gap-squareclass-lattice.md) removes the \(n\)-loss here for every nonzero-norm class at critical modulus, including the small classes. The line forecasts above still apply without this additional ratio.

Fix an odd prime \(p\), a common native ratio \((x-y)/(z-w)\equiv\alpha\pmod p\) in \(\mathbf F_p^\times\), and make both actual gaps \(p\)-units. No additional assumption \(p\mid T\) is needed here; it is needed in the earlier main cofactor identity that extracts the ratio from its fixed phase. Fix a signed squareclass \(D=\operatorname{sf}((x-y)(z-w))\), and divide out the actual \(s=\gcd(|x-y|,|z-w|)\mid |T|\). Write
\[
x-y=s c_1 u^2,\quad z-w=s c_2 v^2,\quad
c_1c_2=D,\quad \gcd(|c_1|,|c_2|)=1,\quad \gcd(u,v)=1 .
\]
There are \(M^{o(1)}\) choices of \(s,c_1,c_2\), by divisors. The signs are finite choices. Each branch lies in at most two linear residue classes \(u\equiv r v\pmod p\), by \(r^2=\alpha c_2/c_1\); all factors are units. The height box satisfies
\[
1\le u\le U,\quad 1\le v\le V,\qquad UV\le C_P M/(s\sqrt{|D|}).
\]
For a nonempty branch take **any one real gap pair** \((u_0,v_0)\) in it. Every other pair satisfies \(v_0u-u_0v=kp\), with \(|k|\le UV/p\). The fixed curve or linear forecast decoder above costs \(O(nM^\epsilon)\) per exact line; in particular each fixed \(D\) costs
\[
O_{P,\epsilon}\bigl(M^\epsilon n(1+M/(p\sqrt{|D|}))\bigr).      \tag{3}
\]
If \(\sqrt{|D|}>C_P M/p\) the determinant vanishes in every branch. Since positive \(u,v\) are coprime, there is **only one** normalized ordered gap pair per branch. For nonzero center norm \(T-(g_1^3+g_2^3+4\kappa(g_1+g_2))/4\) this costs \(M^\epsilon\), by the [uniform quadratic norm count](support-projected-gap-squareclass-two-norms.md), not \(nM^\epsilon\). When the center norm is zero, independently of \(D,\alpha\), the signed sum \(h=g_1+g_2\ne0\) divides \(4T\); it then determines \(g_1g_2\) from \(4T=h(h^2-3g_1g_2+4\kappa)\). For each of the divisor-many gap pairs choose one real first endpoint and determine both centers via the first gap and \(g_1(x+y)^2=-g_2(z+w)^2\), so pay \(O(nM^\epsilon)\) across all squareclasses in this exceptional branch.

Consequently, for \(p\ge cM\) with \(c>0\) fixed, in **any** exact \(T\ne0\) and native ratio cell, and on any actual squareclass menu of cardinality \(J\), the raw physical count is
\[
O_{P,c,\epsilon}\bigl(M^\epsilon(n+J)\bigr).                  \tag{4}
\]
Only \(O_{P,c}(1)\) small signed classes need the near-linear cap (3). The conclusion also holds for a finite bounded union of \(\alpha\)'s. In the [main first-prime row-color bridge](integrator-cofactor-row-color-jacobi-bridge.md), fixed \(p\mid t\) and fixed nonzero \(\Omega/g\) indeed supply at most two native ratios; reverse the second chord to match the plus-score convention and change the signed class accordingly. Thus (4) is a new **actual** necessary condition for any candidate superlinear phase fibre: if its size is \(n^{1+\gamma}\) in the polynomial-height regime, it contains \(n^{1+\gamma-o(1)}\) distinct signed integer squareclasses. In fact for such a fibre the count with \(|D|\le n^{1+\gamma/2}\) is \(O(n^{1+\gamma/2}M^\epsilon)\), so a \(1-o(1)\) fraction has a genuinely large signed squareclass. It is not an assertion of a small menu in that actual fibre. On the B10 mixed turns there is no demonstrated supply of one common critical-prime ratio; and even in the main phase cell, the remaining large-menu summation or weighted signed cancellation is open.

Two qualifications: a norm proportional to the count of centres here is the exact integer norm, not a congruence norm; and claims (2)--(4) concern literal pairs, no regrouping or reweighting of A01's original rows. The signed class is not a Legendre symbol. A bound on a menu chosen after inspecting both hidden gaps has not been supplied.

## 3. Why existing large-square-factor sieves do not give the missing menu

In (1) the necessary square is \(v^2\), where \(v\) may be composite/smooth, and the quotient is the actual \(B\)-multiple of a quadratic in the second midpoint. The sieve must be uniform in \(x,T\) and valid inside an arbitrary root subset. If \(u,v\asymp\sqrt M\) and \(|F_x(u)|\asymp M^3\), the total squarefree kernel of \(F_x(u)\) can be as large as order \(M^2\), even with the one displayed square divisor; no small-kernel promise follows. [Browning–Shparlinski, arXiv:2305.15493, Lemmas 2.4--2.5](https://arxiv.org/abs/2305.15493) treat interval input, and their stronger bound for irreducible \(F\) counts \(|F(u)|=s r^2\) with a *small cofactor* \(s\le S\), costing \((X^{1/2}S^{1/2}+S)(HX)^{o(1)}\). With \(X\asymp M^{1/2}\) and \(S\) potentially \(M^2\), that is not the required power gain; \(F_x\) can also be reducible at special levels. Their averaged square-free-values theorem averages over a coefficient family rather than these exact \(F_x\)'s. [Helfgott, arXiv:math/0309109, Proposition 4.31](https://arxiv.org/abs/math/0309109) treats the large-*prime*-square tail for a fixed irreducible homogeneous sextic and a two-dimensional primitive box, with form-dependent constants and a logarithmic saving. Our form's coefficients vary with the anchors and endpoint; passing to a dehomogenized sparse slice or replacing the guaranteed composite square by one large prime square is not justified. Neither theorem can be used as an arbitrary-input B10 closure.

See the [independent exact regression](../experiments/check_support_critical_ratio_square_gap_forecast.js).

## 4. A power-size linear boundary even at fixed \(T,D=-1\) and nonzero norm

There is an explicit fixed cubic \(f(X)=X^3-51120X\), exact \(T=-4406400\), and arbitrarily large positive integral input with a linear family of globally root-disjoint two-bridge pairs. This rules out a uniform subpower bound for fixed \(T,D\) on two real bridges even after the zero-center deletion. It is **not** a superlinear family and does **not** supply a true middle anchor, so is not a counterexample to B10.

For positive odd \(t\), set
\[
q=5(64(t+1)^6-t^6)-71(4(t+1)^2-t^2)-51,\quad
u=t,\quad v=2(t+1),\quad m'_1=4(q+15)/t,\quad m'_2=2(q-15)/(t+1).
\]
Choose actual roots with gaps \(g_1=120t^2\), \(g_2=-480(t+1)^2\) and sums \(m'_1,m'_2\), respectively, by halving. These are integers because \(q(0)=-15\) and \(q(-1)=15\); the sums and gaps are even. Both chords are true and all roots are positive for large \(t\). Indeed \(u m'_1-v m'_2=120\) and \(u m'_1+v m'_2=8q\); substituting in \(4(f(x)-f(y)+f(z)-f(w))=g_1^3+g_2^3+4\kappa(g_1+g_2)+3(120(u m'_1)^2-120(v m'_2)^2)\) proves the exact constant \(-17625600=4T\). Center norm is \(120^2\cdot8q\ne0\) and the signed class is \(-1\). For \(t\in[H,21H/20]\) all four physical roots from distinct parameters are disjoint once \(H\) is large: the first two grow like \(630t^5\), the second two like \(315t^5\); the bands are disjoint, and within either band the separation between distinct parameter centres is \(\gg H^4\) while the gap width is \(O(H^2)\). Height is \(\Theta(H^5)\), input size \(\Theta(H)\), and there are \(\Theta(H)\) such pairs. Taking the two chords at one fixed odd \(t_0\) outside this parameter interval, and reversing the second, supplies two actual fixed disjoint endpoint-anchor chords with score difference \(T\), but the construction does not realize the prescribed varying middle score in their separate book. The distinction is essential.

The regression checks this family with 401 genuine disjoint records at its largest scale, the exact virtual-simple and virtual-critical Taylor cases, and approximately four thousand actual modular rows from three fixed cubics (with sparse holes, positive/negative scores, nonzero affine carries and the large-\(|D|\) primitive-collinearity cutoff). No finite check substitutes for the divisor proofs above.
