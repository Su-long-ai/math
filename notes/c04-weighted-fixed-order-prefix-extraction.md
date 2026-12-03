# C04 checkpoint 56 — weighted fixed-order prefix extraction by terminal-cell collapse and adaptive dyadic regularization

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED the weighted fixed-order prefix dichotomy left open by C01's weighted \(B_h\) checkpoint. Scalar eighth remains OPEN at higher-return operator placement.

C01's weighted \(B_h\) theorem completely handles arbitrary reciprocal-row
weights **after** one common first-return order has been selected.

Its only remaining combinatorial gap is the preceding prefix-tree step:

\[
\text{arbitrary weighted arms}
\longrightarrow
\text{one common jet prefix + many distinct next coefficients}.
\]

That gap can be closed without any new arithmetic.

The two inputs already proved on the hard-level common-boundary theta are:

1. a fixed full truncated jet cell contains only
   \[
   \Delta_{\rm jet}=M^{o(1)}
   \]
   physical arms at the common source;
2. the jet prefix has fixed depth:
   \[
   d=
   \begin{cases}
   12,&D_c\ne0\quad(J_{13}),\\
   16,&D_c=0\quad(J_{17}).
   \end{cases}
   \]

This checkpoint proves the following weighted dichotomy.

Let a theta contain \(L\) physical arms with arbitrary nonnegative
\(\ell^2\)-masses
\[
\omega_i\ge0,
\qquad
W=\sum_i\omega_i.
\]

Then, after an \(M^{o(1)}\log L\) loss, either:

### Concentrated full-jet branch
a subpower number of full \(J\)-cells carries a subpower fraction of \(W\);

or:

### Broad fixed-order branch
there is one prefix node and one first differing order \(m\) with a family
of arms carrying
\[
\boxed{
W_{\rm ord}
\ge
M^{-o(1)}
L^{-1+1/d}W
}
\tag{1}
\]
whose lower coefficients agree and whose \(c_m\)-values are distinct.

Combining (1) with C01's weighted \(B_h\) partition gives, for every fixed
\(h\ge2\), a \(B_h\) return-colour family carrying
\[
\boxed{
W_{B_h}
\ge
M^{-o(1)}
L^{-1+\frac1{d(2h-1)}}W.
}
\tag{2}
\]

For Sidon / fourth moment (\(h=2\)):
\[
\boxed{
W_{\rm Sid}
\ge
\begin{cases}
M^{-o(1)}L^{-35/36}W,&D_c\ne0,\ d=12,\\[1mm]
M^{-o(1)}L^{-47/48}W,&D_c=0,\ d=16.
\end{cases}
}
\tag{3}
\]

Thus C01's previously separate weighted-prefix and weighted-Sidon steps now
form a complete arbitrary-weight extraction theorem.

No lower bound on an individual nonzero arm weight is assumed.

---

## 1. Collapse each terminal jet cell at only subpower loss

Let
\[
\mathcal J
\]
be the set of realized full truncated jet values.

For one cell \(J\in\mathcal J\), choose a physical arm of maximal mass
\[
\omega_J^{\max}.
\]

Since the cell contains at most
\[
\Delta_{\rm jet}=M^{o(1)}
\]
arms,
\[
\omega_J^{\max}
\ge
\Delta_{\rm jet}^{-1}
\sum_{i:J_i=J}\omega_i.
\]

Therefore the selected representatives have total mass
\[
W_0
:=
\sum_{J\in\mathcal J}\omega_J^{\max}
\ge
\boxed{
M^{-o(1)}W.
}
\tag{4}
\]

Let
\[
N_0=|\mathcal J|\le L.
\]

From now on all selected representatives have distinct terminal jets.

---

## 2. Arbitrary weights admit a heavy dyadic class

No polynomial lower bound on the nonzero \(\omega_J^{\max}\) is needed.

Put
\[
\tau=\frac{W_0}{2N_0}.
\]

The total mass of representatives with
\[
\omega_J^{\max}<\tau
\]
is strictly less than
\[
N_0\tau=\frac{W_0}{2}.
\]

Hence representatives with weight at least \(\tau\) carry at least
\[
W_0/2.
\]

Their weights lie in
\[
[\tau,W_0],
\]
a multiplicative range of at most
\[
2N_0.
\]

Partition that range into dyadic classes
\[
[2^r\tau,2^{r+1}\tau).
\]
There are at most
\[
\boxed{
R\le 1+\lceil\log_2(2N_0)\rceil
}
\tag{5}
\]
classes.

Therefore one class \(\mathcal D\) carries
\[
\boxed{
W_{\mathcal D}
\ge
\frac{W_0}{2R}
=
M^{-o(1)}W.
}
\tag{6}
\]

Write
\[
N=|\mathcal D|
\]
and let
\[
u
\]
be the lower endpoint of this dyadic class. Then every arm in
\(\mathcal D\) has
\[
\boxed{
u\le\omega_i<2u
}
\tag{7}
\]
and hence
\[
\boxed{
Nu\le W_{\mathcal D}<2Nu.
}
\tag{8}
\]

The logarithm in (6) is absorbed into \(M^{o(1)}\).

---

## 3. If the heavy class has only subpower support, we are in the concentration branch

If
\[
N=M^{o(1)},
\]
then (6) says a subpower number of **distinct full jet cells** already
carries
\[
M^{-o(1)}W
\]
mass.

Restoring the at most \(M^{o(1)}\) physical arms in each cell still leaves a
subpower physical family carrying a subpower fraction of the total mass.

This is exactly the concentrated-full-jet alternative isolated in C01's
weighted \(B_h\) checkpoint.

No prefix-tree theorem is needed on this branch.

Hence assume from now on that
\[
N
\]
is polynomially large.

---

## 4. Cardinality prefix tree on one comparable-weight class is automatically weighted

Use the full jet coordinates in their natural order.

For the nondegenerate branch \(D_c\ne0\), use
\[
J_{13}=(c_2,\ldots,c_{13}),
\]
so the tree depth is
\[
d=12.
\]

For the pure-cube branch \(D_c=0\), use
\[
J_{17}=(c_2,\ldots,c_{17}),
\]
so
\[
d=16.
\]

The \(N\) terminal jets in \(\mathcal D\) are distinct.

If every internal node had fewer than
\[
N^{1/d}
\]
children, the total number of leaves would be strictly less than
\[
(N^{1/d})^d=N,
\]
a contradiction.

Therefore some prefix node has at least
\[
\boxed{
K_0:=\lfloor N^{1/d}\rfloor
}
\tag{9}
\]
distinct children, up to an absolute harmless adjustment when \(N\) is
small.

Choose exactly one representative arm below each of \(K_0\) children.

All chosen arms:

- have the same lower jet prefix;
- first differ at one common order \(m\);
- have pairwise distinct \(c_m\)-values.

By (7), their retained mass is at least
\[
W_{\rm ord}
\ge
K_0u.
\tag{10}
\]

Using (8),
\[
u>\frac{W_{\mathcal D}}{2N}.
\]
Thus
\[
\boxed{
W_{\rm ord}
\ge
\frac12
N^{-1+1/d}
W_{\mathcal D}.
}
\tag{11}
\]

Since \(N\le L\) and the exponent is negative,
\[
N^{-1+1/d}
\ge
L^{-1+1/d}.
\]
Combining with (6),
\[
\boxed{
W_{\rm ord}
\ge
M^{-o(1)}
L^{-1+1/d}W.
}
\tag{12}
\]

This proves (1).

The selected arms inherit every common-boundary, exact-level, root-private,
row-colour and B03/C06 clean-chart property of the original theta.

---

## 5. Combine with the already-proved weighted \(B_h\) partition

C01 proves that a set of
\[
K_0
\]
distinct return colours can be partitioned into
\[
O_h\!\left(
K_0^{\,1-\frac1{2h-1}}
\right)
\]
\(B_h\)-sets.

Hence one \(B_h\) block keeps at least
\[
c_h
K_0^{-1+\frac1{2h-1}}
W_{\rm ord}.
\tag{13}
\]

Because
\[
K_0\asymp N^{1/d},
\]
(11) and (13) give
\[
\begin{aligned}
W_{B_h}
&\ge
M^{-o(1)}
W_{\mathcal D}
N^{-1+\frac1d}
N^{-\frac1d\left(1-\frac1{2h-1}\right)}
\\
&=
M^{-o(1)}
W_{\mathcal D}
N^{-1+\frac1{d(2h-1)}}.
\end{aligned}
\]

Using \(N\le L\) and (6),
\[
\boxed{
W_{B_h}
\ge
M^{-o(1)}
L^{-1+\frac1{d(2h-1)}}W.
}
\tag{14}
\]

This is (2).

For \(h=2\),
\[
-1+\frac1{3d}.
\]

Thus:

### \(D_c\ne0\), \(d=12\)
\[
\boxed{
W_{\rm Sid}
\ge
M^{-o(1)}
L^{-35/36}W.
}
\tag{15}
\]

### \(D_c=0\), \(d=16\)
\[
\boxed{
W_{\rm Sid}
\ge
M^{-o(1)}
L^{-47/48}W.
}
\tag{16}
\]

---

## 6. Exact weighted return moment

On the selected \(B_h\) block, C01's existing theorem applies with the
original complex arm coefficients.

If
\[
\omega_i=|w_i|^2,
\]
then
\[
\frac1p\sum_{\xi}
\left|
\sum_i w_i e_p(\xi c_m(F_i))
\right|^{2h}
\le
h!
\left(\sum_i|w_i|^2\right)^h.
\tag{17}
\]

For \(h=2\),
\[
\boxed{
\frac1p\sum_\xi
\left|
\sum_i w_i e_p(\xi c_m(F_i))
\right|^4
\le
2
\left(\sum_i|w_i|^2\right)^2.
}
\tag{18}
\]

No weighted/unweighted mismatch remains in either the prefix or Sidon
extraction.

Operator placement of the new frequency for \(m>2\) remains a separate
issue and is not claimed here.

---

## 7. Comparison with checkpoint 55

Checkpoint 55 gives a different weighted theorem:

- it works directly with the noncommutative full relative \(J_{17}\) group;
- it retains \(L^{-2/3}M^{-o(1)}\) mass;
- it makes full relative-jet collision energy diagonal;
- but it does **not** produce one scalar first-return coefficient already
  suitable for C01's fixed-order moment framework.

The present checkpoint instead closes the exact missing step in C01's
existing fixed-order route.

Thus the two results are complementary:

\[
\boxed{
\begin{array}{ll}
\text{CP55:}&
\text{stronger mass, full-jet deterministic collision;}\\
\text{CP56:}&
\text{weaker mass, but one genuine fixed first-return order.}
\end{array}
}
\]

---

## 8. What remains after this checkpoint

The weighted extraction problem is closed.

The higher-return branch is now reduced entirely to operator/cycle placement:

- \(m=2\): already placed in the existing first B04 voltage frequency;
- \(m=5\): second additive voltage; deterministic exact-determinant transfer
  exists, but no existing spectral reindex;
- \(m=8\): Heisenberg central return;
- \(m=10\) on \(D_c\ne0\): exact additive voltage
  \(\mathcal A_{10}\);
- higher orders up to 13 or 17: deterministic conflict colours unless a
  physical spectral placement is separately proved.

The next C04 work should therefore **not** revisit weighted prefix or
weighted Sidon extraction.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
