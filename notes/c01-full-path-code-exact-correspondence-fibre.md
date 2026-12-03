# C01 checkpoint — full B03 path code has bounded exact B04 correspondence fibre

**Status: PROVED exact/full-series fibre theorem; scalar eighth remains OPEN.**

This checkpoint follows the current hard-level theta handoff and the C03 warning
that no fixed finite list of return jets may be used as a terminal contradiction
when the theta arm length grows as the excess exponent shrinks.

The object here is the **exact composed B04 correspondence**, with all physical
branch labels retained.  Finite Laurent coefficients are used only as necessary
conditions for equality of two exact correspondences; no inference from a fixed
jet to full equality is made.

Let a fixed-length clean arm be
\[
\mathcal P=(e_1,\dots,e_k)
\]
on the hard exact level, with common graph boundary \((X_0,X_k)\).  Retain

- one internal graph anchor \(X_m\);
- the prescribed signed edge-level vector;
- the complete refined B03 turn vector
  \[
  \mathcal C_k=((D_i,Q_i))_{i=1}^{k-1};
  \]
- the physical B04 branch choices on every edge.

Write
\[
\mathscr R_{\mathcal P}(W_0,W_k)=0
\]
for the exact correspondence obtained by composing the edge correspondences
and eliminating the internal \(W\)-variables.

Then:

1. at fixed boundary, anchor, signed levels and full turn code, the number of
   possible exact composed correspondences is \(O_{k,P}(1)\) modulo the first
   prime, and \(M^{o(1)}\) physically;
2. on the all-unity branch, after fixing the first \(k-1\) physical edges,
   the closing graph pair and the closing exact nonzero level, a prescribed
   **exact composed correspondence** has at most two physical closing records.

Thus there is no polynomial hidden multiplicity between the full path code and
the exact full-series return object, and no polynomial family can hide solely
in the final companion pair.  Any surviving exact-identity family must vary
genuinely across several path edges / turn-code coordinates.

---

## 1. Full-code decoder already controls the exact correspondence

C06's fixed-boundary long-path decoder proves the following residue statement.
For fixed \(k\), after fixing

\[
X_0,\ X_k,\ X_m,\ (t_i)_{i=1}^k,\ ((D_i,Q_i))_{i=1}^{k-1},
\]

the complete clean physical path has at most

\[
\boxed{C_k=2^{k-1}3^k}
\tag{1}
\]

residue realizations.

The proof is exact at the path level: each refined internal turn has at most
two residue branches; once a branch is chosen, the internal graph roots are
recovered cubically from the retained anchor, and the two outer companion
roots are each recovered cubically from the common graph boundary.

Every one of these finitely many physical paths determines, with its retained
B04 branch labels, one exact algebraic correspondence

\[
\mathscr R_{\mathcal P}(W_0,W_k)=0.
\]

Therefore the set of exact correspondences above one augmented full path code
has cardinality at most the path fibre itself:

\[
\boxed{
\#\{\mathscr R_{\mathcal P}:\ X_0,X_k,X_m,(t_i),\mathcal C_k
\text{ fixed}\}
\le C_k.
}
\tag{2}
\]

At the physical integer scale, the already proved exact-lift/divisor
reconstruction changes the right-hand side only by \(M^{o(1)}\):

\[
\boxed{
\#\{\text{physical exact correspondences above one full code}\}
\le M^{o(1)}.
}
\tag{3}
\]

This is an exact/full-series statement.  It does not truncate the return map.

### Hilbert form

If arbitrary Hilbert-valued coefficients \(v_{\mathcal P}\) are grouped by
the exact state

\[
(X_m,\mathcal C_k,\mathscr R_{\mathcal P}),
\]

then Cauchy inside the fibres of (2) gives

\[
\boxed{
\sum_{X_m,\mathcal C_k,\mathscr R}
\left\|
\sum_{\mathcal P\mapsto(X_m,\mathcal C_k,\mathscr R)}
v_{\mathcal P}
\right\|^2
\le C_k
\sum_{\mathcal P}\|v_{\mathcal P}\|^2
}
\tag{4}
\]

at residue level, and \(M^{o(1)}\) in the physical lift.  Hence passing from
the full path state to the exact composed correspondence costs no power.

---

## 2. Exact equality of correspondences forces equality of the first
all-unity coefficient

Now work on the retained all-unity B04 branch for a fixed cubic

\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

For one oriented physical edge \(e\) at exact nonzero level \(t_e\), put

\[
r_e=C_e-D_e,\qquad
j_e=A_e-B_e,\qquad
h_e=j_e-r_e.
\]

The exact edge correspondence has Laurent expansion at the retained infinity
branch

\[
F_e(W)
=
W+
\frac{9a^2 t_e r_e/h_e}{W^2}
+O(W^{-3}).
\tag{5}
\]

For a fixed oriented path, composition adds these first nontrivial
coefficients:

\[
F_{\mathcal P}(W)
=
W+
\frac{
9a^2\sum_i\varepsilon_i t_i r_i/h_i
}{W^2}
+O(W^{-3}).
\tag{6}
\]

Equation (6) is **not** used to identify the exact correspondence from a
finite jet.  We use only the forward implication

\[
\boxed{
F_{\mathcal P}=F_{\mathcal Q}\text{ exactly}
\Longrightarrow
[W^{-2}]F_{\mathcal P}=[W^{-2}]F_{\mathcal Q}.
}
\tag{7}
\]

That implication is tautological and is unaffected by the finite-jet no-go.

---

## 3. Fixed prefix: one exact full correspondence has at most two closers

Fix the first \(k-1\) oriented physical edges.  Let

\[
S
=
\sum_{i<k}\varepsilon_i t_i\frac{r_i}{h_i}
\tag{8}
\]

be their fixed contribution.

Fix also the closing graph pair, hence the nonzero closing graph gap

\[
r_k=C_k-D_k\ne0,
\]

and the actual exact nonzero closing level

\[
t_k\ne0.
\]

Finally prescribe one exact composed correspondence \(\mathscr R_0\) on
the same retained infinity branch.  Let

\[
K_0
=
\frac{1}{9a^2}[W^{-2}]\mathscr R_0
\]

denote its normalized first all-unity coefficient.

If a physical closing edge produces \(\mathscr R_0\) exactly, then by
(7)

\[
S+
\varepsilon_k t_k\frac{r_k}{h_k}
=
K_0.
\tag{9}
\]

If \(K_0=S\), equation (9) is impossible because
\(t_kr_kh_k\ne0\).

Otherwise (9) fixes the closing ordinary defect uniquely:

\[
\boxed{
h_k
=
\frac{\varepsilon_k t_k r_k}{K_0-S}.
}
\tag{10}
\]

Hence the companion gap is fixed:

\[
j_k=r_k+h_k\ne0.
\tag{11}
\]

The exact closing level gives a fixed binary cubic-difference equation

\[
P(A_k)-P(B_k)
=
t_k+P(C_k)-P(D_k)
=:L_k.
\tag{12}
\]

Writing \(A_k=B_k+j_k\), (12) is a genuine quadratic equation in
\(B_k\), because \(P\) is cubic and \(j_k\ne0\).  Therefore

\[
\boxed{
\#\{\text{physical closing records producing the prescribed exact }
\mathscr R_0\}
\le2.
}
\tag{13}
\]

All endpoint-disjointness, first-prime, A02/B03-code, row-colour and branch
restrictions only delete candidates.

The same argument works for a prescribed exact correspondence
\(\mathscr R_0\) rather than the identity correspondence.  Exact equality
is stronger than equality of the coefficient used in (9), so (13) is a valid
upper bound without any converse finite-jet claim.

---

## 4. Consequence for the hard-level theta

The C08 hard level contains a conflict-free polynomial-arm common-boundary
theta whose arms have fixed length \(k\), common graph boundary, common
\((p,t_*,T,\eta)\) provenance and globally rainbow physical/arithmetic
labels.

Equations (2)--(4) show that the **full B03 augmented path code** is already
a bounded-charge Hilbert state for the exact B04 correspondence.

Equation (13) adds a second rigidity statement: after a physical prefix is
fixed, exact correspondence collisions cannot have polynomial multiplicity
in the final companion pair.

Therefore a power-size family of theta arms with the same exact composed B04
correspondence, if it exists at all, must be a genuinely distributed
identity phenomenon:

\[
\boxed{
\text{many distinct full turn codes and changes on at least two path edges.}
}
\tag{14}
\]

It cannot be explained by

- finite residue/path decoding multiplicity;
- physical exact lifting;
- one free closing companion root;
- one free closing ordinary defect.

---

## 5. What remains

This checkpoint does **not** claim that distinct full path codes always give
distinct exact correspondences.

The remaining exact successor is now narrower:

> classify two different full B03 augmented path codes on the same common
> boundary for which their exact composed B04 correspondences are identical.

A useful next split is by the first and last edge positions at which the two
decoded paths differ.  Common exact prefixes/suffixes may be cancelled by
composition, reducing an identity collision to a shorter exact subpath
collision.  On the globally edge-rainbow theta, the hard case is when the two
arms differ throughout the whole interior.

That distributed exact-identity collision, not any finite-jet or local
completion fibre, is the remaining all-unity return obstruction.

No global STATUS.md or HANDOFF.md edit is made.
