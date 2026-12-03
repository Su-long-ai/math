# C02 checkpoint 28 — record transitions form a mixed-selector B04 ladder; only crossed zero-defect splices obstruct the lift

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact role dictionary, selector criterion, and multilevel-voltage interface. Scalar eighth remains open.

Checkpoints 24--27 work on the physical **record graph**:

- a vertex is one signed record \(q\) at fixed exact level \(t_0\);
- an edge \(q_iq_{i+1}\) is one covariance transition;
- its exact switching frequency is \(\tau_i\).

The existing B04 monodromy theory instead works on physical root edges of
the form
\[
(D,C,A,B),
\]
with exact edge level
\[
P(A)-P(B)-P(C)+P(D).
\]

This checkpoint gives the exact dictionary between the two levels.

Every record transition produces **two** B04 edges, one from its alternate
outer pair transition and one from its alternate inner pair transition.
The record itself is a third, vertical B04 edge joining those two layers.

Therefore a record cycle is an exact two-layer B04 ladder.

Except for one explicitly classified zero-defect splice, one may choose
outer/inner horizontally edge by edge and obtain a fully generic closed B04
path.  On that path, B04's multilevel voltage becomes a genuine
non-coboundary relation involving the pairwise distinct exact
\(\tau_i\)'s.

## 1. Alternate pair coordinates of one record

Work after depressed-cubic normalization
\[
P_\kappa(x)=x^3+\kappa x.
\]

Let
\[
q_i=(U_i,V_i)
\]
be a physical record at the fixed exact nonzero level
\[
T(U_i)-T(V_i)=t_0,
\tag{1}
\]
with
\[
U_i=(a_i,b_i),
\qquad
V_i=(c_i,d_i).
\]

Write the pair sums
\[
S_i^U=a_i+b_i,
\qquad
S_i^V=c_i+d_i,
\tag{2}
\]
and the record projected defect
\[
\boxed{
H_i=S_i^U-S_i^V.
}
\tag{3}
\]

For a record transition
\[
q_i\longrightarrow q_{i+1}
\]
define
\[
u_i=S_{i+1}^U-S_i^U,
\qquad
v_i=S_{i+1}^V-S_i^V.
\tag{4}
\]

Since both pair transitions have the same exact switching frequency,
\[
T(U_{i+1})-T(U_i)
=
T(V_{i+1})-T(V_i)
=
\boxed{\tau_i}.
\tag{5}
\]

The C02 projected-off-diagonal condition is
\[
H_{i+1}\ne H_i.
\]
By (3)--(4),
\[
\boxed{
u_i-v_i=H_{i+1}-H_i\ne0.
}
\tag{6}
\]

Hence
\[
\boxed{
(u_i,v_i)\ne(0,0)
}
\tag{7}
\]
on every live edge.

## 2. Outer record transition as one B04 edge

For the outer transition
\[
U_i=(a_i,b_i)
\longrightarrow
U_{i+1}=(a_{i+1},b_{i+1}),
\]
define the B04 record
\[
\boxed{
e_i^U:
(D,C,A,B)
=
(a_{i+1},a_i,b_{i+1},b_i).
}
\tag{8}
\]

Its exact B04 level is
\[
\begin{aligned}
t(e_i^U)
&=
P(A)-P(B)-P(C)+P(D)\\
&=
P(b_{i+1})-P(b_i)-P(a_i)+P(a_{i+1})\\
&=
T(U_{i+1})-T(U_i)\\
&=
\boxed{\tau_i}.
\end{aligned}
\tag{9}
\]

Its B04 graph edge is
\[
a_{i+1}\longrightarrow a_i.
\]

The standard B04 invariants are
\[
r_i^U=C-D=a_i-a_{i+1},
\tag{10}
\]
\[
j_i^U=A-B=b_{i+1}-b_i,
\tag{11}
\]
and
\[
\boxed{
h_i^U=j_i^U-r_i^U
=
u_i.
}
\tag{12}
\]

Because adjacent covariance records are endpoint-disjoint,
\[
r_i^U\ne0,
\qquad
j_i^U\ne0.
\]

Thus the only genericity failure of the outer horizontal B04 edge is exactly
\[
u_i=0.
\]

## 3. Inner transition as one B04 edge

Likewise define
\[
\boxed{
e_i^V:
(D,C,A,B)
=
(c_{i+1},c_i,d_{i+1},d_i).
}
\tag{13}
\]

Then
\[
\boxed{
t(e_i^V)=\tau_i,
}
\tag{14}
\]
and
\[
r_i^V=c_i-c_{i+1},
\tag{15}
\]
\[
j_i^V=d_{i+1}-d_i,
\tag{16}
\]
\[
\boxed{
h_i^V=v_i.
}
\tag{17}
\]

Again endpoint-disjointness gives
\[
r_i^Vj_i^V\ne0.
\]

Therefore the inner horizontal edge is generic exactly when
\[
v_i\ne0.
\]

By (7), every record transition has at least one generic horizontal
selector.

## 4. The record itself is the vertical B04 edge

The fixed-level record \(q_i\) gives
\[
\boxed{
e_i^{\rm vert}:
(D,C,A,B)
=
(a_i,c_i,b_i,d_i).
}
\tag{18}
\]

Its exact level is
\[
\begin{aligned}
t(e_i^{\rm vert})
&=
P(b_i)-P(d_i)-P(c_i)+P(a_i)\\
&=
T(U_i)-T(V_i)\\
&=
\boxed{t_0}.
\end{aligned}
\tag{19}
\]

The B04 graph edge is
\[
a_i\longrightarrow c_i,
\]
with
\[
r_i^{\rm vert}=c_i-a_i,
\tag{20}
\]
\[
j_i^{\rm vert}=b_i-d_i,
\tag{21}
\]
and
\[
\boxed{
h_i^{\rm vert}
=
j_i^{\rm vert}-r_i^{\rm vert}
=
H_i.
}
\tag{22}
\]

So changing from outer to inner selector at record \(q_i\) is possible
inside the generic B04 chart exactly when
\[
H_i\ne0.
\]

## 5. Mixed selector word

Let
\[
\sigma_i\in\{U,V\}
\]
choose the horizontal B04 edge representing record transition
\[
q_i\leftrightarrow q_{i+1}.
\]

A selector word is **generic** if

1. the chosen horizontal shift is nonzero:
   \[
   \sigma_i=U\Rightarrow u_i\ne0,
   \qquad
   \sigma_i=V\Rightarrow v_i\ne0;
   \tag{23}
   \]
2. whenever the selector changes at record \(q_i\),
   the vertical connector is generic:
   \[
   \sigma_{i-1}\ne\sigma_i
   \Rightarrow
   H_i\ne0.
   \tag{24}
   \]

With these conditions, the selected horizontal B04 edges and the necessary
vertical edges concatenate to one closed generic B04 path.

The horizontal edge levels are the exact switching frequencies
\[
\tau_i,
\]
while every vertical connector has level
\[
t_0.
\]

## 6. Zero-defect vertices are isolated

If
\[
H_i=H_{i+1}=0,
\]
then
\[
H_{i+1}-H_i=0,
\]
contradicting the projected-off-diagonal condition (6).

Therefore
\[
\boxed{
H_i=0
\text{ vertices are never adjacent on the live record cycle.}
}
\tag{25}
\]

At a vertex with \(H_i\ne0\), changing selector is always permitted.
Thus every possible selector obstruction is localized to an isolated
zero-defect record.

## 7. Exact classification of selector failure

At an isolated vertex
\[
H_i=0,
\]
condition (24) forces
\[
\sigma_{i-1}=\sigma_i.
\tag{26}
\]

A conflict occurs only if the left and right horizontal edges force
opposite selectors.

There are exactly two possibilities.

### Crossed pattern A
\[
\boxed{
u_{i-1}=0,
\qquad
v_i=0.
}
\tag{27}
\]

The left edge cannot use \(U\), so it forces \(V\).
The right edge cannot use \(V\), so it forces \(U\).
No generic vertical connector is available because \(H_i=0\).

### Crossed pattern B
\[
\boxed{
v_{i-1}=0,
\qquad
u_i=0.
}
\tag{28}
\]

This forces \(U\) on the left and \(V\) on the right.

If neither (27) nor (28) occurs at any zero-defect vertex, a generic selector
word exists.  One may choose selectors greedily between the isolated
zero-defect vertices and use vertical connectors at every nonzero-defect
switch.

Thus:

> **Mixed-selector criterion.**  
> A projected-off-diagonal record cycle fails to lift to a generic mixed
> B04 path if and only if it contains one of the two crossed
> zero-defect splice patterns (27)--(28).

## 8. Crossed splice has divisor-sparse common pair sum

Consider pattern A.  Since
\[
u_{i-1}=0,
\]
\[
S_{i-1}^U=S_i^U.
\]
Since
\[
H_i=0,
\]
\[
S_i^U=S_i^V.
\]
Since
\[
v_i=0,
\]
\[
S_i^V=S_{i+1}^V.
\]

Therefore
\[
\boxed{
S_{i-1}^U
=
S_i^U
=
S_i^V
=
S_{i+1}^V
=:S.
}
\tag{29}
\]

Pattern B gives the analogous equality with \(U,V\) interchanged.

At the middle record \(q_i\),
\[
H_i=0,
\]
so its outer and inner pair states have the same sum \(S\).  Write their
products as
\[
\rho_U,\rho_V.
\]

For the depressed cubic,
\[
T(S,\rho)=S^3-3S\rho+\kappa S.
\]
Hence the fixed nonzero record level is
\[
\begin{aligned}
t_0
&=
T(U_i)-T(V_i)\\
&=
-3S(\rho_U-\rho_V).
\end{aligned}
\]

Thus
\[
\boxed{
3S\mid t_0
}
\tag{30}
\]
in the exact integer sense after the fixed affine normalization.

Since \(t_0\) has polynomial height,
the common sum \(S\) lies in only
\[
\boxed{
M^{o(1)}
}
\tag{31}
\]
possible exact values.

Therefore every failure of the generic selector is concentrated on a
divisor-sparse family of exact pair sums.

This does not yet bound the number of physical records on one such sum; it
is a structural reduction, not a completed charge.

## 9. Multilevel B04 voltage on a mixed-selector cycle

Assume now that a generic selector word exists.

Traverse the resulting closed B04 path and let
\[
\varepsilon_e\in\{\pm1\}
\]
record whether each physical B04 edge is traversed in its native direction.

B04 checkpoint 21 gives the all-unity return criterion
\[
\boxed{
\sum_{e}
\varepsilon_e
t(e)\frac{r(e)}{h(e)}
=
0.
}
\tag{32}
\]

Separating horizontal and vertical edges,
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
\tag{33}
\]

This is an exact rational identity.

It is not a coboundary consequence of
\[
\sum_i\tau_i=0
\]
or
\[
\sum_iJ_i=0.
\]

For a constant selector, the vertical term vanishes.  In particular:

### all-outer generic cycle
\[
\boxed{
\sum_i
\varepsilon_i
\tau_i
\frac{a_i-a_{i+1}}{u_i}
=
0;
}
\tag{34}
\]

### all-inner generic cycle
\[
\boxed{
\sum_i
\varepsilon_i
\tau_i
\frac{c_i-c_{i+1}}{v_i}
=
0.
}
\tag{35}
\]

If (33) is nonzero, the B04 return germ is nonidentity and checkpoint 10
gives exact drift
\[
\Delta=\frac{3}{h_{\rm in}}V
\]
with \(V\) the left side of (33).

## 10. Why this is the correct non-coboundary successor

Checkpoint 25 proved that
\[
(\tau,J)
\]
is a two-dimensional record-potential difference, so its cycle sums vanish
tautologically.

Equation (33) contains the exact edge levels \(\tau_i\) multiplied by
physical secant ratios
\[
r/h
\]
and, at selector switches, the fixed record level \(t_0\) multiplied by
vertical secant ratios.

These ratios depend on the actual physical root realization and are not
vertex-potential differences on the record graph.

Thus (33) is the first exact interface that combines

- the pairwise distinct exact \(\tau_i\) supplied by checkpoint 24/26;
- one common physical record-cycle word;
- the genuine B04 noncommuting switch geometry.

## 11. Live split

Every clean record cycle from the packing now falls into one of two classes.

### Generic-selector cycles
They admit the mixed B04 lift and therefore carry the exact non-coboundary
voltage (33).  The next task is to show that a fixed shared anchor and fixed
coarse edge code give only subpower-many zero-voltage words.

### Crossed-zero splice cycles
They contain (27) or (28), hence one exact common pair sum
\[
S\mid t_0
\]
from a divisor-sparse menu.

The next task for this branch is a physical fibre theorem for one fixed
crossed splice sum \(S\), retaining the original row normalization.

No scalar-eighth closure is claimed.
