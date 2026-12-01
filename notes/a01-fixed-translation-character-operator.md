# A01 — square-root norm for the fixed-translation character kernel

Status: **PROVED analytic theorem.** This closes the fixed-translation operator target isolated in A03's character-twisted switching note. The final coupled edge-matrix estimate remains OPEN.

Fix a good first prime \(p\nmid 6a\), and let
\[
P(X)=aX^3+bX^2+cX+d,\qquad
\phi(X)=3aX^2+2bX.
\]
For an ordered physical pair vertex \(U=(x,w)\), put
\[
T(U)=P(x)+P(w),\qquad
A(U)=\phi(x)+\phi(w).
\]

The A01 modular three-code theorem already proves that, on the injective first-prime root core,
\[
\boxed{
\#\{U:(T(U),A(U))=(C,A)\bmod p\}\le 6.
}
\tag{1}
\]

Let \(\chi\) be a nonprincipal multiplicative character of \(\mathbf F_p^\times\), extended by \(\chi(0)=0\).

## 1. The model Cayley operator has norm exactly \(\sqrt p\)

On \(\ell^2(\mathbf F_p^2)\), with coordinates \((C,A)\), define
\[
(\mathcal C_{\tau,\chi}f)(C,A)
=
\sum_{u\in\mathbf F_p}
\chi(u)\,f(C+\tau,A+u),
\qquad \tau\in\mathbf F_p.
\tag{2}
\]
The additive Fourier character \(e_p(\gamma C+rA)\) is an eigenvector with eigenvalue
\[
e_p(\gamma\tau)
\sum_{u\in\mathbf F_p^\times}
\chi(u)e_p(ru).
\tag{3}
\]
For \(r=0\), the eigenvalue is zero. For \(r\ne0\), the inner sum is a Gauss sum of absolute value \(\sqrt p\). Hence
\[
\boxed{
\|\mathcal C_{\tau,\chi}\|_{\ell^2\to\ell^2}
=
\sqrt p.
}
\tag{4}
\]

## 2. Pull back to actual pair vertices

Let \(X\) be any subset of the actual ordered pair vertices in the cleaned first-prime root core, and define
\[
\pi:X\to\mathbf F_p^2,\qquad
\pi(U)=(T(U),A(U))\pmod p.
\]
Let
\[
(Rf)(z)=\sum_{\pi(U)=z}f(U).
\]
By the fibre bound (1),
\[
\|R\|^2\le 6.
\tag{5}
\]

The modular physical kernel
\[
K^{\rm mod}_{\tau,\chi}(U,V)
=
1_{\,T(V)-T(U)\equiv\tau\ (p)}
\chi(A(V)-A(U))
\tag{6}
\]
is exactly
\[
K^{\rm mod}_{\tau,\chi}
=
R^\ast\mathcal C_{\tau,\chi}R.
\tag{7}
\]
Therefore
\[
\boxed{
\|K^{\rm mod}_{\tau,\chi}\|_{\ell^2(X)\to\ell^2(X)}
\le
6\sqrt p.
}
\tag{8}
\]

The estimate is hereditary in \(X\): deleting physical pair vertices only compresses the operator.

## 3. The same bound holds for one exact integer translation

A03's live kernel is stronger:
\[
K^{\rm ex}_{\tau_0,\chi}(U,V)
=
1_{\,T(V)-T(U)=\tau_0}
\chi(A(V)-A(U)),
\qquad \tau_0\in\mathbf Z\setminus\{0\}.
\tag{9}
\]

Partition the physical pair vertices by their exact integer score:
\[
X_c=\{U:T(U)=c\}.
\]
For fixed \(\tau_0\), the exact kernel is the orthogonal direct sum over \(c\) of rectangular blocks
\[
P_{c+\tau_0}\,
K^{\rm mod}_{\tau_0\bmod p,\chi}\,
P_c.
\tag{10}
\]
The domain blocks \(X_c\) and range blocks \(X_{c+\tau_0}\) are pairwise disjoint. Each rectangular compression has operator norm at most the modular norm (8), so the direct sum has the same bound:
\[
\boxed{
\|K^{\rm ex}_{\tau_0,\chi}\|_{\ell^2(X)\to\ell^2(X)}
\le
6\sqrt p.
}
\tag{11}
\]

This does not use any entrywise-monotonicity claim; it is a direct sum of genuine row/column compressions.

## 4. Bilinear form

For arbitrary complex coefficients \(b_U,c_V\),
\[
\boxed{
\left|
\sum_{\substack{U,V\in X\\T(V)-T(U)=\tau_0}}
b_U\overline{c_V}\,
\chi(A(V)-A(U))
\right|
\le
6\sqrt p\,
\|b\|_2\|c\|_2.
}
\tag{12}
\]

At the genuine first-prime scale \(p=n^{2-o(1)}\), this is a full square-root saving against the degree scale \(p=n^{2-o(1)}\).

## 5. Direct interface with A03

A03's character-twisted switching note isolates exactly
\[
K_{p,\tau,\chi}(U_0,U_1)
=
1_{T(U_1)-T(U_0)=\tau}
\chi(A(U_1)-A(U_0)).
\]
Equation (11) proves the requested power-saving norm uniformly for every exact nonzero switching frequency \(\tau\), every nonprincipal \(\chi\), every good first prime, and every physical subfamily.

The same theorem applies to the inner pair potential.

Thus the individual switching-chord operators are no longer the blocker.

## 6. What remains

The character-twisted same-\((p,t)\) collision form contains two such switching kernels, outer and inner, but with the genuine conditional edge weights
\[
\lambda_{U,V}
\]
coupling the two sides through the original marked diagonal edges.

Therefore one may not simply multiply two independent applications of (11). The remaining problem is an operator/Schatten estimate for the edge-weight matrix
\[
\Lambda_{p,t}=(\lambda_{U,V})
\]
under simultaneous outer and inner square-root character kernels.

This is strictly narrower than the previous target:

- fixed-translation character cancellation on either physical pair side: **solved**;
- rowwise dual-hyperbola restriction: **solved**;
- remaining obstruction: the nonseparable row-normalized edge coupling \(\Lambda_{p,t}\).

The next theorem should exploit that \(\Lambda_{p,t}\) comes from the real first-prime conditional walk, rather than treating it as an arbitrary matrix.
