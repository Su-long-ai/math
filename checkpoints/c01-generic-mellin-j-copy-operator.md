# C01 checkpoint 27 — generic Mellin-to-\(J\) incidence copy has subpower \(\ell^2\) norm

**Status: PROVED operator-copy lemma. Scalar eighth remains OPEN.**  
Branch: research/c01-global-endpoint-sum  
Issue: #22

Checkpoint c01-generic-joint-mellin-j-fibre.md proves two complementary
generic fibres on the true shared-frequency Gram support:

1. for fixed compressed alternate inner endpoint \(V\) and true Mellin
   scaling \(\lambda\), the number of live outer physical configurations is
   \(M^{o(1)}\);
2. for fixed generic \(V\) and exact C02 potential difference \(J\), at
   most \(16\) true Mellin scalings occur, outside the explicit
   \(Q(V_0)=\pm Q(V_1)\) and double-zero resonances.

Unlike the exact-carry label \(K=t/p\), these two bounds are enough to make
the Mellin-to-\(J\) refinement a genuine bounded copy operator.

## 1. The physical incidence graph

Let \(\mathcal E_{\rm gen}\) be the generic physical Gram atoms after all
standard endpoint-disjoint, first-prime, and B09/A02 deletions, and after
removing the two exceptional lanes listed above.

Every atom \(e\in\mathcal E_{\rm gen}\) has:
- a compressed inner endpoint \(V(e)\);
- one true dual-hyperbola scaling \(\lambda(e)\in\mathbf F_p^\times\);
- one exact nonzero C02 potential difference \(J(e)\).

Define the two label sets
\[
\mathcal L=\{(V,\lambda)\},
\qquad
\mathcal R=\{(V,J)\}.
\]
Join
\[
(V,\lambda)\sim(V,J)
\]
whenever at least one physical atom has these labels.

Let \(D=M^{o(1)}\) be the fixed-\((V,\lambda)\) physical outer-fibre bound.

Then
\[
\boxed{
\deg_{\mathcal L}(V,\lambda)\le D.
}
\tag{1}
\]
Indeed each physical outer configuration determines one exact \(J\).

Checkpoint 26's Bézout theorem gives
\[
\boxed{
\deg_{\mathcal R}(V,J)\le16.
}
\tag{2}
\]

If parallel physical atoms produce the same label edge, retain them as
separate edge copies. Their multiplicity is at most \(D\) at fixed
\((V,\lambda)\), and at most \(16D\) at fixed \((V,J)\). Thus all
statements below are unchanged by a subpower factor.

## 2. Unweighted copy operator

Let \(A\) be the bipartite incidence matrix of the simple label graph:
\[
A_{(V,\lambda),(V,J)}
=
1_{\{(V,\lambda)\sim(V,J)\}}.
\]
Its maximum row sum is at most \(D\), and its maximum column sum is at most
\(16\). Schur's test gives
\[
\boxed{
\|A\|_{2\to2}\le4\sqrt D=M^{o(1)}.
}
\tag{3}
\]

Equivalently, the operation that replaces the true Mellin coordinate by the
exact \(J\)-coordinate, while keeping the compressed endpoint \(V\), costs
only \(M^{o(1)}\) in Hilbert norm.

This is qualitatively different from the exact-\(K\) copy audit, where one
endpoint can meet \(n^{1+o(1)}\) exact carries and the copy norm has a true
power loss.

## 3. Weighted physical-edge version

Let \(w_e\) be arbitrary complex physical amplitudes satisfying
\[
|w_e|\le1
\]
after any common scalar normalization has been factored out. Define the
weighted incidence matrix
\[
A^w_{\ell,r}
=
\sum_{\substack{e:\,L(e)=\ell\\R(e)=r}}w_e.
\]
By the physical multiplicity bounds,
\[
\sup_\ell\sum_r|A^w_{\ell,r}|
\le D,
\]
and
\[
\sup_r\sum_\ell|A^w_{\ell,r}|
\le16D.
\]
Therefore
\[
\boxed{
\|A^w\|_{2\to2}
\le4D
=
M^{o(1)}.
}
\tag{4}
\]

In particular any factor bounded by one may remain attached to a physical
atom:
- the original dyadic row factor after a common \(1/(GH)\) is extracted;
- B09 unit phases;
- A02 orientation signs;
- bounded role/color indicators.

No positivity is required for (4).

## 4. Incidence-copy formulation

Suppose a coefficient vector \(f(V,\lambda)\) has already been formed on
the true scaled-Gram side. Refining it through the physical support to the
\(J\)-side gives
\[
(\mathcal I f)(V,J)
=
\sum_{\lambda}
A^w_{(V,\lambda),(V,J)}f(V,\lambda).
\]
Then
\[
\boxed{
\|\mathcal I f\|_2
\le M^{o(1)}\|f\|_2.
}
\tag{5}
\]

The reverse copy obeys the same bound.

Thus broad support in true Mellin scalings no longer creates a polynomial
endpoint-duplication factor on the generic branch. One may move between
the \((V,\lambda)\) and \((V,J)\) square functions at subpower cost.

## 5. What this does **not** prove

Equation (5) is a label-copy theorem. It does not by itself identify the
full gamma-zero A01 Gram operator with the direct sum of C02 fixed-\(J\)
operators.

That last step requires an operator-level ledger showing that:
1. the same physical atom coefficient is used on both sides;
2. the original \(1/(N_gN_h)\) stays attached to the atom;
3. after \(J\) is retained, the C02 fixed-\(J\) bound is applicable before
   the \(J\)-coordinate is scalarized.

A uniform count for each fixed \(J\) is not automatically a uniform
operator norm for an arbitrary complex coefficient vector. This
checkpoint deliberately does not make that substitution silently.

## 6. A fixed-\(J\) weighted Schur bound that is available

Let \(\lambda_q\) be the genuine positive conditional atom of one physical
record:
\[
\lambda_q=\frac1{n^2N_{g(q)}}\le n^{-2}.
\]
For one exact nonzero level \(t\) define
\[
K_J(q,q')
=
1_{\{t(q)=t(q')=t,\ J(q,q')=J\}}
\sqrt{\lambda_q\lambda_{q'}}.
\]

For fixed \(q\), the quartic equation
\[
\Psi_t(h(q))-\Psi_t(h')=J
\]
has at most four possible defects \(h'\). On \(t\ne0\), every fixed
\((t,h')\) physical cell contains at most
\[
M^{o(1)}n
\]
records. Hence
\[
\sum_{q'}|K_J(q,q')|
\le
M^{o(1)}n^{-1}.
\]
The same bound holds for column sums. Therefore
\[
\boxed{
\|K_J\|_{2\to2}
\le
M^{o(1)}n^{-1}
}
\tag{6}
\]
uniformly in exact \(J\), with the diagonal treated separately when \(J=0\).

This is exactly the missing one-power scale at the level of one
\(J\)-block.

## 7. The remaining integration statement

Equations (5) and (6) show that all ingredients for a generic closure are
now at the correct operator scale:

- Mellin-to-\(J\) copy: \(M^{o(1)}\);
- one fixed-\(J\) physical relation: \(n^{-1+o(1)}\).

The still-unproved identity is the exact factorization of the gamma-zero
shared-frequency Gram through these two operators. Symbolically one wants
\[
\boxed{
\mathcal G_{\gamma=0}^{\rm gen}
=
\mathcal I^\ast
\left(\bigoplus_J K_J\right)
\mathcal I
}
\tag{7}
\]
up to the already-paid B09/A02 partial-unitary/color factors.

If (7) holds with no hidden endpoint replication, then
\[
\|\mathcal G_{\gamma=0}^{\rm gen}\|
\le
M^{o(1)}n^{-1},
\]
which is exactly the normalized missing power.

The next task is therefore an identity/normalization audit, not another
fibre count.

## 8. Exceptional successors

Even after (7) is verified, two explicit lanes from the generic joint-fibre
checkpoint require separate payment:
1. \(Q(V_0)=\pm Q(V_1)\), whose compressed endpoint support is
   \(O(n^3)\);
2. \(T(V_0)=T(V_1)=0\) with the single compatible \(J\bmod p\), where
   \(X=Y=0\) does not determine \(\lambda\).

These should be attacked directly with the true row weights before any
global closure is claimed.

No global STATUS.md or HANDOFF.md edit is made.
