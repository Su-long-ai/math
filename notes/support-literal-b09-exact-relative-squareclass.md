# Literal B09, one real leg: exact relative squareclass fibre and weighted shared-character fourth

**Scope.** This time the multiplier is the original moving-denominator **literal B09 phase on one physical leg**, not a substitute center quotient. Its characteristic-zero rational lift has a uniform exact-squareclass cut. The average is over exact rational squareclasses. This is **not** the old single-prime character average, nor a claim about the full two-port or alternating multi-leg phase. It strengthens the type-correct obstruction in [the real induced domino](support-parallel-induced-domino-center-class-obstruction.md).

## 1. Keep all literal numerator and denominator factors

Start from the [actual antisymmetric B09 lift](https://github.com/Su-long-ai/math/blob/14f1d546/notes/support-parallel-ladder-b09-antisymmetric-kernel.md). Write \(f(X)=X^3+\kappa X\), \(Q(X,Y)=X^2+XY+Y^2+\kappa\). For an actual nonzero-score source chord \(c=(x,y)\), \(j=x-y\), define the gauge-free phase at the actual target chord \((z,w)\) by
\[
 \varphi_c(z,w)=
 \frac{N_c(z,w)(z-x)Q(z,x)}{D_c(z,w)},\qquad
 N_c=jQ(z,w)-(z-w)Q(x,y),\quad
 D_c=(z-x)Q(w,y)-(w-y)Q(z,x).
\tag{1}
\]
It equals \(d(c)\theta(c,(z,w))\) on its clean chart, so row score gauges cancel from the weighted fourth of the character-twisted matrix. Either leg orientation can be handled by transposing/reversing the original chord indexing; the claim is on this typed one-leg B09 kernel, not a product of two separate phase averages.

Fix two actual sources \(c=(x,y)\) and \(c'=(x',y')\) with nonzero gaps, \(f(x)\ne f(x')\), and
\[
  (3x^2+\kappa)(3x^2+4\kappa)\ne0.
\tag{2}
\]
For each actual \(w\), consider the **relative** phase \(\varphi_c(z,w)/\varphi_{c'}(z,w)\). Its distinguished numerator factor in \(z\) is \(P_0(z)=Q(z,x)\). It is separable by (2). At either root \(\alpha\) of \(P_0\), we have \(\alpha\ne x\) and \(\alpha\ne x'\): the first follows from \(Q(x,x)=3x^2+\kappa\), the second from the inequality of the two true head scores. Similarly \(P_0\) has no common root with \(Q(z,x')\). Indeed when \(x\ne x'\),
\[
 Q(z,x)-Q(z,x')=(x-x')(z+x+x'),
\]
and substituting the only candidate \(\alpha=-x-x'\) into \(Q(\alpha,x)\) gives \(Q(x,x')\ne0\).

For each remaining numerator or denominator \(N_c,N_{c'},D_c,D_{c'}\), evaluation at \(\alpha\) is a polynomial in \(w\) of degree two with leading coefficient respectively
\[
 j,\quad j',\quad\alpha-x,\quad\alpha-x'.
\]
All are nonzero. In particular even on a constant-score or signed-clean source this is not an identity in the target boundary coordinate. Thus apart from \(O(1)\) values of \(w\) (algebraic roots over the algebraic closure, hence at most that many actual integers), the one true factor \(Q(z,x)\) is coprime in \(z\) to *every other* literal factor after (1). It occurs with odd multiplicity in the distinguished rational phase. No factor was removed or frozen before checking coprimality.

## 2. Uniform exact-class occupancy, before any averaging

Fix good \(w\), and prescribe one exact rational squareclass \(\Lambda\) of the full relative phase from (1). All heights are polynomial in \(M\), for any realized \(\Lambda\). Multiplying numerator and denominator since inverses have the same squareclass, let \(B(z)\) be the product of all other factors after constant denominator clearing. For good \(w\), \(\operatorname{Res}_z(P_0,B)\ne0\). An evaluation prime that divides \(Q(z,x)\) and any other factor lies in this fixed resultant support (also include the fixed normalization primes if denominators had to be cleared). Consequently the exact squarefree part \(a\) of \(Q(z,x)\) is in a divisor-small palette supported on the fixed nonzero integer resultant and \(\Lambda\). For each choice,
\[
 (2z+x)^2-4a m^2=-(3x^2+4\kappa)\ne0.
\]
The uniform quadratic ideal/unit argument from [the center-squareclass note](support-induced-center-squareclass-closure.md) gives \(M^\epsilon\) possibilities for the true \(z\), including the split case. This also handles signed normalized data and positive/nonpositive discriminants; no rational point parametrization is assumed.

There are \(n\) choices of good real \(w\) and at most \(O(1)\) exceptional real \(w\), each with at most \(n\) true \(z\). Thus for the exact relative **one-leg** literal B09 class, there are at most \(nM^\epsilon\) actual target chords, with subpower over a fixed nonexceptional real boundary. On a fixed cubic increment word a true chord at one position fixes every other score; all additional true chain lifts cost only \(M^\epsilon\). The exact same bound holds for those target chains. Source heads excluded by (2) occupy only \(nM^{o(1)}\) chains on any fixed word; distinct chains with the same source head score form a relation of maximum degree \(nM^{o(1)}\). All these estimates count real original chords, never unrestricted modulo representatives.

## 3. The weighted fourth and the missing native bridge

On fixed-word original chain carriers, give the actual one-leg B09 pair kernel any complex weights \(W_{cd}\), including its true masks and original reciprocal row weights. Remove the finitely exceptional head slots above (or treat them as a separate low-source-cardinality sector). With
\[
 W_\chi(c,d)=W_{cd}\,\chi([\varphi_c(d)])
\]
and a uniform character \(\chi\) of the finite space generated by its exact rational squareclasses, the shared fourth satisfies
\[
 \mathbb E_\chi\|W_\chi\|_{S^4}^4
 \ll M^\epsilon n
 \left(\sum_c\Big(\sum_d|W_{cd}|^2\Big)^2+
       \sum_d\Big(\sum_c|W_{cd}|^2\Big)^2\right).
\tag{3}
\]
Indeed squareclass orthogonality is applied to the literal **relative** quotient in one common target. Use the physical fibre bound and Cauchy within a true class; the bad equal-head relation is treated by weighted Schur exactly as in [the arbitrary-weight domino lemma](support-parallel-induced-domino-center-class-obstruction.md#4-keep-the-exact-original-pair-weights). No old coefficient is replaced by a uniform value in (3).

A single native quadratic symbol at a good prime is one linear functional of these classes, not their full dual. A congruence in a native field or a particular \(\chi_p\) does not give a fixed exact squareclass, and (3) by itself supplies neither an upper for that chosen native character nor a sufficiently strong old positive-to-signed lower. Further, an actual alternating B09 word may cancel the vertical factors entirely, and a two-port kernel contains an additional live denominator. Those require literal typed arguments of their own. The result here places an exact-arithmetic obstruction on the **actual** phase/weights wherever a genuinely characteristic-zero single-leg class or gauge is proposed.


The [regression](../experiments/check_literal_b09_exact_squareclasses.mjs) checks the coprimality-exception count over five small good fields, and gives an explicit physical obstruction to replacing exact Haar by a native symbol. For \(\kappa=-3\), use real sources \((3,2),(8,4)\), the target head \(w=11\), and target other roots \(z=47,48\). Their exact rational relative quotients are respectively \(50017880/210051387\) and \(649538217/2742479372\). They are in different exact classes but both have quadratic symbol \(-1\bmod53\), with all raw addresses distinct mod 53. This is a one-leg chart fixture, not a high-mass fixed-word counterexample.
