# C03 checkpoint 30 — full potential-point coincidence reduces to off-diagonal cofactor phase

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED weighted diagonal reduction inside the only remaining Möbius-axis cluster. Scalar eighth remains OPEN.

Checkpoint 29 pays both single-axis Mellin degeneracies and leaves only the complete source-potential coincidence
\[
P(q_0)=P(q_1),
\qquad
P(q):=(\Tau(q),k(q))
\]
(or equivalently the two natural potentials \(A,B\) both agree).

At this point the first centered-residue character is blind: two records over the same potential point have identical \(W_\square\)-edges to every target potential point.

C01 supplies exactly the required second vertex coordinate, the genuine cofactor phase
\[
\lambda_{\rm cof}=a-a^{-1}.
\]

Its physical fibre theorem says:

- generically,
  \[
  (D,P,\lambda_{\rm cof})
  \Longrightarrow O(1)
  \text{ residue records};
  \]
- there is one explicit exceptional potential point and at most two exceptional phase values;
- each exceptional phase cell has total positive mass only \(n^{-1+o(1)}\).

This checkpoint shows that the **same-cofactor-phase diagonal** inside a full potential cluster is already at the natural fourth-trace scale by positivity.

Therefore the only uncharged full-potential branch is
\[
\boxed{
P(q_0)=P(q_1),
\qquad
\lambda_{\rm cof}(q_0)\ne
\lambda_{\rm cof}(q_1).
}
\]

This is precisely a genuine second-phase off-diagonal problem, not a remaining physical multiplicity problem.

## 1. Generic potential/phase cell mass

Let
\[
0\le b_q\le\beta=n^{-2},
\qquad
\mu=\sum_q b_q\le1
\tag{1}
\]
be the physical positive majorants on one conditional scalar cell.

For a potential point \(P\) and cofactor phase \(\lambda\), define
\[
M_{P,\lambda}
=
\sum_{\substack{q:\\
P(q)=P\\
\lambda_{\rm cof}(q)=\lambda}}
b_q.
\tag{2}
\]

C01's potential-point/cofactor theorem gives, outside the explicit exceptional cell,
\[
\#\{q:(P(q),\lambda(q))=(P,\lambda)\}
\le
M^{o(1)}.
\]

Hence
\[
\boxed{
M_{P,\lambda}
\le
n^{-2+o(1)}
}
\tag{3}
\]
on every generic cell.

Therefore
\[
\boxed{
\sum_{\text{generic }(P,\lambda)}
M_{P,\lambda}^2
\le
n^{-2+o(1)}\mu.
}
\tag{4}
\]

## 2. The exceptional potential/phase cell is also fourth-trace safe

C01 identifies the only positive-dimensional residue resonance:
\[
k=0,
\qquad
\Tau=-\frac{8\kappa}{3},
\qquad
\lambda_{\rm cof}^2=12.
\]

There is one exceptional potential point and at most two exceptional phase values.

For each such phase cell C01 proves
\[
M_{P,\lambda}
\le
n^{-1+o(1)}.
\tag{5}
\]

Because the number of exceptional cells is \(O(1)\),
\[
\boxed{
\sum_{\text{exceptional }(P,\lambda)}
M_{P,\lambda}^2
\le
n^{-2+o(1)}.
}
\tag{6}
\]

Combining (4) and (6),
\[
\boxed{
\sum_{P,\lambda}
M_{P,\lambda}^2
\le
n^{-2+o(1)}(\mu+1).
}
\tag{7}
\]

Since \(\mu\le1\), this is simply
\[
\boxed{
\sum_{P,\lambda}
M_{P,\lambda}^2
\le
n^{-2+o(1)}.
}
\tag{8}
\]

## 3. Same-\(P\), same-\(\lambda\) fourth-trace branch

Consider character-surviving rectangles whose two source records satisfy
\[
P(q_0)=P(q_1),
\qquad
\lambda(q_0)=\lambda(q_1).
\tag{9}
\]

On this branch the first \(W_\square\)-character gives no target restriction, so use the full positive target mass
\[
\sum_{r,s}b_rb_s=\mu^2.
\tag{10}
\]

The positive four-record mass of (9) is bounded by
\[
\left(
\sum_{P,\lambda}M_{P,\lambda}^2
\right)\mu^2.
\]

Using (8),
\[
\boxed{
\mathcal T_{\rm same\;P,\;same\;\lambda}
\le
n^{-2+o(1)}\mu^2.
}
\tag{11}
\]

Thus the diagonal in the second coordinate is already at the natural fourth-trace scale without cancellation.

The same statement holds after reversing source and target.

## 4. Exact residual in the full potential cluster

After checkpoint 29 and equation (11), the only source-potential degeneracy left is
\[
\boxed{
P(q_0)=P(q_1),
\qquad
\lambda(q_0)\ne\lambda(q_1).
}
\tag{12}
\]

This branch cannot be paid by the centered-residue character alone because that character depends only on the potential-point edge
\[
W_\square(P(q),P(r)).
\]

But (12) is exactly where C01's true second B09/cofactor phase is nontrivial.

C01 has now proved two relevant transverse fibre theorems:

1. the two complete B09 coherent-ratio mechanisms have absolute joint physical fibre;
2. fixing one source chord, the opposite first-phase normalized ratio and the second B09 phase leaves at most six target chords, and symmetrically in reverse.

Therefore the remaining cluster is no longer an \(O(n)\) positive atom pile. It is an **off-diagonal second-phase operator** between distinct cofactor states over one potential point.

## 5. Original row normalization remains available

C01 also proves at one fixed potential point:

- fixed original row \(g\) has at most \(36\) physical records;
- fixed cofactor phase has at most \(16\) generic records;
- the row-to-phase incidence graph has bounded degree in both directions;
- on a dyadic row block,
  \[
  g\leftrightarrow\lambda
  \]
  with the \(N_g^{-1/2}\) normalization is a subpower Schur map.

Hence (12) may be studied directly in cofactor-phase coordinates without losing the genuine \(1/N_g\).

No positive row normalization has been discarded in the reduction above.

## 6. Full mixed-colour trace after checkpoints 28–30

The character-surviving trace is now partitioned into:

1. **nondegenerate Möbius branch**
   \[
   A(q_0)\ne A(q_1),\quad
   B(q_0)\ne B(q_1);
   \]
2. **single-potential-axis branches**, paid positively by checkpoint 29;
3. **full potential point, same cofactor phase**, paid positively by (11);
4. **full potential point, different cofactor phases**, the only remaining potential-axis branch.

Thus every positive degeneracy is removed.

The live problem is genuinely phase-off-diagonal.

## 7. Why a vertex phase alone is still not enough

Even on (12), multiplying an operator by a pure vertex character
\[
\chi(\lambda(q))
\overline{\chi(\lambda(r))}
\]
would be a diagonal gauge and would not change singular values.

The coordinate \(\lambda\) is useful because it gives bounded physical fibres and a legitimate row-to-phase Hilbert map.

The actual cancellation must still come from the nonseparable second B09 edge phase
\[
\mu(q,r)
\]
or an equivalent paired cofactor kernel.

This agrees exactly with C01's newest six-fibre theorem.

## 8. Successor

For the full-potential branch, the correct local operator is now:

- source and target potential point retained;
- original row normalization transferred to cofactor-phase coordinates;
- same-\(\lambda\) diagonal removed by (11);
- second B09 phase \(\mu\) retained on edges.

The sharp next target is a paired-phase \(TT^*\) estimate on
\[
\lambda_0\ne\lambda_1
\]
inside one potential-point cluster, using C01's rooted six-fibre theorem before any \(\mu\)-slice is collapsed.

In parallel, the nondegenerate Möbius branch remains a one-dimensional potential carrier for the same second phase.

## 9. Verdict

**PROVED:** full potential-point coincidence with equal cofactor phase is fourth-trace safe, including the unique exceptional potential/phase resonance.

**ONLY POTENTIAL-AXIS RESIDUAL:** same potential point with distinct cofactor phases.

**NATURE OF RESIDUAL:** paired B09 second-phase operator, not positive multiplicity.
