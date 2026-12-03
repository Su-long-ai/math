# C01 checkpoint 01 — atomwise B09/A01 projections intertwine; the only remaining loss is weighted endpoint aliasing

**Status: PROVED operator reduction. Scalar eighth remains OPEN.**

This note starts from B09 checkpoints 11–12 and A01's exact row-normalized target. It proves that the B09 phase-line partial permutation does **not** create a commutator loss with the restored first-prime / alternate-anchor labels once those labels are attached to the physical atom. The remaining obstruction is the many-to-one compression from physical atoms to the A01 inner pair vertex.

## 1. Exact normalized target

A01 defines
\[
W_p(t)=\frac1{n^2}\sum_g\frac{C_g(t)}{N_g}.
\]
Hence the actual global target is
\[
\sum_{p,t\ne0}W_p(t)^2\ll n^{1+o(1)},
\]
equivalently, per good prime,
\[
\sum_{t\ne0}W_p(t)^2\ll n^{-1+o(1)}.
\]
For a fixed prime this is
\[
\frac1{n^4}\sum_{g,h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}\ll n^{-1+o(1)}.
\]
Therefore the raw fixed-prime covariance before the explicit \(n^{-4}\) is \(n^{3+o(1)}\), not \(n^{5+o(1)}\). Any \(n^5\) statement belongs to the unnormalized scalar eighth counting problem, not to this row-normalized fixed-prime covariance formula. The two normalizations must not be mixed.

## 2. Atomwise form of the B09 partial unitary

Fix one B09 graph-color/A02-code class. Let \(\mathcal R\) be its physical endpoint-disjoint eight-root atoms. B09 gives injective coordinate maps
\[
\iota_A:r\mapsto (\lambda_+(r),\lambda_-(r),K(r)),\qquad
\iota_B:r\mapsto (\mu_+(r),\mu_-(r),-K(r)).
\]
Thus the B09 switching operator on this class is the partial monomial unitary
\[
U\,e_{\iota_A(r)}=\xi(r)e_{\iota_B(r)},\qquad |\xi(r)|=1.
\]

Now attach to the **same physical atom** any label \(L(r)\): in particular
- the original first prime \(p\) restored by checkpoint 11;
- the alternate A01 outer anchor \((\widehat U_0,\widehat U_1)\);
- exact A02 code values and lifts;
- any already fixed \((\delta,S)\) phase data.

For \(E\subseteq\mathrm{range}(L)\), let \(Q_E\) be the diagonal projection on atoms with \(L(r)\in E\). Its source and target realizations are
\[
P_A(E)e_{\iota_A(r)}=1_{L(r)\in E}e_{\iota_A(r)},\qquad
P_B(E)e_{\iota_B(r)}=1_{L(r)\in E}e_{\iota_B(r)}.
\]
Then, atom by atom,
\[
\boxed{\,U P_A(E)=P_B(E)U.\,}
\]
So the commutator is exactly zero. Refining a B09 color class by first-prime color, alternate anchor, lift, or any other atomwise label leaves a partial monomial unitary and costs no operator norm.

The same statement survives the finite graph-color/A02-code decomposition and the phase-slice direct sum, because restriction of a partial monomial unitary to any subset is again a contraction and checkpoint 12's slice Cauchy adds no cardinality factor.

## 3. Why this still does not close C01

The A01 one-anchor large sieve is not merely an atomwise projection. It first **compresses** many physical atoms to one inner pair vertex \(V\), then coherently sums the \(V\)'s in one prime-color class:
\[
b_V=\sum_{r:\,\pi(r)=V} c_r,
\qquad
\sum_p\left|\sum_{V:\,p_i(V)=p}b_V\right|^2
\le n^{1+o(1)}\sum_V|b_V|^2.
\]
The B09 unitary preserves the atom \(\ell^2\) norm, but the compression
\[
C:\ell^2(\mathcal R)\to\ell^2(\mathcal V),\qquad
(Cf)(V)=\sum_{r:\pi(r)=V}\alpha_r f(r)
\]
can amplify norm according to the endpoint-alias fibre.

For the row-normalized atom coefficient, split the original row factor symmetrically:
\[
|\alpha_r|^2=\frac{1}{N_{g(r)}N_{h(r)}}.
\]
Because the fibres \(\pi^{-1}(V)\) are disjoint, Cauchy gives the exact operator estimate
\[
\boxed{
\|C\|_{2\to2}^2
\le
\sup_V
\sum_{r:\pi(r)=V}
\frac{1}{N_{g(r)}N_{h(r)}}.
}
\tag{A}
\]
Thus the B09/A01 composition closes at the correct normalized scale if one proves the weighted endpoint-alias lemma
\[
\boxed{
\sup_V
\sum_{r:\pi(r)=V}
\frac{1}{N_{g(r)}N_{h(r)}}
\le M^{o(1)}
}
\tag{B}
\]
on the generic endpoint-disjoint branch, with exact lift/A02-code multiplicities included. An averaged or dyadic version of (B) with the same operator consequence is equally sufficient.

This is strictly sharper than asking whether the p-color projection commutes with B09: that commutation is already exact at atom level. The only live loss is the many-to-one endpoint compression.

## 4. Target-scale composition under (B)

On each alternate anchor, A01 gives
\[
\|S\|_{2\to2}^2\le n^{1+o(1)}
\]
for the prime-color summation operator \(S\). B09 gives \(\|U\|\le1\), and (B) gives \(\|C\|\le M^{o(1)}\). Therefore
\[
\|SCU\|_{2\to2}^2\le n^{1+o(1)}.
\]
Direct-summing the alternate anchors and the B09 phase/code slices costs only the already proved bounded multiplicity. With the A01 row-projection normalization this is exactly the global threshold
\[
\sum_{p,t}W_p(t)^2\ll n^{1+o(1)}.
\]

So C01 is reduced to (B), or to an aggregate substitute that controls the same compression norm. This is a row-weighted projected-fiber codegree statement, not a phase-slice or prime-transport statement.

## 5. Relation to existing controls

- B08/A08 linear matchings do not contradict (B): a matching has endpoint-alias degree one.
- Fixed direction or fixed lift alone may carry linear mass; (B) only forbids excessive **weighted reuse of the same compressed inner endpoint**.
- The A05 shared-root sector is already paid and is not being reintroduced here: \(\pi(r)=V\) is equality of the compressed pair vertex, not necessarily a shared physical root across the original row chords.
- If (B) is false pointwise, the next successor is a dyadic weighted codegree theorem controlling
  \[
  \sum_V d(V)|F(V)|^2,\qquad
  d(V)=\sum_{r:\pi(r)=V}\frac1{N_{g(r)}N_{h(r)}},
  \]
  on the actual coefficient support.

## 6. Exact successor

Attack the weighted alias degree \(d(V)\) using the exact A02 lift/code dictionary and original A01 row populations. First test whether a fixed compressed \(V\) can receive super-subpower total reciprocal row mass. If yes, construct a growing exact counterfamily and replace (B) by the strongest dyadic/average inequality that still yields \(\|C\|=M^{o(1)}\) on the B09 coefficient support.

No scalar-eighth closure is claimed.
