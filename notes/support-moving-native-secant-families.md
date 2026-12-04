# Moving native secants, curvature zeroes, and fixed literal horizontal phase levels on the true separated stock

This extends the [separated one-port payment](original-separated-banks-double-incidence.md) from line profiles to the actual horizontal denominator/phase curves. In each original canonical cell the reference chord may be chosen freely among genuine actual references, including after seeing the whole stock. The native field at the target stock and each **learned phase value** are fixed at \((h,q)\), not independently chosen for every \(p\)-cell. The result uses [Le Quang-Ham, *A planar algebraic Zarankiewicz theorem over prime fields*, arXiv:2609.33327v1, Theorem 1.2 and Corollary 8.2](https://arxiv.org/abs/2609.33327), a separate 2026 preprint extending Lewko's argument to geometrically irreducible components of two-parameter polynomial families. No formal verification of this new curve-family theorem is asserted. This is a positive sector payment; it does not prove that the original mixed phase forecasts force such concentration.

## 1. Transfer from distinct geometric components to actual old marked comparisons

Use the same actual strict signed-private stock \(\mathcal V_{h,q}\), size \(m\), and the same old \(p\)-cells \(S\bmod p\) as the separated-bank note. The exact nonzero \(h\) is fixed with \(q\mid h\), and all required raw slots are native-isolated in the common bank at \(q\), independent of the original \(p\). Choose one consistent directed port of the actual complete row. Its ordered native raw coordinates form a plane point \((X,Y)\). Fixing that point specifies the two actual roots. The other two roots obey a prescribed nonzero exact binary sum/difference, hence the number of true four-root lifts is \(L=M^{o(1)}\). Any nonzero bounded-degree plane curve contains \(O_D(n)\) such ordered actual pairs: slice in one coordinate among \(n\) roots and pay the finitely many vertical components separately. Therefore its physical row pool is \(O_D(Ln)\), regardless of field-only points on the same curve.

Let \(F(X,Y;a,b)\) be a polynomial of fixed total degree, with coefficients in the native field allowed to depend on \(h,q\), but common to all compared cells. Each qualifying cell may choose its own **actual** reference pair \((a,b)\) from the genuine bank and may keep arbitrary real witnesses from the nonzero specialized curve \(F(X,Y;a,b)=0\). Suppose it has \(A\) such complete private witnesses. Choose a component carrying \(\gg_D A\) of them. Only **distinct geometrically irreducible components** are counted: even if many true anchors or both orientations define the same component, take the union of their real witnesses over all original cells with that component. If \(B\le b_\Gamma<2B\) is the actual union occupancy of a component, then \(B\gg_D A\) up to a fixed factor and \(B\le O_D(Ln)\).

Distinct-component incidence from Le Quang-Ham gives the number of \(B\)-rich physical components as
\[
 \ll_D L\left(\frac{m^2}{B^3}+\frac mB\right),
 \qquad B\gg_D L(1+m/q).
\]
To see the multiplicity convention, apply the theorem to distinct native points and divide the weighted incidence lower \(B|\mathcal C|\) by the maximal physical lift count \(L\), absorbing the line-count and \(m|\mathcal C|/q\) terms in this range. This works also for geometric components of a reducible or repeated specialized fiber. No many-parametric-copy incidence bound is invoked.

Each distinct actual pair of witnesses can attach only divisor-many original \(p\)'s, since \(p\mid S(v)-S(v')\) for the true nonzero integer difference of the positive score sums in that canonical cell. At a given \(p\) it belongs to at most one canonical cell. The exact-equal-\(S\) fibre costs \(L\) rows by the two exact binary sums and is already a small fraction of any power-rich \(A\). Thus charge at most \(L B^2\) marked comparisons per distinct component and sum dyads:
\[
        \boxed{\quad O_D\bigl(L(nm+m^2/A)\bigr).\quad}                 \tag{1}
\]
This is on the same positive old weights up to their existing dyadic factor. A bounded union of references is allowed in a cell: if the \(A\) actual witnesses each meet at least one of \(r\) admissible reference curves, keep a witness subset on one of the \(r\) curves, and then a component. With growing \(r\) the loss is explicit: use richness \(A/(rD)\) in the absorption condition and pair payment, and pay the entire cell by the corresponding \((rD\,a_{\rm cell}/A)^2\). No result grants an unbounded fresh reference choice separately to each witness.

On the [actual separated banks](original-superlinear-first-band-and-two-prime-rings.md) \(p\asymp n^{1+\beta}\), \(q\asymp n^{1+\gamma}\) with \(\beta<\gamma<\delta\), the real parent-cell lower \(a_{\rm cell}\gg m/(P n^\epsilon)\), plus \(A\ge a_{\rm cell}n^{-\epsilon}\) and fixed-power richness, put \(A\) above \(L(1+m/q)\) with slack. The same \(\sum m\le Ln^4,\ \sum m^2\le L E_8\) and the real \((a_{\rm cell}/A)^2\) payment apply. Nothing here assumes the unresolved signed phase lower on either of these banks.

## 2. The entire moving secant denominator, including its exact exceptions

Use the genuine horizontal face convention \(e=(a,b)\), \(d=(X,Y)\), with \(a\ne b\), and \(Q(u,v)=u^2+uv+v^2+\kappa\). The original switch denominator is
\[
 D_e(X,Y)=(X-a)Q(Y,b)-(Y-b)Q(X,a).
\]
It is a two-parameter polynomial family of total degree \(3\), never an identically zero specialization since the leading raw form is \(XY(Y-X)\). For \(q>3\), its exact geometric linear-factor classification is as follows:
\[
 \begin{array}{c|c}
  \text{factor} & \text{criterion}\\ \hline
  X-a & 3a^2+\kappa=0\\
  Y-b & 3b^2+\kappa=0\\
  Y-X-2(a-b) & a+b=0,\;\;3a^2+\kappa=0 .
 \end{array}
\]
A reducible plane cubic has a linear factor over the algebraic closure. Its leading direction must factor \(XY(Y-X)\). A vertical line \(X=c\) forces \(c=a\) by its \(Y^2\) coefficient, and the remainder is \(-(Y-b)f'(a)\); similarly on a horizontal line. Substituting \(Y=X+c\), the \(X^2\) coefficient forces \(c=2(a-b)\), and the other coefficients are \(-3(a-b)(a+b)\) and \(-3(a-b)(\kappa+2a^2-ab)\). Thus the only diagonal factor is the specified one. Exactly one critical reference root leaves a linear factor and a geometrically irreducible quadratic; if both are critical then
\[
        D_e=(X-a)(Y-b)(Y-X-2(a-b)).
\]
In particular the noncritical moving secants are absolutely irreducible, and different anchors give distinct curves, since the coefficients of \(X^2\) and \(Y^2\) are \(b\) and \(-a\) with fixed leading cubic. The reducible cases are also covered by (1) using their distinct components, not silently deleted as if every anchor were an exposed target row.

This pays the whole sector where a rich fraction of a true original cell has a native secant **pole** at one chosen genuine reference on the same moving port: the inequality even permits all the zeroes of \(D_e\), whether or not the numerator is nonzero there. If the actual application requires a genuine pole, keep the unit/numerator condition in the definition of the physical witnesses; dropping it would only enlarge the counting upper, not prove actual polarity. The target port may be any fixed genuinely assigned ordered pair of slots of the real four-root record, with a bounded signed-role split as usual.

## 3. The literal horizontal \(\phi\) value and normalized curvature

On its actual live chart the horizontal factor is
\[
 \phi(e,d)=
 \frac{(f(X)-f(a))\,N_e(X,Y)}{D_e(X,Y)},\qquad
 N_e(X,Y)=(a-b)Q(X,Y)-(X-Y)Q(a,b).
\]
For each **one fixed native** \(v_0=v_0(h,q)\) the actual relation \(\phi(e,d)=v_0\) on this chart is the plane family
\[
  F_{a,b;v_0}(X,Y)=(f(X)-f(a))N_e(X,Y)-v_0 D_e(X,Y)=0 .
\]
It has total degree at most \(6\) and nonzero leading raw form \((a-b)X^3(X^2+XY+Y^2)\), so no chosen reference with nonzero gap creates a zero fiber. The reference is arbitrary per original cell; any exceptional factor of its phase curve is handled by the **distinct-components** theorem and the physical \(Ln\) cap. The output \(v_0\) may be learned on the same \((h,q)\) stock and need not be specified before looking at it, but once chosen it is common across the compared cells. A bounded menu of such outputs uses a bounded union, with the real witness loss if the cell mixes outputs. This is a theorem about the **literal horizontal \(\phi\)**, not about an independently moving level of the full four-face checkerboard \(V\).

For the numerator curvature equality itself no ST is needed: on the nonzero-gap chart, \(N_e=0\) is
\[
         K(X,Y):=\frac{Q(X,Y)}{X-Y}=\frac{Q(a,b)}{a-b}.
\]
The actual \(K\)-classes partition the port stock, each with \(\le Ln\) physical rows by a monic quadratic after exposing one real endpoint. Summing their squared occupancies costs \(Ln m\), including arbitrary moving source anchors and all original \(p\) marks. Intersections with any of the preceding conditions are of course bounded by the same relevant single-port payment. A mixture of all three fixed families uses a bounded family choice per cell, not a new equality of different native labels.

Thus a power-rich near-full native sector of these actual nonlinear secants, poles or fixed horizontal phase-level profiles can be removed on the separated positive stock. It is still unknown whether the original scalar excess supplies any such sector at sufficient mass; the single full unreversed signed checkerboard upper/lower problem is unchanged on the surviving general stock.

[Exact regression](../experiments/support-moving-native-secant-families.js): 14,754 finite exact linear-factor checks (1,818 with exceptional anchor factors), and two actual weighted-source witness comparisons at \(h=45773,\ p=359,\ q=503\) with genuinely distinct exact \(S\). One moving physical reference \((31,64)\) gives two native denominator zeros with nonzero literal numerators; another \((5,116)\) gives the same live literal phase \(376\) on both true targets. These are incidence/marking checks, not asymptotic richness.
