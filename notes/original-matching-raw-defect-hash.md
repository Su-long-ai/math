# A single physical raw linear statistic must disperse on the exact matching-excess law

The [true matching reduction](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md) retains real pairs \(e=(x_e,y_e)\), \(S_e=f(x_e)+f(y_e)\), lying on one true matching modulo squarefree \(D=n^{1+\gamma+o(1)}\). Work on an actual **unit** class \(s\bmod D\), \(p>3\) for \(p\mid D\), and retain the [existing genuine root masks simultaneously cold on all subproducts](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md). An actual unit-class supplier, including the positive mass bookkeeping, is checked on the [inert pure-cubic branch](https://github.com/Su-long-ai/math/blob/251cc868323f22010df4499cade5beee51d271a9/notes/support-native-matching-kummer-group.md). The counting below works for any fixed \(\kappa\) once these stated hypotheses hold.

Use any nonnegative edge weights \(w_e\); let \(B_2=\sum w_e^2\). On the physical ordered quadruples \(S_1+S_2=S_3+S_4\), keep the original product weights or any (possibly private) nonnegative substock dominated by them. Write \(E\) for its mass, \(K=E/B_2^2\). If \(K\ge n^\eta\), the following is an actual internal anti-concentration statement for **these very four matched edges**, not an estimate on independent root draws:
\[
   \exists c\in[0,2D_{\max}]\cap\mathbb Z:\quad
   \sum_{a\bmod D}\Pr(\Delta x+c\Delta y=a)^2\ll M^{o(1)}/K,
\]
where \((\Delta x,\Delta y)=e_1+e_2-e_3-e_4\) and probabilities use the normalized retained exact stock. A single list of \(O(\log M)\) polynomial-height integers \(c\) works for any polynomial-size set of actual matching classes at once, allowing one list entry per class. Thus even an adaptively chosen \(n^{\eta-\epsilon}\) values of this one physical defect cannot carry more than \(n^{-\epsilon/2+o(1)}\) of that stock. The statistic is the same linear form on all four genuine edges.

**1. Exact and modular raw-sum fibres.** Even without a modulus, fixing both true sums \(X=x_3+x_4,\ Y=y_3+y_4\) and the exact score total \(J=S_3+S_4\) gives
\[
  3X(x_3-x_4)^2+3Y(y_3-y_4)^2
    =4J-X^3-Y^3-4\kappa(X+Y).
\]
The coefficients \(X,Y\) are positive. A nonzero right side gives a bounded-degree quadratic norm of fixed nonzero value after clearing coefficients (with polynomial heights); its two conjugate linear factors take at most \(M^{o(1)}\) possible values by the [small-support argument](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md), or by the imaginary quadratic ideal divisor count and bounded units. A zero right side fixes both differences to zero. Thus an early subpower menu of *exact* raw total vectors already pays that part of a matching’s energy. The next argument works modulo a genuinely sub-height integer.

Over \(\mathbb F_p\) the affine cubic \(C:S(X,Y)=s\ne0\) is geometrically irreducible: a line component is impossible by the leading, quadratic and constant coefficients after line substitution. Fix \(b\in\mathbb F_p^2\). Any two points \(z,b-z\in C\) force \(S(z)+S(b-z)-2s=0\), a polynomial of degree at most two. It is not identically zero: its quadratic coefficients would force \(b=0\), where its constant term is \(-2s\ne0\). Bézout gives at most **six** ordered residue pairs, uniformly in \(b\), including singular nonzero fibres. This observation does not apply without change to score zero.

Put \(L=M^{o(1)}\). For every subproduct \(R\mid D\) and every prescribed vector \(v\bmod R\),
\[
 \mathrm{mass}\{\Delta x,\Delta y\equiv v\bmod R\}
               \ \ll L(1+n/R)B_2^2.                              \tag{1}
\]
For fixed first two edges, the native plane observation gives at most \(6^{\omega(R)}\) residue choices for the third pair modulo \(R\). At each such residue its first actual root allows at most \(L(1+n/R)\) original candidates by the cold mask. Each candidate is incident to at most one actual edge of this \(D,s\) matching. Given that third edge, the **exact**, nonzero fourth score is prescribed, allowing only \(L\) edges by the binary divisor bound. The reverse direction has the same maximum degree (offset \(-v\)). Applying the row/column Schur bound to the matrix on ordered edge pairs with entries 0 or 1 proves (1) with the genuine weights \(w_1w_2,w_3w_4\); a dominated substock can only lower the numerator. No independent fourth-slot law and no exterior \(D\) weight was dropped.

**2. One common scalar probe, not two postselected CRT slots.** Write \(\mu\) for the law on the vector defect under the retained mass. From (1), for an *independent copy of the complete retained quadruple*, the probability their two defects agree modulo \(R\) is bounded by \(L(1+n/R)/K\), using the supremum of a single vector bin. For \(c\) uniform modulo \(D\) and \(h\in(\mathbb Z/D)^2\), CRT gives
\[
       \Pr_c[h_1+c h_2=0\bmod D]
              \le D^{-1}\sum_{R\mid D}R\,1_{h=0\bmod R}.
\]
Indeed a single factor is bounded by \(1/p+1_{h=0\bmod p}\). Apply to the difference of two true vector defects. It follows that
\[
 \mathbb E_c\sum_a\Pr_\mu[\Delta x+c\Delta y=a\bmod D]^2
   \le \frac{L}{DK}\sum_{R\mid D}(R+n)
   \le \frac{L}{K}(1+n/D).
\]
Here \(\sum_{R\mid D}R/D\) and \(2^{\omega(D)}\) are subpower. More generally the same estimate modulo any preselected \(D'\mid D\) retains \(1+n/D'\); it costs a genuine power if that subproduct is too short. Given a ceiling \(D_{\max}\) for the actual conductors, sampling an ordinary integer \(c\) uniformly in \([0,2D_{\max}]\) costs at most a constant over uniform residues for every \(D\) in the bank. Draw \(O(\log M)\) such integers independently, and use Markov plus a union bound over polynomially many classes to fix one common small menu without individual CRT encoding. For joint aggregate weights one can instead fix a single \(c\) attaining the averaged bound. The menu assertion is for the specified actual measures, **not all conceivable submasks simultaneously**.

For the selected slope, any menu of \(J\) residues carries mass at most \((LJ/K)^{1/2}\), by Cauchy. Equivalently the normalized mean square of the Fourier coefficients \(\mathbb E_\mu e_D(b(\Delta x+c\Delta y))\) over \(b\bmod D\) is at most \(L/K\). These are bona fide signed tests on the true exact energy collision, built from a unary additive twist of the original heads and tails; their normalization involves two independent *complete* collisions only to compute the square. No lower on a designated nonprincipal \(b\), nor any equality with a native rational-word phase, follows. The main problem is still to rule out the dispersed high-energy exact stock, or to make it incompatible with another proved statement at the same normalization. [Exact test](https://github.com/Su-long-ai/math/blob/c186a65be24eee52c0f67939c362be65dc305499/experiments/original-matching-raw-defect-hash.py): 52,568 true finite unit cubic target sums, 3,025 CRT hash comparisons, and 259 integer collision-defect types on 54 genuine matching edges.