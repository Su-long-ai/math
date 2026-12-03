# C03 checkpoint 68 — fixed \((J,\tau,\delta)\) has a sharp row-anchored weighted slice

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED row-difference-resolved joint-frequency fibre on one exact hard level. Scalar eighth remains OPEN at cross-slice signed aggregation.

Fix one genuine first prime \(p\), one exact nonzero scalar level \(t\), and one dyadic original-row block
\[
N_g\asymp G,\qquad N_h\asymp H,\qquad G\ge H.
\]

Fix additionally

- one nonzero C02 potential difference \(J_0\);
- one exact same-sign pair-score shift \(\tau_0\);
- one crossed original-row difference
  \[
  \delta_0=g-h\pmod p.
  \]

Then the number of live endpoint-disjoint physical covariance atoms in this
triple slice satisfies
\[
\boxed{
\#\mathcal E_{t;G,H}(J_0,\tau_0,\delta_0)
\ll
M^{o(1)}\,\frac{n^2H}{G}.
}
\tag{1}
\]

With the genuine row factor \(1/(N_gN_h)\), the total positive mass of one
triple slice is therefore
\[
\boxed{
\mathcal M_{t;G,H}(J_0,\tau_0,\delta_0)
\ll
M^{o(1)}\,\frac{n^2}{G^2}.
}
\tag{2}
\]

The same statement with \(G,H\) interchanged is
\[
\boxed{
\mathcal M
\ll
M^{o(1)}
\frac{n^2}{\max(G,H)^2}.
}
\tag{3}
\]

This combines two already-proved facts at their correct physical type:

1. C01 row-anchored joint-\((J,\tau)\) fibre:
   \[
   (g,h,t,J,\tau)\text{ fixed}
   \Longrightarrow
   M^{o(1)}\min(N_g,N_h)
   \text{ atoms};
   \]
2. fixing \(\delta=g-h\) makes \(h\) a deterministic function of \(g\).

No row Fourier argument and no absolute sum over all \(\delta\)'s is used.

## 1. One row pair

C01 checkpoint 26 proves, on the cleaned first-prime carrier,
\[
\#\{
(q_0,q_1):
g(q_0)=g,\,
g(q_1)=h,\,
D=t,\,
J=J_0,\,
\tau=\tau_0
\}
\le
M^{o(1)}\min(N_g,N_h).
\tag{4}
\]

On the present dyadic block and with \(G\ge H\),
\[
\boxed{
\#\{\text{atoms in one fixed }(g,h)\}
\le
M^{o(1)}H.
}
\tag{5}
\]

Endpoint-disjointness and every generic code restriction only thin this
fibre.

## 2. Fixing \(\delta\) removes one row summation

Now impose
\[
h=g-\delta_0.
\]

Thus each source row \(g\) has at most one compatible target row \(h\).

The number of active source rows at scale \(G\) is at most
\[
\boxed{
\#\{g:N_g\asymp G\}
\ll
\frac{n^2}{G},
}
\tag{6}
\]
because
\[
\sum_gN_g=n^2.
\]

Summing (5) over these possible \(g\)'s gives
\[
\#\mathcal E_{t;G,H}(J_0,\tau_0,\delta_0)
\ll
M^{o(1)}
\frac{n^2}{G}\,H.
\]

This is (1).

## 3. Insert the original reciprocal-row weight

Every atom in the dyadic block carries
\[
\frac1{N_gN_h}
\asymp
\frac1{GH}.
\]

Hence
\[
\begin{aligned}
\mathcal M_{t;G,H}(J_0,\tau_0,\delta_0)
&\ll
\frac1{GH}
M^{o(1)}
\frac{n^2H}{G}\\
&=
\boxed{
M^{o(1)}\frac{n^2}{G^2}.
}
\end{aligned}
\tag{7}
\]

By exchanging source and target before choosing the larger dyadic row,
\[
\mathcal M
\ll
M^{o(1)}
\frac{n^2}{\max(G,H)^2}.
\]

The smaller row scale disappears from the final mass bound.

## 4. Comparison with fixed \((\delta,\tau)\) alone

C02 checkpoint 21 gives at fixed
\[
(\delta,\tau)
\]
the physical weighted estimate
\[
\mathcal M_{p;G,H}(\delta,\tau)
\ll
M^{o(1)}
\frac{n^4}{G^2H}
\qquad(G\ge H).
\tag{8}
\]

Adding the genuine nonzero \(J\)-constraint improves this to
\[
\boxed{
\mathcal M_{p,t;G,H}(J,\tau,\delta)
\ll
M^{o(1)}
\frac{n^2}{G^2}.
}
\tag{9}
\]

The ratio between (8) and (9) is
\[
\frac{n^2}{H},
\]
which is a polynomial gain throughout the live small-row box.

This is a real geometric saving, not a normalization artifact.

## 5. Comparison with fixed \((J,\tau)\) alone

C02 Pach--Sharir controls the global physical joint slice without rows by
\[
\mathcal E(J,\tau)
\ll
M^{o(1)}n^{8/3}.
\]

Checkpoint 68 is transverse rather than uniformly stronger:
it becomes sharp after the actual original row difference is retained.

In particular the two inputs now give two legitimate upper bounds for one
fixed \((J,\tau,\delta)\) slice:
\[
\boxed{
\mathcal M
\ll
M^{o(1)}
\min\left(
\frac{n^{8/3}}{GH},
\frac{n^2}{G^2}
\right)
}
\tag{10}
\]
before the global prime-average factors, with \(G\ge H\).

Which branch is stronger depends on the row aspect ratio.

## 6. Consequence for a hard exact level

Let the live dyadic hard block have total row-normalized mass
\[
D_{G,H}(t)=D.
\]

If a subset of this mass is supported on only \(R\) exact triple cells
\[
(J,\tau,\delta),
\]
positivity and (2) give
\[
D_{\rm subset}
\ll
R\,M^{o(1)}\frac{n^2}{G^2}.
\tag{11}
\]

Therefore any portion of mass \(D_*\) requires
\[
\boxed{
R
\gg
M^{-o(1)}
D_*\frac{G^2}{n^2}.
}
\tag{12}
\]

At the hard scale
\[
D_*\asymp D\ge n^{2+2\epsilon-o(1)},
\]
this forces
\[
\boxed{
R
\ge
n^{2\epsilon-o(1)}G^2.
}
\tag{13}
\]

This is only a capacity consequence; it is not yet a signed orthogonality
theorem.

## 7. Exact role in the phase-rich frontier

Checkpoint 67 shows that \(\delta\) is a lossless refinement of the generic
small-row exact code.

Checkpoint 68 adds that once \((J,\tau,\delta)\) are all retained, the
physical row aggregation itself is already thin.

Thus the phase-rich remaining obstruction cannot be attributed to a large
pointwise triple slice.

The only possible obstruction is coherent summation across many distinct
triple cells.

A natural next analytic object is therefore the row-difference square
function with the exact \((J,\tau)\) coordinates still present:
\[
\boxed{
\sum_{\eta}
\left\|
\sum_{\delta,J,\tau}
e_p(\eta\delta)\,
\mathcal T_{\delta,J,\tau}F_{\delta,J,\tau}
\right\|^2.
}
\tag{14}
\]

Any successful saving must exploit cancellation or orthogonality between
different triple cells; another fixed-cell fibre theorem cannot close the
branch.

## 8. Scope

This checkpoint fixes the exact hard level \(t\).

It therefore does not solve the all-\(t\) aggregation problem by itself.

It also does not claim that \(\delta\) is a free scalar Fourier frequency in
the original collision. The \(\delta\)-transform in (14) is a candidate
operator organization, not an already-present physical projector.

No scalar-eighth closure is claimed.

## 9. Verdict

**PROVED:** fixed \((t,J,\tau,\delta)\) has raw physical count
\[
M^{o(1)}n^2H/G
\]
for \(G\ge H\).

**PROVED:** its true row-normalized mass is
\[
M^{o(1)}n^2/G^2.
\]

**NEXT:** signed cross-cell aggregation; pointwise triple-cell multiplicity
is no longer a plausible source of the missing power.
