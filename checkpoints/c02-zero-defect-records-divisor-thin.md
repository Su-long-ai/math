# C02 checkpoint 29 — nonzero-level zero-defect records are divisor-thin; every packed cycle can be made B04-generic

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED elimination of the crossed-zero selector branch. Scalar eighth remains open.

Checkpoint 28 showed that a projected-off-diagonal record cycle lifts to a
mixed-selector B04 ladder unless it meets a zero-defect record at which the
outer/inner selectors are forced to cross.

At one fixed nonzero exact record level \(t_0\), the entire zero-defect
record set is in fact only \(M^{o(1)}\).

Therefore all such record vertices may be deleted from the maximal bad
record graph at a cost of only \(n^{2+o(1)}\) edges.  Since the bad graph has
\(n^{2+\delta-o(1)}\) edges, this loss is negligible.

After the deletion:

- every record vertex has nonzero vertical B04 defect;
- every projected-off-diagonal transition has at least one nonzero outer or
  inner horizontal defect;
- selector switches are always allowed.

Hence **every remaining record cycle admits a fully generic mixed-selector
B04 lift**, and the packed exact-\(\tau\)-rainbow cycles from checkpoints
24--27 may all be chosen to carry the non-coboundary multilevel B04 voltage.

## 1. Zero projected defect at one nonzero exact level

Work with
\[
P_\kappa(x)=x^3+\kappa x
\]
after the fixed affine normalization.

Let one record be
\[
q=(U,V),
\qquad
U=(a,b),
\quad
V=(c,d),
\]
at exact level
\[
T(U)-T(V)=t_0\ne0.
\tag{1}
\]

Assume its projected defect is zero:
\[
s(U)-s(V)=0.
\]

Write the common pair sum
\[
\boxed{
S=a+b=c+d.
}
\tag{2}
\]

Let
\[
\rho_U=ab,
\qquad
\rho_V=cd.
\]

For the depressed cubic,
\[
T(S,\rho)
=
S^3-3S\rho+\kappa S.
\tag{3}
\]

Therefore
\[
\boxed{
t_0
=
-3S(\rho_U-\rho_V).
}
\tag{4}
\]

If \(S=0\), the right side vanishes, contradicting \(t_0\ne0\).
Hence
\[
S\ne0.
\]

Equation (4) gives
\[
\boxed{
3S\mid t_0
}
\tag{5}
\]
up to the fixed affine denominator in the original cubic coordinates.

Because \(t_0\) has polynomial height, the number of possible exact values
of \(S\) is
\[
\boxed{
M^{o(1)}.
}
\tag{6}
\]

## 2. Fixed S gives a second divisor equation

Fix one admissible common sum \(S\).

Write
\[
b=S-a,
\qquad
d=S-c.
\]

Then
\[
\rho_U=a(S-a),
\qquad
\rho_V=c(S-c).
\]

By (4),
\[
\rho_U-\rho_V
=
-\frac{t_0}{3S}
=:K,
\tag{7}
\]
where
\[
K\ne0.
\]

But
\[
\begin{aligned}
a(S-a)-c(S-c)
&=
(a-c)S-(a^2-c^2)\\
&=
(a-c)(S-a-c).
\end{aligned}
\]

Thus
\[
\boxed{
(a-c)(S-a-c)=K.
}
\tag{8}
\]

The nonzero integer \(K\) has polynomial height.  Its divisor pairs give only
\[
M^{o(1)}
\]
possibilities for
\[
a-c,
\qquad
S-a-c.
\]

Those two integers determine
\[
a=\frac{S+(a-c)-(S-a-c)}2,
\]
\[
c=\frac{S-(a-c)-(S-a-c)}2.
\]

Hence, up to the constant ordered-pair orientations,
\[
\boxed{
\#\{q:T(U)-T(V)=t_0,\ s(U)=s(V)=S\}
\le M^{o(1)}.
}
\tag{9}
\]

Summing the divisor-many \(S\)'s from (6),
\[
\boxed{
\#\{q:\text{level }t_0,\ H(q)=0\}
\le M^{o(1)}.
}
\tag{10}
\]

This is stronger than the generic fixed-\((t,h)\) linear bound.

## 3. Delete all zero-defect record vertices

The maximal bad physical record graph from checkpoint 24 has
\[
|V(G_{\rm rec})|
\le n^{2+o(1)}
\]
and
\[
|E(G_{\rm rec})|
\ge n^{2+\delta-o(1)}.
\tag{11}
\]

Let
\[
Z=
\{q:H(q)=0\}.
\]

By (10),
\[
|Z|\le M^{o(1)}.
\]

Because the graph is simple, deleting \(Z\) removes at most
\[
|Z|\cdot|V(G_{\rm rec})|
\le
n^{2+o(1)}
\tag{12}
\]
edges.

This is negligible relative to (11).  Therefore the induced graph
\[
G_{\rm rec}^\times
=
G_{\rm rec}[V\setminus Z]
\]
still satisfies
\[
\boxed{
|E(G_{\rm rec}^\times)|
\ge
n^{2+\delta-o(1)}.
}
\tag{13}
\]

Every remaining record has
\[
\boxed{
H(q)\ne0.
}
\tag{14}
\]

## 4. Every remaining projected-off-diagonal edge has a generic selector

Take one transition
\[
q_i\leftrightarrow q_{i+1}
\]
in the live C02 sector.

Using checkpoint 28 notation,
\[
u_i=S_{i+1}^U-S_i^U,
\qquad
v_i=S_{i+1}^V-S_i^V.
\]

Projected off-diagonality gives
\[
u_i-v_i
=
H_{i+1}-H_i
\ne0.
\]

Thus at least one of
\[
u_i,\quad v_i
\]
is nonzero.

Choose
\[
\sigma_i=U
\]
if \(u_i\ne0\), otherwise choose
\[
\sigma_i=V.
\]

If adjacent selected horizontal types differ at record \(q_i\), checkpoint
28 connects them by the vertical B04 edge of \(q_i\).  By (14) its B04
defect is
\[
h_i^{\rm vert}=H_i\ne0.
\]

Endpoint-disjointness already gives nonzero horizontal/vertical gaps on the
clean root branch.

Therefore **every selector switch is generic**.

Hence:

\[
\boxed{
\text{Every record cycle in }G_{\rm rec}^\times
\text{ admits a fully generic mixed-selector B04 lift.}
}
\tag{15}
\]

The crossed-zero splice obstruction from checkpoint 28 has disappeared
entirely.

## 5. Re-run tau properization and cycle packing after the deletion

Deleting \(Z\) can only lower the local degree of any exact-\(\tau\) color.

Therefore checkpoints 24 and 26 apply verbatim to
\[
G_{\rm rec}^\times.
\]

After subpower properization, one still obtains
\[
\boxed{
n^{2+\delta-o(1)}
}
\tag{16}
\]
pairwise edge-disjoint bounded record cycles with pairwise distinct exact
switching frequencies.

Every one of those cycles now admits a generic mixed-selector B04 lift.

Likewise checkpoint 27 still gives a physical record anchor contained in
\[
\boxed{
n^{\delta-o(1)}
}
\tag{17}
\]
such cycles, and the anchor itself has nonzero projected defect.

## 6. Non-coboundary voltage on every packed cycle

For each packed cycle choose any generic selector word supplied by (15).

Checkpoint 28 and B04 multilevel voltage give the exact all-unity criterion
\[
\boxed{
\sum_i
\varepsilon_i^{\rm hor}
\tau_i
\frac{r_i^{\sigma_i}}{h_i^{\sigma_i}}
+
t_0
\sum_{i:\sigma_{i-1}\ne\sigma_i}
\varepsilon_i^{\rm vert}
\frac{r_i^{\rm vert}}{H_i}
=
0.
}
\tag{18}
\]

If this rational voltage is nonzero, the return germ is nonidentity and the
exact B04 drift is
\[
\Delta=\frac{3}{h_{\rm in}}V.
\]

Thus every packed cycle is now in a genuine B04 dichotomy:

1. **zero voltage:** one exact non-coboundary rational constraint;
2. **nonzero voltage:** a genuine return/monodromy displacement.

No selector-degenerate third branch remains.

## 7. Updated successor

The maximal-band C02 survivor now provides

- \(n^{2+\delta-o(1)}\) edge-disjoint exact-\(\tau\)-rainbow record cycles;
- a shared nonzero-defect physical record on \(n^{\delta-o(1)}\) cycles;
- a fully generic mixed-selector B04 lift for every selected cycle;
- the exact non-coboundary voltage (18).

The next theorem should bound the number of zero-voltage mixed-selector
words through one fixed physical anchor, or show that nonzero-voltage cycles
force too many distinct physical return germs for the available root set.

This is now a genuine monodromy problem, not a positive support problem in
\(J\) or \(\tau\).

No scalar-eighth closure is claimed.
