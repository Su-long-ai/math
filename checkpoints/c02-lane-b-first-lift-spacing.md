# C02 checkpoint 12 — Lane B has only subpower first-lift replication on the large-prime chart

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact first-lift spacing and subpower coarsening on the live C01 large-first-prime chart. Scalar eighth remains open.

Checkpoint 10 partitions the surviving canonical single-label interactions at
fixed nonzero \((p,t)\) into:

- Lane A: different canonical slopes \(a\);
- Lane B: same \(a\), different first lifts \(U\);
- Lane C: same \(a,U\), different second lifts \(V\).

This note closes the possibility that Lane B itself causes a power-sized
coarsening loss on the C01 large-prime chart.  At one fixed projected defect,
the admissible \(U\)-values are \(p\)-spaced in the underlying physical gap.
Since the physical gap interval has length \(O(M)\), there are only
\(O(1+M/p)\) of them.  In the live chart where
\[
M/p=M^{o(1)},
\]
the first-lift menu is subpower.

The remaining same-slope obstruction is therefore genuinely Lane C:
fixed \(a,U\) and variable \(V\).

## 1. Canonical equations

Work with one cleaned p-unit signed record
\[
r=(x,y,z,w)
\]
and write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
\[
t=jq-j'q'=pT\ne0.
\]

The canonical single full label is
\[
(a,U,V),
\qquad
1\le a\le p-1,
\]
with
\[
j-a j'=pU,
\qquad
q'-a q=pV.
\tag{1}
\]

The projected defect is
\[
h=j-j'.
\]
Therefore
\[
\boxed{
h=(a-1)j'+pU.
}
\tag{2}
\]

The off-diagonal-capable branch has
\[
a\ne1.
\tag{3}
\]

## 2. Exact divisibility between two first lifts at one projected vertex

Fix
\[
p,\quad a,\quad h.
\]
Suppose two physically realized canonical states at this same projected
vertex have first lifts \(U_1,U_2\), with corresponding second chord gaps
\(j'_1,j'_2\).

Subtract (2):
\[
(a-1)(j'_1-j'_2)+p(U_1-U_2)=0.
\tag{4}
\]

Because
\[
1\le a\le p-1,
\]
we have
\[
\gcd(a-1,p)=1.
\tag{5}
\]
Hence
\[
\boxed{
a-1\mid U_1-U_2.
}
\tag{6}
\]

Write
\[
U_1-U_2=(a-1)m.
\]
Then (4) gives the stronger exact spacing law
\[
\boxed{
j'_1-j'_2=-pm.
}
\tag{7}
\]

Thus distinct admissible first lifts at one fixed \((p,a,h)\) correspond to
actual chord gaps separated by nonzero multiples of the genuine first prime.

The same relation holds for the first chord gaps because
\[
j_i=j'_i+h:
\]
\[
\boxed{
j_1-j_2=-pm.
}
\tag{8}
\]

No score equation or divisor estimate is used.

## 3. Uniform first-lift menu bound

All physical roots lie in the fixed ambient interval of length \(O(M)\).
Therefore every actual chord gap lies in an interval of length \(O(M)\).

By (7), the distinct \(j'\)-values arising from distinct admissible
\(U\)-values form a \(p\)-spaced set.  Consequently
\[
\boxed{
\#\left\{
U:
\begin{array}{l}
\exists\,V\text{ and a physical record at}\\
(p,t,a,U,V,h)
\end{array}
\right\}
\ll_P 1+\frac Mp.
}
\tag{9}
\]

This is independent of the number of second-lift values \(V\).

Equivalently, for every fixed \((p,a,h)\), the canonical first-lift
replication degree is
\[
L_U(p,a,h)\ll 1+M/p.
\tag{10}
\]

## 4. The C01 large-first-prime chart makes the loss subpower

C01's live reverse-load direction theorem works on the critical
large-first-prime scale
\[
\boxed{
M/p=M^{o(1)}.
}
\tag{11}
\]

Substituting into (10),
\[
\boxed{
L_U(p,a,h)=M^{o(1)}.
}
\tag{12}
\]

Thus there is no polynomial copy/coarsening loss from the canonical first
lift \(U\) at one projected vertex on this chart.

This statement is normalization-safe: adding the original row amplitude
\(1/\sqrt{N_g}\) to each physical incidence does not alter (9)--(12).

## 5. Hilbert coarsening over U costs only subpower

Let
\[
b_{U,h}\ge0
\]
be arbitrary amplitudes after all finer labels (including \(V\), A02 codes,
rows, anchors, or phases) have been grouped inside the fixed
\((p,a,U,h)\) entry.

Define the \(U\)-coarsened amplitude
\[
B_h=\sum_U b_{U,h},
\tag{13}
\]
where the sum is only over physically active \(U\)'s.

By Cauchy and (10),
\[
|B_h|^2
\le
L_U(p,a,h)\sum_U|b_{U,h}|^2.
\tag{14}
\]

Hence on the large-prime chart
\[
\boxed{
\sum_h|B_h|^2
\le
M^{o(1)}
\sum_{h,U}|b_{U,h}|^2.
}
\tag{15}
\]

So the coarse/fine reconstruction norm in the \(U\)-direction is
subpower.  This is exactly the kind of multiplicity control required by
the C03 coarse/fine audit.

The result does **not** permit summing the \(V\)-coordinate for free:
\(b_{U,h}\) may already contain a large positive sum over many second lifts.

## 6. Consequence for the cross-label trichotomy

At one fixed slope \(a\), the polynomial replication obstruction cannot come
from having many different first lifts \(U\) incident to the same projected
vertex: (12) rules that out on the live chart.

Therefore the same-slope residual can be organized as follows:

1. retain \(U\) as an orthogonal/fine coordinate at only subpower cost;
2. equal full labels \((a,U,V)\) are already divisor-thin by checkpoint 10;
3. the only potentially polynomial coarsening left inside one fixed
   \((a,U)\) line is the menu of distinct \(V\)'s, i.e. Lane C.

Thus
\[
\boxed{
\text{same-slope power loss}
\Longrightarrow
\text{fixed-}(a,U)\text{ second-lift spread}.
}
\tag{16}
\]

Together with checkpoint 11, this isolates the live same-slope arithmetic
object to the physical subset of the split quadric
\[
uv-a\,rs=12Ap\,\Delta V,
\]
with \(U\) no longer an uncontrolled replication coordinate.

## 7. Scope and successor

The exact bound (9) is valid at every prime.  The subpower conclusion (12)
uses the same large-prime hypothesis \(M/p=M^{o(1)}\) already present in the
C01 live chart.  It should not be exported to a small-prime bank without
retaining the explicit factor \(1+M/p\).

The current C02 cross-label frontier is now:

- **Lane A, \(a\ne a'\):** cofactor-phase / high-direction signed analysis;
- **Lane B, same \(a\), \(U\ne U'\):** first-lift replication is subpower
  on the live chart, so it is not an independent power obstruction;
- **Lane C, same \(a,U\), \(V\ne V'\):** exact split-quadric structure from
  checkpoint 11; this is the remaining same-slope branch.

The highest-value successor is to use the genuine row/anchor/A02 structure
to cut Lane C, or to show that a high-\(Q\) family must instead be
slope-separated and therefore phase-rich before absolute values.

No scalar-eighth closure is claimed.
