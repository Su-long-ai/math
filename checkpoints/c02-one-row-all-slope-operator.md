# C02 checkpoint 16 — one real row pays all canonical slopes; only cross-row / all-t aggregation remains

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED fixed-\((p,t,g)\) positive operator bound; supersedes the local slope/phase frontier of checkpoints 13 and 15. Scalar eighth remains open.

This checkpoint corrects and strengthens the earlier row-resolved slope analysis.

The key point is that the genuine A01 score-row normalization already pays
the entire canonical full-label menu **inside one fixed row and one exact
level**.  No slope or cofactor-phase decomposition is needed locally.

The proof has two ingredients:

1. one fixed canonical full label has only \(M^{o(1)}\) physical records in
   one fixed row, including the previously delicate \(U=0\) lane;
2. the entire fixed-\((p,t,g)\) record family has size
   \(M^{o(1)}N_g\).

Schur's test then gives an \(M^{o(1)}\) norm after the genuine
\(N_g^{-1/2}\) row normalization.

The unresolved loss is therefore **not** phase-off-diagonal inside one row.
It is the coherent aggregation over many different rows and, separately,
over many exact edge levels \(t\).

## 1. Fixed first-prime row

Let
\[
P(X)=AX^3+BX^2+CX+D,\qquad A\ne0.
\]

Work on the usual injective first-prime root core for one good prime \(p\).
Let
\[
S=P(A_p')\subset\mathbf F_p.
\]
For a nonzero score row
\[
g\in\mathbf F_p^\times,
\]
write
\[
N_g=|S\cap(S+g)|.
\tag{1}
\]

Because \(P\) is injective on the cleaned physical root set modulo \(p\),
\(N_g\) is exactly the number of ordered physical first chords
\[
(x,y)
\]
satisfying
\[
P(x)-P(y)\equiv g\pmod p.
\tag{2}
\]

Fix also one exact nonzero level
\[
t=pT\ne0.
\]

A signed four-root record
\[
r=(x,y,z,w)
\]
in this cell satisfies
\[
P(x)-P(y)-P(z)+P(w)=t,
\tag{3}
\]
and both chord scores lie in row \(g\):
\[
P(x)-P(y)\equiv P(z)-P(w)\equiv g\pmod p.
\tag{4}
\]

## 2. Uniform nonzero cubic-difference fibre

We use the elementary integer fact:

> For every fixed nonzero integer \(E\) of polynomial height,
> \[
> \#\{(u,v)\in A^2:P(u)-P(v)=E\}\le M^{o(1)}.
> \tag{5}
> \]

Indeed
\[
P(u)-P(v)=(u-v)P[u,v].
\]
Thus the nonzero integer
\[
d=u-v
\]
must divide \(E\).  There are \(M^{o(1)}\) divisor choices.  For fixed \(d\),
put \(u=v+d\).  Then
\[
P[v+d,v]
\]
is a genuine quadratic polynomial in \(v\), with leading coefficient
\(3A\ne0\), so it has at most two integer solutions for the prescribed
value \(E/d\).

This proof is uniform in every physical subset \(A\).

## 3. Total record mass in one row is \(M^{o(1)}N_g\)

Choose the first chord
\[
(x,y)
\]
from row \(g\).  There are exactly \(N_g\) choices.

Its exact integer score is
\[
E_1=P(x)-P(y).
\]
The second chord must satisfy
\[
P(z)-P(w)=E_1-t.
\tag{6}
\]

By (4),
\[
E_1-t\equiv g\not\equiv0\pmod p,
\]
so
\[
E_1-t\ne0
\]
as an integer.  Therefore (5) gives only \(M^{o(1)}\) choices for
\((z,w)\).

Hence the entire physical record family in one exact row cell obeys
\[
\boxed{
|\mathcal R_{p,t,g}|
\le
M^{o(1)}N_g.
}
\tag{7}
\]

In particular, for every projected defect
\[
h=x-y-z+w,
\]
\[
\boxed{
|\mathcal R_{p,t,g}(h)|
\le
M^{o(1)}N_g.
}
\tag{8}
\]

No slope, phase, lift, or physical anchor has been fixed.

## 4. Canonical full labels: the U=0 correction

Assign each record its deterministic canonical full label
\[
\lambda=(a,U,V),
\]
where
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
\[
j-a j'=pU,
\qquad
q'-a q=pV.
\tag{9}
\]

### Case \(U\ne0\)

C04 checkpoint 07 gives the global bound
\[
\boxed{
\#\{r:(p,t,\lambda(r))=(p,t,\lambda)\}
\le M^{o(1)}.
}
\tag{10}
\]

### Case \(U=0\)

This is the lane that the earlier checkpoint 13 treated too casually.

The carry equation
\[
T=Uq-j'V
\]
now gives
\[
j'=-T/V,
\tag{11}
\]
so \(j'\), and hence
\[
j=a j',
\]
are fixed by the label.

Inside the retained score row \(g\), the first chord satisfies
\[
P(x)-P(y)\equiv g\pmod p,
\qquad
x-y=j.
\]
Writing \(x=y+j\) and dividing by the p-unit \(j\),
\[
P[y+j,y]\equiv g\,j^{-1}\pmod p.
\tag{12}
\]
This is a nondegenerate quadratic congruence in \(y\), hence has at most two
residue classes modulo a good prime.  The physical interval has
\(O(1+M/p)\) lifts per residue.

On the live large-first-prime chart
\[
M/p=M^{o(1)}.
\tag{13}
\]
Thus there are only \(M^{o(1)}\) first chords.

For each first chord, \(q\) is known and
\[
q'=a q+pV
\]
is fixed.  Together with fixed \(j'\), the cubic divided-difference equation
has at most two physical second-chord lifts.

Therefore even in the degenerate first-lift lane,
\[
\boxed{
\#\{r\in\mathcal R_{p,t,g}:\lambda(r)=\lambda,\ U=0\}
\le M^{o(1)}.
}
\tag{14}
\]

Combining (10) and (14),
\[
\boxed{
\max_\lambda
\#\{r\in\mathcal R_{p,t,g}:\lambda(r)=\lambda\}
\le M^{o(1)}.
}
\tag{15}
\]

This is the correct row-resolved replacement for the false blanket claim
that every fixed \((a,U,V,h)\) cell has \(O(1)\) physical multiplicity.

## 5. All-slope full-label/defect incidence matrix

Let
\[
m_{\lambda,h}
=
\#\{r\in\mathcal R_{p,t,g}:
      \lambda(r)=\lambda,\ h(r)=h\}.
\tag{16}
\]

From (15),
\[
\boxed{
\max_\lambda\sum_h m_{\lambda,h}
\le M^{o(1)}.
}
\tag{17}
\]

From the total row count (7),
\[
\boxed{
\max_h\sum_\lambda m_{\lambda,h}
\le M^{o(1)}N_g.
}
\tag{18}
\]

Insert the genuine A01 row amplitude and define
\[
K_g(\lambda,h)
=
\frac{m_{\lambda,h}}{\sqrt{N_g}}.
\tag{19}
\]

Schur's test gives
\[
\begin{aligned}
\|K_g\|_{2\to2}
&\le
\left(
\max_\lambda\sum_h K_g(\lambda,h)
\right)^{1/2}
\left(
\max_h\sum_\lambda K_g(\lambda,h)
\right)^{1/2}\\
&\le
\left(
\frac{M^{o(1)}}{\sqrt{N_g}}
\right)^{1/2}
\left(
M^{o(1)}\sqrt{N_g}
\right)^{1/2}.
\end{aligned}
\]
Hence
\[
\boxed{
\|K_g\|_{2\to2}
\le M^{o(1)}.
}
\tag{20}
\]

Crucially, the cancellation of \(N_g\) in (20) is exact.  It is the real
row normalization doing the work.

No decomposition by
\[
a,\quad U,\quad V,\quad\phi(a)
\]
is needed.

## 6. What this does and does not pay

Equation (20) pays the positive full-label-to-projected-defect coarsening
**inside one fixed \((p,t,g)\) cell**.

It remains valid after:

- deleting support;
- imposing endpoint-disjointness;
- adding deterministic A02/B03/B09 labels;
- restricting to any slope/phase sector;
- retaining the physical first-prime color.

Therefore the local same-slope and equal-phase conclusions of checkpoints
13 and 15 are subsumed by this all-slope theorem.

However two global operations are **not** free.

### A. Cross-row aggregation

The same projected defect \(h\) may be hit by many different score rows
\(g\).  Although every row separately has norm \(M^{o(1)}\), summing the
row outputs coherently can lose the missing factor.

This is exactly the phenomenon isolated independently by A01's
rowwise-dual-hyperbola checkpoint: every single row is already flat, and the
blocker is coherent summation across different rows with the
\(1/N_g\) weights retained.

### B. Exact-t aggregation

The exact level \(t\) is an **edge label**, not an endpoint label.
The same physical endpoint can participate in many different \(t\)-edges.

Therefore one may not place all exact \(t\)'s in a free Hilbert direct sum.
C01's exact-\(t\) audit shows that doing so duplicates endpoint coefficients.

So (20) must not be summed over \(t\) by a naive orthogonality argument.

## 7. Corrected C02 frontier

The generic local arithmetic problem is now stronger than the phase
trichotomy suggested by checkpoints 13--15:

> **Fixed one real row and one exact level, all canonical slopes/phases/lifts
> are already paid at subpower operator norm.**

The true remaining global problem is:

1. combine these rowwise operators across many different \(g\)'s without
   taking absolute values and without replacing \(1/N_g\);
2. aggregate exact \(t\)-slices without duplicating physical endpoints.

The live A01 interfaces are therefore the correct ones:

- cross-row dual-hyperbola / Mellin structure;
- row-difference square functions;
- the B09/A04 tensor-Bessel alternate pairing;
- rich shared-root fan transfer before absolute values.

The canonical high-slope cycle voltage from checkpoint 14 remains a useful
multi-edge compatibility law, but phase-richness is no longer a **local**
fixed-row obstruction.

No scalar-eighth closure is claimed.
