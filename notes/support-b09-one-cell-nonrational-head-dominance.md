# One-cell literal B09 principal graph: a nonrational head quadratic excludes the dominant double-principal component

**Result.** For the real fixed-increment B09 transition graph, a live common-principal component for two genuinely disjoint references cannot dominate the candidate's first chord plane if the first reference head quadratic \(Q(z,x_1)\) has no root in the coefficient field. This holds over \(\mathbb Q\) and over the **original native** \(\mathbb F_p\), \(p>3\), including when the retained true increment reduces to \(0\bmod p\). Over \(\mathbb Q\) all exceptions for a fixed depressed cubic are finitely many actual head roots. In the pure case at any inert native \(p\equiv2\bmod3\) and a nonzero head, the obstruction is constant-free and eliminates the local dominant escape at that slot. This neither supplies the right bank by itself nor asserts a global unsigned-to-principal transfer.

## 1. Actual local labels and conflicts

Use the [gauge-free literal B09 phase](https://github.com/Su-long-ai/math/blob/14f1d546/notes/support-parallel-ladder-b09-antisymmetric-kernel.md) and the two equations of the [original cyclic common-principal problem](https://github.com/Su-long-ai/math/blob/14f1d546/notes/support-parallel-necklace-cyclic-rank-one-b09-escape.md). Work over the coefficient field \(k=\mathbb Q\) or \(\mathbb F_p\), \({\rm char}(k)\ne2,3\). Write \(f(z)=z^3+\kappa z\) and \(Q(z,w)=z^2+zw+w^2+\kappa\). Define \(d(r,s)=f(r)-f(s)\) and for a source chord \(a=(x,y)\), gap \(j=x-y\ne0\), write the actual phase
\[
 \varphi(a,(z,w))=
 \frac{\big(jQ(z,w)-(z-w)Q(x,y)\big)\big(f(z)-f(x)\big)}
      {(z-x)Q(w,y)-(w-y)Q(z,x)}.                          \tag{1}
\]
This is the original \(\theta\) multiplied by the true source score, so the gauge-free principal equation has its exact original meaning.

Fix reference transitions \((a_s,b_s)\), \(s=1,2\), where \(a_s=(x_s,y_s)\), \(b_s=(X_s,Y_s)\), \(J_s=X_s-Y_s\). Put \(w_s=\varphi(a_s,b_s)\) and assume all old live root and score conditions; in particular all individual source chord scores and both \(w_s\) are nonzero. The consecutive true chords in each reference are private and the two references have globally distinct physical roots and scores on these slots. It suffices to require only the inequalities used below, namely \(x_1\ne x_2\), distinct scores \(f(x_1),f(x_2),f(X_1),f(X_2)\), \(Y_1\ne Y_2\), and \(J_1\ne J_2\). On the true root/score-injective native bank those conditions fail only on a relation of \(nM^\epsilon\) degree: pair collisions fix one genuine root on the other chain, and comparing \(J_1=J_2\) fixes one genuine endpoint once its mate is chosen, even when this last equality is modulo the injective native prime. Its true chord score and the exact original increment fix the other chord's score at divisor cost.

Let the candidate be \(c=(u,v)\), \(e=(z,w)\) with the fixed true increment \(D\) reduced in \(k\) if appropriate. The **two original** common-principal equations are
\[
  d(e)=d(c)+D,\qquad
  w_s\,\varphi(c,e)=\varphi(a_s,c)\varphi(b_s,e)\quad(s=1,2).
\tag{2}
\]
On the clean chart the quotient of the two multiplicative equations forces
\[
 \frac{\varphi(b_1,e)}{\varphi(b_2,e)}
   =\frac{w_1}{w_2}\bigg/\frac{\varphi(a_1,c)}{\varphi(a_2,c)} .
\tag{3}
\]

## 2. Specialize at a true head quadratic root, not at a fabricated pole

Suppose a live component of (2) dominates the full \((u,v)\)-plane. Take its generic function field over \(\overline k(u,v)\), or a finite algebraic generic multisection still dominating that plane. Fix an algebraic root \(\alpha\notin k\) of \(Q(u,x_1)\). This quadratic is separable; \(f(\alpha)=f(x_1)\), \(\alpha\ne x_1\). Extend the valuation \(u=\alpha\) with \(v\) transcendental, and use the generic residue in that valuation.

At this place \(\varphi(a_1,c)\) vanishes: its vertical head factor has a simple zero, while the literal denominator and other numerator factor remain nonzero rational functions of \(v\), by their leading \(v^2\) terms. The same checks and \(f(x_1)\ne f(x_2)\) make \(\varphi(a_2,c)\) a unit. Thus the left side of (3) has a pole in \(u-\alpha\).

At this place \(e\) does not run to infinity. If it did, its score has nonzero finite generic residue \(f(\alpha)-f(v)+D\), so \(z,w\) have the same pole order and \(w/z\) tends to a cube root of unity. For a primitive root, \(Q(z,w)=d(e)/(z-w)\) vanishes to positive order; in (1) with \(b_s\) fixed the ordinary numerator has order \(z\), the head factor order \(z^3\) and the switched denominator order \(z^3\), with nonzero coefficients. Hence both phases have order \(z\). For \(w/z\to1\), the nonzero finite score forces \(z-w\) to vanish to order \(z^{-2}\); the two original switched denominators have nonzero leading coefficients \(-2J_s z^2\), giving both phases order \(z^3\). In either event their ratio is a unit, contrary to (3). Thus the specialization has finite \(z,w\), now algebraic functions of transcendental \(v\) on the residue curve, and
\[
 f(z)-f(w)=f(x_1)-f(v)+D\ \sim -v^3
\tag{4}
\]
at a pole of \(v\).

## 3. Identify the only surviving bad divisor and its leading classes

In the finite specialization, the pole of (3) implies either that the literal switched denominator of \(\varphi(b_1,e)\) vanishes, or that a numerator factor of \(\varphi(b_2,e)\) vanishes (possibly with its denominator too). In the latter case unless the first alternative also occurs, the second principal equation in (2) forces \(\varphi(c,e)\) to vanish at the specialization. But its literal numerator does not:

* If \(f(z)=f(X_2)\), \(z\) is bounded and \(w/v\to\rho\), \(\rho^3=1\). The head factor \(f(z)-f(\alpha)\) is nonzero. For \(\rho\ne1\), the determinant factor of (1) with source \(c=(\alpha,v)\) has leading \((\rho-\rho^2)v^3\), nonzero. For \(\rho=1\), \(w-v=O(v^{-2})\); then its leading term is \(-2(z-\alpha)v^2\), again nonzero.
* If the other numerator of \(\varphi(b_2,e)\) vanishes, its exact target score divided by its squared gap is the nonzero fixed value \(d(b_2)/J_2^2\). By (4), the gap has order \(v^{3/2}\), with both target endpoints of that order (a strict size disparity or a larger almost-equal pair would contradict (4)). Then \(f(z)\) cannot be the constant \(f(\alpha)\). Vanishing of the determinant numerator of \(\varphi(c,e)\) would make \(d(e)/(z-w)^2=d(c)/(u-v)^2\), but the latter is of order \(v\), not the fixed value.

Thus the switch denominator of \(\varphi(b_1,e)\) must vanish on the residue curve. With (4), this gives precisely three asymptotic possibilities:

1. \(z\) bounded with limit \(X_1\), \(w/v\to\rho\) with \(\rho^3=1\).
2. \(w\) bounded with limit \(Y_1\), \(z/v\to\rho\) with \(\rho^3=-1\).
3. \(z,w\) grow comparably, \(w/z\to1\), \(z-w\to-2J_1\ne0\), and both have order \(v^{3/2}\).

To see this directly for the literal denominator \((z-X_1)Q(w,Y_1)-(w-Y_1)Q(z,X_1)\): strictly unequal divergent orders cannot cancel the leading \(zw^2\) and \(wz^2\) terms, so in the unequal case one coordinate is bounded and its limit is the corresponding reference endpoint. At comparable order the same leading terms force \(z/w\to1\). An unbounded gap \(g=z-w=o(z)\) would make \(-g z^2\) dominate. For bounded \(g\) its leading coefficient after division by \(z^2\) is \(-g-2J_1\), forcing case 3.

On these three branches \(\varphi(b_2,e)\) has no zero or pole from a vanished literal factor in the generic residue: at a bounded endpoint, use the true distinct reference heads/scores or tails, and at case 3 use \(J_1\ne J_2\). Its growth at \(v=\infty\) is \(1,v^3,z^3\), respectively. The same direct expansions in (1) now show that if \(\varphi(c,e)/\varphi(b_2,e)\) has a finite nonzero limit, that limit must lie in \(k\). More precisely:
\[
 \begin{array}{c|c}
  \text{case}& \lim\varphi(c,e)/\varphi(b_2,e)\\ \hline
  1\ (\rho=1)&
    -2\big(f(X_1)-f(x_1)\big)/(3J_2Q(X_1,X_2))\\[2mm]
  2&
    (Y_1-Y_2)/J_2\\[1mm]
  3&
    (J_2-J_1)/J_2 .
 \end{array}                                                    \tag{5}
\]
In case 1 with \(\rho\ne1\), \(Q(w,v)=(f(w)-f(v))/(w-v)=O(1/v)\); the literal denominator of \(\varphi(c,e)\) then has order \(v\), its determinant numerator order \(v^3\), and the head factor is a nonzero constant. This incompatible ratio grows as \(v^2\). For \(\rho=1\), \(w-v=O(v^{-2})\), and the determinant/switch ratio tends to \(-2/3\). In case 2 with \(\rho\ne-1\) the leading determinant and switched factors are \(-(\rho^2+\rho)v^3\) and \((\rho^2+\rho)v^3\). If \(\rho=-1\), then \(z+v=O(v^{-2})\), with those leading factors \(2(\alpha+Y_1)v^2\), \(-2(\alpha+Y_1)v^2\); they are nonzero since \(\alpha\notin k\). Both give determinant/switch ratio \(-1\). In case 3 the corresponding leading factors are \(-3 v z^2\), \(2v z^2\), giving \(-3/2\); the leading coefficient of \(z\) itself cancels in the quotient. These checks also show \(\varphi(c,e)\) has a genuine rational specialization in the surviving branches (no hidden \(0/0\) in \(u-\alpha\)).

The second equation in (2), however, requires the limit in (5) to be
\[
 \lim \frac{\varphi(a_2,(\alpha,v))}{w_2}
    =\frac{(x_2-y_2)Q(\alpha,x_2)}{w_2}.
\]
The right side can lie in \(k\) only if \(Q(\alpha,x_2)\in k\). But \(Q(\alpha,x_1)=0\) and
\[
 Q(\alpha,x_2)-Q(\alpha,x_1)=(x_2-x_1)(\alpha+x_1+x_2),
\]
so this forces \(\alpha\in k\). The contradiction proves the non-dominance statement.

## 4. Consequences on the actual bank and an explicit integer selector

For fixed real integral \(\kappa\) (or fixed rational \(\kappa\) with denominators cleared), a rational root of \(Q(z,x_1)\) requires discriminant \(-3x_1^2-4\kappa\) nonnegative. Its exceptional heads belong to a finite fixed set. At a fixed physical word each such head allows at most \(nM^\epsilon\) canonical reference chains by the actual same-score lift count. In the pure case and a root-scale good native \(p\equiv2\bmod3\), \(Q(z,x_1)\) has no root whenever \(x_1\ne0\bmod p\); this is just the absence of nontrivial cube roots of unity. With the original injective root/score dictionary, a non-dominant closed image in the candidate chord plane has at most \(O(n)\) actual pairs: for a fixed coordinate a bounded-degree plane curve has only boundedly many partners unless the corresponding vertical line is a component, and there are boundedly many such lines, each costing one actual root roster. At each resulting true chord the entire fixed-word chain costs only \(M^\epsilon\). Hence any one good slot under the stated field hypothesis gives the desired \(nM^\epsilon\) common-neighbour count. This does not assume a second fictitious high book.

For the remaining split primes there is a direct fixed coefficient certificate, even without using a universal constructible parameter locus. Freeze the true reference data, clear equations (2), and invert the clean factors by one extra variable. Over \(\overline{\mathbb Q(u,v)}\) the resulting system in \((z,w)\) and that inverse variable has no solution by non-dominance. An effective Nullstellensatz degree bound at this fixed degree gives a certificate over \(\mathbb Q(u,v)\). Solve its bounded-size coefficient system and clear denominators by a nonzero minor; there is consequently an identity with nonzero integer polynomial left side \(C(u,v)\), of bounded degree and polynomial height in the true reference roots. The height assertion is ordinary determinant expansion in a bounded linear system; the [field-version effective Nullstellensatz, Kollár §1.3–1.6 and earlier general bounds discussed there](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Kollar/kollarnullstellen.pdf) supplies its fixed degree bound. If the same clean system dominates the candidate plane modulo a good native \(p\), \(C(u,v)\) must reduce to the zero polynomial. Thus **one nonzero prefix-visible integer coefficient** of \(C\) suffices as a selector, with at most \(O(1)\) prime divisors at scale \(p\asymp n\) in a polynomial-in-height regime. No claim that these finitely attached primes already have paid original scalar mass is made.

The proof uses the actual common-principal action, not the synthetic center phase. What remains is to preserve enough original positive/weighted data at good inert primes (or control the attached split primes), and independently to connect the required signed or principal comparison to the original scalar excess.


The [exact leading-coefficient regression](../experiments/check_b09_dominance_head_quadratic.mjs) checks 266 model expansions of (5) in the Eisenstein coefficient ring, including all primitive cube roots in both bounded-head branches, the unequal-order obstruction, and the comparable-root fractional-order scaling. The regression verifies coefficient identities; the valuation argument above is what places actual components in these cases.
