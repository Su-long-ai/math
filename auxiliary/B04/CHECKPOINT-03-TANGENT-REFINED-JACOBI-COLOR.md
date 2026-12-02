# B04 checkpoint 03 — a tangent-refined Jacobi color has bounded rooted fibres

**Status:** proved a uniform \(O(1)\) modular fibre bound for the pair consisting of the A01 Jacobi phase \(\Omega/g\) and the projective tangent slope of the actual switch conic, at a fixed physical anchor. After the already-paid degenerate charts and \(M/p=M^{o(1)}\) lift multiplicity, this is a valid subpower local-conflict color for A05's rainbow-cycle extraction. It does not yet give a signed cancellation estimate.

## 1. The new edge color

Keep the direct A05 orientation
\[
(A,B,C,D)=(d_i,c_i,X_{i+1},X_i),\qquad
P(A)-P(B)-P(C)+P(D)=t_0,\quad p\mid t_0.
\]
Set
\[
j=A-B,\quad J=C-D,\quad
q=Q_P(A,B),\quad q'=Q_P(C,D),\quad
g=jq\equiv Jq'\ne0\pmod p,
\]
\[
\Omega=jq'-Jq.
\]
The A01 identity gives
\[
\rho:=\frac{\Omega}{g}
=\alpha-\alpha^{-1},\qquad
\alpha=\frac jJ\pmod p.
\tag{1}
\]
Thus fixing \(\rho\) leaves at most two \(\alpha\)'s.

For the switch shape
\[
\alpha=\frac{A-B}{C-D},\qquad
L=\frac{B-D}{C-D},
\]
let \(W(u)=3au+b\), \(D_P=3ac-b^2\), and
\[
W=W(D),\qquad W'=W(C),\qquad
\mu=W'/W.
\]
On \(W\ne0\), the local tangent slope of the conic branch \(W'=W'(W)\) is
\[
\ell=\frac{dW'}{dW}\in\mathbf P^1(\mathbf F_p).
\]
Checkpoint 02 proves, when \(\ell\) is finite,
\[
\ell=\mu-\frac{2Q(\mu)}{Q'(\mu)},
\quad
Q(u)=A_2(u-1)^2+3A_1(u-1)+3(\alpha-1),
\tag{2}
\]
where
\[
A_1=2\alpha L+\alpha^2-1,\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
The conic itself is
\[
Q(\mu)+3(\alpha-1)s=0,\qquad
s=\frac{D_P}{W^2}.
\tag{3}
\]

The new color is the projective pair
\[
\boxed{\bigl(\rho,\ell\bigr)
=\bigl(\Omega/g,\ dW'/dW\bigr).}
\tag{4}
\]

## 2. Fixed-anchor fibre theorem

**Claim.** Fix \(p>3\), \(p\nmid a\), a physical anchor \(D\) with \(W(D)\ne0\), a Jacobi phase \(\rho\), and a projective tangent slope \(\ell\). On the generic shape stratum \(A_2CE\ne0\), where
\[
C=A_1^2-\frac43A_2(\alpha-1),\qquad
E=A_2-3A_1+3(\alpha-1),
\]
there are at most \(16\) modular transition configurations \((A,B,C)\) at this anchor with the prescribed color \((\rho,\ell)\).

**Finite-slope proof.** Fix one of the at most two roots \(\alpha\) of
\[
\alpha-\alpha^{-1}=\rho.
\]
Put
\[
F(L,u)=Q(u)+3(\alpha-1)s.
\]
The conic condition is \(F(L,u)=0\). By (2), the tangent condition is
\[
R(L,u):=(\ell-u)Q'(u)+2Q(u)=0.
\tag{5}
\]
Write
\[
B_0=3A_1-2A_2,\qquad
C_0=A_2-3A_1+3(\alpha-1)(1+s).
\]
Then
\[
F(L,u)=A_2u^2+B_0u+C_0,
\]
and
\[
R(L,u)=r_1(L)u+r_0(L),
\]
where
\[
r_1=2A_2(\ell-1)+3A_1,\qquad
r_0=\ell B_0+2(A_2-3A_1+3(\alpha-1)).
\]
For \(r_1(L)\ne0\), a common root requires
\[
\mathcal R(L):=
A_2r_0^2-B_0r_0r_1+C_0r_1^2=0.
\tag{6}
\]
This is \(\operatorname{Res}_u(F,R)\), a polynomial of degree at most four in \(L\).

It is never the zero polynomial when \(\alpha\ne0,1\). Its leading coefficient is
\[
[L^4]\mathcal R
=108\alpha^2(\ell-1)^2((\alpha-1)s-1).
\]
If this is nonzero, the claim follows. If \(\ell=1\), the \(L^2\) and \(L\) coefficients are respectively
\[
108\alpha(\alpha-1)(\alpha s-1),\qquad
108\alpha(\alpha-1)^2((\alpha+1)s-1);
\]
they cannot both vanish. If instead \(s=(\alpha-1)^{-1}\) and \(\ell\ne1\), the \(L^3\) coefficient is
\[
108\alpha^2(\ell-1)^2\ne0.
\]
The simultaneous case \(\ell=1,\ s=(\alpha-1)^{-1}\) has \(L^2\)-coefficient \(108\alpha\ne0\). Here \(p>3\) and \(\alpha\ne0,1\) are used.

Thus at most four \(L\)'s occur with \(r_1\ne0\), and each has at most one \(u\). The exceptional equation \(r_1(L)=0\) is a nonzero polynomial of degree at most two: if \(\ell\ne1\), its \(L^2\)-coefficient is \(6\alpha(\ell-1)\ne0\); if \(\ell=1\), it is \(3A_1\), a nonzero linear polynomial. So at most two further \(L\)'s occur. If \(r_0\ne0\), they contribute no common root; if \(r_0=0\), \(R\) is identically zero in \(u\) and \(F\) has at most two roots. The case \(F\equiv0\) contributes none, since then \(R=6(\alpha-1)\ne0\). Hence there are at most
\[
4+2\cdot2=8
\]
pairs \((L,u)\) for this \(\alpha\), and at most \(16\) for the two possible \(\alpha\)'s.

**Infinite-slope chart.** If \(\ell=\infty\), then \(Q'(\mu)=0\) and \(F(L,\mu)=0\). Eliminating \(\mu\) gives
\[
\operatorname{Res}_\mu(F,Q')
=A_2(4A_2C_0-B_0^2)=3A_2H(L),
\]
where \(H\) is quadratic and
\[
[L^2]H=12\alpha((\alpha-1)s-1),\qquad
[L]H=12\alpha(\alpha-1)(\alpha s-1).
\]
If the leading coefficient vanishes, then \(s=(\alpha-1)^{-1}\), and the linear coefficient becomes \(12\alpha\ne0\). Hence \(H\) is never the zero polynomial. On the generic stratum \(A_2\ne0\), there are at most two \(L\)'s; for each, \(Q'=0\) determines at most one \(\mu\). Thus the infinite-slope fibre has at most two \((L,\mu)\) pairs per \(\alpha\), and at most four across the two possible \(\alpha\)'s.

For either tangent chart, fixed \(D,\alpha,L,\mu\) determines \(W_C=\mu W_D\), hence \(C\); the affine root relations then determine \(B,A\). This proves the claim. \(\square\)

## 3. Exceptional charts and integer lifts

- **Shape-degenerate \(L\)'s:** \(A_2,C,E\) are nonzero polynomials of degree at most two in \(L\) for each fixed \(\alpha\). Thus there are at most six such \(L\)'s per \(\alpha\), already classified in checkpoint 01. The shared two-switch bound gives subpower rooted multiplicity for each fixed \((\alpha,L)\); these finitely many charts can be added separately.
- **Diagonal \(\alpha=1\):** already paid by the low-projective-height estimate. The other root \(\alpha=-1\) of the phase \(\rho=0\) remains covered by the theorem.
- **Centered-zero anchor:** \(W(D)=0\) is one residue class. There are at most \(B_0=1+M/p\) physical roots in it. By A05's root-degree bound, deleting edges incident to these \(O(B_0)\) roots costs \(M^{o(1)}n=n^{1+o(1)}\), negligible against the superlinear active cell. The target endpoint \(W(C)=0\) is allowed (\(\mu=0\)).
- **Physical lifts:** after fixing the at most \(16\) generic residue configurations, each of \(A,B,C\) has at most \(B_0\) integer lifts. Therefore at a fixed physical anchor,
\[
\boxed{
\#\{\text{records with fixed }(\Omega/g,\ell)\}
\ll B_0^3=M^{o(1)}.
}
\tag{7}
\]
The same subpower bound holds after adding the finitely many shape-degenerate charts.

This is a local conflict bound, not a global fibre bound. A fixed Jacobi phase alone can still have linear global mass, as A08 shows; the tangent refinement is what makes the rooted fibre subpower.

## 4. Consequence for A05's cycle extraction

A05's current graph has \(n^{1+\gamma-o(1)}\) edges in one common \((p,t,T)\) cell and already has subpower local conflicts for its physical and arithmetic labels. Equation (7) shows that the projective pair color \((\Omega/g,\ell)\) can be appended to that conflict palette after the stated exceptional deletions. The same rainbow-cycle theorem then retains a fixed-length physical cycle that is also rainbow in the tangent-refined Jacobi color, with only a subpower thinning.

This is a genuine extra coordinate: \(\Omega/g\) alone does not have subpower rooted fibres, while \((\Omega/g,\ell)\) does. It ties the non-cocyclic A01 phase to the local derivative of the actual A05 switch correspondence.

## 5. Regression

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_tangent\_phase\_fiber\_checks.js}
\]
The \(p=101\) standard-library regression checks 256 deterministic parameter triples \((\alpha,s,\ell)\), plus the coefficient-degenerate cases \(\ell=1\) and \(s=(\alpha-1)^{-1}\). It verifies:
- the finite-slope resultant polynomial is not identically zero and has at most four generic roots in \(L\);
- the finite-slope simultaneous \((L,\mu)\) fibre has at most eight points per \(\alpha\);
- the infinite-slope resultant is not identically zero on \(A_2\ne0\), has at most two generic roots in \(L\), and gives at most two \((L,\mu)\) points per \(\alpha\).

The largest observed finite-slope fibre in the 256 generic samples had four points. The symbolic coefficient argument, not the finite scan, proves the uniform bounds.

## 6. Scope and successor

This result supplies a new proper edge color; it does **not** prove signed cancellation, bound the number of cycles with a given return tangent multiplier, or close the scalar eighth. The generic direct-cycle identity-jet locus and higher jets when \(\Lambda_{\rm cyc}=1\) remain open.

Next: integrate the tangent-refined color into a cross-record return-map comparison. For two A05 cycles based at the same physical root, compare their local return germs beyond the first derivative; determine whether the common-fixed-point commutator has a nonzero second/third jet on the rainbow, common-\((p,t,T)\) family. Retain the actual row normalization \(1/N_g\), integer \(\Omega\), and common lifted-root shift.
