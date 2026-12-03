# C08 checkpoint 24 — exact scalar normalization of the joint collision and the generic exponent barrier

**Status: PROVED normalization/exponent audit. Scalar eighth remains OPEN.**

Main and C02 now prove that, away from an explicit bounded-degree exceptional locus, one prescribed genuine joint word cell \((H,\nu)\) has subpower fixed-center pair degree, and hence
\[
\mathcal E^{\rm gen}_{H,\nu}\ll M^{o(1)}B_t^2J_t^6.
\tag{1}
\]

Before spending work on the exceptional locus, one must check whether (1) would even contradict the C08 positive joint-collision lower bound if every word were generic. It does not.

The gap is not a hidden outer normalization. Write
\[
b_q=\frac1{n^2N_{g(q)}}=n^{-2}m_q,\qquad m_q=\frac1{N_{g(q)}}.
\tag{2}
\]

## 1. Four exact weight levels

An endpoint-disjoint covariance atom joining records \(q,s\) has scalar weight
\[
b_qb_s=n^{-4}m_qm_s.
\tag{3}
\]
Thus the unnormalized fixed-level endpoint mass \(D_t\) corresponds to scalar mass \(n^{-4}D_t\).

A two-port walk through center \(r\), with outer records \(s,u\), is the product of two covariance atoms sharing \(r\):
\[
(b_rb_s)(b_rb_u)=n^{-8}m_r^2m_sm_u.
\tag{4}
\]

Pairing two walks with centers \(r,\bar r\) and outer records \(s_1,\ldots,s_4\) gives a four-edge word of scalar weight
\[
n^{-16}m_r^2m_{\bar r}^2\prod_{i=1}^4m_{s_i}.
\tag{5}
\]
Hence
\[
M^{\rm sc}_{H,\nu}=n^{-16}M_{H,\nu}.
\tag{6}
\]

The joint collision energy squares word masses, so
\[
\boxed{\mathcal E^{\rm sc}_{H,\nu}=n^{-32}\mathcal E_{H,\nu}.}
\tag{7}
\]
Every valid upper and lower bound for the same unnormalized collision object therefore acquires the identical factor \(n^{-32}\). There is no further projector normalization to insert.

## 2. Exact lower bound in terms of \(D_t\)

C08 checkpoint 13 gives
\[
\mathcal P_{\rm cross}\ge \frac{D_t^2}{M^{o(1)}n^2}.
\tag{8}
\]
Common-boundary Cauchy gives
\[
\Theta\ge \frac{\mathcal P_{\rm cross}^2}{n^2}-\mathcal P_{\rm cross}.
\tag{9}
\]
On the supercritical hard level the quadratic term dominates:
\[
\boxed{\Theta\ge M^{-o(1)}\frac{D_t^4}{n^6}.}
\tag{10}
\]

There are \(p(p-1)=n^{4+o(1)}\) joint cells. C08 checkpoint 18 therefore gives
\[
\mathcal E_{H,\nu}\ge \frac{\Theta^2}{p(p-1)},
\]
hence
\[
\boxed{\mathcal E_{H,\nu}\ge M^{-o(1)}\frac{D_t^8}{n^{16}}.}
\tag{11}
\]
In scalar normalization,
\[
\mathcal E^{\rm sc}_{H,\nu}\ge M^{-o(1)}\frac{D_t^8}{n^{48}}.
\tag{12}
\]

## 3. Latest generic upper has the same scalar degree

C02 checkpoint 42f4e0a2 proves
\[
\boxed{\mathcal E^{\rm gen}_{H,\nu}\ll M^{o(1)}B_t^2J_t^6.}
\tag{13}
\]
The scalar version is simply
\[
\mathcal E^{{\rm gen},{\rm sc}}_{H,\nu}
\ll M^{o(1)}n^{-32}B_t^2J_t^6.
\tag{14}
\]

Thus the common \(n^{-32}\) cancels. The real comparison is
\[
\boxed{\frac{D_t^8}{n^{16}}\quad\text{versus}\quad B_t^2J_t^6.}
\tag{15}
\]

## 4. Insert the strongest current hard-level ledger

On the jointly selected hard level,
\[
B_t\le D_t n^{-\delta+o(1)},
\tag{16}
\]
and
\[
J_t\le D_t n^{-1-\delta+o(1)}.
\tag{17}
\]
Therefore
\[
B_t^2J_t^6\le D_t^8 n^{-6-8\delta+o(1)}.
\tag{18}
\]
The lower is \(D_t^8n^{-16-o(1)}\). A contradiction would require
\[
-6-8\delta<-16,
\]
that is
\[
\boxed{\delta>\frac54.}
\tag{19}
\]
But the theorem must handle arbitrarily small fixed \(\delta>0\).

Equivalently, for small \(\delta\), the current generic upper still lacks
\[
\boxed{n^{10-8\delta-o(1)}}
\tag{20}
\]
of saving relative to the collision lower.

## 5. Exceptional-locus cleanup is not the bottleneck

The generic walk-label theorem leaves pole-cancellation, non-birational, and port-alignment exceptional branches. They should eventually be charged. However, even if every exceptional contribution vanished identically, (18)--(19) show that the generic branch alone does not contradict the scalar lower for small \(\delta\).

Therefore charging the exceptional locus cannot by itself close the scalar eighth.

## 6. Why the local beta-mu-cubed theorem is not a hidden shortcut

C02's three-edge-closes-the-fourth theorem gives, for an independent decorated transition-edge measure \(w(e)\le\beta\), \(\sum_e w(e)=\mu\),
\[
\sum_{\text{one joint selector}}\prod_{i=1}^4w(e_i)
\ll M^{o(1)}\beta\mu^3.
\tag{21}
\]

In the scalar two-port tensor, however, transition-edge weights are \(b_rb_s\), and four-word weights repeat the two center records:
\[
b_r^2b_{\bar r}^2\prod_i b_{s_i}.
\]
Thus the C04 CP36 correction remains essential: one cannot replace the two-port tensor by four independent record vertices with \(\beta=n^{-2}\), \(\mu=A_t/n^2\). Any use of (21) must first preserve the repeated-center tensor exactly.

## 7. Updated verifier frontier

1. scalar power failure -> one hard exact level: **PROVED**;
2. hard level -> positive common-boundary word mass: **PROVED**;
3. positive word mass -> joint \((H,\nu)\) collision lower \(D_t^8/n^{16}\): **PROVED**;
4. generic joint cell has subpower pair degree: **PROVED**;
5. generic collision upper \(B_t^2J_t^6\): **PROVED**;
6. normalization compatibility of 3--5: **PROVED here**;
7. current upper vs lower closes for all fixed \(\delta>0\): **FALSE**; the gap is (20).

The highest-value successor is therefore not another local fibre theorem. One needs either a much stronger fixed-level inverse for \(B_t,J_t\), a stronger common-boundary/joint-collision lower with less amplification loss, or a higher-order/global invariant that turns the constant walk fibre into an operator saving unavailable to single-cell Schur.
