# Actual signed-lower comparison at the transverse mark: effective rank and the native score blocks

**Proved: physical test normalization, a conditional signed self-absorption criterion, and the precise loss of the direct native score-block comparison. The unrestricted scalar eighth remains open.**

## Two different quadratic forms

Use the original positive atom \(b_r=1/(n^2H_{g(r)})\) of a retained four-root record \(r=(U_r,V_r)\), and write \(t=T(U_r)-T(V_r)\) and \(J_r=T(U_r)\), where \(T(x,y)=P(x)+P(y)\). The continuous Fourier integral forcing equality of the **exact** \(t\)'s gives a scalar \(\sum_t|\sum_{r:t(r)=t}b_rz_r|^2\), with \(z_r\) the physical unit factors (or \(z_r=1\) for the positive envelope). Partitioning the eight-root expansion by \((\tau,w)\) gives a **linear** sum of the cells. On \(w\ne0\) this tests the principal multiplicative coefficient, not its variance. For the active large-prime A01 lane this can be read directly alongside the weighted lower (6) in [A01](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-weighted-colored-energy-target.md).

In contrast, (18) in [A01's modular three-code note](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-modular-three-code-dual-hyperbola.md) acts on the **unseparated-in-exact-\(t\)** three-code mass \(f(C,A,B)\) built with \(b_r=1/(n^2N_g)\). Its nonprincipal Gauss-square term is \( \frac{1}{p-1}\sum_{\tau,\chi\ne1}|\sum_{C_r-C_s=\tau} b_rb_s\chi((A_r-A_s)(B_r-B_s))|^2 \); it is fourth degree in the atom masses, not the preceding quadratic form. Its small principal normalization is genuine but cannot be transferred backwards to the coherent scalar. In this note the following analysis uses **root-scale** \(p,q\asymp n\) and \(H_g=n^{1+o(1)}\), not the A01 \(p=n^{2-o(1)}\) normalization.

The already-selected transverse prime \(q\) retains \(q\mid h=J_r-J_s\), where \(p\mid t\), \(q\nmid t\), and \(p\nmid h\). On one old exact \(t\), orthogonality gives the exact score-block form
\[
\sum_{k\in\mathbf F_q}\left|\sum_{r:J_r=k\bmod q} b_rz_r\right|^2
 =\frac1q\sum_{\nu\in\mathbf F_q}\left|\sum_r b_r z_r e_q(\nu J_r)\right|^2.
\]
The \(\nu=0\) term is precisely the term supplying the Cauchy lower divided by \(q\); no lower on \(\nu\ne0\) follows. This \(\nu\) multiplies the true score \(J_r\), not the native graph voltage or its recut. Subsequent deletion of charts or endpoint repeats is a further restriction, not a different identity for this Fourier frequency.

## A signed norm needs its dual physical test

In an old fixed-level cell let \(N\) be the true number of four-root records and \(W=\sum_r b_r\). Let \(K_\sigma(r,s)=\sqrt{b_rb_s}\,u_\sigma(r,s)1_E(r,s)\) be a tested signed kernel, with \(|u_\sigma|\le1\) and \(\sigma\) the normalized, genuinely available character/projector family. Assume its **same-record, same-weight** Schatten estimate
\[
\mathbb E_\sigma\|K_\sigma\|_{S_4}^4\le c\frac{nD}{N}W^4. \tag{1}
\]
Here \(D=M^{o(1)}\) is the applicable true bound; (1) is an input hypothesis, not an assertion for every chart, mask, or prime. If \(B_\sigma\) is a physical test with \(\|B_\sigma\|_{S_2}\le W\) and rank at most \(R_\sigma\), then
\[
\mathbb E_\sigma|\operatorname{Tr}(B_\sigma^*K_\sigma)|
 \le c^{1/4}W^2(nD/N)^{1/4}
       (\mathbb E_\sigma R_\sigma^{1/3})^{3/4}. \tag{2}
\]
Indeed \(\|B\|_{S_{4/3}}\le R^{1/4}\|B\|_{S_2}\) by the singular-value norm comparison, followed by trace Hölder and then Hölder exponents \(4/3,4\) in \(\sigma\). More generally retain the exact mean of the \(4/3\)-power of the dual norm. If this exact trace is claimed to recover a fixed positive fraction of \(W^2\), (2) demands effective rank at least \(\gg N/(nD)\), unless the assumed gain (1) fails. A character-dependent entrywise phase compensation can spend exactly this rank; an arbitrary collection of source-dependent test vectors is not a single rank-one scalar test. Conversely for a rank-one physical test and a proved lower comparison, the gain would be sufficient at root scale.

For the latter claim write \(X=\sum_{p,t}W_{p,t}^2\). With \(b_r\asymp n^{-3}\) up to subpowers, \(\sum N_{p,t}\ll n^{4+o(1)}\) by bounded first-prime divisor attachment to each nonzero exact \(t\). Let \(R_{p,t}=(\mathbb E_\sigma R_\sigma^{1/3})^3\) and \(\bar R=(\sum N_{p,t}R_{p,t})/(\sum N_{p,t})\). Then
\[
\sum_{p,t} W_{p,t}^2(nD R_{p,t}/N_{p,t})^{1/4}
 \ll n^{o(1)}(D\bar R/n)^{1/4} X^{3/4}, \tag{3}
\]
by \(\sum N^{7/4}R^{1/4}\le(\sum NR)^{1/4}(\sum N^2)^{3/4}\). Thus a genuine comparison of \(X\) with this signed test plus \(n^{-1+o(1)}\), at \(\bar R=n^{o(1)}\), would absorb at \(X\ll n^{-1+o(1)}\). This global computation uses the original \((p,t)\) total; it does not silently count each \(r\) again for every \(q\). If a new bank is used, its probability and weights must already be accounted for. Neither (1) nor (3) proves the needed lower comparison.

## The native frozen-q blocks do not give that comparison

Freeze \(p,q,t\) and the original two-prime physical subset on which \(P(A)\bmod q\) is injective. Let \(R_k=\{r:J_r=k\bmod q\}\), \(W_k=\sum_{R_k}b_r\), \(W_*=\max_k W_k\). Once the first root of \(U_r\) is specified, its mate in this \(q\)-sum class is unique. So there are at most \(n\) possible \(U_r\). For a complete actual \(U_r\), the **exact** score \(T(U_r)-t\) determines the inner pair score, with at most \(D\) true ordered inner pairs by the integer binary cubic sum bound (on the same positive-domain tail). Therefore
\[
|R_k|\le nD,\qquad W_*\le n^{-2+o(1)}D. \tag{4}
\]
Estimating each compressed block by a gain \(nD/|R_k|\) cannot yield a saving. The bound holds on the original reciprocal weights and all chart deletions only reduce the record subsets.

Alternatively apply (1) on the whole old exact \(t\) and keep the actual score projector in the dual test. In the positive case that dual test is \(B=\bigoplus_k x_kx_k^*\), \(x_k=(\sqrt{b_r})_{r\in R_k}\); the unit real-Fourier root factors just conjugate each block by a diagonal unitary. Its singular values are the \(W_k\). Its unmasked coherent positive pairing is \(L_q=\sum_k W_k^2\), not \(W^2\). Thus
\[
\frac{W\|B\|_{S_{4/3}}}{L_q}
 =\frac{W(\sum_k W_k^{4/3})^{3/4}}{\sum_k W_k^2}
 \ge (W/W_*)^{3/4}. \tag{5}
\]
In fact \(\sum W_k^2\le W_*^{2/3}\sum W_k^{4/3}\) and \(\sum W_k^2\le W_*W\), which together give (5), with equality for equal masses in all occupied blocks. A subsequent live-edge mask can make the remaining positive pairing smaller while this particular test stays unchanged.

Using only (1), the resulting trace Hölder **budget** \((nD/N)^{1/4}W\|B\|_{S_{4/3}}\), measured against \(L_q\), is therefore at least \((N/(nD))^{1/2}n^{-o(1)}\) when \(N\gg nD\). This is a loss for this proof even in the most favorable near-saturated block configuration, not a lower bound on the actual signed trace. In particular neither splitting into the native score blocks nor inserting that same block projector as a free test brings the known fixed-\(t\) Schatten gain to the original marked positive scalar. This does not exclude a different carrier or a stronger estimate consuming the physical projector within the covariance rather than in its dual test.

**Next discriminating interface:** provide an actual lower on a signed carrier with the original source-and-prime normalization and its dual \(S_{4/3}\) budget, or price the two-color cross-block interaction directly in the positive exact integer Fourier form. Merely attaching the genuine graph phase to the same source, or observing that its \(\xi,\chi\) average is small, is not that interface.
