# C02 checkpoint — large fixed-level state L2 concentration forces a cross-plane root-private transversal

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED physical endpoint inverse across many broad true-state planes. Scalar eighth remains OPEN.

Let one exact nonzero level \(t\) and one original row dyadic
\[
N_g\asymp G
\]
be fixed.  For the actual alternate score-plane populations
\[
U_C=U_C(t;G),
\]
put
\[
A_G=\sum_CU_C,
\qquad
Q_G=\sum_CU_C^2.
\]

The preceding C02 checkpoints prove
\[
A_G\le n^{2+o(1)},
\qquad
\max_CU_C\le n^{1+o(1)},
\tag{1}
\]
and there is at most one residue plane \(C_*\) containing the unique
zero-sum exceptional exact pair-score.  For every other plane \(C\ne C_*\),
the fixed-\((C,t)\) record hypergraph is entirely on the clean binary
pair-score branch and contains a pairwise root-disjoint physical record
matching of size
\[
\boxed{
M_C\ge U_C/M^{o(1)}.
}
\tag{2}
\]

The exceptional plane itself is **not** claimed to have subpower carry-edge
multiplicity; it may contain up to \(n^{1+o(1)}\) records.  Under the
power-concentration hypothesis below its whole \(L^2\) contribution is
negligible and we delete that one plane before the transversal extraction.

This checkpoint combines those plane-wise matchings.

If
\[
\boxed{
Q_G\ge n^{2+\kappa-o(1)}
}
\tag{3}
\]
for some fixed \(\kappa>0\), then there exists a family
\[
\boxed{
q_1,\ldots,q_R
}
\]
of actual four-root records such that

- every \(q_i\) has the same exact level \(t\);
- every \(q_i\) lies in the same original row-denominator dyadic \(G\);
- their alternate score planes
  \[
  C(q_i)
  \]
  are pairwise distinct;
- the physical root sets
  \[
  V(q_i)
  \]
  are pairwise disjoint;
- and
  \[
  \boxed{
  R\ge n^{\kappa-o(1)}.
  }
  \tag{4}
  \]

Thus a fixed-power actual-state \(L^2\) concentration cannot be realized by
many broad planes which all recycle the same small endpoint set.

It necessarily contains a polynomial root-private transversal through
polynomially many simultaneous exact-\(t\) planes.

---

## 1. Broad planes carrying half the L2 mass

Set
\[
H=\frac{Q_G}{2A_G}.
\tag{5}
\]

By (1) and (3),
\[
\boxed{
H\ge n^{\kappa-o(1)}.
}
\tag{6}
\]

Let
\[
\mathcal C_{\rm broad}
=
\{C:U_C\ge H\}.
\]

The planes with \(U_C<H\) contribute at most
\[
H\sum_CU_C
\le Q_G/2
\]
to \(Q_G\).  Hence
\[
\sum_{C\in\mathcal C_{\rm broad}}U_C^2
\ge Q_G/2.
\tag{7}
\]

Let \(C_*\) be the (possible) residue plane of the unique exceptional exact
pair-score.  By the absolute cap \(U_{C_*}\le n^{1+o(1)}\),
\[
U_{C_*}^2\le n^{2+o(1)}
=o(Q_G)
\]
under \(Q_G\ge n^{2+\kappa-o(1)}\).  Delete \(C_*\) if it is present.
After this deletion the surviving broad planes still carry
\[
Q_G/2-o(Q_G)
\]
square mass, and every one of them is completely clean for the carry-edge
multiplicity theorem.

Using the pointwise cap
\[
U_C\le n^{1+o(1)},
\]
we obtain
\[
|\mathcal C_{\rm broad}|
\ge
\frac{Q_G/2}{n^{2+o(1)}}
\ge
\boxed{
n^{\kappa-o(1)}.
}
\tag{8}
\]

Every broad plane also satisfies
\[
U_C\ge H\ge n^{\kappa-o(1)}.
\tag{9}
\]

So the same exponent appears both in the number of broad planes and in the
population of each broad plane.

---

## 2. A large physical matching in every broad plane

Use
\`c02-broad-plane-carry-path-endpoint-inverse.md\`.

After the single exceptional residue plane \(C_*\) has been deleted in
Section 1, no remaining \((C,t)\)-plane contains the exceptional exact
pair-score value at all.  Hence every active carry edge in every retained
broad plane has subpower physical multiplicity, and the fixed
\((C,t)\) record hypergraph has physical root degree
\[
M^{o(1)}.
\]

Therefore it contains a matching
\[
\mathcal M_C
\]
of pairwise root-disjoint four-root records with
\[
|\mathcal M_C|
\ge
M^{-o(1)}U_C.
\]

For every
\[
C\in\mathcal C_{\rm broad},
\]
\[
\boxed{
|\mathcal M_C|
\ge n^{\kappa-o(1)}.
}
\tag{10}
\]

No claim that an exceptional carry edge itself is subpower is used.  Its
entire residue plane was removed before (10), at an \(o(Q_G)\) cost in the
power-concentrated regime.

---

## 3. Greedy transversal across distinct score planes

Enumerate broad planes
\[
C_1,\ldots,C_L,
\qquad
L=|\mathcal C_{\rm broad}|.
\]

Suppose we have already selected
\[
q_1\in\mathcal M_{C_{i_1}},
\ldots,
q_s\in\mathcal M_{C_{i_s}}
\]
with pairwise disjoint physical roots.

Their union uses exactly
\[
4s
\]
physical roots.

Now consider a new plane \(C\) and its matching \(\mathcal M_C\).

Because \(\mathcal M_C\) is internally root-disjoint, each already-used
physical root can belong to **at most one** record of \(\mathcal M_C\).

Therefore at most
\[
4s
\]
records of \(\mathcal M_C\) conflict with the previously selected roots.

As long as
\[
|\mathcal M_C|>4s,
\]
there is another record in this plane disjoint from every previously chosen
record.

Hence the greedy procedure succeeds for
\[
s<
\frac14
\min_{C\in\mathcal C_{\rm broad}}|\mathcal M_C|.
\]

Combining with (8) and (10),
\[
R
\ge
\min\left(
L,\,
\frac14\min_C|\mathcal M_C|
\right)
\ge
\boxed{
n^{\kappa-o(1)}.
}
\tag{11}
\]

This proves (4).

---

## 4. Weighted version

All records lie in one original row-denominator dyadic \(G\).

Thus their original conditional amplitudes differ only by an absolute
dyadic factor.

Selecting one record from each chosen plane therefore preserves the
polynomial exponent of any positive weighted count attached to the selected
records.

No change
\[
1/N_g\rightsquigarrow1/d_C
\]
is made.

The plane population is used only to prove existence of physically distinct
records.

---

## 5. Combine with the two-endpoint concentration inverse

For a fixed-level four-state failure
\[
\mathcal E_t(G,G')
\ge n^{-2+\sigma-o(1)},
\]
C02 proves
\[
Q_GQ_{G'}
\ge
n^{4+2\sigma/3-o(1)}
(GG')^{4/3}.
\]

Thus at least one endpoint satisfies
\[
Q_G
\ge
n^{2+\sigma/3-o(1)}
(GG')^{2/3}.
\tag{12}
\]

In particular, since \(GG'\ge1\), one endpoint has
\[
Q_G\ge n^{2+\sigma/3-o(1)}.
\]

Apply the theorem above with
\[
\kappa=\sigma/3.
\]

Every fixed-power scalar failure therefore forces
\[
\boxed{
n^{\sigma/3-o(1)}
}
\]
pairwise root-disjoint actual records on pairwise distinct alternate
score planes, all at the same genuine exact level.

This is a direct endpoint-set inverse, not merely an \(L^2\) plane statistic.

---

## 6. Relation to the carry-path split

Each selected plane still has its internal carry decomposition
\[
k\leftrightarrow k-K.
\]

Therefore the transversal theorem is compatible with both branches of
\`c02-broad-plane-carry-path-endpoint-inverse.md\`:

- if many selected planes are in the long-chain branch, we get many
  **root-private exact pair-score progressions** at the same step \(t\);
- if many are in the short-arc branch, we get many root-private records from
  distinct short carry components and distinct score planes.

The outer score-plane label \(C\) and the inner exact carry \(k\) remain
separate.

---

## 7. What this rules out

The nontypical-prime concentration cannot be explained by:

- a single broad plane;
- two broad planes;
- polynomially many broad planes supported on one small root core;
- reusing one endpoint-rich matching across many score planes.

A power-large state \(L^2\) concentration necessarily produces a polynomial
collection of genuinely disjoint physical four-root objects.

This is exactly the endpoint information that was missing from the
all-carry plane interpolation.

---

## 8. Successor

Use the transversal on the endpoint whose \(Q\)-mass is large.

The next cross-plane question is now finite and physical:

> for pairwise root-disjoint fixed-\(t\) records
> \[
> q_i
> \]
> in pairwise distinct score planes \(C_i\), quantify how many pairs
> \((q_i,q_j)\) can realize one fixed nonzero outer product-difference label
> \[
> (\tau,c).
> \]

A bounded or sublinear codegree for this **root-private transversal** would
give the missing strict saving in the nontypical fixed-level branch.

If such a codegree is false, the resulting growing counterexample is itself
the desired structural classification.

No global STATUS.md or HANDOFF.md edit is made.
