# B09 checkpoint 11 — A04/A01 prime transport through the alternate pair-sum matching

**Status: PROVED exact transport on the generic eight-root covariance atom.** The original first prime is recovered as a genuine A01 color without requiring it to divide either B09 crossed-transition level. The final summation of all B09 phase slices and the global normalization still need an end-to-end audit; no scalar-eighth closure is claimed.

## 1. The apparent obstruction

Start from one off-diagonal A01 covariance atom:
\[
c=(x,y),\quad c'=(x',y'),\quad
d=(u,v),\quad d'=(u',v'),
\]
with
\[
P(x)-P(y)-P(x')+P(y')=
P(u)-P(v)-P(u')+P(v')=t=pK\ne0.
\tag{1}
\]
The two original chord rows are distinct modulo the first prime \(p\):
\[
g=P(x)-P(y)\pmod p,\qquad
h=P(u)-P(v)\pmod p,\qquad g\ne h.
\]
Put \(\delta=g-h\ne0\).

A04's covariance switch forms the B09 crossed transitions
\[
R_+=(x,y,u,v),\qquad R_-=(u',v',x',y').
\]
Their exact levels are
\[
t_+=P(x)-P(y)-P(u)+P(v),\qquad
t_-=P(u')-P(v')-P(x')+P(y'),
\]
and (1) gives
\[
t_++t_-=0,\qquad t_+\equiv\delta,\quad t_-\equiv-\delta\pmod p.
\tag{2}
\]
Thus when \(\delta\ne0\), the B09 conic modulus \(p\) does **not** divide \(t_+\) or \(t_-\). It is incorrect to call it an A01 prime color on either crossed transition.

## 2. The missing map: use the other perfect matching of the same eight roots

Define a second, covariance-oriented pair-sum matching:
\[
\boxed{
\begin{aligned}
\widehat U_0&=(x,y'),&\widehat V_0&=(y,x'),\\
\widehat U_1&=(u',v),&\widehat V_1&=(v',u).
\end{aligned}}
\tag{3}
\]
For pair vertices write \(T(a,b)=P(a)+P(b)\). Direct expansion gives
\[
\boxed{
T(\widehat U_0)-T(\widehat V_0)=t,
\qquad
T(\widehat U_1)-T(\widehat V_1)=-t.
}
\tag{4}
\]
In particular, the *original* first prime is again a genuine A01 prime on both alternate-pairing edges:
\[
p\mid T(\widehat U_0)-T(\widehat V_0),
\qquad
p\mid T(\widehat U_1)-T(\widehat V_1).
\tag{5}
\]
The two edges have opposite exact levels, so any deterministic sign-invariant first-prime selector gives the same color on both.

Adding (4) yields the exact integer anti-diagonal
\[
\boxed{
T(\widehat U_0)+T(\widehat U_1)
=
T(\widehat V_0)+T(\widehat V_1)
=:C.
}
\tag{6}
\]
Equivalently, for fixed outer pair \((\widehat U_0,\widehat U_1)\), the complementary inner endpoint is forced onto
\[
T(\widehat V_1)=C-T(\widehat V_0).
\tag{7}
\]

This is the A01 one-anchor geometry required by the asymmetric anti-diagonal estimate. It uses the same eight roots as B09, but a different perfect matching from the crossed B09 conic pairing. The conic modulus \(p\) is now a true A01 prime color on (3), while (2) remains the nonzero-level B09 phase geometry.

## 3. The physical coefficient is unchanged

Let
\[
\mathsf B_\theta(a,b)=w_aw_b\,e\!\left(\theta(P(a)+P(b))\right).
\]
The original A01 covariance coefficient is
\[
z_c\overline{z_{c'}}\,\overline{z_d}z_{d'}.
\]
Using (3), one obtains the exact identity
\[
\boxed{
z_c\overline{z_{c'}}\,\overline{z_d}z_{d'}
=
\mathsf B_\theta(\widehat U_0)
\mathsf B_\theta(\widehat U_1)
\overline{
\mathsf B_\theta(\widehat V_0)
\mathsf B_\theta(\widehat V_1)
}.
}
\tag{8}
\]
The Fourier phase cancels because of (6). The B09 multipliers
\[
\Phi_+(\lambda_+)\overline{\Psi_+(\mu_+)}
\Phi_-(\lambda_-)\overline{\Psi_-(\mu_-)}
\]
are functions of the same eight physical roots, so they can be included in the inner coefficient below. The original factor \(1/(N_gN_h)\) is also included there, unchanged.

Thus neither the B09 phase nor the original A01 normalization is lost by changing pairings.

## 4. Vector-valued one-anchor prime-color inequality

Fix \((\widehat U_0,\widehat U_1)\), set \(C=T(\widehat U_0)+T(\widehat U_1)\), and for each first-range prime \(p\) let
\[
\mathcal V_p(\widehat U_0)
=
\{V\in A^2:
p\mid T(\widehat U_0)-T(V)\ne0\}.
\]
The standard cubic-residue fibre argument gives
\[
|\mathcal V_p(\widehat U_0)|\le n^{1+o(1)}.
\tag{9}
\]
Every physical \(V\) occurs in only \(O_P(1)\) such prime classes: the nonzero integer \(T(\widehat U_0)-T(V)\) has polynomial height, while the first-prime interval is polynomially large.

For arbitrary coefficients \(c_p(V,V')\), define
\[
b_{p,V}
=
\sum_{\substack{V'\in A^2\\T(V')=C-T(V)}}
c_p(V,V').
\tag{10}
\]
The positive cubic two-sum fibre theorem gives at most \(M^{o(1)}\) choices of \(V'\) for each \(V\). Hence, if the original physical coefficients and row weights are bounded by \(M^{o(1)}\),
\[
\sum_p\sum_{V\in\mathcal V_p}|b_{p,V}|^2
\le n^{2+o(1)}.
\tag{11}
\]
Here the sum is over the *actual prime-divisor incidences*; bounded prime overlap is what makes (11) hold even though the B09 coefficient vector depends on \(p\).

Cauchy on each prime class, followed by (9) and (11), now gives the p-dependent (equivalently Hilbert-valued) form
\[
\boxed{
\sum_p
\left|
\sum_{V\in\mathcal V_p(\widehat U_0)}
b_{p,V}
\right|^2
\le n^{3+o(1)}.
}
\tag{12}
\]
No assumption that \(b_{p,V}\) is independent of \(p\) is needed. This is important: the B09 conic phases are computed modulo \(p\), so their multipliers naturally depend on \(p\). The same proof works with all B09 phase-slice labels carried as a Hilbert-space coordinate, provided each physical atom is counted with its existing bounded multiplicity.

Direct-summing over outer pairs preserves the original outer coefficient:
\[
\boxed{
\sum_{\widehat U_0,\widehat U_1}\sum_p
\left|
\sum_{V\in\mathcal V_p(\widehat U_0)}
a_{\widehat U_0,\widehat U_1}b_{p,V}^{\widehat U_0,\widehat U_1}
\right|^2
\le
n^{3+o(1)}
\sum_{\widehat U_0,\widehat U_1}
|a_{\widehat U_0,\widehat U_1}|^2.
}
\tag{13}
\]
For the rank-one outer coefficient in (8),
\[
a_{\widehat U_0,\widehat U_1}
=\mathsf B_\theta(\widehat U_0)\mathsf B_\theta(\widehat U_1),
\]
and exactly
\[
\sum_{\widehat U_0,\widehat U_1}|a_{\widehat U_0,\widehat U_1}|^2
=
\left(\sum_{x\in A}|w_x|^2\right)^4.
\tag{14}
\]
With the existing \(\ell^2\)-normalization \(\sum_x|w_x|^2=1\), this is 1. Thus (13) is at the required \(n^{3+o(1)}\) endpoint before the outer \(n^{-4}\) normalization.

## 5. What is closed, and what must still be audited

**Closed by this checkpoint:**
- the exact two-pairing dictionary (3);
- recovery of the original A01 first-prime color on the genuinely nonzero-level B09 branch;
- the exact anti-diagonal and rank-one coefficient identities;
- the one-anchor estimate with p-dependent B09 coefficients and bounded prime overlap;
- preservation of the original \(1/(N_gN_h)\) factors inside the arbitrary coefficient.

**Still required before claiming the scalar eighth:**
1. compose (12) with B09's no-loss paired Bessel decomposition over all \((\delta,S)\) phase slices and verify that the slice norm is counted with only the already-paid bounded multiplicity;
2. insert the precise Fourier normalization and check that no extra factor is introduced when summing the B09 conic modulus, the original row pair, and the exact lift;
3. keep the previously identified diagonal/overlap and zero-score branches on their separately paid bounds.

The crucial prime-transport obstruction is no longer open: the B09 modulus need not divide a crossed transition, because it divides the two *alternate-pairing* A01 edges in (4). No unrestricted scalar-eighth closure is claimed here.

## 6. Exact regression

The standard-library regression
\[
\texttt{python auxiliary/B09/experiments/b09\_two\_pairing\_prime\_transport.py}
\]
checks the two pairings, exact levels \((t,-t)\), the anti-diagonal, the original complex coefficient identity, both B09 opposite-residue transitions, the paired Jacobi phase identity, and the p-dependent one-anchor Cauchy form.

For \(P(X)=X^3+X\), \(p=13\), one fully generic fixture is
\[
(x,y,x',y')=(1,2,11,12),\qquad
(u,v,u',v')=(3,5,8,10),
\]
with
\[
t=390,\quad \delta=1,\quad (t_+,t_-)=(92,-92).
\]
The alternate A01 pair vertices are
\[
\widehat U_0=(1,12),\quad \widehat V_0=(2,11),\quad
\widehat U_1=(8,5),\quad \widehat V_1=(10,3),
\]
whose exact levels are \((390,-390)\). The B09 phase tuples are
\[
(g,\rho,\lambda,\mu,\Omega,\Omega^\times)_+
=(5,2,1,6,5,12),
\]
\[
(g,\rho,\lambda,\mu,\Omega,\Omega^\times)_-
=(4,3,2,9,8,1).
\]

Exhaustive checks on \(A=\{1,\ldots,12\}\) and \(p\in\{5,7,11,13,17,19\}\) cover 952 generic-or-degenerate eight-root atoms, of which 708 lie on the fully generic paired-conic chart. All exact identities pass.
