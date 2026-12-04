# B09/A02 weighted principal graph — row-preserving KST without dyadic replacement

**Branch:** \`research/b09-a02-two-way-correspondence-gap-inverse-20261204\`  
**Status:** PROVED a weighted principal-population theorem for the generic B09 codegree branch. It preserves arbitrary original nonnegative transition weights exactly. The remaining inverse is the two-way dominant exact B09 correspondence, or a small weighted effective-support concentration.

The current main theorem gives, on one fixed nonzero ladder level \(D\), a simple graph
\[
G_{\rm prin}=(V,E)
\]
on distinct physical transitions, where
\[
e\sim f
\]
means the literal B09 ladder holonomy is principal. Outside the exact exceptional-correspondence branch, every two distinct vertices have
\[
|N(e)\cap N(f)|\le L,
\qquad
L\ll_P n.
\tag{1}
\]

The integrated main argument used (1) with unit vertex weights and obtained the usual
\[
|E|
\ll_P
N^{3/2}L^{1/2}+N.
\]

For the scalar source, however, the vertices carry the original reciprocal-row / physical coefficients. Replacing those weights by unit counts is not a legal final transfer.

This note proves the exact weighted version directly.

---

## 1. Abstract weighted codegree lemma

Let \(G=(V,E)\) be a finite simple undirected graph satisfying
\[
\boxed{
|N(u)\cap N(v)|\le L
\qquad (u\ne v).
}
\tag{2}
\]

Give every vertex an arbitrary nonnegative weight
\[
w_v\ge0.
\]
Put
\[
W=\sum_{v\in V}w_v,
\qquad
\beta=\max_{v\in V}w_v,
\tag{3}
\]
and define the unordered weighted edge mass
\[
\boxed{
\mathcal P
=
\sum_{\{u,v\}\in E}w_uw_v.
}
\tag{4}
\]

Then
\[
\boxed{
\frac{2\mathcal P}{W^2}
\le
\frac{\beta}{W}
+
\sqrt{\frac{L\beta}{W}}
}
\tag{5}
\]
whenever \(W>0\).

Equivalently,
\[
\boxed{
\mathcal P
\le
\frac12\beta W
+
\frac12\sqrt L\,\beta^{1/2}W^{3/2}.
}
\tag{6}
\]

No lower bound, dyadic comparability, or uniformity assumption on the weights is used.

---

## 2. Proof by weighted common-neighbour Cauchy

Normalize
\[
p_v=\frac{w_v}{W},
\qquad
\rho=\max_v p_v=\frac{\beta}{W}.
\tag{7}
\]
Thus
\[
\sum_vp_v=1.
\]

For every vertex define its weighted neighbourhood mass
\[
q_v=\sum_{u\in N(v)}p_u.
\tag{8}
\]

The ordered weighted edge probability is
\[
\boxed{
S
=
\sum_vp_vq_v
=
\frac{2\mathcal P}{W^2}.
}
\tag{9}
\]

Cauchy with the probability weights \(p_v\) gives
\[
S^2
\le
\sum_vp_vq_v^2.
\tag{10}
\]

Expand:
\[
\begin{aligned}
\sum_vp_vq_v^2
&=
\sum_vp_v
\sum_{u,z\in N(v)}p_up_z\\
&=
\sum_{u,z}p_up_z
\sum_{v\in N(u)\cap N(z)}p_v.
\end{aligned}
\tag{11}
\]

### Diagonal \(u=z\)

For \(u=z\),
\[
\sum_{v\in N(u)}p_v=q_u.
\]
Hence the diagonal contribution is
\[
\sum_up_u^2q_u
\le
\rho\sum_up_uq_u
=
\boxed{\rho S}.
\tag{12}
\]

### Off-diagonal \(u\ne z\)

By (2), the common-neighbour set has at most \(L\) vertices. Each has probability at most \(\rho\), so
\[
\sum_{v\in N(u)\cap N(z)}p_v
\le
L\rho.
\tag{13}
\]
Therefore the total off-diagonal contribution is at most
\[
L\rho
\sum_{u\ne z}p_up_z
\le
\boxed{L\rho}.
\tag{14}
\]

Combining (10), (12), and (14),
\[
\boxed{
S^2\le \rho S+L\rho.
}
\tag{15}
\]

Solving the quadratic inequality,
\[
S
\le
\frac{\rho+\sqrt{\rho^2+4L\rho}}2
\le
\rho+\sqrt{L\rho}.
\tag{16}
\]
Using (7) and (9) gives (5)--(6).

This proof is exact at the level of the original weights.

---

## 3. Effective-support form

Define the max-weight effective support
\[
\boxed{
R_\infty
=
\frac{W}{\beta}.
}
\tag{17}
\]

Then (5) is
\[
\boxed{
\frac{2\mathcal P}{W^2}
\le
R_\infty^{-1}
+
\sqrt{\frac{L}{R_\infty}}.
}
\tag{18}
\]

For equal weights, \(R_\infty=|V|\), and (18) recovers the Kővári--Sós--Turán exponent:
\[
\mathcal P
\ll
\beta^2
\left(
|V|+L^{1/2}|V|^{3/2}
\right).
\]

So (18) is the direct weighted extension of the integrated unweighted principal-graph theorem.

---

## 4. Literal B09 application with original row weights

Return to one fixed ladder cell and one fixed exact transition level \(D\ne0\).

After the already-paid subpower thinning to distinct local physical transitions, attach to each retained transition \(e\) its **actual positive scalar-source weight**
\[
w_e.
\]
The theorem does not care how \(w_e\) is represented. In particular \(w_e\) may contain, without alteration,

- the original \(1/N_g\) or products of original reciprocal row populations;
- exact-level normalization;
- exact lift/provenance multiplicities already paid elsewhere;
- deterministic A02/B03 selectors;
- norms of Hilbert-valued residual coefficients.

No crossed-row population is introduced.

On the generic main branch, the two-reference theorem gives
\[
L\ll_P nM^{o(1)}.
\tag{19}
\]
Therefore
\[
\boxed{
\frac{2\mathcal P_{\rm prin}}{W^2}
\ll
M^{o(1)}
\left(
R_\infty^{-1}
+
\sqrt{\frac{n}{R_\infty}}
\right).
}
\tag{20}
\]

This is the row-preserving form of the principal sparsity theorem.

---

## 5. Fixed-power deficit from weighted support, not vertex count

Suppose the original scalar weight on the selected cell has
\[
\boxed{
R_\infty
=
\frac{W}{\beta}
\ge
n^{1+\eta}
}
\tag{21}
\]
for some fixed \(\eta>0\).

Then (20) gives
\[
\boxed{
\frac{2\mathcal P_{\rm prin}}{W^2}
\ll
n^{-\eta/2+o(1)}.
}
\tag{22}
\]

Thus the generic B09-principal part has a genuine fixed-power deficit **at the original weighted level**, with no appeal to a uniform transition count.

This is stronger for the scalar integration than the statement
\[
|V|\ge n^{1+\eta},
\]
because a large number of extremely light transitions is irrelevant unless they carry the actual reciprocal-row mass.

---

## 6. The complementary concentration inverse is also exact

If (21) fails, then
\[
R_\infty<n^{1+\eta},
\]
meaning
\[
\boxed{
\beta
>
W\,n^{-1-\eta}.
}
\tag{23}
\]

So one actual physical transition already carries at least an \(n^{-1-\eta}\) fraction of the cell mass.

More generally, order the weights decreasingly. At most \(R_\infty/\tau\) vertices can each have weight at least \(\tau\beta\). Hence a failure of weighted spread is a genuine concentration statement in the original scalar measure, not a defect of the graph counting.

Therefore the generic weighted branch has the clean dichotomy
\[
\boxed{
\begin{array}{ll}
R_\infty\ge n^{1+\eta}
&
\Longrightarrow
\text{principal weighted mass has }n^{-\eta/2+o(1)}
\text{ deficit},\\[1mm]
R_\infty<n^{1+\eta}
&
\Longrightarrow
\text{original scalar mass is concentrated on a short heavy transition set}.
\end{array}
}
\tag{24}
\]

The second line is a new inverse target and should be compared against the existing fixed-transition / fixed-row fibre theorems before any positive squaring.

---

## 7. Compatibility with the exact exceptional correspondence

The main codegree theorem has one genuine escape: a pair of reference transitions may define a two-way dominant dimension-\(2\) exact B09 correspondence
\[
\Sigma
\subset
\{d(b)-d(a)=D\}.
\]

The weighted lemma does not erase that branch. Instead it sharpens the frontier:

\[
\boxed{
\text{large weighted principal mass}
\Longrightarrow
\begin{cases}
\text{small weighted effective support},\\
\text{or a rich two-way exact B09 correspondence}.
\end{cases}
}
\tag{25}
\]

Our gap-rigid checkpoint further says that any rich correspondence which is not already one-power thin must be broad in primitive ordinary-gap direction and cannot be supported on a one-sided fixed-gap fibre.

So the remaining inverse object is simultaneously

- two-way dominant in chord state;
- two-sided moving in ordinary gaps;
- broad in primitive gap direction;
- compatible with the exact fixed-\(D\) score translation;
- contained in two literal principal-holonomy divisors.

That is substantially narrower than the original moving-denominator problem.

---

## 8. Why this is the correct scalar-source interface

The main danger in the B09/A02 route was repeatedly replacing a physical weighted source by:

- an unweighted transition graph;
- a crossed-row population;
- or an \(\ell^2\) copy of each outer anchor.

Equation (20) does none of these.

The weight \(w_e\) enters once, at the actual physical transition. The codegree theorem is used only to control weighted common-neighbour mass. All row normalization remains in \(w_e\) through the final inequality.

Thus the generic principal-sparsity theorem can now be inserted before the centered one-character Hilbert/TT* step without a separate “restore the original row weights” argument.

What is still open is the next signed step itself: converting the weighted principal deficit into the required nonprincipal centered B09 energy while respecting the shared scalar/Mellin projection order, or paying the exact correspondence/concentration alternatives.

**Main scalar theorem remains OPEN.**
