> **CORRECTION / SUPERSEDED by checkpoint 16.**  The historical proof below
> treated the physical multiplicity of a fixed `(a,U,V,h)` cell as (O(1))
> uniformly.  That is only automatic on the (U\ne0) divisor-thin branch.
> For (U=0), the state fixes (h) but may leave the cofactor (q) free
> globally.  Retaining the genuine score row repairs this: checkpoint 16 proves
> the (U=0) row fibre is (M^{o(1)}), and in fact proves a stronger
> **all-slope** fixed-((p,t,g)) operator bound.  Use checkpoint 16, not the
> standalone Schur argument below, in subsequent charging/normalization work.
>
# C02 checkpoint 13 — the row-resolved same-slope full-label operator has subpower norm

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED same-slope operator bound on the live row-resolved large-first-prime chart. Scalar eighth remains open.

This checkpoint combines two independent one-sided fibre bounds:

1. C04 checkpoint 07 / C02 checkpoint 10:
   one fixed canonical single full label
   \[
   (p,t,a,U,V)
   \]
   has only \(M^{o(1)}\) physical records globally whenever it can traverse
   different projected defects;
2. C02 checkpoint 12 plus the retained original score row:
   for one fixed projected defect \(h\), one fixed slope \(a\ne1\), and one
   fixed original row \(g\), only \(M^{o(1)}\) canonical full labels
   \((U,V)\) are physically active on the C01 large-prime chart.

Therefore the row-resolved incidence graph between full labels and projected
defects has subpower maximum degree on **both** sides.  Schur's test gives a
subpower \(\ell^2\) operator norm.

This pays the entire generic **same-slope** cross-label branch at Hilbert
scale.  The only possible fixed-power cross-label obstruction left in this
chart is slope-separated / cofactor-phase-separated.

## 1. Row-resolved canonical incidence graph

Fix:

- one good first prime \(p\);
- one exact nonzero level
  \[
  t=pT;
  \]
- one original A01 score row
  \[
  g\pmod p;
  \]
- one canonical slope
  \[
  a\in\{1,\ldots,p-1\},
  \qquad a\ne1.
  \]

For a physical signed record
\[
r=(x,y,z,w)
\]
write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w].
\]

Its two exact chord scores are
\[
\omega=jq=P(x)-P(y),
\qquad
\omega'=j'q'=P(z)-P(w),
\]
with
\[
\omega-\omega'=t.
\]
Since \(p\mid t\), both lie in the same original score row:
\[
\boxed{
\omega\equiv\omega'\equiv g\pmod p.
}
\tag{1}
\]

The canonical full label is
\[
\lambda=(U,V)
\]
inside the fixed \((p,t,a)\) slice:
\[
j-a j'=pU,
\qquad
q'-a q=pV.
\tag{2}
\]

The projected vertex is
\[
h=j-j'.
\tag{3}
\]

Build the bipartite incidence graph
\[
\mathcal G_{p,t,g,a}
\subset
\{\lambda=(U,V)\}\times\{h\}
\tag{4}
\]
by placing an edge whenever at least one physical record in row \(g\)
realizes that full label and projected defect.

If desired, put on the edge its physical multiplicity.  At fixed
\((p,t,a,U,V,h)\), the chord invariants are determined and there are at most
four physical realizations, so the edge weight is \(O(1)\).

## 2. Full-label side degree is subpower

For \(a\ne1,U\ne0\), C04's positive-definite norm theorem gives
\[
\boxed{
\#\{\text{physical records with fixed }(p,t,a,U,V)\}
\le M^{o(1)}.
}
\tag{5}
\]
Therefore one full-label vertex is incident to only
\[
M^{o(1)}
\]
different projected defects.

If \(U=0\), the exact carry equation fixes
\[
j'=-T/V
\]
and hence fixes \(h\), so the degree is at most one.

Thus uniformly on the generic \(a\ne1\) branch,
\[
\boxed{
\Delta_{\lambda}
:=
\max_{\lambda}
\deg_{\mathcal G}(\lambda)
\le M^{o(1)}.
}
\tag{6}
\]

No physical anchor is summed here.

## 3. Projected-defect side: first lifts are p-spaced

Fix \(h\).  From
\[
h=(a-1)j'+pU,
\tag{7}
\]
two physically active first lifts \(U_1,U_2\) satisfy
\[
j'_1-j'_2
=
-p\,\frac{U_1-U_2}{a-1}.
\]
Since
\[
\gcd(a-1,p)=1,
\]
we have
\[
a-1\mid U_1-U_2,
\]
and distinct admissible \(U\)'s correspond to actual \(j'\)-gaps separated
by nonzero multiples of \(p\).

The physical gap interval has length \(O(M)\), hence
\[
\boxed{
\#\{U:\exists V,\ (U,V)\sim h\}
\ll 1+M/p.
}
\tag{8}
\]

This is checkpoint 12.

## 4. At fixed row and fixed U, the V-menu is also subpower

Now fix
\[
h,\quad U.
\]
Equation (7) fixes \(j'\), and then
\[
j=j'+h.
\tag{9}
\]

Consider the first physical chord \((x,y)\).  Its gap \(j=x-y\) is fixed,
and its exact score lies in the retained original row:
\[
P(x)-P(y)\equiv g\pmod p.
\tag{10}
\]

Write
\[
x=y+j.
\]
After dividing (10) by the p-unit \(j\), the variable \(y\) satisfies
\[
\boxed{
P[y+j,y]\equiv g\,j^{-1}\pmod p.
}
\tag{11}
\]

For
\[
P(X)=AX^3+BX^2+CX+D
\]
the left side is the genuine quadratic
\[
P[y+j,y]
=
A(3y^2+3jy+j^2)+B(2y+j)+C.
\tag{12}
\]

All retained primes omit the finite bad set dividing \(6A\), so (12) has at
most two residues \(y\bmod p\).  The physical root interval has length
\(O(M)\).  Therefore
\[
\boxed{
\#\{\text{physical first chords with fixed }(g,j)\}
\ll_P 1+M/p.
}
\tag{13}
\]

For each such first chord, the exact divided difference \(q\) is known.
The carry identity
\[
T=Uq-j'V
\tag{14}
\]
then determines \(V\) uniquely because the cleaned p-unit branch has
\[
j'\ne0.
\]

After \(V\) is known,
\[
q'=aq+pV
\]
is fixed, and the second chord with fixed \((j',q')\) has at most two
physical lifts.

Consequently
\[
\boxed{
\#\{V:(U,V)\sim h\text{ in row }g\}
\ll_P 1+M/p.
}
\tag{15}
\]

This is a row-resolved statement.  Without retaining \(g\), Lane C can be
linear, as the A08/B08 control examples warn.

## 5. Defect-side full-label degree

Combining (8) and (15),
\[
\boxed{
\Delta_h
:=
\max_h
\deg_{\mathcal G}(h)
\ll_P
(1+M/p)^2.
}
\tag{16}
\]

On the live C01 large-first-prime chart,
\[
M/p=M^{o(1)},
\tag{17}
\]
so
\[
\boxed{
\Delta_h=M^{o(1)}.
}
\tag{18}
\]

Together with (6), the incidence graph has subpower degree on both sides.

## 6. Schur bound

Let \(K_{p,t,g,a}\) be the incidence matrix, with entries equal to physical
multiplicity (hence \(O(1)\)).  Then the elementary bipartite Schur bound gives
\[
\|K_{p,t,g,a}\|_{2\to2}
\le
O(1)\sqrt{\Delta_\lambda\Delta_h}.
\]
Using (6) and (18),
\[
\boxed{
\|K_{p,t,g,a}\|_{2\to2}
\le M^{o(1)}.
}
\tag{19}
\]

The same bound holds after deleting any support, imposing endpoint
disjointness, adding A02/B03/B09 deterministic labels, or multiplying the
row by its genuine scalar amplitude \(1/\sqrt{N_g}\).

Thus the full-label-to-defect coarsening inside one retained row and slope
is a subpower Hilbert operator.

## 7. Consequence for the same-slope branch

Consider a row-normalized covariance pair from original rows \(g_1,g_2\).
If the two interacting canonical states have the same generic slope \(a\),
apply (19) separately on the two row factors.

The tensor/product norm is still
\[
M^{o(1)},
\]
and the original amplitudes give exactly
\[
\frac1{\sqrt{N_{g_1}}}
\frac1{\sqrt{N_{g_2}}}
\]
on one copy, hence the genuine
\[
\frac1{N_{g_1}N_{g_2}}
\]
after the covariance square is reconstructed.

No factor counting the number of \(U\)'s, \(V\)'s, anchors, or projected
defects is introduced.

Therefore:

> **Same-slope row-resolved theorem.**  
> On the live large-first-prime chart, after retaining the original A01
> score-row labels, the entire generic same-canonical-slope full-label
> incidence has only \(M^{o(1)}\) operator norm.  Lanes B and C cannot
> create an independent fixed-power coarsening loss.

Checkpoint 11's split-quadric description of Lane C remains valid and useful
outside this row-resolved chart, but no separate Lane-C pointwise theorem is
needed for the present operator bound.

## 8. Split slope a=1

The proof above assumes
\[
a\ne1.
\]

The slope \(a=1\) is already an explicit finite split direction in C01's
direction-height theorem.  On the standard generic B01/B03 switch cell it is
removed.  If a later argument retains it, it must use the existing symmetric
split-branch charge rather than silently applying (8).

On the preferred prime pool
\[
p\equiv11\pmod{12},
\]
there are no nontrivial cube-root split slopes, so \(a=1\) is the only
cubic split slope.

## 9. Updated C02 frontier

After the equal-label divisor theorem and the present row-resolved Schur
bound, the canonical cross-label trichotomy collapses to:

1. **same slope \(a\):** subpower Hilbert norm once the true row is retained;
2. **different slopes \(a\ne a'\):** the only remaining generic
   fixed-power cross-label obstruction.

For different slopes, the cofactor phase
\[
\phi(a)=a-a^{-1}
\]
has fibres of size at most two, and C01 already pays low projective height.
Hence a surviving obstruction is necessarily a genuinely
high-direction / phase-rich signed operator problem.

This is now the highest-value C02 successor.

No scalar-eighth closure is claimed.
