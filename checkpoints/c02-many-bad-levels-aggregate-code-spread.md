# C02 checkpoint 06 — power excess forces many bad scalar levels and aggregate A02-code spread

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED aggregate inverse reduction; scalar eighth remains open.

Inputs:
- \`checkpoints/c02-effective-support-tail-reduction.md\`;
- \`checkpoints/c02-high-fiber-root-private-clique-reduction.md\`;
- \`checkpoints/c02-root-private-a02-opposite-level-bridge.md\`.

The previous inverse theorem extracted one bad scalar fibre from a fixed-power
violation.  The same bookkeeping gives much more: a power violation forces
**superlinearly many distinct exact scalar levels**, and each surviving level
contains a polynomial root-private/A02-code star.

This matters because the scalar level is an endpoint label, not an edge label.
Unlike the exact transition level \(t\), refining by the scalar level \(w\)
does not replicate one four-root endpoint across many slices.

## 1. Dyadic TAIL identity

For one exact scalar four-sum level \(w\), write
\[
F_w=\sum_s q_w(s),\qquad
D_w=\sum_s q_w(s)^2,\qquad
m_{\rm eff}(w)=\frac{F_w^2}{D_w}.
\]
For a dyadic \(K\), let
\[
\mathcal W_K
=
\{w:K\le m_{\rm eff}(w)<2K\},
\qquad
D(K)=\sum_{w\in\mathcal W_K}D_w.
\]
Then on \(\mathcal W_K\),
\[
\boxed{
K D_w\le F_w^2<2K D_w.
}
\tag{1}
\]

If
\[
E_8^{\rm proj,off}\ge n^{5+\delta}
\tag{2}
\]
for fixed \(\delta>0\), the effective-support checkpoint produces a dyadic
class satisfying
\[
\boxed{
K D(K)\ge n^{5+\delta-o(1)},
\qquad
K\ge n^{\sigma+\delta-o(1)},
\quad
\sigma=\frac1{23750}.
}
\tag{3}
\]

## 2. Uniform upper bound for one scalar four-sum fibre

For every exact scalar level \(w\),
\[
\boxed{
F_w\ll_{P,\varepsilon} M^\varepsilon n^2.
}
\tag{4}
\]

Indeed choose the first ordered pair \((x_1,x_2)\in A^2\) freely.  The
remaining ordered pair must satisfy one prescribed positive binary cubic
two-sum equation
\[
P(x_3)+P(x_4)
=
w-P(x_1)-P(x_2),
\]
which has \(O_{P,\varepsilon}(M^\varepsilon)\) physical solutions by the
uniform binary cubic two-sum theorem.  Summing over the \(n^2\) first pairs
gives (4).

At critical height \(M=n^{2+o(1)}\),
\[
F_w\le n^{2+o(1)}.
\tag{5}
\]

## 3. Discard all near-linear scalar fibres

Put
\[
B=n^{1+\delta/2}.
\tag{6}
\]
The earlier small-fibre inequality gives
\[
\sum_{\substack{w\in\mathcal W_K\\F_w\le B}}D_w
\le
\frac{Bn^4}{K}.
\]
Hence
\[
K
\sum_{\substack{w\in\mathcal W_K\\F_w\le B}}D_w
\le
n^{5+\delta/2},
\tag{7}
\]
which is negligible relative to (3).

Therefore for
\[
\mathcal H_K
=
\{w\in\mathcal W_K:F_w>B\}
\tag{8}
\]
we retain
\[
\boxed{
K\sum_{w\in\mathcal H_K}D_w
\ge
n^{5+\delta-o(1)}.
}
\tag{9}
\]

By (1),
\[
\boxed{
\sum_{w\in\mathcal H_K}F_w^2
\ge
n^{5+\delta-o(1)}.
}
\tag{10}
\]

## 4. Superlinearly many bad exact scalar levels

Use the pointwise bound (5):
\[
F_w^2\le n^{4+o(1)}.
\]
Equation (10) therefore forces
\[
\boxed{
|\mathcal H_K|
\ge
n^{1+\delta-o(1)}.
}
\tag{11}
\]

There is also a large total endpoint mass:
\[
\sum_{w\in\mathcal H_K}F_w
\ge
\frac{\sum_{w\in\mathcal H_K}F_w^2}
     {\max_wF_w}
\ge
\boxed{
n^{3+\delta-o(1)}.
}
\tag{12}
\]

Thus a power counterexample cannot be produced by a small collection of
exceptional scalar levels.  It needs a superlinear family of exact
four-sum levels whose total four-root mass is already \(n^{3+\delta-o(1)}\).

## 5. Every bad level contains a polynomial root-private clique

For every \(w\in\mathcal H_K\),
\[
F_w>n^{1+\delta/2}
\tag{13}
\]
and \(m_{\rm eff}(w)\ge K\).  Checkpoint 04 gives a root-private,
distinct-root-sum subfamily
\[
\mathcal Q_w
\]
of size
\[
|\mathcal Q_w|
\gg
\min\!\left(
\sqrt K,\,
\frac{F_w}{M^{o(1)}n}
\right).
\tag{14}
\]

Using (3) and (13),
\[
\boxed{
|\mathcal Q_w|
\ge
n^{\delta/2-o(1)}
\qquad
(w\in\mathcal H_K).
}
\tag{15}
\]

So there are at least
\[
n^{1+\delta-o(1)}
\]
different scalar levels, each carrying a root-private projected-fibre clique
of polynomial size.

No disjointness between different \(w\)-levels is claimed or needed.

## 6. Aggregate opposite-level and A02-code spread

For each \(w\in\mathcal H_K\), choose one base record
\[
q_w\in\mathcal Q_w.
\]
Apply the canonical interleaved pairing from checkpoint 05 to \(q_w\) and to
every other member of \(\mathcal Q_w\).

The resulting fixed-outer A02 star has:
- nonzero exact opposite signed levels \(+t,-t\);
- generic \(abc\ne0\);
- the exact A02 transition code
  \[
  (\beta,b,\Delta_\square R,W_\square)
  \]
  with absolute physical fibre at most \(8\);
- fixed-\(t\) target multiplicity \(M^{o(1)}\).

Hence for each \(w\),
\[
\#\{t\ne0:(w,t)\text{ occurs}\}
\ge
n^{\delta/2-o(1)}
\tag{16}
\]
and
\[
\#\{(w,\beta,b,\Delta_\square R,W_\square)\}
\ge
n^{\delta/2-o(1)}.
\tag{17}
\]

Because the scalar level \(w\) is different across the sets
\(\mathcal H_K\), these pairs/tuples are automatically distinct globally.
Using (11),
\[
\boxed{
\#\{(w,t):t\ne0\}
\ge
n^{1+3\delta/2-o(1)},
}
\tag{18}
\]
and
\[
\boxed{
\#\{(w,\beta,b,\Delta_\square R,W_\square)\}
\ge
n^{1+3\delta/2-o(1)}.
}
\tag{19}
\]

This is an aggregate statement, not merely one-star dispersion.

## 7. Why the scalar level is a safe direct-sum coordinate

The C01 exact-\(t\) audit warns that \(t\) is an **edge label**:
placing \(t\) in a Hilbert direct sum duplicates one endpoint coefficient
once for every incident \(t\)-slice.

The scalar four-sum \(w\) is different.  Every physical four-root endpoint
has exactly one value
\[
w=\sum_{i=1}^4P(x_i).
\]
Therefore refining the endpoint space by \(w\) is an orthogonal partition of
the endpoint set itself.  There is no analogue of the C01 \(t\)-replication
loss when summing distinct \(w\)-levels.

This distinction is important for any later C01/B09 transfer:
- keep \(w\) as an endpoint direct-sum coordinate for free;
- keep exact \(t\) inside each \(w\)-block until the fan-load issue is
  handled;
- do not use a free \(t\)-direct-sum shortcut.

## 8. Live successor

A fixed-power raw C02 counterexample now forces, simultaneously,

1. one dyadic effective-support scale
   \[
   K\ge n^{\sigma+\delta-o(1)};
   \]
2. at least
   \[
   n^{1+\delta-o(1)}
   \]
   distinct bad scalar endpoint levels \(w\);
3. total bad-endpoint mass
   \[
   n^{3+\delta-o(1)};
   \]
4. in every retained bad \(w\), a root-private clique of size
   \[
   n^{\delta/2-o(1)};
   \]
5. aggregate exact opposite-level/A02-code support at least
   \[
   n^{1+3\delta/2-o(1)}.
   \]

The next theorem should exploit this **many-\(w\)** structure rather than
another fixed-label fibre estimate.  The strongest existing interface is
C01's exact all-\(C\) prime-class block spectrum, with \(C=w\), together
with the row-difference square-function target.  Any transfer must retain the
original \(1/(N_gN_h)\), first-prime colours, exact lifts, and endpoint
disjointness.

No scalar-eighth closure is claimed.
