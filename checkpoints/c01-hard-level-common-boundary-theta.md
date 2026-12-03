# C01 checkpoint — the C08 hard exact level already contains a polynomial-arm common-boundary theta

**Status: PROVED provenance extension of the A05 theta extraction. Scalar eighth remains OPEN.**

A05 proves a polynomial-arm common-boundary theta on its maximal-band
selector cell.  The proof uses only:

1. a simple physical role-split graph on at most \(n\) graph roots with
   \[
   e(G)\ge n^{1+\gamma-o(1)};
   \]
2. a finite arithmetic/physical conflict palette with local parameter
   \(n^{o(1)}\).

The maximal-band tiny-row hypothesis is used upstream only to obtain the
superlinear edge count.  It is not used by the theta theorem itself.

C03 checkpoint 44 proves that the **same C08 hard exact level**
\[
t_*
\]
already has a simple physical row-coloured graph with
\[
\boxed{
e(G_*)\ge n^{1+\delta-o(1)}
}
\tag{1}
\]
and that all A05/A07 conflict bounds are hereditary on this graph.

Therefore the quantitative theta extraction applies directly on the C08
hard level.

For every fixed integer
\[
k>\frac1\delta
\]
and every fixed
\[
0<\chi<\frac{\delta-1/k}{2},
\]
the same exact physical cell contains a conflict-free
\[
\boxed{
\theta_{k,L},
\qquad
L=n^{\chi+o(1)},
}
\tag{2}
\]
whose \(L\) length-\(k\) arms have the same two physical graph endpoints.

The arms retain the common
\[
(p,t_*,T,\eta)
\]
selector provenance and may be taken globally rainbow in the full
finite A05/A07/B03 palette already available on this level.

Thus C06's fixed-boundary long-path decoder is available on the **same**
hard level selected by the normalization inverse.  No maximal-band
provenance transfer remains.

---

## 1. Input graph on the hard level

C03 checkpoint 44 starts from
\[
A_{t_*}
=
\sum_g\frac{C_g(t_*)}{N_g}
\ge
n^{1+\delta-o(1)}.
\tag{3}
\]

The pointwise fixed-translation theorem gives
\[
\frac{C_g(t_*)}{N_g}\le M^{o(1)}.
\]

Hence the active row count satisfies
\[
R_p(t_*)
\ge
n^{1+\delta-o(1)}.
\tag{4}
\]

Choose one four-distinct exact-\(t_*\) physical record from each active row
after the already-paid resonant sectors are deleted.

After the standard role split, use one physical chord role as the graph
edge.  Distinct row colours give distinct graph edges, so the resulting
simple bipartite graph has at most \(n\) physical graph vertices and
satisfies (1).

C03 further refines at subpower cost to one common:

- primitive determinant \(T\);
- borrow/lifted-shift value \(\eta\);
- genuine first prime \(p\);
- exact nonzero level \(t_*\).

---

## 2. Conflict palette remains subpower

A05/A07 supply rooted local conflict bounds \(n^{o(1)}\) for the finite
palette containing, after the usual cleanups:

- companion-root reuse;
- ordinary defect \(h\);
- \(A,B,C,R,\Omega,N\);
- exact same-sign side score;
- B03 full lift-pair / turn colours when used in their rooted form;
- cross-transition row and exact transition-sum labels admitted by the
  current integrator.

Every one of these is an upper bound on bad incidences in the larger
physical family.

Passing to the C08 selected subset can only decrease the local conflict
parameter.

Thus the hard-level graph (1) has
\[
\boxed{
s=n^{o(1)}
}
\tag{5}
\]
for the same finite conflict palette.

No tiny-row hypothesis enters (5).

---

## 3. Quantitative theta theorem

Use the quantitative theta theorem already invoked by A05:

for fixed \(k\ge2\), an \(N\)-vertex graph with \(e\) edges and local
conflict parameter \(s\) contains a conflict-free
\[
\theta_{k,L}
\]
provided
\[
e\gg_k sL^2N^{1+1/k}.
\tag{6}
\]

Here
\[
N\le n,
\qquad
e\ge n^{1+\delta-o(1)},
\qquad
s=n^{o(1)}.
\]

Choose
\[
\frac1k<\delta
\tag{7}
\]
and
\[
0<\chi<\frac{\delta-1/k}{2}.
\tag{8}
\]

Put
\[
L=\lfloor n^\chi\rfloor.
\]

Then
\[
sL^2N^{1+1/k}
\le
n^{1+1/k+2\chi+o(1)}
=
o\!\left(n^{1+\delta-o(1)}\right).
\]

So (6) gives (2).

Let the common graph endpoints be
\[
X_0,\ X_k
\]
and the arms be
\[
\mathcal P_1,\ldots,\mathcal P_L.
\]

---

## 4. Physical content of the hard-level theta

The conflict-free extraction gives:

1. every arm is a simple physical length-\(k\) path;
2. two different arms share only the two intended graph boundary roots;
3. all internal graph roots are private across arms;
4. all companion roots are private across arms and avoid unintended graph
   roots;
5. all path edges lie on the same genuine
   \[
   (p,t_*,T,\eta)
   \]
   cell;
6. score-row colours are globally distinct across all theta edges;
7. every retained finite arithmetic colour is globally rainbow.

Hence any two arms form a genuinely root-private \(2k\)-cycle with the
same exact selector provenance.

This is exactly the physical support required by the B03/C06 fixed-boundary
decoder.

---

## 5. Interface with the strengthened hard-level inverse

The same \(t_*\) may simultaneously be chosen to satisfy the latest C01
joint localization:
\[
\boxed{
\begin{aligned}
A_{t_*}&\ge n^{1+\delta-o(1)},\\
D_{t_*}&\ge n^{2+2\delta-o(1)},\\
B_{t_*}&\le D_{t_*}n^{-\delta+o(1)},\\
J_{t_*}&\le D_{t_*}n^{-1-\delta+o(1)},\\
\nu_{t_*}&\ge n^{\delta-o(1)}.
\end{aligned}
}
\tag{9}
\]

Thus the theta does not live on an unrelated selector:

- it is endpoint-disjoint rich;
- shared-root light;
- exact-two-port-load light;
- matching rich;

all on the same exact level.

Any rooted concentration created later can be charged to the existing
\(B_{t_*}\) budget rather than selecting a new frequency.

---

## 6. Fixed-boundary decoder is now type-correct

C06 proves that for fixed arm length \(k\), fixed common graph boundary
\[
X_0,X_k,
\]
one internal graph anchor, signed edge levels, and the refined B03 turn
vector
\[
((D_i,Q_i))_{i=1}^{k-1},
\]
the full residue path has only
\[
O_{k,P}(1)
\]
realizations.

All these hypotheses are now available on the theta (2):

- boundary roots are common;
- all signed levels come from the fixed selector cell;
- an internal anchor can be retained as one of the path coordinates;
- the turn code is a genuine external conflict label.

Therefore there is no remaining provenance gap between the normalization
inverse and the B03/B04 short-theta route.

---

## 7. Exact successor

The only local statement still required on this theta is the one already
identified by C06:

> prove that one genuine non-coboundary path invariant is nonconstant on
> every retained short-theta code component, or classify every constant
> component into an already-paid lane.

The first candidate remains B04's all-unity path voltage
\[
\mathcal V(\mathcal P)
=
\sum_{i=1}^k
\varepsilon_i\frac{r_i}{h_i}.
\]

The next C01 checkpoint attacks exactly this nonconstancy.

No global STATUS.md or HANDOFF.md edit is made.
