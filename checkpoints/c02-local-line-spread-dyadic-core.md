# C02 checkpoint — dyadic bad block has a two-sided local exact-line degree core

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED local B01 line-spread/density dichotomy inside one actual bad covariance block. Scalar eighth remains OPEN.

Fix the hard exact level \(t\) and a \(D_t\)-heavy ordered dyadic live block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
with
\[
D:=D_{G,H}(t)\ge n^{2+2\delta-o(1)},
\qquad
GH<n^{1+o(1)}.
\tag{1}
\]

Let \(U,V\) be the physical record sets on the two sides and
\[
A_G=\sum_{q\in U}m_q,\qquad
A_H=\sum_{r\in V}m_r,
\qquad
m_q=1/N_{g(q)}.
\]
On this dyadic block
\[
m_q\asymp G^{-1},\qquad
m_r\asymp H^{-1}.
\]

Define the block density
\[
\boxed{
\rho_{G,H}:=\frac{D}{A_GA_H}\le1.
}
\tag{2}
\]

After deleting at most a fixed fraction of the block edge mass, one obtains
a bipartite core \(U'\times V'\) such that every surviving \(G\)-side record
has at least
\[
\boxed{
L_H(q)
\gg
M^{-o(1)}
\frac{DH}{nA_G}
=
M^{-o(1)}
\frac{\rho_{G,H}\,H A_H}{n}
}
\tag{3}
\]
distinct B01 exact line labels among its actual \(H\)-side bad neighbors, and
every surviving \(H\)-side record has at least
\[
\boxed{
L_G(r)
\gg
M^{-o(1)}
\frac{DG}{nA_H}
=
M^{-o(1)}
\frac{\rho_{G,H}\,G A_G}{n}
}
\tag{4}
\]
distinct B01 exact line labels among its actual \(G\)-side bad neighbors.

Multiplying,
\[
\boxed{
L_H(q)L_G(r)
\gg
M^{-o(1)}
\rho_{G,H}\,
\frac{DGH}{n^2}
\ge
n^{2\delta-o(1)}\rho_{G,H}GH.
}
\tag{5}
\]

Thus one side has local exact-line degree at least
\[
\boxed{
n^{\delta-o(1)}
\sqrt{\rho_{G,H}GH}.
}
\tag{6}
\]

For example, if
\[
\rho_{G,H}\ge n^{-\delta+\eta}
\]
for fixed \(\eta>0\), then every record on one side of the core sees at least
\[
\boxed{
n^{\delta/2+\eta/2-o(1)}(GH)^{1/2}
}
\tag{7}
\]
distinct opposite exact lines.

If this local spread fails, the block is density-sparse:
\[
\rho_{G,H}\le n^{-\delta+o(1)},
\]
which forces
\[
\boxed{
A_GA_H
=
D/\rho_{G,H}
\ge
n^{2+3\delta-o(1)}.
}
\tag{8}
\]

So the small-row concentrated branch splits into:

1. a **locally line-rich** bad-edge core, where phase/lift spread is available
   at every surviving center;
2. a **density-sparse / extra-row-mass** branch with the stronger product
   mass (8).

---

## 1. Convert the weighted block to an ordinary bipartite graph

Let
\[
E=|E_{G,H}(t)|
\]
be the number of ordered physical live edges in the block.

Every edge has weight \(\asymp(GH)^{-1}\), hence
\[
\boxed{
E\asymp DGH.
}
\tag{9}
\]

Also
\[
|U|\asymp GA_G,\qquad
|V|\asymp HA_H.
\tag{10}
\]

Therefore the ordinary bipartite edge density is
\[
\frac{E}{|U||V|}
\asymp
\frac{DGH}{(GA_G)(HA_H)}
=
\rho_{G,H}.
\tag{11}
\]

So (2) is literally the physical graph density, up to the dyadic constants.

---

## 2. Two-sided degree-core pruning

Starting from the bipartite graph \(U,V\), repeatedly delete

- a \(U\)-vertex of degree \(<E/(4|U|)\), or
- a \(V\)-vertex of degree \(<E/(4|V|)\),

where \(E,|U|,|V|\) refer to the original block.

The total number of edges deleted from the \(U\)-side rule is at most
\[
|U|\cdot E/(4|U|)=E/4,
\]
and similarly the \(V\)-side rule deletes at most \(E/4\).

Thus a nonempty bipartite core survives with at least
\[
E/2
\]
physical edges and minimum degrees
\[
\boxed{
\deg_{V'}(q)\ge \frac{E}{4|U|}
\asymp
\frac{DH}{A_G},
\qquad q\in U',
}
\tag{12}
\]
\[
\boxed{
\deg_{U'}(r)\ge \frac{E}{4|V|}
\asymp
\frac{DG}{A_H},
\qquad r\in V'.
}
\tag{13}
\]

The corresponding weighted block mass remains \(\asymp D\).

---

## 3. One opposite exact line contains only \(M^{o(1)}n\) records

B01's fixed-level exact-line theorem gives, for every exact line
\[
\ell=(k,m,U),
\]
\[
\#\{r:t(r)=t,\ \ell(r)=\ell\}
\le
M^{o(1)}n.
\tag{14}
\]

Hence among the neighbors of one \(q\in U'\), one \(H\)-side exact line can
supply at most \(M^{o(1)}n\) vertices.

From (12),
\[
L_H(q)
\ge
M^{-o(1)}
\frac{\deg(q)}n
\gg
M^{-o(1)}
\frac{DH}{nA_G}.
\]
This proves (3).

The proof of (4) is identical using (13).

---

## 4. Product local spread

Multiply (3) and (4):
\[
L_H(q)L_G(r)
\gg
M^{-o(1)}
\frac{D^2GH}{n^2A_GA_H}.
\]
Using
\[
D/(A_GA_H)=\rho_{G,H},
\]
\[
L_H(q)L_G(r)
\gg
M^{-o(1)}
\rho_{G,H}\frac{DGH}{n^2}.
\tag{15}
\]

By the hard block lower (1),
\[
\frac{DGH}{n^2}
\ge
n^{2\delta-o(1)}GH.
\]
Thus (5) follows.

For every pair \(q\in U',r\in V'\), at least one of the two local line
degrees is at least the square root of the right-hand side, giving (6).

---

## 5. Local phase-or-lift consequence

Fix a center \(q\in U'\) with
\[
L_H(q)=L.
\]

Its \(L\) distinct opposite exact lines are pairs
\[
(\text{primitive direction},\ U_{\rm lift}).
\]
The B01 cofactor phase
\[
\lambda=\alpha-\alpha^{-1}
\]
has direction fibre at most two on the live cleaned branch.

Therefore among the actual bad neighbors of this **one center**,
\[
\boxed{
\max(
|\operatorname{supp}\lambda|,
|\operatorname{supp}U_{\rm lift}|
)
\ge
\sqrt{L/2}.
}
\tag{16}
\]

The same holds with the two sides exchanged.

Combining with (6), on the locally line-rich side every surviving center
carries phase or lift support at least
\[
\boxed{
n^{\delta/2-o(1)}
(\rho_{G,H}GH)^{1/4}.
}
\tag{17}
\]

This is the first C02 phase/lift spread statement that is genuinely local in
the covariance center.

---

## 6. Density-sparse branch

If
\[
\rho_{G,H}\le n^{-\delta+o(1)},
\]
then
\[
A_GA_H
=
D/\rho_{G,H}
\ge
n^{2+2\delta-o(1)}
n^{\delta-o(1)}.
\]
Hence (8):
\[
A_GA_H\ge n^{2+3\delta-o(1)}.
\]

In particular one side has reciprocal record mass at least
\[
\boxed{
\max(A_G,A_H)
\ge
n^{1+3\delta/2-o(1)}.
}
\tag{18}
\]

This is stronger than the generic hard-level lower \(A_t\ge n^{1+\delta}\).

Thus failure of local phase/lift breadth forces extra row mass rather than
merely losing the argument.

---

## 7. Relation to existing controls

A08.17's one-line affine matching is excluded as a carrier of the dense
branch by (12)--(14): one line gives only \(M^{o(1)}n\) opposite vertices,
while a locally line-rich center has many line classes.

A08.20's many-direction fixed-lift family is compatible with the theorem:
it lies on the phase-rich side of (16), but the theorem makes that breadth
occur **at each center in the core**, not only globally.

No mandatory control is falsely removed.

---

## 8. Successor

### Locally line-rich branch
Use (17) before the opposite-neighbor sum is collapsed.

The correct signed statement is now centerwise:

> for every center in one side of the core, its actual bad-neighbor
> coefficient vector is polynomially broad in B01 cofactor phase or exact
> first lift.

This is substantially stronger than global support spread and is the right
input for a Hilbert-valued A01 phase-or-lift transform with the center kept as
an external coordinate.

### Density-sparse branch
Use the strengthened product mass (8)/(18) in the row/carry inverse.  A
single side already has \(n^{1+3\delta/2-o(1)}\) reciprocal record mass,
which should be compared against the global \(\sum_tA_t\le n^{2+o(1)}\)
budget before any further geometric extraction.

No scalar-eighth closure is claimed.
