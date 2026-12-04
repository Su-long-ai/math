# Fixed ordinary + quadratic curl: a direct \(M^{o(1)}n^4\) terminal from weighted Vinogradov restriction

**Branch:** \`research/main-c4-high-compatible-books-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED external-theorem splice. Main scalar theorem remains OPEN only on broad joint-curl support.

This strengthens
\`main-c4-self-high-to-ordinary-curl-dichotomy.md\`.

That note uses Lai--Wu's 2026 two-dimensional cubic restriction theorem to
pay one prescribed **ordinary** Hamiltonian curl, with cost
\[
M^{1/2-1/47500+o(1)}n^4.
\]

For the actual private-\(C_4\) face, however, the same eight physical roots
also carry a quadratic signed moment.  If both the ordinary and quadratic
curls are prescribed, one can use the full three-dimensional moment curve
\[
x\mapsto(x,x^2,x^3)
\]
and obtain the much sharper
\[
\boxed{M^{o(1)}n^4}
\]
bound.

The needed weighted restriction theorem is standard and already available
in a form valid for arbitrary complex coefficients, so no interval-density
hypothesis is introduced.

---

## 1. External input

Wooley, *Nested efficient congruencing and relatives of Vinogradov's mean
value theorem*, arXiv:1708.01220, proves the following weighted form.

Let
\[
\varphi_1,\ldots,\varphi_k\in\mathbb Z[t]
\]
have nonvanishing Wronskian.  For
\[
s\le \frac{k(k+1)}2
\]
and arbitrary complex coefficients \(\mathfrak a_m\),
\[
\int_{[0,1)^k}
\left|
\sum_{|m|\le M}
\mathfrak a_m\,
e\!\left(
\alpha_1\varphi_1(m)+\cdots+\alpha_k\varphi_k(m)
\right)
\right|^{2s}
d\boldsymbol\alpha
\ll_\varepsilon
M^\varepsilon
\left(
\sum_m|\mathfrak a_m|^2
\right)^s.
\tag{1}
\]

Take
\[
k=3,\qquad
(\varphi_1,\varphi_2,\varphi_3)=(x,x^2,x^3),
\qquad
s=4.
\]

For the indicator coefficients
\[
\mathfrak a_m={\bf1}_A(m),
\qquad |A|=n,
\]
(1) becomes
\[
\boxed{
\int_{\mathbb T^3}
\left|
\sum_{a\in A}
e(\alpha a+\beta a^2+\gamma a^3)
\right|^8
d\alpha\,d\beta\,d\gamma
\ll_\varepsilon
M^\varepsilon n^4.
}
\tag{2}
\]

This is an \(\ell^2\) restriction theorem for the actual sparse set \(A\),
not an estimate for the full interval followed by monotonicity.

Reference:
https://arxiv.org/abs/1708.01220

The Bourgain--Demeter--Guth moment-curve decoupling theorem gives an
equivalent input; (1) is convenient here because it is already stated for
arbitrary coefficients.

---

## 2. Fixed signed moment fibres

For an ordered eight-root tuple
\[
\mathbf z=(z_1,z_2,z_3,z_4;z_5,z_6,z_7,z_8)\in A^8
\]
write
\[
\Delta_1
=
z_1+z_2+z_3+z_4
-z_5-z_6-z_7-z_8,
\tag{3}
\]
\[
\Delta_2
=
z_1^2+z_2^2+z_3^2+z_4^2
-z_5^2-z_6^2-z_7^2-z_8^2,
\tag{4}
\]
and
\[
\Delta_3
=
z_1^3+z_2^3+z_3^3+z_4^3
-z_5^3-z_6^3-z_7^3-z_8^3.
\tag{5}
\]

For any prescribed integer triple
\[
(u,v,w),
\]
the number
\[
N(u,v,w)
=
\#\{\mathbf z:\Delta_1=u,\Delta_2=v,\Delta_3=w\}
\]
is one Fourier coefficient of the nonnegative density
\[
\left|
\sum_{a\in A}
e(\alpha a+\beta a^2+\gamma a^3)
\right|^8.
\]

Hence
\[
|N(u,v,w)|
\le
\int_{\mathbb T^3}|F(\alpha,\beta,\gamma)|^8,
\]
and (2) gives
\[
\boxed{
N(u,v,w)
\ll
M^{o(1)}n^4
}
\tag{6}
\]
uniformly in the prescribed moment triple.

All privacy, distinct-root, hollow, orientation, or row masks only reduce
this count.

---

## 3. Depressed cubic scalar relation

The physical polynomial is
\[
P_\kappa(x)=x^3+\kappa x.
\]

For the same eight roots, let
\[
\Delta_P
=
\sum_{i=1}^4P_\kappa(z_i)
-
\sum_{i=5}^8P_\kappa(z_i).
\]

Exactly,
\[
\boxed{
\Delta_P=\Delta_3+\kappa\Delta_1.
}
\tag{7}
\]

On the rooted private-\(C_4\) scalar parallelogram from the self-high
reduction,
\[
\Delta_P=0.
\]

Therefore once the ordinary curl
\[
\Delta_1=u
\]
is prescribed,
\[
\boxed{
\Delta_3=-\kappa u
}
\tag{8}
\]
is automatically prescribed as well.

Thus prescribing the physical quadratic curl
\[
\Delta_2=v
\]
gives the full moment triple
\[
(u,v,-\kappa u).
\]

By (6),
\[
\boxed{
\#\{
\text{actual eight-root private-\(C_4\) face systems with }
(\Delta_1,\Delta_2)=(u,v)
\}
\ll
M^{o(1)}n^4.
}
\tag{9}
\]

No \(M^{1/2}\) loss remains.

---

## 4. Joint-curl menu terminal

Let
\[
\mathcal D_{1,2}
\]
be any set of allowed actual ordinary/quadratic curl pairs.

Summing (9),
\[
\boxed{
\#\{
\text{self-high rooted hollow lifts with }
(\Delta_1,\Delta_2)\in\mathcal D_{1,2}
\}
\ll
M^{o(1)}n^4|\mathcal D_{1,2}|.
}
\tag{10}
\]

Therefore this branch is inside the lawful private-\(C_4\) target
\[
M^{o(1)}nU^2
\]
whenever
\[
\boxed{
|\mathcal D_{1,2}|
\le
M^{o(1)}\frac{U^2}{n^3}.
}
\tag{11}
\]

At the top hard scale
\[
U\asymp n^2,
\]
one may pay a joint raw-curl menu of size
\[
\boxed{n^{1+o(1)}.}
\tag{12}
\]

This is dramatically larger than the fixed-ordinary-curl menu permitted by
the Lai--Wu one-coordinate bound.

---

## 5. Comparison with the previous ordinary-curl terminal

For one fixed ordinary curl, Lai--Wu gives
\[
M^{1/2-\eta_{\rm LW}+o(1)}n^4.
\]

For one fixed ordinary+quadratic pair, weighted Vinogradov gives
\[
M^{o(1)}n^4.
\]

At
\[
M\asymp n^2,
\]
the latter gains almost a full factor
\[
n^{1-2\eta_{\rm LW}}
\]
over the former.

This is exactly the scale of the missing root factor identified in the
self-high scalar moment audit.

So the broad-curl frontier should now be formulated in the **joint**
ordinary/quadratic curl plane, not one ordinary coordinate at a time.

---

## 6. Updated C4 residual

After the current payments, a bad self-high private-\(C_4\) family may be
assumed to have a joint physical curl support satisfying
\[
\boxed{
|\operatorname{supp}(\Delta_1,\Delta_2)|
>
M^{-o(1)}\frac{U^2}{n^3}.
}
\tag{13}
\]

At top scale this means more than \(n^{1-o(1)}\) distinct joint raw-curl
pairs.

The existing six-curl generic recovery theorem is now the natural next
interface:

- one rooted face has a broad joint \((\Delta_1,\Delta_2)\);
- the three switch atlases provide three ordinary and three quadratic
  curls;
- away from the coupled-curl critical determinant, the full six-curl tuple
  has finite physical fibre.

A successful successor should exploit **correlations among the three joint
curl pairs**, not another one-dimensional restriction estimate.

---

## 7. Guardrail

Equation (9) must not be obtained by extending \(A\) to the whole interval
\([-M,M]\).  That would give an \(M\)-scale Vinogradov count and lose the
sparse \(n^4\) normalization.

The arbitrary-coefficient weighted theorem (1) is essential.

Likewise one may not sum (9) over all possible curl pairs for free.  The
remaining problem is precisely the support/energy of the joint curl tuple.

**Main scalar theorem remains OPEN.**
