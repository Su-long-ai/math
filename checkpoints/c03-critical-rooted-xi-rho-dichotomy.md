# C03 checkpoint 78 — critical rooted B04 fan contains a large commutator-rainbow or cofactor-rainbow subfan

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED rooted phase dichotomy on the critical-saturation fan. Scalar eighth remains OPEN at signed/global placement.

Checkpoint 75 transfers the C02 critical defect-rainbow record fan to a
native rooted B04 edge fan
\[
\mathcal E_*
\]
with:

- one fixed physical graph anchor;
- one fixed signed nonzero exact level \(t_*\);
- pairwise root privacy away from the anchor;
- original reciprocal-row weights retained;
- cardinality
  \[
  K:=|\mathcal E_*|
  \ge n^{1-\varepsilon-o(1)}.
  \]

C01 proves that at a fixed graph anchor and fixed nonzero exact level, the
rooted shape code
\[
(\rho,\xi)
\]
has \(M^{o(1)}\) physical fibre, where

- \(\rho=\alpha-\alpha^{-1}\) is the genuine cofactor/Jacobi phase;
- \(\xi\) is the projective all-unity commutator-shape coordinate satisfying
  \[
  \frac{\eta}{c}
  =
  -9a^2t_*\xi.
  \]

Therefore the fan has
\[
M^{-o(1)}K
\]
distinct \((\rho,\xi)\) pairs.

From this one obtains a clean dichotomy with a polynomial subfan of size
\[
\boxed{
K^{1/2}M^{-o(1)}
}
\tag{1}
\]
in either of two genuinely phase-sensitive modes.

### Mode A — \(\xi\)-rainbow / pairwise noncommuting

There is a subfan \(\mathcal F_\xi\) with
\[
|\mathcal F_\xi|
\ge K^{1/2}M^{-o(1)}
\]
on which all \(\xi\)-values are distinct.

For any two distinct edges \(e_i,e_j\in\mathcal F_\xi\), C01's exact
all-unity commutator coefficient satisfies
\[
\boxed{
[W^{-8}]\,[F_i,F_j]
=
3(c_i\eta_j-c_j\eta_i)
=
-27a^2t_*\,c_ic_j(\xi_j-\xi_i)
\ne0.
}
\tag{2}
\]

Hence every pair of distinct petals in \(\mathcal F_\xi\) has a genuinely
nontrivial exact all-unity commutator germ.

### Mode B — fixed-\(\xi\), \(\rho\)-rainbow

There is one value \(\xi_0\) and a subfan \(\mathcal F_\rho\) with
\[
|\mathcal F_\rho|
\ge K^{1/2}M^{-o(1)}
\]
such that
\[
\xi(e)=\xi_0
\quad(e\in\mathcal F_\rho)
\]
and the cofactor phases
\[
\rho(e)
\]
are pairwise distinct.

Thus the remaining rooted mass is genuinely spread in the physical
cofactor/Jacobi phase even after the first all-unity commutator direction has
collapsed.

In either case the critical rooted fan cannot be simultaneously concentrated
in both local return coordinates.

## 1. Rooted \((\rho,\xi)\) fibre

C01's fixed-anchor theorem gives
\[
\boxed{
\#\{e\in\mathcal E_*:
(\rho(e),\xi(e))=(\rho_0,\xi_0)\}
\le M^{o(1)}.
}
\tag{3}
\]

Hence if
\[
\mathcal C
=
\{(\rho(e),\xi(e)):e\in\mathcal E_*\},
\]
then
\[
\boxed{
|\mathcal C|
\ge
K M^{-o(1)}.
}
\tag{4}
\]

## 2. Split by the number of \(\xi\)-values

Let
\[
X
=
|\{\xi(e):e\in\mathcal E_*\}|.
\]

### Case 1: \(X\ge K^{1/2}\)

Choose one edge from each of
\[
\lfloor K^{1/2}\rfloor
\]
distinct \(\xi\)-classes.

This gives
\[
|\mathcal F_\xi|
\ge K^{1/2}
\]
with pairwise distinct \(\xi\)'s.

Equation (2) then proves pairwise noncommutativity.

### Case 2: \(X<K^{1/2}\)

Some \(\xi\)-class contains at least
\[
K/X>K^{1/2}
\]
physical edges.

Fix such a value \(\xi_0\).  Inside that fibre, one fixed
\[
(\rho,\xi_0)
\]
contains only \(M^{o(1)}\) edges by (3).

Choose one representative per \(\rho\)-value.  The resulting subfan obeys
\[
\boxed{
|\mathcal F_\rho|
\ge
K^{1/2}M^{-o(1)}
}
\tag{5}
\]
and is \(\rho\)-rainbow at fixed \(\xi\).

This proves the dichotomy.

## 3. Exact commutator identity on Mode A

For one unit edge germ write
\[
F(W)
=
W+cW^{-2}+\eta W^{-5}+O(W^{-8})
\]
in the C01 normalization.

For two edges,
\[
[W^{-8}]\,[F_i,F_j]
=
3(c_i\eta_j-c_j\eta_i).
\tag{6}
\]

At the common exact level \(t_*\),
\[
\frac{\eta_i}{c_i}
=
-9a^2t_*\xi_i.
\tag{7}
\]

Thus
\[
c_i\eta_j-c_j\eta_i
=
-9a^2t_*c_ic_j(\xi_j-\xi_i).
\]

The live B04 chart has
\[
c_i,c_j,t_*\ne0.
\]

Therefore
\[
\xi_i\ne\xi_j
\Longrightarrow
[W^{-8}]\,[F_i,F_j]\ne0.
\tag{8}
\]

This is an exact algebraic noncommutativity statement, not a support-size
heuristic.

## 4. Root privacy survives

Both subfans are obtained only by deletion from \(\mathcal E_*\).

Hence distinct retained edges still share only the common graph anchor and
are otherwise physically root-disjoint.

The exact level and original row-weight provenance also survive unchanged.

So neither phase dichotomy is produced by merging or projecting physical
records.

## 5. Weighted dyadic form

The C02 critical fan is extracted inside a dyadic weighted block.

After the standard dyadic refinement the individual record masses are
comparable up to \(M^{o(1)}\).  Selecting one representative from each
\(\xi\)- or \(\rho\)-class therefore loses at most the same
cardinality/subpower factor in total mass.

Thus the two subfans may be taken with polynomial weighted mass, not merely
large unweighted cardinality.

No claim of an orthogonal \(\xi\)- or \(\rho\)-projector is made.

## 6. What Mode A gives — and does not give

Mode A produces
\[
|\mathcal F_\xi|^2
\]
ordered petal pairs whose all-unity edge germs do not commute.

This is a genuine non-coboundary local obstruction.

However a commutator of two formal edge germs is not automatically an
existing scalar Fourier coordinate, nor is every algebraic commutator word
automatically a physical closed graph word in the original lower-bound
operator.

Therefore checkpoint 78 does **not** assign a new spectral gain to the
commutator coefficient.

Its safe uses are:

- a conflict colour in rooted theta/cycle extraction;
- an exact nonidentity certificate once a physical closed word containing
  the two petals is produced;
- a deterministic refinement inside an already-existing return/voltage
  block.

## 7. What Mode B gives — and does not give

Mode B has one fixed first commutator-shape value \(\xi_0\) but polynomially
many distinct genuine cofactor phases \(\rho\).

C01's sparse one-row operator theorem removes the arbitrary endpoint
coefficient obstruction for a single cofactor transform.

The remaining issue is still the legitimate scalar \(\gamma=0\) placement
audited in checkpoint 74.

Thus Mode B routes directly to the phase-rich zero-mode branch; it does not
create a free new character.

## 8. Critical-saturation frontier after the dichotomy

The repeated-root/rooted-fan output of critical saturation is now reduced to
\[
\boxed{
\begin{cases}
\text{large pairwise-noncommuting all-unity fan},\\
\text{large fixed-}\xi\text{ cofactor-rainbow fan}.
\end{cases}
}
\tag{9}
\]

The first is a nonlinear-return branch.
The second is the genuine one-character phase branch.

There is no third local multiplicity explanation.

## 9. Exact successor

### Mode A
Build a physical rooted two-petal or short-theta word in which the two
selected petals occur with the legal B04 orientation, then use (2) to certify
a nonidentity return.  The root-private fan makes additional-root conflicts
absent.

### Mode B
Retain the fixed graph anchor and fixed \(\xi_0\) while applying the genuine
cofactor phase before the scalar zero-mode collapse.  The next theorem must
be a zero-mode signed estimate or an inverse sending a large cofactor-rainbow
fan back to Mode A / \(J\)-rich return structure.

No further local \((\rho,\xi)\)-fibre theorem is needed.
