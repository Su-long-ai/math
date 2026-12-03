# Where the literal bare-resultant additive operator does and does not enter A02

**Operator/normalization audit, not a signed lower.** The original A01/A02 transform and its real coefficients do not contain a separately averaged fixed additive character of the bare mixed resultant. The newly available bare-resultant operator does control a *specific actual* diagonal trace, with the old reciprocal row pads held exactly once. The precise obstruction to changing from the old switching frequency is an atom-dependent ordinary shift and its original compensator.

## 1. The original phase versus the tempting substitution

Use the genuine [A02 colored switching orientation](https://github.com/Su-long-ai/math/blob/research/a02-resultant-incidence/notes/a02-colored-switching-prime-bridge.md) and [A01 shared-weight factorization](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-shared-weight-switch-factorization.md). For true pair vertices \(U_0,U_1,V_0,V_1\) define \(h_{ij}=J(U_i)-J(V_j)\), with the actual exact marked diagonals \(h_{00}=h_{11}=t\). Define their first and second ordinary moment differences as in A02. In particular
\[
 \Delta=J(U_1)-J(U_0)=J(V_1)-J(V_0),\qquad
 u=a-b=\Sigma_{11}-\Sigma_{00}.
\]
With \(\Delta_\square=00-01-10+11\), the pure-cubic original identity is
\[
 6\Delta_\square R
 = abK(h,a,b)+2u\Delta+3cd,
 \quad
 K(h,a,b)=6h^2+6h(a+b)+2a^2+3ab+2b^2 .
\]
For the fixed depressed nonpure cubic add \(4\kappa ab\) on the right. This follows either by direct expansion or by
\[
 12R_{ij}=\Lambda_{ij}-4\kappa^2-4h_{ij}(S(U_i)-S(V_j)).
\]
In fact writing both increments as index \(1-0\) gives the exact
\[
 12\Delta_\square R
   =\Delta_\square\Lambda
      +4(\Delta J_U\Delta S_V+\Delta S_U\Delta J_V).
\]
No signs or root roles are changed in this identity.

The [actual A02 three-code transform](https://github.com/Su-long-ai/math/blob/research/a02-resultant-incidence/notes/a02-three-code-fourier-mellin-bridge.md) has additive coordinate \(\Delta\) and multiplicative coordinate \(W_\square=9cd\) (equivalently the adjusted centered product in its three-code convention). The exact \(\Delta_\square R\) in the [fixed outer code](https://github.com/Su-long-ai/math/blob/research/a02-resultant-incidence/notes/a02-fixed-outer-eight-fibre-switching-code.md) is an **output label**, not an original independent shared additive frequency. The B09 tensor Bessel theorem similarly retains its literal two-port phases, not an arbitrary Fourier character of this output label.

On the live \(u\ne0\bmod p\) branch the real additive factor is
\[
 e_p(\lambda\Delta)
 =
 e_p\!\left(\frac{3\lambda\,\Delta_\square R}{u}\right)
 e_p\!\left(-\frac{\lambda\,[abK(h,a,b)+3cd]}{2u}\right)           \tag{1}
\]
in the pure convention, with the stated additional nonpure term if applicable. The bare-resultant frequency in (1) is **atom-dependent**. Moreover the compensator is not generally a row/column gauge. In a true shared Fourier Plancherel square with two old atoms, changing variables in only one of them will not identify the two frequencies unless their live \(u\)'s are the same. Freezing all \(u\)-residues is not a cost-free refinement of a coherent sum.

The generic triangle cost can be calculated exactly, without discarding the actual phase shape. For \(\lambda\ne0\),
\[
 g_\lambda(u,r)={\bf1}_{u\ne0}e_p(\lambda r/u).
\]
Its normalized two-dimensional additive Fourier coefficient at \((\eta,\zeta)\) is zero for \(\zeta=0\), and is
\[
          p^{-1}e_p(-\eta\lambda/\zeta)\qquad(\zeta\ne0).
\]
Thus its Fourier \(\ell^1\)-norm is \(p-1\). Even a fixed \(r\)-shift for the compensator does not shrink that norm. An upper uniform for a fixed bare-resultant frequency, followed by unrestricted triangle reaggregation here, really incurs a full \(p\). To do better one needs a genuinely surviving common \(u\) output or a joint bound on correlated \((\eta,\zeta)\) modes, not a claim that the changed Fourier axis is already in the original lower.

## 2. Measured old raw-resultant diagonal trace, including the original pads

Let \(K_\zeta(U,V)=e_p(\zeta R(U,V))\) on the original actual binary-pair supports. For the old already-defined diagonal half-record edges put
\[
 M_{p,t}^\zeta(U,V)
  ={\bf1}_{J(U)-J(V)=t}\,m_{p,t}(U,V)\,e_p(\zeta R(U,V)).
\]
The factor \(m_{p,t}\) includes the original \(1/N_{g(U,V)}\), and can include the actual complex coefficient of that half-record or separately imposed old diagonal masks. A companion \(\widetilde M_{p,t}^\zeta\) may include the other diagonal coefficient, even the opposite exact orientation where prescribed; its root-role pairing must remain the one being charged. There is no assumption of separability *inside* each diagonal matrix.

In the same-level A02 orientation the four-corner bare-resultant phase with these two diagonal factors is exactly
\[
 Z_{p,t}(\zeta)
    =\operatorname{tr}\left(M_{p,t}^\zeta K_\zeta^*
                  \widetilde M_{p,t}^\zeta K_\zeta^*\right).    \tag{2}
\]
Both crossed \(K_\zeta^*\)'s are the literal unmasked crossed monomials. They cannot carry an arbitrary preexisting B09 phase without a separate norm theorem. The actual comparison (2) is for the rectangular sum of diagonal matrices; any additional cross-record distinctness has to be paid by the already available separate exception bound or retained in a proved operator estimate. One may subtract the \(g=h\) diagonal using the same estimate on its genuine disjoint individual \(g\)-pieces, at cost at most a factor two.

For the original score row \(g\), the two diagonal old chords both come from its \(N_g\) actual entries. Across all true \(t\)'s there are therefore at most \(N_g^2\) old pairs in that row. This gives exactly
\[
 \sum_t \|M_{p,t}^\zeta\|_{HS}^2
 \le \sum_{g:N_g>0}\frac{N_g^2}{N_g^2}\le p.                   \tag{3}
\]
The same is true on the other side. With the alternative A01 weights \(1/(n^2N_g)\), the right-hand side of (3) is \(p/n^4\), not an additional factor to multiply after the same outer normalization. In (2), Cauchy on the two trace factors yields
\[
 \sum_t |Z_{p,t}(\zeta)|
 \le\|K_\zeta\|_{\rm op}^2
      \left(\sum_t\|M_{p,t}^\zeta\|_{HS}^2
                 \sum_t\|\widetilde M_{p,t}^\zeta\|_{HS}^2\right)^{1/2}
 \le p\|K_\zeta\|_{\rm op}^2 .                                 \tag{4}
\]
In particular the complete \(O(p)\) additive bare-resultant norm gives \(O(p^3/n^4)\) including the original outer factor, on this genuine phase test. At a root-count-scale \(p\asymp n\) this is the formal **per-\(p\)** \(n^{-1}\) scale; it does not supply the original signed lower or assert a free additional sum over \(\asymp n\) such primes. At the *historical* A01 fixed-ratio \(p\asymp n^2\) it was only \(O(n^2)\); the [sparse-support box improvement](support-a02-sparse-bare-resultant-box.md) yields \(O(n^{2-1/32})\) uniformly for fixed nonzero frequency and \(O(n^{2-1/16})\) in the full single-frequency averaged version of (4). Neither target scale should be substituted for the other.

The [positive partial-transpose CRT construction](https://github.com/Su-long-ai/math/blob/main/notes/positive-crt-traces-and-resultant-difference.md) does genuinely produce a phase \(e_p(\zeta(R(B)-R(B')))=1\) on two same-level blocks at its independently supplied small marks. That is a **difference of two diagonal block labels**, not the above crossed \(\Delta_\square R\), and it only gives a vertex gauge on the graph of those two actual records. It also has no global raw injection at its small \(p\). This genuine positive supplier is not a missing lower for (2).

## 3. Two further exact placement checks

* In the genuine A01/A02 coarse code \((\Delta C,W_\square)\) with \(W_\square\ne0\), fix the whole original source and one target score \(C'\). In depressed coordinates \(W_\square\) is a fixed nonzero scalar times \(\Delta Q_+\Delta Q_-\). For the target's upper sum \(s\ne0\),
  \[
  Q_+(s)=(s^2-2\kappa+2C'/s)/3.
  \]
  The corrected upper value is the resulting nonconstant rational \(\Lambda_+(s)\), with \(3s^2(\Lambda_+(s)-c)\) of degree six and leading coefficient \(4\). Each supplied \(\Lambda_+\) gives at most six upper sums; then \(W_\square\ne0\) specifies lower \(Q_-\), and \(C'\) gives at most three lower sums. With at most two orientations per pair this is at most 72 physical target residue records per \(\Lambda_+\), under the original injective raw support. Thus a large target fibre of the actual coarse code cannot simultaneously have a very short menu of \(\Lambda_+\); it would already be short as a target list. This does not settle distribution of targets between multiple coarse code values.

* On the true one-sign tail at fixed **exact** level \(t\) and fixed unsigned sum \(\Sigma=x+u+y+v\ne0\), there are \(O(nM^\epsilon)\) actual four-root records. Choose \(x\), put \(s=y+v\ne0\), \(u=\Sigma-x-s\). The true equation gives \(s\mid f(x)+f(\Sigma-x)-t\), since \(f(y)+f(v)\) is a multiple of \(s\). A nonzero right side yields divisor-many \(s\), then \(u\) and the actual opposite pair (specified sum and score determine the product). The exceptional right side vanishes at at most two \(x\)'s since for \(\Sigma\ne0\) it is a genuine quadratic in \(x\); each permits \(O(n)\) choices. Reduction modulo \(p\) therefore gives \(O(nM^\epsilon(1+M/p))\), which is useful at the historical \(p\asymp M\), not a uniform \(O(nM^\epsilon)\) at \(p\asymp n\) with \(M\asymp n^2\).

[Exact regression](../experiments/check_support_a02_bare_resultant_frequency_placement.js) constructs an actual four-record old \(p=101\), \(t=1999800\), \(X^3-X\) deck with distinct nonzero active rows, signed raw/score privacy, nonzero switching features, and several different realized \(u\)'s and hence bare-resultant frequencies at one common \(\lambda\). It also checks the precise Fourier triangle cost in (1). This is a placement audit and analytic upper, not a solution to the scalar eighth.
