# Exact center squareclass dispersion on genuine parallel domino pairs

**Result.** On the actual parallel-chain carrier of one fixed cubic increment word, the vertical center quotient has squareclass fibres of order only one true root per phase, even after keeping every actual hard--hard and hole mask. The resulting shared exact-character fourth bound keeps arbitrary original pair weights. This is a rigorous obstruction to extracting a short exact center-class forecast or an exact center gauge from the broad positive support alone. This quotient is **not** identified with the moving-denominator B09 phase, and no matching signed lower is claimed.

## 1. Literal vertical quotient on one position of the real domino

Use the [parallel full-label common-level bundles](https://github.com/Su-long-ai/math/blob/14f1d546/notes/integrator-parallel-full-label-common-level-bundles.md) and the [six-direction two-row induced domino](https://github.com/Su-long-ai/math/blob/14f1d546/notes/support-general-private-necklace-induced-domino-hard-hard-rectangles.md). Fix its real cubic word \((A,B,C)\); the four positions have chord scores \(d,d+A,d+A+B,d+A+B+C\). Select one true canonical witness chain per actual full-label word. Write \(K\) for their number, and at one fixed position \(j\) write \((x_i,y_i)=(f(u_i),f(v_i))\) for the actual plus/minus scores of chain \(i\), with \(f(z)=z^3+\kappa z\) in the integral normalized coordinates. Harmless fixed denominators can always be cleared.

One slot score determines all the other chord scores of a chain, and each nonzero score has only \(M^{o(1)}\) true ordered root lifts. In particular a fixed pair \((x_i,y_i)\) has \(M^{o(1)}\) chain lifts; each specified root or score in a fixed slot and orientation occurs in only \(nM^{o(1)}\) chains.

Pair two chains at all allowed exact displacements \(\Delta_j=(x_j-y_j)-(x_i-y_i)\ne0\), of course the same displacement at every position. The four real roots on this vertical edge give true pair-sum centers \(C=x_j+y_i\), \(C-\Delta_j=x_i+y_j\). On the nonzero live pair-sum chart define
\[
 \eta_{ij}=\frac{x_j+y_i}{x_i+y_j}.
\tag{1}
\]
The four inherited holes, original hard directions and weights may be imposed on the admissible pairs exactly as before. In the bounds below they are only restriction masks, not alleged sources of a new phase equality. It is not necessary to substitute a new test prime or manipulate the divisor banks.

## 2. A uniform anchored squareclass cut on one genuine physical root

For any fixed actual integer \(v\), outside
\[
 (3v^2+\kappa)(3v^2+4\kappa)=0,
\tag{2}
\]
prescribing a nonzero exact squareclass of \(f(u)+f(v)\) leaves only \(M^\epsilon\) possible actual \(u\), uniformly in all polynomial-height data. Factor
\[
 f(u)+f(v)=(u+v)(u^2-uv+v^2+\kappa),\qquad
 \gcd(u+v,u^2-uv+v^2+\kappa)\mid 3v^2+\kappa .
\]
The sign of the second factor contributes just a constant factor. Its exact squarefree part \(b\) is supported on the primes of the prescribed class and the nonzero fixed gcd mask. After a divisor-small choice of \(b\), write the quadratic factor as \(b m^2\); then
\[
 (2u-v)^2-4 b m^2=-(3v^2+4\kappa)\ne0.
\tag{3}
\]
The elementary uniform ideal/unit argument in [the translated-center note](support-induced-center-squareclass-closure.md) gives \(M^\epsilon\) solutions to (3); if \(b\) is a square it is a nonzero integer product. No uniform theorem about twist ranks is needed. The finite original anchors in (2) occupy only \(nM^{o(1)}\) chains on the fixed word and may be removed from its \(K\gg n^{1+\eta}\) broad support. On the remaining graph zero numerator/denominator pairs can simply be masked, not assigned an artificial phase.

For fixed chain \(i\) and true endpoint \(v_j\in A\), the squareclass of (1) fixes the class of \(f(u_j)+f(v_i)\). Thus an **arbitrary** palette of \(B\) exact classes, allowed to depend on the complete first chain and on the true \(v_j\), receives only \(BnM^\epsilon\) partners. This obstruction is across **all** values of the original vertical displacement; it does not require a fixed scalar or deweight the two corresponding rows. At one fixed nonzero displacement the [exact center Pell cut](support-induced-center-squareclass-closure.md) is even stronger: a fixed absolute class has \(M^\epsilon\) possible center and true four-root records, hence \(M^\epsilon\) complete pair lifts at the fixed word.

## 3. Relative squareclasses and exact Möbius fibres

For two distinct first-shore chains \(i,k\), the actual common two-step charge at a middle chain with point \((x,y)\) is
\[
 F_{ik}(x,y)=\eta_{i j}\eta_{j k}
       =\frac{(x+y_i)(y+x_k)}{(y+x_i)(x+y_k)}.                 \tag{4}
\]
For \(y_i\ne y_k\), freeze the true \(v_j\) giving \(y=f(v_j)\). The squareclass of (4) fixes the class of \((x+y_i)/(x+y_k)\). The two nonzero integer factors have gcd dividing \(y_i-y_k\), so \([x+y_i]\) is again in a divisor-small menu of fixed polynomial-height support. By (2)--(3), every exact squareclass of (4) has at most \(nM^\epsilon\) actual middle chains. All copies from the fixed chord score are included. No independence between two factor classes is assumed.

If \(x_i\ne x_k\) also, the exact **rational** charge \(\lambda\) gives
\[
 (x+y_i)(y+x_k)=\lambda (y+x_i)(x+y_k).
\]
For \(\lambda\ne1\), solve for \(x=(a y+b)/(c y+d)\): the denominator slope \(c\ne0\) and determinant is nonzero, the latter because up to a sign and common scaling it is \(\lambda(x_i-x_k)(y_i-y_k)\). Clearing denominators of any realized charge costs only polynomial height. Therefore \(cy+d\mid cb-ad\) and there are \(M^\epsilon\) actual chains in that fibre. When \(\lambda=1\) the bilinear term cancels, leaving the line through \((-y_i,-x_i)\) and \((-y_k,-x_k)\); there are at most \(nM^\epsilon\) true middle chains on it. In particular for a generic distinct disjoint pair \(i,k\) the exact **triangle** closure \(F_{ik}=\eta_{ik}\) costs only \(M^\epsilon\) middle chains, since different initial scores imply \(\eta_{ik}\ne1\). The exact principal fourth on all generic reference pairs has count at most \(M^\epsilon(K^3+n^2K^2)\) before the edge masks. This is an integer Möbius statement about the **vertical** center quotient, not the older B09 horizontal/common-frequency fourth.

## 4. Keep the exact original pair weights

Give the actual graph any complex edge weights \(w_{ij}\) and put \(W_\chi(i,j)=w_{ij}\chi([\eta_{ij}])\), where \(\chi\) runs over characters of the finite \(\mathbf F_2\)-space generated by the exact physical classes. Arbitrary masks can be put to zero. This is full **exact** squareclass Haar, not a finite native-prime average. Expanding one shared-character Schatten fourth gives, at each \(i,k\),
\[
 \mathbb E_\chi |(W_\chi W_\chi^*)_{ik}|^2
   =\sum_{\lambda}
    \left|\sum_{j:\,[F_{ik}(x_j,y_j)]=\lambda} w_{ij}\overline{w_{kj}}\right|^2 .
\]
For \(y_i\ne y_k\) use the true fibre bound and Cauchy--Schwarz inside a class. These rows cost
\(nM^\epsilon\sum_j(\sum_i |w_{ij}|^2)^2\).
For \(y_i=y_k\), the equality relation has degree at most \(nM^\epsilon\) by the true same-word slot count. With \(s_i=\sum_j |w_{ij}|^2\), the cost at each such \(i,k\) is at most \(s_i s_k\); symmetric Schur or \(2s_i s_k\le s_i^2+s_k^2\) gives the other term. Hence
\[
 \boxed{\displaystyle
 \mathbb E_\chi\|W_\chi\|_{S^4}^4\ll M^\epsilon n
 \left(\sum_i\Big(\sum_j |w_{ij}|^2\Big)^2+
       \sum_j\Big(\sum_i |w_{ij}|^2\Big)^2\right).}
\tag{5}
\]
No adjustment of an old reciprocal denominator between two incidences is needed. If one actually has factorizable weights \(w_{ij}=\sqrt{b_i b_j}\) times an arbitrary mask of modulus at most one, (5) is \(\ll M^\epsilon n b_{\max}(\sum_i b_i)^3\).

For balanced comparable-weight pieces of side size \(K\), degree at most \(O(D)\), and \(E\asymp KD\) actual edges, (5) is \(M^\epsilon n KD^2\) times the fourth power of the common weight scale. The positive fourth is at least a constant times \(D^4\) at that scale by the all-ones vector. There is a power gap as soon as \(D^2\gg nK\) by a power. A genuinely sparse hard--hard slice need not satisfy this. Likewise the original unweighted scalar has not supplied the exact squareclass lower at any stage. The supported conclusion is that an exact center gauge or short palette is not a universal consequence of two-row, six-direction domino support. The possibility of a different, natural coupled word on several dependent positions remains separate.

## 5. Genuine full-support two-domino fixture

The [exact integer regression](../experiments/check_parallel_induced_domino_center_class.mjs) uses \(f(z)=z^3-3z,\ A=[2,90]\), two actual induced private \(C_6\)'s at \(t=-53100,19892\), and their true three-transition startup word \((-9180,-24192,-8300)\). It checks all holes by the **entire** \(V\), not only by the working edges. The two four-position rows are truly disjoint on their sixteen physical witness roots, have displacement \(72992\), and the six interval directions have original weighted \(R_D\) between 200 and 620 (with \(R_{72992}=376\)). The actual alternating product of the four vertical \(\eta\)'s is
\[
 \frac{1580115025223}{356907160467},
\]
neither 1 nor a square. This is a real finite obstruction for the simultaneous positive/hole identities, not a polynomially large counterexample to the hard-dyad conjecture or to a naturally supplied signed relation.
