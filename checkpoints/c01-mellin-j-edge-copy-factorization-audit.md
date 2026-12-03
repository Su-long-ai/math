# C01 audit — Mellin-to-\(J\) edge-copy does not factor the vertex Gram operator

**Status: PROVED operator-ordering obstruction / correction to checkpoint 27's proposed successor.**  
The generic Mellin-to-\(J\) copy lemma itself remains valid.  What fails is
the proposed inference
\[
\mathcal G_{\gamma=0}^{\rm gen}
\stackrel{?}{=}
\mathcal I^\ast
\left(\bigoplus_J K_J\right)
\mathcal I.
\]

The reason is structural: the map \(\mathcal I\) in checkpoint 27 acts on
**edge labels**, while \(K_J\) acts on the original **record-vertex
Hilbert space**.  The compressed endpoint
\[
V=(V_0,V_1)
\]
is built from roots on both sides of one Gram comparison, hence is not a
label of either physical record separately.

Consequently the fixed-\(J\) Schur estimate and the bounded
\((V,\lambda)\leftrightarrow(V,J)\) copy degree do not, by themselves,
give a lossless direct sum in \(J\).

## 1. The three different spaces

Let
\[
\mathcal Q_t
\]
be the physical record set at one exact nonzero level \(t\).

The actual gamma-zero Gram operator acts on
\[
\boxed{\ell^2(\mathcal Q_t).}
\tag{1}
\]

One physical Gram atom is an ordered pair
\[
e=(q,q')\in\mathcal Q_t\times\mathcal Q_t
\]
satisfying the true shared-frequency relation.

Its alternate compressed endpoint
\[
V(e)
\]
uses roots from **both** \(q\) and \(q'\).  Likewise
\[
\lambda(e),\qquad J(e)
\]
are labels of the comparison edge \(e\).

Checkpoint 27's incidence map is therefore
\[
\boxed{
\mathcal I_{\rm edge}:
\ell^2\{(V,\lambda)\}
\longrightarrow
\ell^2\{(V,J)\}.
}
\tag{2}
\]

By the proved two-sided fibre bounds,
\[
\|\mathcal I_{\rm edge}\|
\le M^{o(1)}.
\tag{3}
\]

This is correct.

On the other hand, the fixed-\(J\) Schur kernel is
\[
K_J(q,q')
=
1_{\{J(q,q')=J\}}
\sqrt{\lambda_q\lambda_{q'}}
\]
and acts on
\[
\boxed{\ell^2(\mathcal Q_t).}
\tag{4}
\]

Thus (2) and (4) do not even have the same input/output Hilbert spaces.

## 2. Why adding an implicit edge lift is not free

To make the proposed factorization well-typed one would have to insert
endpoint-to-edge analysis/synthesis maps.  Schematically,
\[
\ell^2(\mathcal Q_t)
\overset{\mathcal B_L}{\longrightarrow}
\ell^2(\text{Gram edges})
\overset{\text{edge-label copy}}{\longrightarrow}
\ell^2(\text{edge labels})
\]
and a reverse map \(\mathcal B_R^\ast\) on the other side.

But
\[
\|\mathcal B_L\|^2
\]
is controlled by how many retained \(J\)- or Mellin-labelled Gram edges can
reuse one physical left record.  That is exactly the endpoint-replication
quantity that C01 has repeatedly audited as non-free.

A bounded degree after the **whole edge** has already been compressed to
\(V\) does not bound this vertex-to-edge degree.

## 3. Sharp abstract counterexample

The logical gap already appears in a finite model with every edge-label
copy degree equal to one.

Let
\[
X=\mathbf Z/N\mathbf Z
\]
be the physical vertex set and give every vertex weight \(1/N\).

For every shift
\[
J\in X
\]
define
\[
K_J(i,j)
=
\frac1N\,1_{\{j=i+J\}}.
\tag{5}
\]
Each \(K_J\) is a weighted permutation matrix, so
\[
\boxed{\|K_J\|=1/N.}
\tag{6}
\]

Now give each physical edge
\[
e=(i,i+J)
\]
its own private compressed label \(V_e\) and one private Mellin label.
Then the edge-label incidence
\[
(V_e,\lambda_e)\leftrightarrow(V_e,J)
\]
has row and column degree exactly one.  Hence
\[
\boxed{\|\mathcal I_{\rm edge}\|=1.}
\tag{7}
\]

Nevertheless the scalarized vertex operator is
\[
\sum_JK_J
=
\frac1N\,\mathbf 1\mathbf 1^\ast,
\]
so
\[
\boxed{
\left\|\sum_JK_J\right\|=1.
}
\tag{8}
\]

Thus the desired \(1/N\) scale is lost by a full factor \(N\), despite:

- every fixed-\(J\) block having norm \(1/N\);
- the edge-label copy norm being exactly \(1\);
- every physical edge carrying a unique \(J\);
- every \((V,\lambda)\leftrightarrow(V,J)\) incidence degree being one.

The missing factor is precisely the norm of duplicating one **vertex**
across its \(N\) incident edge labels.

This is the same phenomenon as the exact-carry and exact-shift
direct-sum audits, now written in the Mellin-to-\(J\) language.

## 4. What remains valid from checkpoint 27

The following results are unaffected:

1. fixed \((V,\lambda)\) has only \(M^{o(1)}\) live physical outer
   configurations;
2. fixed generic \((V,J)\) admits at most \(16\) true Mellin scalings;
3. therefore the **edge-label** replacement
   \[
   (V,\lambda)\rightsquigarrow(V,J)
   \]
   costs only \(M^{o(1)}\);
4. every fixed \(J\) positive weighted relation has Schur norm
   \[
   n^{-1+o(1)}.
   \]

What is withdrawn is only the implication that these four facts alone
produce a direct-sum factorization of the original vertex operator.

## 5. Correct sufficient replacement

A valid closure needs one additional **vertex-anchored** statement.

One possible form is a Bessel/analysis inequality
\[
\boxed{
\sum_J
\|\mathcal P_J f\|_2^2
\le
M^{o(1)}\|f\|_2^2,
}
\tag{9}
\]
where \(\mathcal P_J\) is formed before the physical record coefficient is
duplicated into all incident Gram edges.

Equivalently, define a genuine vertex-to-\(J\) incidence map
\[
\mathcal B:
q\longmapsto\{(q,J):q\text{ participates in a live }J\text{-edge}\}.
\]
One needs
\[
\boxed{\|\mathcal B\|=M^{o(1)}}
\tag{10}
\]
or a signed/row-normalized substitute of the same strength.

A mere bound on the number of \(J\)'s incident to the **compressed edge
label** \(V\) is not enough.

## 6. Why checkpoint 24 is complementary rather than redundant

The natural potential-line label from checkpoint 24 is genuinely attached
to one physical record:
\[
q\mapsto L(q).
\]
That decomposition is therefore vertex-anchored, unlike \(J(q,q')\) or
\(V(q,q')\).

Checkpoint 24 already sums the complete \(\Tau\)-coordinate inside each
pair of vertex lines with \(O(\sqrt p)\) norm.  It does not yet control
cross-line coherence, but it avoids the typing problem identified here.

This suggests two legitimate successors:

1. prove a vertex-anchored \(J\)-Bessel inequality using the true
   row-normalized coefficients; or
2. use vertex-attached potential-line / row labels first, and introduce
   \(J\) only after a bounded endpoint copy has been established.

## 7. Route decision

Do **not** claim generic gamma-zero closure from
\[
\|\mathcal I_{\rm edge}\|=M^{o(1)}
\quad\text{and}\quad
\sup_J\|K_J\|\le n^{-1+o(1)}
\]
alone.

The highest-value residual is again an endpoint replication statement, but
now in its exact form:

\[
\boxed{
\text{how many orthogonal/signed }J\text{-channels can reuse one physical
record before the }1/N_g\text{ normalization is spent?}
}
\]

No global STATUS or HANDOFF edit is made.
