# At the native level only the parallel double-head alias survives

This strengthens the [native double-head alias theorem](support-b09-native-double-head-alias.md) on its actual field specialization \(q\mid T\), \(q>5\). It is an upper on the original genuine exact integer roster with live multiplicative labels, not a new lower. The previous theorem allowed a **swapped** pair of source head scores as a safety exception. The exact equal-native-score factorization removes it. This is important because the remaining parallel comparisons are real opposite-sign chords in the original eight-root equation; the swapped comparisons were same-sign and did not satisfy that pruning hypothesis.

As before \(E_i=(a_i,b_i)=((u_i,v_i),(U_i,V_i))\) are true sources on the same exact nonzero level \(T\). At the field prime only, \(T=0\). The needed source derivative and original kernel unit tests hold for the labels under discussion. Prescribe two arbitrary absolute labels \(H(E_i,F)=\lambda_i\ne0\) in the same fixed unreversed orientation. The live projection to the actual target upper chord \((x,y)\) is non-dominant with uniform bounded complexity **except possibly when**
\[
                     f(u_0)=f(u_1),\qquad f(U_0)=f(U_1)
                     \qquad\bmod q .                             \tag{1}
\]
No raw-vs-score injectivity at each \(q\) is assumed. The theorem already handled equal upper raw heads and distinct lower heads, and any lower-head coincidence when upper heads differ. We only need to revisit the charts which formerly required the swap exception.

## 1. An exact native cancellation inside the literal absolute label

Let \(c=(x,y)\) and \(e=(X,Y)\) have the **same** native score, put \(j=x-y,\ k=X-Y,\ h=X-x,\ l=Y-y\), and let \(\Delta=jQ(X,Y)-kQ(x,y)\) be the exact determinant. On the original live chart their common score equality gives
\[
 \begin{split}
 W&=f(X)-f(x)=f(Y)-f(y),\\
 B(c,e)&=(X-x)Q(Y,y)-(Y-y)Q(X,x)=W(h^2-l^2)/(hl),\\
 \phi(c;e)&=\Delta\frac{hl}{h^2-l^2}.                            \tag{2}
 \end{split}
\]
Every identity is in the function field of the original live component. In particular \(W\ne0\) there; no conclusion is made by replacing \(0/0\) values on a dead row. For a dominant \((x,y)\)-projection work over the generic \(x\)-field and extend \(y=\infty\) as in the previous proof.

The two former troublesome finite-head cases were these:
* At the primitive finite-head chart \(X\to\beta\ne x,\ f(\beta)=f(x),\ Y\sim\rho y\) with \(\rho\ne1,\rho^3=1\), one has \(h\to\beta-x\ne0,\ l\sim(\rho-1)y\), the determinant has nonzero order-three leading term, and (2) has pole order two. The reference phase is bounded unless \(\beta=U_0\), but \(f(U_0)=f(x)\) is a nonidentity in the generic \(x\)-field. Hence none of these branches can carry the absolute label. This also eliminates the pure split cube-scaled swap without a cubic-character or derivative-at-infinity argument.
* At the real finite-head chart \(X\to x,\ Y\sim y\), equality of scores gives \(l/h\sim f'(x)/(3y^2)\) as \(h\to0\). Unless \(h=0\) identically (absorbed in the dead locus), one has \(k-j=h-l\sim h\); rewriting \(\Delta=d(c)(j^2-k^2)/(jk)\) shows \(\Delta\) is of size \(hy^2\) in valuation, while \(hl/(h^2-l^2)\) is of order \(y^{-2}\). Thus \(\phi(c;e)=O(h)\to0\); the reference has nonzero finite limit at generic \(x\). This removes the real chart with \(X\to x\).

The real singular *tail* was already eliminated using the same equal-native-score cancellation in the preceding theorem. The only possible swap is now at a primitive finite-head chart \(X\to x,\ Y\sim\rho y,\ \rho\ne1\).

## 2. The primitive head jet rules out the literal raw swap

At the last primitive chart, (2) is of order \(y^2h\) with nonzero coefficient: \(\Delta\) is of order three and \(hl/(h^2-l^2)\sim-h/l\). Thus the fixed absolute first label forces \(h=O(y^{-2})\); the equal-score equation gives \(Y=\rho y+O(y^{-1})\). For either fixed lower reference the normalized first relative correction can therefore be computed with \(X=x,\ Y=\rho y\). By direct expansion of the genuine determinant and switch,
\[
 \phi(b_i;e)
   =j_i Q(x,U_i)\Big(1+\frac{D_i(x)}{\rho y}+O(y^{-2})\Big),
 \qquad
 D_i(x)=x+\frac{Q_i}{j_i}-V_i+\frac{Q(x,U_i)}{x-U_i}.
 \tag{3}
\]
The upper phases have the same formula with the upper source coordinates and \(Y=y\); call that first coefficient \(C_i(x)\). These are expansions of the complete literal phases, not separately selected numerator approximations.

Equality of the leading relative ratios here as rational functions in \(x\) implies \(Q(x,U_1)Q(x,u_1)=Q(x,U_0)Q(x,u_0)\), since the quadratic leading coefficients of both ratios are one. In the genuine distinct-upper-raw-head case, the \(x^3,x^2\) coefficient test gives the raw swap \(U_1=u_0,\ U_0=u_1\); if lower raw heads coincide then the first ratio is constant instead and the candidate already fails. The only nonconstant summands in the first-correction differences under the raw swap are the common pole terms:
\[
 D_1(x)-D_0(x)=\frac{f'(u_0)}{x-u_0}-\frac{f'(u_1)}{x-u_1}+\text{constant},
 \quad
 C_0(x)-C_1(x)=\frac{f'(u_0)}{x-u_0}-\frac{f'(u_1)}{x-u_1}+\text{constant}.
\]
But the exact relative equation in the two-label proof requires \((D_1-D_0)/\rho=C_0-C_1\). The two simple poles are live, since the actual reference derivatives are nonzero, and \(\rho\ne1\). This is impossible. These checks exclude the last former swap configuration, giving (1) while leaving all actual readout bounds unchanged.

## 3. Hereditary removal of the composite parallel alias on the original stock

Use the original hereditarily maximizing set \(A\) and tiny fixed \(\sigma>0\) in [the paired-divisor pruning theorem](https://github.com/Su-long-ai/math/blob/6fedd0d1286c63af6e85b94ac2c9272532b8a1e0/notes/hereditary-scalar-gcd-pruning.md), with sufficiently small subpower losses. Apply the [growing native product source](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) to this same \(A\), so \(D=n^{1+\gamma+o(1)}\), \(0<\gamma<\delta\), and \(\omega(D)=O(\sqrt{\log n})\). Its §2 all-subproduct bucket cap is against the **complete original \(A\)**, established before thinned \(A_D\) is chosen. Write \(R_b\mid D\) for the product of primes satisfying the two parallel head-score aliases (1) for a fixed ordered source pair \(E_0,E_1\). The true original equality compares the two exact levels \(T\), so \(u_0,u_1\) are opposite-sign positions, and \(U_0,U_1\) are another disjoint pair of opposite signs. Their exact score differences are nonzero on the usual global private source stock. If necessary pay actual root coincidences by the standard cancellation-and-binary-divisor ledger, which is unaffected by subpower \(D\)-labels.

If \(R_b\ge n^\sigma\), both these original chords are in physical score buckets of size \(\le L(1+n/R_b)\le n^{1-\sigma/2}\) in the full \(A\). The paired-divisor theorem therefore pays these source pairs with a fixed power saving relative to the entire original eighth moment. Attaching their actual \(D\) labels only costs \(n^{o(1)}\), since \(D\mid T\ne0\) on the same eight roots. This discharges exceptional source pairs **in the original \(\sum_{D,T} b_{D,T}^2\) normalization**, not by dividing their count by an unrelated ambient prime count.

For all other pairs the product \(\ge D/n^\sigma\) is free of this geometric exception. On any fixed static edge mask where the two words are live in all components of \(D\), a target matching two prescribed absolute label vectors is therefore paid by the product readout of the preceding theorem. At every remaining prime either its \(x\) is exceptional (bounded residues), or after its actual \(x\) is fixed its \(y\) has bounded residues. Split those primes according to this choice, use the two physical subproduct caps, then divisor-lift the complementary exact score. With \(\sigma<\gamma\), the remaining conductor exceeds \(n\) by a power; the bound is \(Ln\) actual targets, **not \(Ln^{1+\sigma}\)**. The same argument works with fewer live primes if their useful common product after exceptions still exceeds \(n^{1-\beta}\) by a power on width \(b=n^{1+\beta}\).

In each dyad take true actual vertex measures of maximum atom \(L/b\), and arbitrary source-dependent absolute label vectors that are fixed before choosing \(F\). Square the capture density with Jensen over the target, just as in the two-absolute theorem, then sum with the genuine \(b^2\) weights. On a dyad \(b\ge n^{1+\beta}\) of retained comparable original weight, the good-pair term is \(\ll Ln/b\) times that weight and the bad-pair term is the hereditary power-small share. This is a \(\delta>0\) upper on any such fully live static mask; the earlier \(\delta>1/5\) threshold was only the version that priced bad labels without the hereditary paired-divisor source. Absolute-label equality must be supplied to use it. The positive source has not been shown to live at all those primes or to furnish a comparable prescribed nonprincipal lower.

[Regression](../experiments/support-b09-native-no-swap.js) checks the exact equal-score cancellation on genuine finite residue pairs, the primitive leading pole, and the nonzero derivative obstruction to a swapped upper/lower pole. The geometric argument is independent of sampling.
