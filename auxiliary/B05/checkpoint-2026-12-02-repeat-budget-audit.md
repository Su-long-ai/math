# B05 audit — dyadic shell correction and aggregate true-repeat budget

**Date:** 2026-12-02  
**Branch:** research/aux-b05-local-fourier-cover  
**Scope:** auxiliary/B05/ only.

## 1. Corrected amplitude bookkeeping for the prime-cube packets

The prime-cube construction in the charged-cover checkpoint is valid, but its first presentation placed all of E_j in one dyadic shell. The correct implication is:
\[
|G_j(a)|\le m/2
\Longrightarrow
m/2\le |F(a/q_j)|\le3m/2.
\]
The derivative estimate on |alpha-a/q_j|<=delta changes F by at most m/8. Hence
\[
3m/8\le |F(\alpha)|\le13m/8\qquad(\alpha\in E_j).
\]
The packet is covered by the three shells B_{m/4}, B_{m/2}, B_m, where B_V={V<=|F|<2V}. For each shell, the measure branch of the charged-cover inequality is enough:
\[
\int_{B_V\cap\Omega}|F|^8
\le (2V)^8|\Omega|
\le (2V)^8\Lambda_0
\ll m^5,
\quad \Lambda_0=\sum_j2q_j\delta\asymp m^{-3}.
\]
Summing three shells gives the upper O(M^eta m^5), matching the lower \gg m^5. No single-shell claim is needed.

The exact finite regression was rerun at m=40, J=4, primes (83,89,97,101). It verified n=160 distinct roots below M=n²=25600, exact cube-residue multiplicity at most 3, collision-square sums at most 3(J-1)m, and sampled good primitive-numerator fractions 0.9681, 0.9655, 0.9635, 0.9707. These samples are only a regression; the positive-proportion theorem is still the Parseval/Markov proof.

## 2. The multi-conductor packet is compatible with the true-chord repeat bound

For Omega=union_j U(q_j,0,[-delta,delta]), the true-chord theorem from notes/local-chord-energy-and-free-prime-repeat.md applies to every bounded complex pair weight and gives
\[
\int_\Omega |H|^2
\ll M^\eta\min\{n^2,\;Nn+n^3\Lambda,\;n^2\Lambda+n^4\Gamma^*\},
\]
where
\[
N=J,\quad \Lambda\asymp m^{-3},\quad
\Gamma^*=\max_j(2q_j\delta)\asymp(Jm^3)^{-1},\quad n=Jm.
\]
The two nontrivial branches are
\[
Nn+n^3\Lambda=J^2m+J^3,
\qquad
n^2\Lambda+n^4\Gamma^*=J^2/m+J^3m.
\]
For J=m^{2/5}, the first is \asymp m^{9/5}, the second \asymp m^{11/5}, and n²=m^{14/5}. Thus
\[
\int_\Omega|H|^2\ll M^\eta m^{9/5}.
\]
Together with the packet eighth bound O(M^eta m^5), Cauchy gives
\[
\left|\int_{\cup_jE_j}|F|^4H\right|
\ll M^\eta m^{17/5}.
\]
If the free crossed-prime scale is Q~m, then Qn~m^{12/5}, so the unnormalized repeated-family contribution is at most M^eta m^{29/5}. The global n^5 scale is m^7; this packet is smaller by m^{-6/5}. This is a useful compatibility check: the multi-conductor obstruction refutes bounded-comb confinement, but does not obstruct the free-prime repeat absorption at the n^5 scale.

## 3. Aggregate dyadic criterion for the exact repeated family

The exact repeated-family reduction in notes/local-chord-energy-and-free-prime-repeat.md has prefactor Qn/P_0 and a genuine H with |w_{xy}|<=1. Let E=integral |F|^8=n^{5+delta+o(1)}, Q=n^b, and let V range over K=O(log n) dyadic intermediate shells. For each V choose a cover Omega_V by N_V complete combs, total nominal charge Lambda_V, and
\[
\Gamma_V^*=\max_q\sum_{s:q_s=q}q_s\ell_s.
\]
Put
\[
E_{\Omega,V}=\int_{B_V\cap\Omega_V}|F|^8,\qquad
E_{\mathrm{out},V}=\int_{B_V\setminus\Omega_V}|F|^8,
\]
and
\[
C_H(V)=M^\eta\min\{n^2,\;nN_V+n^3\Lambda_V,\;
n^2\Lambda_V+n^4\Gamma_V^*\}.
\]
The covered part of the exact repeat is bounded by
\[
\sum_V\sqrt{E_{\Omega,V}C_H(V)}
\le\sqrt{E\sum_VC_H(V)}
\]
by Cauchy across the dyadic shells. The uncovered intermediate part is bounded by
\[
n\sum_V\sqrt{E_{\mathrm{out},V}}
\le n\sqrt{K\sum_VE_{\mathrm{out},V}},
\]
using the global true-chord L² bound \(\int_{\mathbb T}|H|^2\ll M^\eta n^2\). The low and ultra-high tails retain the separate bounds already proved in the cited note.

Consequently a fixed-power saving over E/P_0 follows if, for some rho>0,
\[
\boxed{
\sum_V C_H(V)\ll n^{3+\delta-2b-\rho},
\qquad
\sum_V E_{\mathrm{out},V}
\ll E\,n^{1+\delta-2b-\rho}/K.
}
\tag{A}
\]
Indeed multiplication by Qn/P_0 turns the covered term into at most
\[
\frac{n^{5+\delta-\rho/2+o(1)}}{P_0},
\]
and the uncovered term into the same scale. The M^eta and logarithmic losses are absorbed by taking a slightly smaller rho.

This is an aggregate criterion, not a requirement that every dyadic shell separately attain the full saving. It also exposes the two independent jobs: control the chord L² cost of the chosen combs, and make the uncovered intermediate eighth mass small.

A simpler sufficient first-branch condition is
\[
\sum_V(N_V+n^2\Lambda_V)
\ll n^{2+\delta-2b-\rho}.
\]
Alternatively the thin-distinct-denominator branch suffices if
\[
\sum_V(n^2\Lambda_V+n^4\Gamma_V^*)
\ll n^{3+\delta-2b-\rho}.
\]
For Q=n^{0.65}, these read respectively n^{0.70+delta-rho} and n^{1.70+delta-rho}; the uncovered intermediate energy fraction must be n^{-0.30+delta-rho}/K. This is exactly why the cover must be measured by N, total charge, and the largest per-denominator charge, not just by the number of arcs.

## 4. Current bottleneck and next attack

The local estimates and the cover/repeat budget are now explicit. The missing theorem is still input-dependent: starting from the actual high/intermediate spectrum of F, produce Omega_V so that (A) holds, or prove a direct bound for the uncovered intermediate mass.

The prime-cube example is the mandatory obstruction test:
- any acceptable theorem must allow Omega(J) separate conductors at charge O(m^-3);
- it may not assume a bounded number of combs;
- it should exploit the fact that the same family has small true-chord L² cost;
- it must keep the uncovered intermediate mass visible.

Next attack: use the actual pair-difference multiset P(A)-P(A), not arbitrary rational centers, to build a maximal conductor forest. A candidate leaf q should be supported by a positive-density set of true chords whose phase windows are simultaneously active. Merge only when the lcm/center-span charge decreases the aggregate criterion (A); otherwise retain separate leaves. Test whether the exact two-comb gcd decomposition forces either a common lower conductor or a cheap chord-L² cost. No whole-circle scalar eighth theorem is claimed.
