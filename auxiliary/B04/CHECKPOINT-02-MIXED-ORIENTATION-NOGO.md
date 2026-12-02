# B04 checkpoint 02 — mixed orientations are a universal group-like component

**Status:** the mixed-orientation successor is classified and refuted as an independent source of holonomy saving. On each actual four-root record, the direct switch and the three-step crossed detour share the same correspondence component; the local four-edge square has an identity component. The finite-point tangent multiplier is now explicit and tested. The global scalar eighth remains OPEN.

## Source pins

- B04 branch before this checkpoint: \`48289b8444a59c22d284303203c4e6b51043dc97\`.
- Current main handoff/synthesis: \`e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d\`.
- Current A05 maximal-band owner branch: \`1bd2c3dd46d22f9faf03736f6622535a50b45d83\`.
- B02 exact second-digit / crossing dependency audit: \`eea72f5e38c4007e0cd82a1256ce86b82ff69cc7\`.

The A05 root-core condition \(P(A)\bmod p\) injective, together with four distinct physical roots, makes all four pairwise score differences in the chart below nonzero modulo \(p\). Thus the denominators \(L\) and \(L+\alpha-1\) used in the mixed chart are units on this retained generic sector. The diagonal \(\alpha=1\) sector is already paid by the shared two-switch input.

## 1. The four-root square

Write one A05 physical record as
\[
(A,B,C,D)=(d_i,c_i,X_{i+1},X_i).
\]
Its exact scalar is
\[
t=P(A)-P(B)-P(C)+P(D),
\qquad p\mid t.
\]
Set
\[
r=C-D,\qquad
\alpha=\frac{A-B}{C-D},\qquad
L=\frac{B-D}{C-D}\pmod p.
\]
Then
\[
B=D+Lr,\qquad A=D+(L+\alpha)r,\qquad C=D+r.
\]
The direct graph transition is \(D\to C\), with switch tuple \((A,B,C,D)\) and shape \((\alpha,L)\).

There are exactly two opposite-edge matchings of the four roots that encode the same scalar relation:
\[
P(A)-P(B)=P(C)-P(D),
\]
\[
P(A)-P(C)=P(B)-P(D).
\]
The second is not a new scalar equation: both differences are the same rearrangement of \(t\). Reversing either equality gives the remaining orientations. The transition graph is the four-cycle
\[
D\longrightarrow C\longrightarrow A\longrightarrow B\longrightarrow D.
\]

## 2. The crossed detour is the same correspondence component

The alternative path from \(D\) to \(C\) is
\[
D\longrightarrow B\longrightarrow A\longrightarrow C.
\]
Its three switch tuples, with their shapes, are
\[
\begin{array}{c|c|c}
\text{transition}&(x,y,z,w)&(\alpha',L')\\ \hline
D\to B&(A,C,B,D)&
\left(\dfrac{L+\alpha-1}{L},\dfrac1L\right)\\[2mm]
B\to A&(C,D,A,B)&
\left(\dfrac1\alpha,-\dfrac L\alpha\right)\\[2mm]
A\to C&(D,B,C,A)&
\left(\dfrac L{L+\alpha-1},\dfrac\alpha{L+\alpha-1}\right).
\end{array}
\tag{1}
\]
The exact scalar levels of these three oriented tuples are \(t,-t,t\), respectively. Modulo \(p\), each is the same zero-level switch correspondence.

Let \(W(u)=3au+b\), and write
\[
W_D=W(D),\quad W_C=W(C).
\]
The actual intermediate roots are affine in the endpoints:
\[
\boxed{
W_B=(1-L)W_D+LW_C,\qquad
W_A=(1-L-\alpha)W_D+(L+\alpha)W_C.
}
\tag{2}
\]
Consequently, whenever \((W_D,W_C)\) lies on the direct conic
\(\mathcal C_{\alpha,L}\), the pairs
\[
(W_D,W_B),\quad(W_B,W_A),\quad(W_A,W_C)
\]
lie on the three conics in (1). Therefore the three-step composition contains the direct \((2,2)\) correspondence \(\mathcal C_{\alpha,L}\) as a component. This is an algebraic component statement, not just a coincidence at the one physical point.

In particular, replacing any edge of the A05 graph cycle by this crossed detour does not change the selected physical correspondence branch or any of its Laurent jets. It cannot improve the \((M,H,J)\) identity-component test from checkpoint 01.

## 3. The local square has a diagonal identity component

The other orientation of the same square is
\[
D\to C\to A\to B\to D.
\]
The three non-direct transition shapes are
\[
\begin{array}{c|c}
\text{transition}&(\alpha',L')\\ \hline
C\to A&
\left(\dfrac L{L+\alpha-1},-\dfrac1{L+\alpha-1}\right)\\[2mm]
A\to B&
\left(\dfrac1\alpha,\dfrac{L+\alpha-1}{\alpha}\right)\\[2mm]
B\to D&
\left(\dfrac{L+\alpha-1}{L},-\dfrac\alpha L\right).
\end{array}
\tag{3}
\]
Using the same affine formulas (2), the direct conic and these three conics have a common physical component on which the final coordinate is exactly \(W_D\). Thus the four-correspondence square composition contains the diagonal
\[
W_{\rm final}=W_{\rm initial}.
\]
This is a **universal group-like component**, present for every cubic, not only for the pure cube. It is forced by the one-record pairing identity and must not be mistaken for a new cycle contradiction.

More generally, the A05 transition graph is built by attaching these private four-root squares along the shared graph vertices \(X_i\). A local square detour is a cycle-space move: it adds no independent switch equation to the outer physical cycle. The only remaining nontrivial monodromy is the one already carried by the direct graph-edge correspondences, unless one imports genuinely independent data from different records.

## 4. Finite-point tangent multiplier

There is a useful exact local test for a direct edge. Put
\[
D_P=3ac-b^2,\quad
A_1=2\alpha L+\alpha^2-1,\quad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1,
\]
\[
W=W(D),\quad W'=W(C),\quad
\Delta=W'-W,\quad \mu=W'/W.
\]
The conic equation is
\[
G(W,\Delta)=A_2\Delta^2+3A_1W\Delta
+3(\alpha-1)(W^2+D_P)=0.
\tag{4}
\]
On a smooth unramified chart, the local branch derivative is
\[
\lambda_{\rm loc}
=\frac{dW'}{dW}
=1-\frac{G_W}{G_\Delta}
=1-\frac{3A_1\Delta+6(\alpha-1)W}
{2A_2\Delta+3A_1W}.
\tag{5}
\]
Define
\[
Q(u)=A_2(u-1)^2+3A_1(u-1)+3(\alpha-1).
\]
Since \(G=W^2Q(\mu)+3(\alpha-1)D_P\), direct simplification of (5) gives
\[
\boxed{
\lambda_{\rm loc}
=\mu-\frac{2Q(\mu)}{Q'(\mu)}
=\mu+\frac{6(\alpha-1)D_P}{W^2Q'(\mu)}.
}
\tag{6}
\]
Equivalently, with
\[
\theta=-\frac{3(\alpha-1)D_P}{Q'(\mu)},
\]
\[
\boxed{
\lambda_{\rm loc}
=\mu\left(1-\frac{2\theta}{WW'}\right).
}
\tag{7}
\]

For a closed direct physical cycle \(W_0\to W_1\to\cdots\to W_m=W_0\), the product of the endpoint ratios \(\mu_i=W_{i+1}/W_i\) is 1. Hence the return tangent multiplier is
\[
\boxed{
\Lambda_{\rm cyc}
=\prod_{i=0}^{m-1}
\left(1-\frac{2\theta_i}{W_iW_{i+1}}\right).
}
\tag{8}
\]
If \(\Lambda_{\rm cyc}\ne1\), the selected physical fixed point is simple for the local return branch, so that branch is not an identity germ there. If \(\Lambda_{\rm cyc}=1\), higher local jets are needed; this is not by itself an identity-component claim.

For the local square, the chain rule and the common component give the exact tangent identities
\[
\lambda_{D,B}\lambda_{B,A}\lambda_{A,C}
=\lambda_{D,C},
\]
\[
\lambda_{D,C}\lambda_{C,A}\lambda_{A,B}\lambda_{B,D}=1.
\tag{9}
\]
Thus the tangent test confirms the same mixed-orientation no-go.

## 5. Reproducible finite-field regression

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_mixed\_orientation\_checks.js}
\]

The regression passes two root-disjoint \(p=101\) cycles.

- **Pure cube \(X^3\):** four distinct switch shapes, 12 distinct physical root residues, direct-edge tangent multipliers \(79,24,64,47\), and return multiplier \(1\). The formal branch jets include \((M,H,J)=(1,0,0)\), as expected from the split scaling correspondences.
- **Generic cubic \(X^3+X\):** shapes \((61,81),(96,11),(8,47),(25,6)\), path \(15\to4\to34\to29\to15\), 12 distinct physical roots, row colors \(11,82,28,81\), Jacobi phases \(\alpha-\alpha^{-1}=8,76,71,29\), and crossed ratios \(99,28,100,5\). The direct tangent multipliers are \(79,6,2,27\), so \(\Lambda_{\rm cyc}=43\ne1\). All four local square products equal 1, and each three-step detour tangent product equals its direct-edge multiplier. None of the 16 formal branch choices has \((M,H,J)=(1,0,0)\); one has \(M=1,H=0,J=76\).

These are finite-field checks of the algebraic identities, not integer witnesses with common exact \((p,t,T)\). The symbolic proof above is independent of the regression.

## 6. What this refutes and the live successor

**Refuted:** treating the second pairing of one record, or its three-step detour, as an independent conic constraint; counting its \(t/p\) as a second digit; or adding its local square as a new holonomy obstruction. B02 independently proves that the two crossing lift expressions are the same exact scalar \(t/p\), not two independent conditions.

**Still open:** the direct-cycle group-like locus for generic \(D_P\ne0\), the higher local jets when \(\Lambda_{\rm cyc}=1\), and any aggregate saving over the A05 cycle packing. The unrestricted scalar eighth remains OPEN.

**Next discriminating test:** leave the one-record square. Use A05's root-reuse/sunflower-versus-matching dichotomy to find two genuinely different return cycles through a shared physical anchor, or a multi-cycle family with no shared anchor. Compare their return maps and common fixed-point components using (8), while retaining distinct row colors, integer \(\Omega\), the common primitive determinant \(T\), and the common lifted-root shift. The target is a cross-record resultant/commutator obstruction, not another permutation of one record's four roots.
