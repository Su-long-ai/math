# B05 continuation — meet/join conductor calculus and the canonical phase-graph cover

**Date:** 2026-12-02  
**Branch:** research/aux-b05-local-fourier-cover  
**Status:** exact pairwise overlap compression and a canonical but unaffordable cover from phase coherence; arbitrary-input affordability remains open.

## 1. Meet: exact gcd decomposition of two combs

Write
\[
C(q,\beta,\ell)=\bigcup_{a\bmod q}
\left(\beta+\frac aq+[-\ell/2,\ell/2]\right),
\]
with \(\ell\le1/q\); a comb with larger nominal measure can be handled trivially. For two combs C(q,beta,ell_1), C(r,gamma,ell_2), put
\[
g=\gcd(q,r),\qquad L=\operatorname{lcm}(q,r).
\]
The exact two-comb intersection lemma in the repository's real-intersection note gives
\[
B=C(q,\beta,\ell_1)\cap C(r,\gamma,\ell_2)
\]
as a union of at most
\[
J\le \max\{1,\;1+\lfloor L(\ell_1+\ell_2)\rfloor\}
\]
complete translated g-combs. Their total nominal measure is exactly
\[
\lambda=|B|,
\]
with endpoints and null overlaps counted once.

Two consequences are immediate. First, if \(L(\ell_1+\ell_2)<1\) and B has positive measure, it is a **single** translated gcd-comb. Second, for any dyadic shell \(B_V=\{V\le|F|<2V\}\),
\[
\int_{B\cap B_V}|F|^8
\ll M^\eta\min\{\lambda V^8,\;JV^5+n\lambda V^6\}. \tag{1}
\]
For a genuine bounded-weight chord sum H, the same decomposition and the true-chord theorem give
\[
\int_B|H|^2\ll M^\eta\min\{n^2,\;Jn+n^3\lambda\}. \tag{2}
\]
Thus a large overlap can be replaced by lower-conductor gcd leaves, with its exact physical measure as charge. This is stronger than merely observing that the two original combs intersect.

## 2. Join: lcm cover of a union, and why meet and join must not be confused

The previous conductor-forest checkpoint proves the dual union rule. If the actual child-window centers fit in a circular interval of length Delta and the denominators divide Q=lcm(q_i), their union is contained in one Q-comb of interval width Delta+max ell_i and charge
\[
Q(\Delta+\max_i\ell_i). \tag{3}
\]
The join is useful only when this charge is competitive with the separate child charges. For pairwise-coprime conductors it can be dramatically more expensive.

The meet and join have different roles:
- **Meet:** retain only the overlap, lower the conductor to a gcd, and charge its exact measure lambda.
- **Join:** cover the whole union, raise the conductor to an lcm, and pay the center-span width.
A valid cover forest must keep the disjoint remainders after each meet. It is not legitimate to replace two combs by their gcd-comb intersection when most of their relevant high-level mass lies outside that intersection.

## 3. Mandatory prime-cube regression: the meet captures the common top peak, not the separate packets

For the pairwise-coprime prime-cube construction, q_j=p_j^3, beta_j=0 and ell_j=2delta, with
\[
\delta=\frac{c_0}{Jq_*^2},\qquad q_*\asymp m^3,\qquad J=m^{2/5}.
\]
For j!=k,
\[
L(\ell_j+\ell_k)=4q_jq_k\delta\ll J^{-1}<1,
\qquad \gcd(q_j,q_k)=1.
\]
Therefore \(C_j\cap C_k\) is exactly one q=1 comb, namely the common interval around alpha=0, of charge 2delta. It contains the true top peak
\[
F(0)=n=Jm.
\]

However, the high packets E_j in the charged-cover checkpoint are centered at primitive nonzero fractions a/q_j. They are pairwise disjoint and lie outside this common interval. Thus the gcd meet extracts the shared top peak but does **not** merge the Omega(J) nonzero-conductor packets. The lcm join would cost
\[
q_jq_k(2\delta)\asymp J^{-1},
\]
whereas the two separate leaves cost \(O((Jm^3)^{-1})\). So the correct forest keeps the nonzero packets separate and treats the common alpha=0 top peak as a separate low-conductor atom.

This is a useful regression against a tempting but false shortcut: pairwise intersection of comb supports does not imply that their relevant high-level subsets share a common lower conductor.

## 4. Canonical phase-graph cover for every high-value point

There is a completely general, but too expensive, way to generate candidate leaves from the actual weighted sum. Let
\[
F(\alpha)=\sum_{x\in A}u_xe(\alpha P(x)),\quad |A|=n,\quad |u_x|\le1,
\]
and fix \(V\le n\). If \(|F(\alpha)|\ge V\), rotate by a unit \(\omega\) so that \(\omega F(\alpha)=|F(\alpha)|\). Set
\[
z_x=\omega u_xe(\alpha P(x)),\qquad
S_\alpha=\{x:\Re z_x\ge V/(2n)\}.
\]
Since \(|z_x|\le1\),
\[
V\le\sum_x\Re z_x
\le V/2+(1-V/(2n))|S_\alpha|,
\]
so \(|S_\alpha|\ge V/2\). The arguments of z_x for x in S_alpha lie in an arc of length at most pi. Partition that arc into O(1/eta) intervals of angular width eta. One bin contains at least c V eta roots.

For every distinct-score pair x,y in that bin,
\[
\left\|\alpha(P(x)-P(y))
+\frac{\arg(u_x\overline{u_y})}{2\pi}\right\|_{\mathbb T}
\le \frac{\eta}{2\pi}.
\]
Consequently alpha lies in the translated comb
\[
C_{xy}=\left\{\alpha:
\left\|\alpha d_{xy}+\theta_{xy}\right\|_{\mathbb T}
\le\frac{\eta}{2\pi}\right\},
\quad d_{xy}=P(x)-P(y)\ne0,
\]
with denominator |d_xy| and interval length eta/(pi|d_xy|). Each such comb has nominal charge eta/pi. Since a cubic has at most three roots per score, the high-level point belongs to at least
\[
r_V\gg (V\eta)^2
\]
pair-indexed combs whenever V eta is larger than an absolute constant. The entire level is therefore covered with multiplicity r_V by at most N<=n² combs and total charge Lambda<=n² eta/pi.

Applying the multiplicity-refined charged-cover inequality gives only
\[
\int_{B_V\cap\Omega}|F|^8
\ll M^\eta\min\left\{
\frac{n^2V^6}{\eta},\
\frac{n^2V^3}{\eta^2}+\frac{n^3V^4}{\eta}
\right\}. \tag{4}
\]
At V=n^{2/3}, even the better branch is at least n^{17/3} for eta bounded below, exceeding n^5; near V=n it is worse by a factor n². The associated true-chord cover also has N~n² and Lambda~n² eta, so its L² bound is only the trivial n². Thus this canonical cover proves existence but **does not meet** the affordable-cover budget.

This failure is informative: pairwise phase coherence alone is too weak. The missing step must compress the many pair constraints using actual additive relations among the cubic differences, or use higher-order intersections while retaining their exact gcd structure. Merely counting coherent pairs and invoking the local theorem loses at least a fixed power.

## 5. Updated main-integrator interface

The latest main integrator synthesis (2026-12-02) places the primary proof route at a more specific point:
- A maximal-excess counterexample yields one first-prime/exact-carry cell with tiny rows, a fixed primitive determinant T, and a common lifted-root shift.
- A conflict-graph thinning gives many pairwise edge-disjoint fully rainbow bounded cycles. Carry-only phases telescope and are closed.
- The live phase is the non-cocyclic cofactor determinant Omega. The new row-color Jacobi bridge gives
\[
\Omega/g\equiv j/j'-j'/j\pmod p,
\]
so a fixed phase ratio allows at most two gap ratios.
- A08's affine critical-height example still has linearly many records at one ratio with distinct row colors and distinct integer Omega. The closing target is superlinear reuse exclusion or aggregate signed correlation across many ratio classes, retaining 1/N_g and exact lifts.

B05's H is a single true-chord sum with arbitrary pair weights. It supplies a rigorous local L² tool for a one-chord repeat, but it is **not yet** a bound for the main cofactor-chirp/cycle-trace phase or A09's signed cross-code covariance. No integration into the main proof is claimed.

B05 remains a parallel analytic route: the proved 2D line-slice transfer can convert a suitable arbitrary-coefficient high-amplitude estimate for \(\sum a_ke(tk^3+\beta k)\) into a bound for every fixed cubic sparse one-dimensional sum. If the unpublished Maldague estimate meets the explicit threshold in the line-slice checkpoint, it could independently close the scalar high-amplitude bands; otherwise the conductor-forest route remains open.

## 6. Next discriminating theorem

For the actual pair-difference multiset
\[
D_A=\{P(x)-P(y):x,y\in A,\ x\ne y\},
\]
seek a compression theorem for the phase-graph family C_xy:
- either a large subfamily has common gcd/conductor structure, so repeated meets lower the denominator at affordable charge;
- or the high-value level has small measure after accounting for the exact number of meet components;
- or the residual is controlled directly by a higher-order signed operator that keeps the two-transition lift.

The prime-cube family is the mandatory counterexample: a theorem must permit Omega(J) separate nonzero conductors, while separately paying the common top peak. No bounded-comb inverse and no unrestricted scalar eighth theorem are claimed.
