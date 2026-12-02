# B04 checkpoint 06 — alternating even cycles in one exact native selector cell

**Status:** two edge-disjoint physical \(C_4\)'s now lie in one genuine native \((p,t,g_0,h_0,T,\eta)\) cell. Their traversal signs alternate, all actual companion turns share the nontrivial modulus \(m=2\), and the actual quadratic switch correspondences have been composed at their common physical anchor. The quadratic commutator coefficient vanishes, but the first active higher coefficient is \(31\pmod{59}\), so the commutator is not the identity.

This is the requested real-root/common-selector continuation of checkpoint 05. It is distinct from the coprime-subgroup identity control in \`CHECKPOINT-05-COPRIME-SUBGROUP-SHARED-ANCHOR-IDENTITY.md\`: that control has no common exact edgewise \(t,T,\eta\); the present pair does.

## 1. Common exact native cell

Use
\[
P(X)=X^3+X,\qquad p=59,\qquad t=159182=59\cdot2698.
\]
The prime \(59\) divides the primitive determinant as well:
\[
T=79591=59\cdot1349.
\]
For every native edge \((D,C,A,B)\), set
\[
s=A+D,\quad r=B+C,\quad
a=A^2-AD+D^2+1,\quad b=B^2-BC+C^2+1.
\]
All eight native edges have the same **ordered** gcd pair
\[
(g_0,h_0)=(\gcd(s,r),\gcd(a,b))=(1,2),
\qquad T=\frac{t}{g_0h_0}=79591.
\]
Every one of \(s,r,a,b\) is a \(59\)-unit.

Writing \(P(x)=\rho_x+59L_x\), \(0\le \rho_x<59\), every edge has the exact integer identities
\[
\rho_A+\rho_D-\rho_B-\rho_C=0,
\qquad
L_A+L_D-L_B-L_C=2698.
\]
Thus the common borrow is \(\eta=0\), and the exact lifted-root shift is
\[
\boxed{V_p(A)+V_p(D)-V_p(B)-V_p(C)=(0,2698)=(p\eta,K-\eta).}
\]

The native edges, in graph orientation \(D\to C\), are:

| Cycle \(F\) | Native edge \((D,C,A,B)\) | \((s,r,a,b)\bmod59\) |
|---|---|---|
| 1 | \((43,84,101,71)\) | \((26,37,38,57)\) |
| 2 | \((43,47,80,69)\) | \((5,57,31,11)\) |
| 3 | \((65,47,13,24)\) | \((19,12,10,6)\) |
| 4 | \((65,84,99,79)\) | \((46,45,40,54)\) |

| Cycle \(G\) | Native edge \((D,C,A,B)\) | \((s,r,a,b)\bmod59\) |
|---|---|---|
| 1 | \((101,84,43,71)\) | \((26,37,38,57)\) |
| 2 | \((101,67,105,120)\) | \((29,10,2,53)\) |
| 3 | \((121,67,108,137)\) | \((52,27,22,38)\) |
| 4 | \((121,84,59,107)\) | \((3,14,10,19)\) |

Every edge satisfies the same exact integer equation
\[
P(A)-P(B)-P(C)+P(D)=159182.
\]

## 2. Two edge-disjoint even cycles at one anchor

Start both traversals at the common graph anchor \(84\):
\[
\mathcal C_F:\quad 84\to43\to47\to65\to84,
\]
\[
\mathcal C_G:\quad 84\to101\to67\to121\to84.
\]
The graph-vertex intersection is exactly \(\{84\}\). The native edge sets are disjoint. Each cycle has twelve distinct physical roots:
\[
R_F=\{13,24,43,47,65,69,71,79,80,84,99,101\},
\]
\[
R_G=\{43,59,67,71,84,101,105,107,108,120,121,137\}.
\]
The full physical intersection is
\[
R_F\cap R_G=\{43,71,84,101\}.
\]
So the cycles share one graph anchor, while four physical roots are reused across cycles. Their union has \(n=20\) roots, all at most \(137\); use the finite critical-height normalization \(M=n^2=400\).

## 3. Alternating traversal signs and exact companion turns

In traversal order, the actual A05 records \((X_i,X_{i+1},c_i,d_i)\) are
\[
\begin{aligned}
\mathcal C_F:\;&(84,43,101,71),\ (43,47,69,80),\\
&(47,65,13,24),\ (65,84,79,99),\\[2mm]
\mathcal C_G:\;&(84,101,43,71),\ (101,67,120,105),\\
&(67,121,108,137),\ (121,84,107,59).
\end{aligned}
\]
For both cycles the exact traversal levels are
\[
(t_0,t_1,t_2,t_3)=(-t,+t,-t,+t).
\]
Define
\[
\Sigma_i=P(X_i)+P(X_{i+1})-P(c_i)-P(d_i),
\qquad
D_i=P(d_i)-P(c_{i+1}).
\]
The exact data are:

| Cycle | \((\Sigma_0,\Sigma_1,\Sigma_2,\Sigma_3)\) | \((D_0,D_1,D_2,D_3)\) |
|---|---|---|
| \(F\) | \((-716046,-657238,362502,-596038)\) | \((29404,509870,-479270,-60004)\) |
| \(G\) | \((1185658,-1554618,-1758798,933882)\) | \((-1370138,-102090,1346340,125888)\) |

Direct integer arithmetic verifies
\[
D_i=\frac{\Sigma_{i+1}-\Sigma_i}{2}
\]
for every turn, cyclically. The gcd of all eight actual turns is exactly
\[
\boxed{m=2,}
\]
and every turn is nonzero modulo \(59\). Thus these are genuine \(m\)-chords, not a carry-only or abstract-group substitute.

The cross-transition residues \(\rho_i=P(X_{i+1})-P(d_i)\pmod{59}\) are
\[
\rho_F=(48,11,3,49),\qquad
\rho_G=(56,16,55,15);
\]
each row is rainbow.

## 4. Actual switch conics and B04 colors

For each native edge use
\[
\alpha=\frac{A-B}{C-D},\qquad L=\frac{B-D}{C-D},
\]
\[
A_1=2\alpha L+\alpha^2-1,\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1
\quad(\bmod 59).
\]
The physical point \(W=3D,\ W'=3C\) satisfies the actual switch conic
\[
A_2(W'-W)^2+3A_1W(W'-W)+3(\alpha-1)(W^2+3)=0
\pmod{59}
\]
on all eight edges. The local projection and finite tangent charts are unramified. The exact regression computes the conic residual, tangent, and local branch on every edge.

The edge labels in native order are:

| Label | \(F\) | \(G\) |
|---|---|---|
| \(g=P(A)-P(B)\) | \(12,44,29,56\) | \(22,18,44,48\) |
| \(\rho=P(C)-P(A)\) | \(11,3,49,48\) | \(16,55,15,56\) |
| \(\Omega/g\) | \(52,10,31,54\) | \(5,55,28,50\) |
| \(\beta\) | \(58,44,39,28\) | \(2,21,6,23\) |
| \(\alpha\) | \(47,17,29,18\) | \(23,6,30,19\) |
| \(\ell\) | \(53,4,13,23\) | \(31,16,48,31\) |

Thus \(g,\rho,\Omega/g,\beta,\alpha\) are individually rainbow on both cycles. Although \(\ell\) repeats once on \(G\), the B04 tangent-refined color \((\Omega/g,\ell)\) is rainbow on both cycles. The eight exact integer \(\Omega\)'s are
\[
(152,-85346,-118576,-543434;\ 971014,1652518,-743348,-551728).
\]

For the A05 palette, the exact \(A,B,C,R,\Omega,N\) coordinates are also individually rainbow on each \(C_4\). The remaining short-cycle defect is the A05 ordinary color \(h\):
\[
h_F=(7,7,1,-11),\qquad h_G=(19,25,-11,-11).
\]
So this is a strong B04-color-rainbow local witness, but **not** a full A05 \(h,A,B,C,R,\Omega,N\)-rainbow cycle pair. This distinction is retained rather than hidden.

## 5. Anchored return germs and the first active higher jet

At the common anchor \(84\), use
\[
x=W-W_0,\qquad W_0=3\cdot84=252.
\]
Compose the actual local branches along the alternating traversals, using the inverse branch exactly on the backward native edges. Modulo \(59\), the two return germs are
\[
\boxed{
F(x)=3x+36x^2+39x^3+23x^4+15x^5+O(x^6),
}
\]
\[
\boxed{
G(x)=3x+36x^2+20x^3+8x^4+16x^5+O(x^6).
}
\]
They have the same multiplier \(\lambda=3\) and the same quadratic coefficient \(a=36\), so the quadratic commutator coefficient is
\[
\kappa_2
=\frac{a_G(1-\lambda_F)}{\lambda_G}
+\frac{a_F(\lambda_G-1)}{\lambda_F}
=0.
\]
The first active coefficient is cubic. When the linear and quadratic jets agree, its formula is
\[
\kappa_3=(b_F-b_G)\frac{\lambda^2-1}{\lambda}
=(39-20)\frac{3^2-1}{3}
=\boxed{31\pmod{59}}.
\]
Direct truncated-series inversion and composition verifies
\[
\boxed{
F^{-1}\circ G^{-1}\circ F\circ G
=x+31x^3+48x^4+9x^5+O(x^6)
\pmod{59}.
}
\]
Therefore the common exact selectors do not force the shared-anchor return maps into an identity component: even on this actual alternating \(C_4\) pair, the first nonzero commutator jet survives at degree three.

## 6. Regression, scope, and successor

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_alternating\_even\_shared\_anchor\_higher\_jet.js}
\]
The standard-library regression checks primality, all eight exact native levels and ordered gcd pairs, \(T\), the common borrow and full lifted shift, primitive \(p\)-units, the alternating traversal signs, the exact midpoint-to-turn identity and \(m=2\), graph/root intersections, edge-disjointness, every physical conic point and tangent, all stated rainbow labels, both return germs, the quadratic commutator formula, and the first active cubic coefficient.

Limitations:
- this is one finite pair of \(C_4\)'s, not a growing common-selector family or an exception-count theorem;
- the two cycles reuse three non-anchor physical roots in addition to the common graph anchor;
- the A05 \(h\)-color repeats, so the pair is not itself an output of the full A05 rainbow packing;
- no \(1/N_g\)-weighted aggregate estimate or scalar-eighth closure is obtained.

**Next active subclaim:** retain the same exact native \((p,t,g_0,h_0,T,\eta)\) and alternating-turn coding while moving to the next allowed even length and removing the \(h\)-collision. In parallel, count the exceptional common-selector cycles whose cubic commutator jet vanishes; do not infer a positive aggregate saving from this finite witness.
