# C04 checkpoint 68 — root-scale graph-voltage menus exist inside one fixed native-product fibre

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED algebraic sharpness model for checkpoint 67's \(H_{\rm gr}\)-copy statistic. Not a scalar counterexample.

Checkpoint 67 shows that at fixed
\[
(\tau,w,H_{\rm gr})
\]
the true physical record graph has \(M^{o(1)}\) degree on both sides.  If the graph-voltage value is retained as an orthogonal Hilbert coordinate, the only possible copy loss comes from the number of distinct \(H_{\rm gr}\)-values incident to one fixed native product / score-shift source.

This checkpoint proves that no subpower bound on that menu is possible from the local cubic geometry alone.

For every sufficiently large good prime and any fixed clean source record \(q\), choose a smooth target alternate-score plane \(D\).  On the full residue-field physical surface
\[
P(a)+P(d)=D,
\qquad
P(b)+P(c)=D,
\]
after deleting the standard endpoint/zero/pole loci there are \(\Theta(p^2)\) clean target records.

Partition them by the genuine native product
\[
w=(A_d-A_q)(B_d-B_q)\in\mathbf F_p^\times.
\]
Some fixed nonzero \(w_0\) supports
\[
\Theta(p)
\]
clean target records.

Checkpoint 53 says that, on this same fixed
\[
(q,D,w_0),
\]
every fixed literal graph-voltage value \(H_{\rm gr}=H_0\) contains only \(O_P(1)\) target residues.

Therefore that single native-product fibre contains
\[
\boxed{\Omega_P(p)}
\]
different literal graph-voltage values.

Thus the \(H\)-forgetting copy norm in checkpoint 67 can genuinely be of root size.  A valid closure must use an already-present voltage modulation / relative-voltage coupling / global physical sparsity; it cannot follow from another local fixed-\(H\) fibre theorem.

---

## 1. Smooth target pair-score curve has root-scale size

Work with
\[
P(X)=X^3+\kappa X
\]
over a good field \(\mathbf F_p\), \(p>3\).

For one target alternate score \(D\), define
\[
\mathcal C_D:
\qquad
P(u)+P(v)=D.
\tag{1}
\]

A singular affine point must satisfy
\[
P'(u)=P'(v)=0.
\]
There are at most two critical values of \(u\) and two of \(v\), so only \(O_P(1)\) values of \(D\) can be singular.

Choose any smooth \(D\).

Its projective closure is a smooth plane cubic.  Hasse gives
\[
\#\overline{\mathcal C_D}(\mathbf F_p)
=
p+1+O(\sqrt p).
\]
Removing the at most three points at infinity,
\[
\boxed{
|\mathcal C_D(\mathbf F_p)|
=
p+O(\sqrt p).
}
\tag{2}
\]

Write
\[
N_D:=|\mathcal C_D(\mathbf F_p)|.
\]

---

## 2. Target records are the product of two copies

A target conditional record is
\[
d=(a,b,c,d_0)
\]
with alternate pair vertices
\[
U=(a,d_0),
\qquad
V=(b,c),
\]
both in \(\mathcal C_D\).

Thus before cleanliness restrictions there are
\[
N_D^2
=
p^2+O(p^{3/2})
\tag{3}
\]
ordered residue records.

The equality
\[
P(a)+P(d_0)
=
P(b)+P(c)
\]
automatically implies the original-row relation
\[
P(a)-P(b)
=
P(c)-P(d_0).
\tag{4}
\]

So these are genuine conditional-record residues, not an auxiliary Cartesian surrogate.

---

## 3. The native potential zeros cost only \(O(p)\)

Fix one clean physical source record \(q\), with native pair potentials
\[
A_q,\qquad B_q.
\]

On \(\mathcal C_D\), put
\[
A(U)=3(a^2+d_0^2),
\qquad
B(V)=3(b^2+c^2).
\tag{5}
\]

For fixed \(D,A_0\), the equations
\[
P(a)+P(d_0)=D,
\qquad
3(a^2+d_0^2)=A_0
\]
have at most six geometric points: the smooth cubic (1) cannot contain the degree-two potential curve, so Bézout applies.

Hence
\[
\#\{U:A(U)=A_q\}=O_P(1),
\qquad
\#\{V:B(V)=B_q\}=O_P(1).
\tag{6}
\]

Therefore the records with
\[
A(U)-A_q=0
\quad\text{or}\quad
B(V)-B_q=0
\]
contribute only
\[
O_P(p)
\tag{7}
\]
points of the product surface.

All remaining records have nonzero native product
\[
w=(A(U)-A_q)(B(V)-B_q)\ne0.
\tag{8}
\]

---

## 4. Standard physical cleanliness deletions also cost only \(O(p)\)

We may additionally require:

- all four target roots are distinct;
- no target root equals any of the four fixed source roots;
- the target original row in (4) is nonzero;
- neither crossed graph-voltage denominator vanishes.

Every failure has only \(O_P(p)\) records.

### 4.1 Root coincidences

Fixing one equality between two target root slots fixes one coordinate of one pair in terms of the other pair.  One free root remains, while each cubic pair-score equation has at most three companions.

Thus each prescribed target-target equality contributes \(O_P(p)\) records.

If one target root is required to equal one of the finitely many fixed source roots, its mate on \(\mathcal C_D\) has at most three choices, while the opposite pair has \(O(p)\) choices.  Again the cost is \(O_P(p)\).

### 4.2 Zero target original row

The condition
\[
P(a)=P(b)
\]
has at most three \(b\)-values for each \(a\).  Then \(d_0,c\) each have at most three choices from (1).  Hence
\[
O_P(p)
\]
records have zero original row.

### 4.3 Equal-gap graph-voltage poles

Let the two fixed source chord gaps be
\[
j_1,\qquad j_2.
\]

The first graph-voltage pole is
\[
a-b=j_1.
\]
Choose \(a\); then \(b\) is fixed, and the two pair-score equations leave at most three choices for each of \(d_0,c\).  Hence this pole lane has \(O_P(p)\) records.

The second pole lane is identical.

Checkpoint 51 independently pays these lanes in the actual operator; here we simply remove them to stay on checkpoint 53's finite-voltage chart.

---

## 5. There are \(\Theta(p^2)\) clean finite-voltage targets

Combining (3), (7) and the \(O_P(p)\) cleanliness losses,
\[
\boxed{
|\mathcal T_D^{\rm clean}(q)|
=
p^2+O_P(p^{3/2}).
}
\tag{9}
\]

In particular, for all sufficiently large \(p\),
\[
|\mathcal T_D^{\rm clean}(q)|
\ge c_Pp^2
\tag{10}
\]
for one fixed \(c_P>0\).

Every target in (10) has one nonzero native product value
\[
w\in\mathbf F_p^\times.
\]

---

## 6. Pigeonhole one native product with root-scale population

Partition (10) by \(w\).

There are at most \(p-1\) nonzero values, so some
\[
w_0\in\mathbf F_p^\times
\]
satisfies
\[
\boxed{
\#\{d\in\mathcal T_D^{\rm clean}(q):
w(q,d)=w_0\}
\ge
c_Pp.
}
\tag{11}
\]

This uses no incidence theorem and no assumption on the distribution of the potential map.

---

## 7. Checkpoint 53 forces root-scale many graph-voltage values

On the fixed
\[
(q,D,w_0)
\]
fibre, checkpoint 53 proves
\[
\boxed{
\#\{d:
H_{\rm gr}(q,d)=H_0\}
\le C_PM^{o(1)}
}
\tag{12}
\]
physically, with absolute residue-level constant \(C_P\) (crude bound \(180\)).

At residue level, combine (11)--(12):
\[
\#\{H_{\rm gr}(q,d):
w(q,d)=w_0\}
\ge
\frac{c_P}{C_P}\,p.
\tag{13}
\]

Hence
\[
\boxed{
\#H_{\rm gr}
=
\Omega_P(p)
}
\tag{14}
\]
inside one fixed-source, fixed-plane, fixed-native-product clean fibre.

This is exactly the copy statistic left in checkpoint 67.

---

## 8. Consequence for Hilbert-label synthesis

Checkpoint 67 resolves each
\[
(\tau,w,H)
\]
cell with subpower Schur degree.

One may therefore analyze into orthogonal \(H\)-coordinates at low local cost.

But (14) shows that, even before any adversarial root subset is chosen, the ambient cubic residue geometry may present
\[
\asymp p
\]
different \(H\)-coordinates at one fixed \((q,D,w)\).

The plain synthesis map
\[
(f_H)_H\mapsto\sum_H f_H
\]
has norm
\[
\sqrt{\#H}.
\]

Thus the geometric worst-case can be
\[
\boxed{
p^{1/2}
=
n^{1/2+o(1)}
}
\tag{15}
\]
at a root-scale first prime.

This is precisely the square-root copy loss that the projection-order no-go warns cannot be refunded by inserting voltage after coherent row synthesis.

---

## 9. Explicit finite-field regression

For
\[
P(X)=X^3+X,\qquad p=47,
\]
take the clean source record
\[
q=(0,1,3,14),
\]
whose original row is
\[
g=45
\]
and alternate score is
\[
C=32.
\]

Take the smooth nonzero target plane
\[
D=16.
\]

After imposing the cleanliness conditions used above, the exact finite-field enumeration finds a native product
\[
w_0=9
\]
with

- \(62\) clean target records;
- \(39\) distinct literal graph-voltage values;
- maximum observed fixed-\(H\) fibre \(4\).

The experiment is only a finite fixture; the proof of (14) is the counting argument above.

---

## 10. Scope

This is **not** a scalar counterexample.

The ambient construction uses the full residue-field pair-score curve.  An arbitrary physical \(n\)-point root set need not realize a positive fraction of those targets, and exact integer-lift / prime-bank provenance is not supplied by this checkpoint.

The result is a sharp **no-go for local geometry**:

\[
\boxed{
\text{fixed source + fixed plane + fixed native product}
\not\Rightarrow
\text{subpower graph-voltage menu}.
}
\]

Therefore the remaining closure must exploit something global that the ambient fixed-product surface does not encode:

- an already-present signed graph-voltage modulation before row synthesis;
- relative-voltage coupling between several physical sources/ports;
- exact-level / dual-prime coherence;
- or a global curve-poor arithmetic restriction on the actual root set.

Do not seek another absolute-\(H\) fibre theorem.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
