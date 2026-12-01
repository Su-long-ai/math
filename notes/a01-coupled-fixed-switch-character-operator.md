# A01 — coupled fixed-switching character operator on the true three-code

Status: **PROVED.** This removes the nonseparable edge-weight coupling at one fixed switching frequency. The remaining obstruction is aggregation over many switching frequencies.

Fix one good first prime \(p\) and one exact heavy scalar level \(t\).  For a marked four-root edge
\[
e=(U,V),\qquad U=(x,w),\quad V=(y,z),
\]
define
\[
C(e)=T(U)=T(V)\pmod p,
\]
\[
A(e)=\Phi(U),\qquad B(e)=\Phi(V),
\]
where
\[
T(u,v)=P(u)+P(v),\qquad
\Phi(u,v)=3a(u^2+v^2)+2b(u+v).
\]

The A01 modular three-code theorem gives
\[
\boxed{
\#\{e:(C(e),A(e),B(e))=(C,A,B)\}\le36.
}
\tag{1}
\]

Let \(\chi\) be a nonprincipal multiplicative character modulo \(p\), extended by zero at zero.

## 1. Model operator on \(\mathbf F_p^3\)

For \(\tau\in\mathbf F_p\), define
\[
(\mathcal H_{\tau,\chi}f)(C,A,B)
=
\sum_{u,v\in\mathbf F_p}
\chi(u)\chi(v)
f(C+\tau,A+u,B+v).
\tag{2}
\]

The additive Fourier character
\[
e_p(\gamma C+rA+sB)
\]
is an eigenvector with eigenvalue
\[
e_p(\gamma\tau)
G_\chi(r)G_\chi(s),
\tag{3}
\]
where
\[
G_\chi(r)=\sum_{u\ne0}\chi(u)e_p(ru).
\]
For a nonprincipal \(\chi\),
\[
G_\chi(0)=0,\qquad |G_\chi(r)|=\sqrt p\quad(r\ne0).
\]
Hence
\[
\boxed{
\|\mathcal H_{\tau,\chi}\|_{\ell^2(\mathbf F_p^3)\to\ell^2(\mathbf F_p^3)}
=p.
}
\tag{4}
\]

## 2. Pullback to actual marked edges

Let \(E\) be any physical subfamily of the cleaned marked edges at level \(t\), and let
\[
\pi:E\to\mathbf F_p^3,\qquad
\pi(e)=(C(e),A(e),B(e)).
\]
The incidence pushforward
\[
(Rf)(z)=\sum_{\pi(e)=z}f(e)
\]
satisfies
\[
\|R\|^2\le36
\tag{5}
\]
by (1).

Therefore the modular edge operator
\[
H^{\rm mod}_{\tau,\chi}(e_0,e_1)
=
1_{C(e_1)-C(e_0)\equiv\tau\ (p)}
\chi(A(e_1)-A(e_0))
\chi(B(e_1)-B(e_0))
\tag{6}
\]
obeys
\[
\boxed{
\|H^{\rm mod}_{\tau,\chi}\|_{\rm op}
\le36p.
}
\tag{7}
\]

## 3. Exact integer switching frequency

For two same-level edges,
\[
\Delta_{\rm sw}
=
T(U_1)-T(U_0)
=
T(V_1)-T(V_0)
\]
is exactly the difference of the integer pair-score sums \(C_{\mathbf Z}(e)\).

Fix one exact integer \(\tau_0\).  Partition the marked edges by exact
\[
C_{\mathbf Z}(e)=c.
\]
The exact-\(\tau_0\) kernel is the orthogonal direct sum of rectangular compressions
\[
P_{c+\tau_0}
H^{\rm mod}_{\tau_0\bmod p,\chi}
P_c.
\]
Therefore
\[
\boxed{
\|H^{\rm ex}_{\tau_0,\chi}\|_{\rm op}
\le36p.
}
\tag{8}
\]

Equivalently, for arbitrary complex coefficients \(a_e\),
\[
\boxed{
\left|
\sum_{\substack{e_0,e_1\in E\\
C_{\mathbf Z}(e_1)-C_{\mathbf Z}(e_0)=\tau_0}}
a_{e_0}\overline{a_{e_1}}
\chi(A_1-A_0)\chi(B_1-B_0)
\right|
\le
36p\sum_e|a_e|^2.
}
\tag{9}
\]

## 4. Insert the genuine first-prime weights

Take
\[
a_e=\lambda_e E_e,
\]
where \(\lambda_e\) is the true positive first-prime conditional weight and \(E_e\) contains the actual complex root coefficient. Since \(|E_e|\le1\),
\[
\sum_e|a_e|^2\le\sum_e\lambda_e^2.
\]

Thus every fixed switching frequency satisfies
\[
\boxed{
|C_{p,t,\tau_0}(\chi)|
\le
36p\sum_{e\in E_{p,t}}\lambda_e^2.
}
\tag{10}
\]

Using the atom bound \(\lambda_e\le n^{-2}\) and total positive mass
\[
W_p(t)=\sum_{e\in E_{p,t}}\lambda_e,
\]
one gets
\[
\boxed{
|C_{p,t,\tau_0}(\chi)|
\le
36\,\frac{p}{n^2}\,W_p(t).
}
\tag{11}
\]
At fixed ratio \(p=n^{2-o(1)}\), this is \(W_p(t)n^{o(1)}\).

The important point is structural: the nonseparable matrix \(\lambda_{U,V}\) causes no additional loss once \(\tau_0\) is fixed.

## 5. Exact remaining obstruction

The full character-twisted same-\((p,t)\) form is
\[
C_{p,t}(\chi)
=
\sum_{\tau_0\ne0}C_{p,t,\tau_0}(\chi).
\]
Applying (11) term by term and summing absolute values is useless when many switching frequencies occur.

Therefore the live obstruction is now exactly:

> obtain cancellation or a near-diagonal energy bound across the exact switching-frequency variable \(\tau_0\).

All three previous difficulties are gone at fixed \(\tau_0\):

- individual outer character kernel: square-root bounded;
- individual inner character kernel: square-root bounded;
- true outer/inner conditional coupling: absorbed by the constant-fibre \((C,A,B)\) code.

A successful successor must control the distribution of exact pair-score sums \(C_{\mathbf Z}(e)\) inside one same-\((p,t)\) colored family, or retain a signed transform in \(\tau_0\) before absolute values.
