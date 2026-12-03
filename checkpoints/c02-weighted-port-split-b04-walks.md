# C02 checkpoint 23 — constant-loss weighted port split converts the C04 Cartesian wedge mass into multi-level B04 walks

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted Cartesian-to-B04 walk bridge. Root-private conflict removal remains open. Scalar eighth remains open.

Checkpoint 22 constructs a root-private length-two B04 path from an
outer-disjoint Cartesian wedge.  Outer overlap need not be removed before
building the B04 coordinate.

A better weighted construction uses two fixed **ports** on every center
record and randomly splits its Cartesian neighbors between them.  A
constant fraction of C04's cross-code wedge mass then becomes genuine
length-two physical B04 walks with:
- one common graph root;
- two nonzero crossed levels;
- two nonzero B04 defects;
- the original exact product row weight unchanged.

If the two selected crossed records share an additional physical root, mark
that walk as a conflict.  The B04 multi-level voltage still exists; root
privacy is needed only for the later B03/counting stage.

## 1. Two ports on one center record

Write a center record
\[
r=(x_1,x_2;\,y_1,y_2)
\]
with two positive and two negative roots.

After a fixed finite role choice, take
\[
x=x_1
\]
as the common graph root and define two ports
\[
\boxed{
\pi_1=(x,y_1),
\qquad
\pi_2=(x,y_2).
}
\tag{1}
\]

The center roots are distinct, so the ports share exactly the intended root
\(x\).

For every Cartesian neighbor record \(s\) of \(r\), checkpoint 22's
two-by-two chord lemma applies **separately to each port**:
for each
\[
i\in\{1,2\}
\]
there is an outer positive-negative chord
\[
d_i(r,s)=(u_i,v_i)
\]
such that the crossed B04 record
\[
\boxed{
e_i(r,s)=(D,C,A,B)=(x,u_i,v_i,y_i)
}
\tag{2}
\]
has
\[
t_i(r,s)\ne0,
\qquad
h_i(r,s)\ne0,
\tag{3}
\]
and also nonzero graph and companion gaps.

Choose the lexicographically first admissible outer chord.  Hence
\[
e_i(r,s)
\]
is deterministic once \(r,s,i\) are fixed.

## 2. Preserve the original Cartesian edge weight

If
\[
r\in g,\qquad s\in h
\]
in the original A01 row decomposition, the Cartesian atom carries the
factor
\[
\frac1{N_gN_h}.
\]
The port map does not replace it by any crossed-row population.

For a wedge
\[
s-r-u,
\qquad
r\in g,\ s\in h,\ u\in k,
\]
the exact original product weight is
\[
\boxed{
w(r;s,u)
=
\frac1{N_g^2N_hN_k}.
}
\tag{4}
\]

All original records, row colors, C02 codes, unused roots, and first-prime
provenance remain as an external Hilbert decoration of the crossed B04
walk.

## 3. Split the neighbors into two ports

For each center record \(r\), independently assign every Cartesian neighbor
\(s\) a fair port
\[
\chi_r(s)\in\{1,2\}.
\]

Consider only **cross-code** ordered wedges
\[
(s,r,u)
\]
from C04 checkpoint 12:
\[
\lambda(r,s)\ne\lambda(r,u).
\]
In particular
\[
s\ne u.
\]

For one such ordered pair of distinct neighbors,
\[
\Pr\bigl[\chi_r(s)\ne\chi_r(u)\bigr]
=
\frac12.
\tag{5}
\]

Therefore, if
\[
\mathcal P_{\rm cross}
=
\sum_{r}
\sum_{\substack{s,u\in N(r)\\
\lambda(r,s)\ne\lambda(r,u)}}
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
\tag{6}
\]
is C04's weighted cross-code wedge mass, the expected mass retained by the
two-port split is exactly
\[
\frac12\mathcal P_{\rm cross}.
\]

Hence there exists a deterministic port assignment satisfying
\[
\boxed{
\mathcal P_{\rm port}
\ge
\frac12\mathcal P_{\rm cross}.
}
\tag{7}
\]

This is a constant-loss weighted statement; no row size is discarded.

## 4. Every retained wedge is a physical length-two B04 walk

Orient a retained wedge so
\[
\chi_r(s)=1,\qquad
\chi_r(u)=2.
\]
Use the two crossed records
\[
e_1(r,s)=(x,u_1,v_1,y_1),
\]
\[
e_2(r,u)=(x,u_2,v_2,y_2).
\]

Their native graph edges are
\[
x\longleftrightarrow u_1,
\qquad
x\longleftrightarrow u_2.
\]
Thus, reversing the first edge, they form the physical graph walk
\[
\boxed{
u_1\longrightarrow x\longrightarrow u_2.
}
\tag{8}
\]

Both edges lie on B04's generic all-unity chart by (3).

The two exact crossed levels
\[
t_1=t_1(r,s),
\qquad
t_2=t_2(r,u)
\]
may differ and need not be divisible by the original first prime.  This is
allowed by checkpoint 21.

## 5. Exact multi-level voltage attached to every retained wedge

For the orientation (8), define
\[
\boxed{
\mathfrak v(r;s,u)
=
-
t_1(r,s)\frac{r_1(r,s)}{h_1(r,s)}
+
t_2(r,u)\frac{r_2(r,u)}{h_2(r,u)}.
}
\tag{9}
\]

Checkpoint 21 gives the composed all-unity expansion
\[
\boxed{
W_{\rm out}
=
W_{\rm in}
+
\frac{9a_P^2\,\mathfrak v(r;s,u)}{W_{\rm in}^2}
+
O(W_{\rm in}^{-3}),
}
\tag{10}
\]
where \(a_P\) is the leading coefficient of the fixed cubic \(P\).

Thus every retained weighted Cartesian wedge now has a genuine
non-coboundary B04 path coordinate.

The C02 code
\[
\lambda=(J,\Delta\Sigma,\Delta\Tau)
\]
remains an external exact decoration.  It is not confused with the B04
voltage.

## 6. Extra root intersections become a conflict label, not a failed map

The two crossed records always share the intended graph root \(x\).
They may also share one or more selected roots if the outer records
\(s,u\) overlap.

Define
\[
\mathrm{conf}(r;s,u)=1
\]
when
\[
V(e_1(r,s))\cap V(e_2(r,u))
\ne
\{x\}.
\tag{11}
\]

- If
  \[
  \mathrm{conf}=0,
  \]
  checkpoint 22 gives a genuine root-private B04 path.
- If
  \[
  \mathrm{conf}=1,
  \]
  the physical walk and exact voltage (9) are still valid; only the later
  root-private B03/hypersurface machinery cannot yet be invoked.

Therefore the support bridge no longer fails on outer overlap.  The
remaining task is a weighted **conflict-removal** theorem.

## 7. Quantitative consequence of C04 checkpoint 12

C04 proves, in a supercritical fixed-\((p,t)\) cell,
\[
\mathcal P_{\rm cross}
\ge
n^{2+2\eta-o(1)}.
\]
Equation (7) yields
\[
\boxed{
\mathcal P_{\rm port}
\ge
\frac12n^{2+2\eta-o(1)}.
}
\tag{12}
\]

Hence a fixed-power residual produces, with the original reciprocal row
weights intact, polynomial mass of length-two physical multi-level B04
walks carrying:
- exact crossed levels \((t_1,t_2)\);
- exact B04 voltage \(\mathfrak v\);
- distinct C02 outer codes;
- the original center/outer record decoration.

This is the desired Cartesian-to-physical multi-edge bridge at the walk
level.

## 8. Correct remaining dichotomy

Split
\[
\mathcal P_{\rm port}
=
\mathcal P_{\rm private}
+
\mathcal P_{\rm conflict}.
\]

Then either
\[
\boxed{
\mathcal P_{\rm private}
\ge
\frac14\mathcal P_{\rm cross},
}
\tag{13}
\]
which supplies polynomial weighted mass of root-private multi-level B04
paths, or
\[
\boxed{
\mathcal P_{\rm conflict}
\ge
\frac14\mathcal P_{\rm cross},
}
\tag{14}
\]
which is an explicit repeated-selected-root concentration after the
cross-record role map.

This is sharper than checkpoint 22's outer-record-overlap dichotomy:
outer records may overlap while the selected crossed path remains
root-private.

## 9. Successor

For the private branch:
- compare common-boundary path families by the exact voltage (9);
- use checkpoint 21's bounded closing multiplicity on zero voltage;
- retain C02's distinct \(\lambda\)-codes as independent exact labels.

For the conflict branch:
- classify which selected role is repeated
  (outer graph root, outer companion root, or graph/companion cross-role);
- pull that equality back to the original two outer records;
- use the genuine \(1/(N_g^2N_hN_k)\) weights to compare it with A05's
  row-normalized shared-root covariance.

No scalar-eighth closure is claimed.
