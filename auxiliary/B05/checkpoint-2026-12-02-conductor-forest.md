# B05 continuation — conductor-forest compression and the true-chord interface

**Date:** 2026-12-02  
**Status:** proved cover certificate and mixed-integral interface; no arbitrary-input cover has been forced.

## 1. A valid conductor-forest compression rule

A leaf is a complete translated comb. Re-center its interval, without changing the set, as
\[
C_i=U(q_i,\gamma_i,[-\ell_i/2,\ell_i/2]),\qquad |I_i|=\ell_i,
\]
where gamma_i is the actual center of each child window (the original beta_i plus the midpoint of its original I_i).

A cluster B of leaves can be replaced by one parent comb whenever the actual centers gamma_i fit in one circular interval J_B of length Delta_B. Let
\[
Q_B=\operatorname{lcm}_{i\in B}q_i,\qquad
\ell_B=\Delta_B+\max_{i\in B}\ell_i.
\]
Choose beta_B as the midpoint of J_B. Then every gamma_i-beta_B lies in the centered interval J_B-beta_B of length Delta_B. Let I_B be the sum of that centered interval and [-max_i ell_i/2,max_i ell_i/2], so |I_B|=ell_B. Since q_i divides Q_B, every child grid gamma_i+(1/q_i)Z is a translate of a subgrid of beta_B+(1/Q_B)Z. The parent interval can therefore contain every translated child interval, giving
\[
\bigcup_{i\in B}C_i\subset U(Q_B,\beta_B,I_B),
\qquad |I_B|=\ell_B.
\]
The parent has nominal charge
\[
\lambda(B)=Q_B\left(\Delta_B+\max_{i\in B}\ell_i\right). \tag{15}
\]

For any partition \(\mathcal P\) of the leaves into such clusters, the union is covered by N=|\mathcal P| parent combs with total charge
\[
\Lambda_{\mathcal P}=\sum_{B\in\mathcal P}\lambda(B). \tag{16}
\]
Thus (2) of the preceding checkpoint applies with (N,Lambda) replaced by (|\mathcal P|,\Lambda_{\mathcal P}). Repeated clustering gives a conductor forest; every internal node records an lcm and a real center-span cost. This is an upper-bound certificate, not a claim that the minimizing forest is the globally optimal cover among all possible combs.

Two extreme cases are exact:
- Nested conductors with a common center, q_1|q_2|...|q_s, merge into one parent of charge q_s max_i ell_i.
- Pairwise-coprime conductors with a common center merge at product cost. For equal q_i~Q and common width ell, a cluster of r costs about Q^r ell, whereas separate leaves cost rQell. Once Q^(r-1)>>r, merging is prohibitively expensive.

The prime-cube obstruction in the preceding checkpoint is in the second regime: q_j=p_j^3 are pairwise coprime, q_j~m^3, and ell=2delta with delta~1/(Jm^6). A pair parent costs q_jq_k ell~1/J, while all separate leaves cost Lambda~m^-3. The lcm forest therefore does not compress those leaves at the affordable charge. This agrees with the all-comb lower bound proved there, rather than merely showing that one particular clustering algorithm is inefficient.

## 2. Exact local eighth plus true-chord energy

Let
\[
H(\alpha)=\sum_{x\ne y}w_{xy}e(\alpha(P(x)-P(y))),
\qquad |w_{xy}|\le1,
\]
and let Omega_V be a level-V cover by N_V complete combs with total nominal charge Lambda_V. Define
\[
\Gamma_V^*=\max_q\sum_{s:q_s=q}q_s\ell_s.
\]
The B05 charged-cover theorem gives
\[
C_8(V):=
\int_{B_V\cap\Omega_V}|F_u|^8
\ll M^\eta\min\{\Lambda_VV^8,\;N_VV^5+n\Lambda_VV^6\}. \tag{17}
\]
The independent true-chord note, blob 370ccbeecf125e7bfcf7886baf66b7561b85396f, gives for arbitrary complex pair weights
\[
C_H(V):=\int_{\Omega_V}|H|^2
\ll M^\eta\min\{n^2,\;N_Vn+n^3\Lambda_V,\;
n^2\Lambda_V+n^4\Gamma_V^*\}. \tag{18}
\]
Cauchy on the exact same physical set now yields the interface
\[
\boxed{\quad
\left|\int_{B_V\cap\Omega_V}|F_u|^4H\right|
\ll M^\eta\sqrt{C_8(V)C_H(V)}.
\quad} \tag{19}
\]
If the cover has multiplicity at least r_V on the set being integrated, divide C_8(V) by r_V. No positivity of a restricted phase density is asserted; (19) is an absolute upper bound for the genuine complex H.

This is directly compatible with the free-prime repeat reduction in notes/local-chord-energy-and-free-prime-repeat.md: that note reduces an exact repeated count to
\[
M^\eta(Qn/P_0)\left|\int_{\mathbb T}|F|^4H\right|
\]
for a constructed true H and a separate positive completion. Formula (19) can pay the covered intermediate bands without assuming that one comb contains almost all of the eighth energy.

## 3. Numerical acceptance condition for a repeated family

Suppose E_8=\int|F|^8>=n^{5+\delta}, Q=n^b, and the repeat prefactor is Qn/P_0. For a single dyadic band, (19) makes its covered repeat negligible relative to E_8/P_0 whenever
\[
C_8(V)C_H(V)\le n^{8+2\delta-2b-\rho} \tag{20}
\]
for some fixed rho>0 (absorbing M^{o(1)} losses into a smaller rho). Indeed Qn sqrt(C_8C_H)<=n^{5+\delta-\rho/2}. Summing O(log n) dyadic bands is harmless after slightly shrinking rho.

The uncovered part remains separate. The local-chord note already pays |F|<=V_0 by
\[
\int_{|F|\le V_0}|F|^4|H|\ll M^\eta V_0^2n^2
\]
and |F|>=V_1 by
\[
\int_{|F|\ge V_1}|F|^4|H|\le n^2E_8/V_1^4.
\]
Thus (20) is required only on the intermediate amplitude interval [V_0,V_1], with the exact uncovered intermediate mass still explicitly charged. This sharpens the interface: one need not geometrically cover low amplitudes, the already-paid ultra-high tail, or the whole circle.

## 4. Next falsifiable target

For a real high-value spectrum, candidate rational packets should be organized into a conductor forest:
1. leaves are witnessed translated combs with their actual centers and widths;
2. nested/common-divisor leaves merge at lcm cost (15);
3. pairwise-coprime leaves remain separate unless their total measure branch is already cheap;
4. the accepted forest must meet (17), (18), and (20) at every relevant dyadic V;
5. the uncovered intermediate remainder must be bounded independently.

The next theorem to attack is not “all large values lie in one comb.” It is an input-dependent packing/forest statement that derives the leaves from actual high-value Fourier data and proves that the forest cost is small enough. A candidate proof must survive the pairwise-coprime prime-cube construction above.
