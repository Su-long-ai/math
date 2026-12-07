# Lopsided integral pricing removes every high-degree native Stein field

**Unrestricted scalar E8 OPEN.** On any supplied bounded-degree, polynomial-height actual raw surface at its fixed level \(C\), the actual native Stein extension of degree \(k\) permits at most
\[
                      M^{o_D(1)}(1+H^{1/k})
\]
distinct integer first scores \(a=f(x)-f(y)\) in an interval of length \(H\ge1\), after the usual smooth genuine-row chart. **No rationality, single-pole assumption, or bound on the genus of the Stein curve is needed.** This strengthens the [single-pole result](https://github.com/Su-long-ai/math/blob/758e3da7a0a67984319f9f39fa4b26be362c589b/notes/support-single-pole-rational-stein-score-price.md), rather than deducing genus-zero behavior for an arbitrary base.

## Integral primitive element and a lopsided box

Let \(F_0/\mathbb Q(a)\) be the actual relative algebraic closure in the raw surface function field, of degree \(k\). Use the supplied bounded-degree polynomial-height carrier as in [the whole raw surface theorem, §2](https://github.com/Su-long-ai/math/blob/b2871b67430f9301b93fc36982ae810568840611/notes/support-whole-raw-surface-native-fold.md#2-the-four-head-degree-compression-applies-to-these-arbitrary-raw-mothers). The [first part of the effective parameter construction](https://github.com/Su-long-ai/math/blob/758e3da7a0a67984319f9f39fa4b26be362c589b/notes/support-single-pole-rational-stein-score-price.md#2-bounded-height-rational-parameter-on-the-actual-supplied-stein-field) produces a primitive \(\theta\) of \(F_0/\mathbb Q(a)\) given by a bounded-degree, polynomial-height equation in \(a,\theta\). **Only the construction through the integral generator \(\theta'\) is used here, before the single-pole Riemann–Roch step.** In brief: choose a small generic irreducible hyperplane section, which dominates the actual base and whose field embeds \(F_0\); project the section with the actual \(a\) and a small primitive linear coordinate; extract the intermediate-field generator as a bounded linear combination of coefficients of a subset of its conjugate roots. Bounded-degree symmetric elimination and the primitive factor height bound preserve polynomial height, regardless of the Stein genus. Multiplying the generator by the leading coefficient polynomial and then by a fixed common denominator of the resulting monic coefficients gives a primitive \(\Theta\) with a **monic** equation
\[
                           P(a,\Theta)=0,\qquad
      P(X,Y)\in\mathbb Z[X,Y],\quad \deg_Y P=k,
\]
and bounded total degree and polynomial height. Over \(\mathbb Q(X)\) it is the minimal polynomial, hence irreducible; being monic it is also primitive and irreducible over \(\mathbb Q[X,Y]\).

At each genuine smooth rational row the integral element \(\Theta\) over \(\mathbb Q[a]\) is regular in the normal local ring of the original surface, and takes a rational value there. Since it satisfies the monic equation over \(\mathbb Z[a]\), at an actual **integer** score it takes an integer value. The monic root bound gives \(|\Theta|\le M^{O_D(1)}\) since \(|a|\ll M^3\). The argument neither discards a divisor-sized bad set of scores nor passes to values of \(\Theta\) in a varying number field. Any fixed bounded-degree singular curves on the actual surface are separately of the usual \(O_D(n)\) grid cost.

Translate \(a\) by an integer at the center of the chosen interval; the equation remains irreducible and contains \(Y^k\). The [lopsided Bombieri–Pila form of Browning–Heath-Brown, stated as Chow–Dietmann Theorem 2.2](https://pure.royalholloway.ac.uk/ws/files/46856877/TowardsVanDerWaerden.pdf#page=6) counts the actual integer points in the box \(B_1\ll1+H,\ B_2=M^{O_D(1)}\) by
\[
      O_{D,\epsilon}\big(T^\epsilon
                  \exp((\log B_1)(\log B_2)/\log T)\big),
      \qquad T=\max_{X^iY^j\ {\rm in}\ P} B_1^i B_2^j .
\]
Take \(B_1,B_2\ge2\). The monic term gives \(T\ge B_2^k\). The box and bounded degrees make \(T^\epsilon=M^{o_D(1)}\) in the usual arbitrary-power sense (truncate the interval to the actual \(|a|\ll M^3\) if needed), and the exponential is \(\le B_1^{1/k}\). This proves the assertion. The horizontal bound is on the **actual integer score**, not on a rational coordinate of an unspecified surface model.

## Effect on the original square ledger

At each nonzero exact \(a,b=a-C\), the two true binary score fibres lift a candidate to at most \(L=M^{o_D(1)}\) genuine rows. Thus the entire surface costs \(L(1+M^{3/k})\) rows apart from the standard \(O_D(n)\) exceptional locus. In the scale \(M\le n^{C_0}\), any \(k\ge3C_0\) is thereby in the actual \(Ln\) coupon per surface and exact score (and in the original \(Ln^5\) sum with the same allowed number of supplied surfaces and opposite row weights). In particular at \(M\le n^{2+o(1)}\) only Stein degrees \(k\le5\) need further attention, **regardless of the geometric degree of a generic component and genus of the base**.

Combining, rather than identifying, this statement with the [verified pure 3-glue modular trace theorem](https://github.com/Su-long-ai/math/blob/024eb77d2189dba72e93124416b28c17f9f2dd95/notes/support-full-glue-quadratic-stein-descent.md): at critical height, all bounded-degree supplied independent pure genus-three \((3,9)\) carriers are paid (large \(k\) by this lemma, \(k\le5\) by the actual nonzero elliptic trace). In the pure \((3,6)\) independent branch only actual Stein degree three remains unpriced by this pair of results (large degrees by the present lemma, prime-to-three degrees by the genuine twisted \(X(6)\) period-one argument). At degree three, the extra pole condition in the modular theorem still applies, but the remaining branch is not claimed closed. None of this supplies a bounded-degree carrier when the original stock is diffuse.

## A simultaneous two-head refinement on the same whole raw surface

The same integral primitive-element argument applies to a **physical head** \(x_i\) as the base function, rather than to a binary score. Its only changed archimedean bound is \(|x_i|\le M\). If \(k_i\) is the true Stein degree of that head on the given \(S\), its integral head values in the actual roster form a menu of size \(O_D(L(1+M^{1/k_i}))\), and in an interval of length \(H\) the analogous bound is \(O_D(L(1+H^{1/k_i}))\). This does not use any additional independent prime or a different carrier for each head.

One may choose **any two different physical slots** and then read the other two up to \(L\). Their selected values give the exact signed binary score of the complementary two, using the same original \(C\). Its nonzero fibre is the ordinary binary divisor receiver (for same-sign slots use the legitimate signed copy of the odd cubic). If the complementary score vanishes, the selected pair instead has the fixed nonzero level score and at most \(L\) choices, while the zero pair has \(O(n)\) choices; these are already paid. A constant head is also a standard \(Ln\) case. Thus when all relevant heads vary, the original nonexceptional row count on this very \(S\) satisfies
\[
      m_{C,S}\ll_D L\min_{i\ne j} M^{\,1/k_i+1/k_j}
\]
in addition to its native-score bound. Neither the two head slots nor the same surface are supplied adaptively from unseen coordinates. At \(M\le n^{2+o(1)}\), two head Stein degrees at least four, or two of degrees at least six and at least three, already give \(Ln\). This is a further constraint on a simultaneously rich whole-raw carrier, not an exclusion of all small-degree head fields or of high genus.
