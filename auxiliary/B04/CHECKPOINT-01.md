# B04 checkpoint 01 — quadratic-switch monodromy on the actual physical cycle

**Scope:** one A05 edge-disjoint fully-rainbow physical cycle, with its genuine common \((p,t,T)\), common lifted-root provenance, and actual four-root records.

**Status**
- **PROVED:** exact normalization of each edge into a two-parameter quadratic switch correspondence.
- **PROVED:** a generic non-identity holonomy criterion and the fixed-point bound \(2^{m+1}\).
- **PROVED:** the pure-cube split/identity classification.
- **TESTED:** two deterministic finite-field regressions, including a root-disjoint rainbow identity witness and a generic non-identity witness.
- **OPEN:** excluding the pure-cube group-like identity after retaining the exact integer \(t,T\) lifts; composing the crossed orientation without replacing actual roots by independent lifts.

The unrestricted scalar eighth remains open. This checkpoint is an auxiliary structural result, not a main-proof claim.

## 1. Attach the switches to the actual A05 cycle

Use A05's orientation
\[
r_i=(X_i,X_{i+1},c_i,d_i),\qquad X_m=X_0,
\]
with the exact relation
\[
P(X_i)-P(X_{i+1})-P(c_i)+P(d_i)=t_0,
\qquad p\mid t_0,
\]
and the common primitive determinant \(T\). The A05 cycle has pairwise distinct physical roots within the cycle and is rainbow in its existing arithmetic labels.

For the first switch, reorder the **same four roots** as
\[
(x,y,z,w)=(d_i,c_i,X_{i+1},X_i).
\]
Then
\[
P(x)-P(y)-P(z)+P(w)=t_0.
\]
Put
\[
r_i=z-w=X_{i+1}-X_i,\qquad
\alpha_i=\frac{x-y}{r_i}
=\frac{d_i-c_i}{X_{i+1}-X_i}\pmod p,
\]
\[
L_i=\frac{y-w}{r_i}
=\frac{c_i-X_i}{X_{i+1}-X_i}\pmod p.
\]
Thus, modulo \(p\),
\[
x=w+(L_i+\alpha_i)r_i,\quad
y=w+L_i r_i,\quad z=w+r_i.
\]
The second ratio in the shared two-switch note is
\[
\beta_i=[x-z:y-w]=[L_i+\alpha_i-1:L_i]\in\mathbf P^1(\mathbf F_p).
\]
The chart \(\beta_i=1\) is impossible when \(\alpha_i\ne1\); \(L_i=0\) is the legitimate \(\beta_i=\infty\) chart. The \(\alpha_i=1\) sector is already paid by the low-projective-height estimate in the shared two-switch note. The cleaned first-prime core has \(\alpha_i\ne0\).

The exact transition-sum label on this orientation is
\[
\Sigma_i^\times
=P(X_i)+P(X_{i+1})-P(c_i)-P(d_i).
\]
It is the negative of A03's cycle transition-sum convention, so it has the same subpower fibres and is not a carry cocycle. It must remain an **integer** label, not merely a residue.

The shared two-switch count gives at most two radii for a fixed joint shape \((\alpha,\beta)\) at a noncritical actual anchor; each radius has \(O(B)\) physical lifts, where \(B=1+M/p\), and the exact \(t_0\) completes the remaining chord with divisor-sized multiplicity. Hence the local conflict parameter for the shape colour \((\alpha_i,L_i)\) is \(M^\epsilon B=n^{o(1)}\) at the critical scale. It can be added to the existing A05 conflict palette before applying the same rainbow-cycle extraction. A03's exact \(\Sigma_i^\times\) can be added as another subpower-fibre colour. This refinement preserves the actual roots, common \((p,t_0,T)\), and the exact lift labels.

## 2. The exact quadratic switch correspondence

Write
\[
P(X)=aX^3+bX^2+cX+d,\qquad p>3,\quad p\nmid a.
\]
For a shape \((\alpha,L)\), set
\[
A_1=2\alpha L+\alpha^2-1,\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
Expanding the actual score equality modulo \(p\) gives
\[
(\alpha-1)P'(w)+(3aw+b)A_1r+aA_2r^2=0.
\tag{1}
\]
Now use the centered coordinate and cubic invariant
\[
W=3aw+b,\qquad \Delta=3ar,\qquad D=3ac-b^2.
\]
Since \(3aP'(w)=W^2+D\), (1) is exactly
\[
\boxed{
A_2\Delta^2+3A_1W\Delta+3(\alpha-1)(W^2+D)=0,
\qquad W'=W+\Delta.
}
\tag{2}
\]
Thus each actual edge is a point on a specific quadratic correspondence
\[
\mathcal C_{\alpha,L}\subset\mathbf P^1_W\times\mathbf P^1_{W'}.
\]
No independent root lifts have been introduced: \(W,W'\), \(\alpha,L\) all come from the same four physical roots.

The leading multipliers \(\mu=W'/W\) at infinity satisfy
\[
Q_{\alpha,L}(\mu)
=A_2(\mu-1)^2+3A_1(\mu-1)+3(\alpha-1)=0.
\tag{3}
\]
Define
\[
C=A_1^2-\frac43A_2(\alpha-1),\qquad
E=A_2-3A_1+3(\alpha-1).
\]
The correspondence has bidegree \((2,2)\) when \(A_2E\ne0\). Its discriminant as a quadratic in \(\Delta\) is
\[
9C W^2-12A_2(\alpha-1)D.
\]
Consequently, on the generic stratum
\[
D\,A_2\,C\,E\,(\alpha-1)\ne0,
\tag{4}
\]
the correspondence is geometrically irreducible and has two distinct, finite, nonzero leading multipliers. The omitted strata are explicit: \(D=0\) or \(C=0\) gives a split conic; \(A_2=0\) or \(E=0\) drops one projection degree. For each fixed \(\alpha\ne0\), each of \(A_2,C,E\) is a nonzero quadratic polynomial in \(L\), so at most six \(L\)-values lie in these shape-degenerate strata.

## 3. First nontrivial holonomy and fixed-point count

For a chosen leading branch \(\mu\) of one generic correspondence, solve (2) formally at \(W=\infty\):
\[
W'=\mu W+\frac{\nu}{W}+\frac{\xi}{W^3}+O(W^{-5}).
\]
Writing
\[
Q'(\mu)=2A_2(\mu-1)+3A_1\ne0,
\]
coefficient comparison gives the exact formulas
\[
\boxed{\nu=-\frac{3(\alpha-1)D}{Q'(\mu)},\qquad
\xi=-\frac{A_2\nu^2}{Q'(\mu)}.}
\tag{5}
\]

For a cycle of \(m\ge3\) correspondences, choose one of the two leading branches on each edge. Starting with
\[
M_0=1,\qquad H_0=J_0=0,
\]
update, for edge \(i\),
\[
\begin{aligned}
M_{i+1}&=\mu_iM_i,\\
H_{i+1}&=\mu_iH_i+\nu_i/M_i,\\
J_{i+1}&=\mu_iJ_i-\nu_iH_i/M_i^2+\xi_i/M_i^3.
\end{aligned}
\tag{6}
\]
The composed branch then has expansion
\[
W_m=M_mW_0+\frac{H_m}{W_0}+\frac{J_m}{W_0^3}+O(W_0^{-5}).
\tag{7}
\]
A positive-dimensional component of the closed-cycle system \(W_m=W_0\) must therefore satisfy
\[
\boxed{M_m=1,\qquad H_m=0,\qquad J_m=0}
\tag{8}
\]
for at least one of the \(2^m\) branch choices. If every branch choice fails at least one condition in (8), the composite has no identity component.

In that case the \(m\) equations on \((\mathbf P^1)^m\) are a proper zero-dimensional intersection. Each equation has divisor class \(2h_i+2h_{i+1}\), so multihomogeneous Bézout gives
\[
\int\prod_{i=0}^{m-1}2(h_i+h_{i+1})=2^{m+1}
\qquad(m\ge3).
\]
Hence there are at most
\[
\boxed{2^{m+1}}
\]
geometric closed root cycles for this fixed ordered shape tuple. The same is an upper bound for the actual modular cycles, and the physical integer lifts are still restricted by the original exact \(t_0,T\).

The first test is \(M\ne1\). If \(M=1\), the first new obstruction is \(H\ne0\). If both vanish, \(J\) is the next test; higher odd Laurent coefficients continue the same finite-jet test. This is deliberately not advertised as a proof that the remaining group-like locus is empty.

## 4. The pure-cube identity degeneration is real

For \(P(X)=X^3\), one has \(D=0\), and (2) factors:
\[
A_2\Delta^2+3A_1W\Delta+3(\alpha-1)W^2
=A_2(\Delta-\lambda_+W)(\Delta-\lambda_-W).
\]
The two branches are exactly
\[
W'=\mu_+W,\qquad W'=\mu_-W.
\]
For a chosen branch on each edge, the composite is
\[
W_m=\left(\prod_i\mu_i\right)W_0.
\]
It is the identity precisely when \(\prod_i\mu_i=1\). But a genuine closed physical cycle already has \(W_m=W_0\), so its selected branch necessarily has this product. Thus **the pure-cube modular monodromy is a group-like identity, not a new contradiction**. Pairwise distinct edge shapes do not remove it.

The exact integer lift must now do the work. If \(\widetilde\mu_i\) are integer representatives and
\[
W_{i+1}=\widetilde\mu_iW_i+p e_i,\qquad
\prod_i\widetilde\mu_i=1+pq,
\]
then exact closure gives the lifted holonomy identity
\[
\boxed{
qW_0+\sum_{i=0}^{m-1}e_i\prod_{j>i}\widetilde\mu_j=0.
}
\tag{9}
\]
This is an exact integer constraint, but its saving has not yet been proved.

The exact carry also gives, on each edge, with
\[
j_i=d_i-c_i,\quad j_i'=X_{i+1}-X_i,\quad
q_i=q(d_i,c_i),\quad q_i'=q(X_{i+1},X_i),
\]
and integer representatives \(\widetilde\alpha_i\),
\[
j_i-\widetilde\alpha_i j_i'=pu_i,\qquad
q_i'-\widetilde\alpha_iq_i=pv_i,\qquad
\boxed{t_0/p=u_iq_i-j_i'v_i.}
\tag{10}
\]
The next step is to couple (9), (10), the common primitive determinant \(T\), and the exact non-cocyclic \(\Sigma_i^\times\). The crossed pairing
\[
P(d_i)-P(X_{i+1})-P(c_i)+P(X_i)=t_0
\]
must be composed using these same roots, with mixed orientations; it must not be replaced by independently selected conic lifts.

## 5. Reproducible finite-field regressions

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_cycle\_holonomy\_checks.js}
\]

The regression passes two deliberately limited algebraic tests.

1. **Pure cube, \(p=101\):** four distinct shapes \((62,73),(26,89),(68,50),(2,96)\), selected multipliers \(79,24,64,47\) with product \(1\), and a closed path \(1\to79\to78\to43\to1\). Its four records are root-disjoint (12 distinct residues) and have four distinct nonzero row colours \(57,97,67,82\). The fixed shape tuple has 101 modular closed cycles, exhibiting the identity component.
2. **Generic cubic \(X^3+X\), \(p=101\):** \(D=3\), four distinct shapes \((31,38),(64,93),(54,81),(68,51)\), and a root-disjoint closed path \(36\to97\to1\to86\to36\). Its four records have 12 distinct residues and row colours \(3,70,42,87\). The shape tuple has exactly two modular closed cycles. One branch choice has \(M=1,H=0,J=45\), so the second nontrivial holonomy defect is detected; no branch has \((M,H,J)=(1,0,0)\).

**Important scope:** these are finite-field checks of the correspondence and holonomy formulas only. They are not claimed to be integer witnesses with a common nonzero exact \(t_0\) and common \(T\). The actual A05 cycle supplies those exact hypotheses; the next checkpoint must test the lifted identities against them.

## 6. Live successor

1. Derive the crossed-orientation transfer on the same four roots and compose it with the graph-edge transfer around the actual A05 cycle.
2. Express the integer lift digits \(e_i,u_i,v_i\) in a common coordinate system and use the fixed \(T\) and exact \(\Sigma_i^\times\) without reducing them prematurely modulo \(p\).
3. Classify the residual group-like cases \(M=1,H=0,J=0\) (and the split/degree-drop shape strata); prove they have only linear-scale physical mass, or construct a genuine common-\((p,t,T)\) counterfamily.

No claim is made that B04 closes the main residual.