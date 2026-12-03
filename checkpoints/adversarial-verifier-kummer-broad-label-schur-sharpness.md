# Adversarial verifier — fixed-label Schur bounds plus broad raw-label support do not imply the Cayley-Kummer square-root norm

**Audited frontier:** role-separated Cayley triangle operator and local raw-moment labels on
\`research/c4-l2-positive-closure-20261204\`, head \`372d123ced825cb336367af6cc6fc3d8eeee190c\`.

**Status:** exact abstract sharpness model.  The newly proved facts

- one fixed local \((H,K)\) transition label has \(M^{o(1)}\) row and column degree;
- one fixed label has at most \(M^{o(1)}n^3\) global transition triples;
- exact score transport has \(M^{o(1)}\) fixed-score fibres;
- a counterexample must use more than \(n\) labels

are jointly insufficient to prove
\[
\|K_\chi\|_{2\to2}\ll M^{o(1)}n.
\]

The missing input must couple the **Kummer phase** to different raw labels, or otherwise prove almost-orthogonality between the label-resolved sparse operators.

This is an operator sharpness model, not a cubic counterexample.

---

## 1. State-size normalization

Let
\[
N=n^2.
\]

Take two role-separated state spaces
\[
E=F=\{1,\dots,N\},
\]
and a companion score space
\[
G=\{-(N-1),\dots,N-1\}.
\]

Assign exact integer scores
\[
d_e=e,\qquad d_f=f,\qquad d_g=g.
\]

For every ordered pair \((e,f)\) there is exactly one companion
\[
g=f-e
\]
satisfying the exact score transport
\[
\boxed{d_g=d_f-d_e.}
\tag{1}
\]

Thus:

- every exact score row has fibre \(1\);
- every matrix entry has exactly one companion;
- the full transition graph is the complete \(N\times N\) bipartite graph.

This retains the same exact-score *typing* as the physical Kummer kernel.

---

## 2. Resolve the complete graph into sparse labels

For each integer shift
\[
\lambda\in\{-(N-1),\dots,N-1\},
\]
let
\[
K_\lambda(e,f)
=
1_{\{f-e=\lambda\}}.
\tag{2}
\]

Each \(K_\lambda\) is a partial permutation matrix.

Therefore
\[
\boxed{
\|K_\lambda\|_{2\to2}\le1,
}
\tag{3}
\]
and every row and every column has degree at most \(1\).

The number of transition triples carrying one fixed label is
\[
\le N=n^2,
\tag{4}
\]
which is stronger than the physical VMVT allowance
\[
M^{o(1)}n^3.
\]

If desired, encode the one-dimensional shift into a formally two-dimensional raw label by
\[
(H,K)=(\lambda,0).
\]
Nothing in the abstract fixed-label Schur conclusion distinguishes this from a broad subset of the actual two-dimensional label plane.

---

## 3. The broad-label sum is maximally coherent

Summing all labels,
\[
K
=
\sum_{\lambda=-(N-1)}^{N-1}K_\lambda.
\]

Every ordered pair \((e,f)\) belongs to exactly one shift, hence
\[
\boxed{
K=\mathbf 1_E\mathbf 1_F^\top,
}
\tag{5}
\]
the all-ones matrix.

Therefore
\[
\boxed{
\|K\|_{2\to2}=N=n^2.
}
\tag{6}
\]

The desired Cayley-Kummer scale would be only
\[
n=\sqrt N.
\]

So the gap can be a full factor \(n\), even though every fixed label is a perfect Schur object and no matrix entry is repeated across labels.

---

## 4. The failure is not caused by overlapping label supports

The supports of the \(K_\lambda\)'s are pairwise disjoint **entrywise**:
\[
\operatorname{supp}K_\lambda
\cap
\operatorname{supp}K_\mu
=
\varnothing
\qquad(\lambda\ne\mu).
\tag{7}
\]

Thus entrywise disjointness does not imply operator orthogonality.

The reason is that all partial permutation graphs have the same positive singular direction:
the constant vector.

Equivalently,
\[
\sum_\lambda K_\lambda
\]
is coherent at the vector level even though the edge sets never overlap.

This rules out any argument of the form

> broad raw-label support + disjoint sparse transition supports
> \(\Rightarrow\) square-root operator norm.

---

## 5. A raw-label square function is also insufficient without phase transversality

For the constant unit vectors
\[
u=v=N^{-1/2}\mathbf1,
\]
one has
\[
\langle K_\lambda u,v\rangle
=
{N-|\lambda|\over N}.
\]

Hence
\[
\sum_\lambda
|\langle K_\lambda u,v\rangle|
\asymp N,
\tag{8}
\]
while
\[
\left(
\sum_\lambda
|\langle K_\lambda u,v\rangle|^2
\right)^{1/2}
\asymp N^{1/2}.
\tag{9}
\]

A plain Cauchy over the \(L\asymp N\) labels returns the lost factor
\[
\sqrt L\asymp n.
\]

So even a good label square function does not close unless the **physical phase**
forces cancellation in the signed sum or drastically lowers the effective label support seen by every singular vector.

---

## 6. What the physical theorem must use

The abstract model deliberately omits the special Cayley-Kummer factor
\[
\chi\!\left(
\frac{Z_g-Z_f}{Z_g-Z_e}
\right).
\tag{10}
\]

Therefore it identifies exactly what remains to be proved.

A valid square-root theorem must exploit at least one of:

1. **cross-label phase transversality:** for \((H,K)\ne(H',K')\), the corresponding Kummer sparse operators have small cross-correlation;
2. **TT\(^*\) cancellation:** for \(e\ne e'\), the exact-score relation
   \[
   d_g-d_{g'}=d_{e'}-d_e
   \]
   leaves a nonconstant Kummer character in the surviving \(g,g'\)-sum;
3. **low Cayley-support inverse:** if the Kummer phase fails to vary, many chord states share a tangent/Cayley label and fall into an already-paid tangent-collision or another low-dimensional carrier;
4. **a genuinely nonseparable two-dimensional transform** in \((H,K)\) which is already present in the physical Kummer phase, not an auxiliary Fourier average inserted after taking absolute values.

Another count of the number of raw labels, another fixed-label divisor theorem, or another triangle inequality cannot prove the target.

---

## 7. Exact TT\(^*\) fault line

For the physical role-separated kernel
\[
K_\chi(e,f)
=
\sum_{g:\,d_g=d_f-d_e}
\chi\!\left(
\frac{Z_g-Z_f}{Z_g-Z_e}
\right),
\]
the off-diagonal TT\(^*\) term between \(e,e'\) can only involve
\[
\boxed{
d_g-d_{g'}=d_{e'}-d_e.
}
\tag{11}
\]

The diagonal \(e=e'\) is already naturally at the desired scale:
fixed-score divisor thinness gives only \(M^{o(1)}\) companions to each \(g\), and hence an \(M^{o(1)}n^2\) TT\(^*\) diagonal, corresponding to
\[
\|K_\chi\|\sim n.
\]

So the P0 can be stated sharply:

> prove that the off-diagonal exact-score-difference correlation in (11),
> with the genuine Kummer cross-ratio character retained, cannot create an
> eigenvalue larger than the diagonal scale.

This is the first place where the physical phase is indispensable.

---

## 8. Verifier verdict

**SURVIVES**

- role separation;
- fixed-label \(M^{o(1)}\) Schur norm;
- fixed-label \(M^{o(1)}n^3\) VMVT count;
- deletion of any \(O(n)\)-sized label menu.

**FALSE SHORTCUT**

\[
\boxed{
\text{many sparse fixed-label operators}
+
\text{broad/disjoint label support}
\Longrightarrow
\|K_\chi\|\ll n.
}
\]

The shift decomposition (2)--(6) violates that implication by a factor \(n\).

**LIVE C4 P0**

Use the actual Kummer phase to prove cross-label / TT\(^*\) cancellation, or derive a paid low-Cayley-support inverse from failure of that cancellation.

No cubic counterexample to the physical norm is claimed.
