# C04 checkpoint 61 — physical inverse-shape identity has constant conflict degree on generic-cubic hard theta

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED physical pullback of the CP60 opposite-sign identity family. Scalar eighth remains OPEN at the remaining non-redundant common-unit-germ mechanisms.

Checkpoint 60 found a genuine two-dimensional abstract selected-unit identity
family for two consecutive opposite-level B04 edges:
\[
(B_2,L_2,-K)
=
(B_1,-B_1-L_1,-K).
\]

Abstractly this is large.

On an actual physical path it is not.

After the standard affine normalization to
\[
P_\kappa(X)=X^3+\kappa X,
\qquad \kappa\ne0
\]
(the generic-cubic branch \(D_c\ne0\)), fix one physical B04 edge
\[
e_1=(D,C,A,B)
\]
of exact level \(t\ne0\).  Let
\[
r=C-D,\qquad j=A-B,
\]
so on the live chart
\[
rj(j-r)\ne0.
\]

Let the next path edge be
\[
e_2=(C,E,A_2,B_2)
\]
with exact level \(-t\).

If \(e_2\) lies in the CP60 inverse-shape family of \(e_1\), then after
putting
\[
\lambda=\frac{E-C}{C-D},
\]
the entire second physical edge is forced:
\[
\boxed{
E=C+\lambda(C-D),
}
\tag{1}
\]
\[
\boxed{
A_2=C+\lambda(C-B),
\qquad
B_2=C+\lambda(C-A).
}
\tag{2}
\]

The exact opposite-level condition factors as
\[
\boxed{
t(e_1)+t(e_2)
=
(\lambda+1)Q_{e_1,C}(\lambda),
}
\tag{3}
\]
where \(Q\) is quadratic.

The root
\[
\lambda=-1
\]
is the literal physical reversal
\[
e_2=(C,D,B,A)
\]
of the first edge, so it is forbidden on a root-private theta.

Except at a sharply classified critical-anchor locus, the quadratic
\(Q\) is nonzero.  Therefore:

\[
\boxed{
\text{one physical hard-theta edge has at most two root-private
inverse-shape successors.}
}
\tag{4}
\]

The only way \(Q\equiv0\) is:

1. the shared graph root is critical,
   \[
   P_\kappa'(C)=3C^2+\kappa=0;
   \]
2. and the first edge shape lies in one absolute finite algebraic menu.

The retained first-prime support has at most one actual root in each residue
class, while \(P_\kappa'\) has at most two roots modulo \(p\).  Thus at a
private internal turn of the hard theta, the exceptional critical-anchor
branch affects only \(O(1)\) arms globally.

Consequently, after deleting \(O(1)\) exceptional arms, the CP60
shape-inverse selected-unit identity relation is a bounded-degree conflict
relation on the physical hard theta.

This pays the only positive-dimensional constant-germ family inside the
opposite-sign redundant-equation mechanism.

---

## 1. Physical shape coordinates

For a native physical B04 edge
\[
e=(D,C,A,B),
\]
write
\[
r=C-D,
\qquad
j=A-B.
\]

The canonical unit-germ shape coordinates used in CP60 are
\[
\boxed{
\alpha=\frac jr,
\qquad
B_{\rm sh}=\alpha-1,
\qquad
L=\frac{B-D}{r}.
}
\tag{5}
\]

The live chart is
\[
r\ne0,\qquad j\ne0,\qquad j\ne r,
\]
equivalently
\[
\alpha B_{\rm sh}\ne0.
\]

---

## 2. Pull back the inverse-shape relation

For the first edge put
\[
r_1=C-D,\qquad
j_1=A-B.
\]

For the second edge
\[
e_2=(C,E,A_2,B_2)
\]
put
\[
r_2=E-C,\qquad
j_2=A_2-B_2.
\]

CP60's inverse-shape relation says
\[
\alpha_2=\alpha_1
\]
and
\[
L_2=1-\alpha_1-L_1.
\tag{6}
\]

Set
\[
\lambda=\frac{r_2}{r_1}.
\]

Then
\[
j_2=\lambda j_1.
\tag{7}
\]

Also
\[
\frac{B_2-C}{r_2}
=
1-\frac{j_1}{r_1}
-\frac{B-D}{r_1}.
\]

Using
\[
r_1=C-D,\qquad j_1=A-B,
\]
the right side simplifies to
\[
\frac{C-A}{r_1}.
\]

Therefore
\[
B_2-C
=
\lambda(C-A).
\]

Adding \(j_2=\lambda(A-B)\),
\[
A_2-C
=
\lambda(C-B).
\]

This proves (1)--(2).

Thus one fixed physical first edge leaves only the single parameter
\(\lambda\).

---

## 3. Exact opposite-level equation

Introduce offsets from the shared graph root \(C\):
\[
u=A-C,
\qquad
v=B-C,
\qquad
r=C-D.
\]

Then
\[
j=u-v,
\qquad
h:=j-r=u-v-r\ne0.
\tag{8}
\]

The second edge becomes
\[
E=C+\lambda r,
\]
\[
A_2=C-\lambda v,
\qquad
B_2=C-\lambda u.
\tag{9}
\]

For
\[
P_\kappa(X)=X^3+\kappa X,
\]
a direct exact expansion gives
\[
\boxed{
t(e_1)+t(e_2)
=
(\lambda+1)
\left(
H_3\lambda^2
-(3CS_2+H_3)\lambda
+
P_\kappa'(C)h+3CS_2+H_3
\right),
}
\tag{10}
\]
where
\[
\boxed{
S_2=r^2+u^2-v^2,
\qquad
H_3=u^3-v^3-r^3.
}
\tag{11}
\]

Hence
\[
Q_{e_1,C}(\lambda)
=
H_3\lambda^2
-(3CS_2+H_3)\lambda
+
P_\kappa'(C)h+3CS_2+H_3.
\tag{12}
\]

---

## 4. The universal root is literal physical backtracking

Put
\[
\lambda=-1.
\]

Then (9) gives
\[
E=D,\qquad
A_2=B,\qquad
B_2=A.
\]

So
\[
\boxed{
e_2=(C,D,B,A),
}
\tag{13}
\]
the same physical four-root edge traversed in reverse.

It shares all four physical roots with \(e_1\).

Every hard-theta arm is internally root-private, so (13) is excluded.

Therefore root-private inverse-shape continuation can use only roots of the
quadratic \(Q\).

---

## 5. When can the quadratic vanish identically?

Because
\[
h\ne0,
\]
all three coefficients of (12) vanish iff
\[
H_3=0,
\tag{14}
\]
\[
C S_2=0,
\tag{15}
\]
and
\[
P_\kappa'(C)=3C^2+\kappa=0.
\tag{16}
\]

On the generic-cubic branch
\[
\kappa\ne0.
\]

Equation (16) then implies
\[
C\ne0.
\]
Hence (15) gives
\[
S_2=0.
\tag{17}
\]

Normalize by \(r\ne0\):
\[
x=\frac ur,\qquad y=\frac vr.
\]

Equations (14),(17) become
\[
x^3-y^3-1=0,
\tag{18}
\]
\[
x^2-y^2+1=0.
\tag{19}
\]

Eliminating \(y\),
\[
\boxed{
x^2(3x^2+2x+3)=0.
}
\tag{20}
\]

The \(x=0\) solution gives
\[
y=-1
\]
and hence
\[
\alpha=\frac{j}{r}=x-y=1,
\]
which is the excluded non-live branch \(B_{\rm sh}=0\).

The remaining live possibilities satisfy
\[
\boxed{
3x^2+2x+3=0,
\qquad
y=\frac{1-x}{2}.
}
\tag{21}
\]

Thus even at a critical shared anchor, \(Q\equiv0\) requires one of at most
two absolute normalized first-edge shapes.

So the complete exceptional menu is
\[
\boxed{
P_\kappa'(C)=0
\quad\text{and}\quad
(x,y)\text{ satisfies (21).}
}
\tag{22}
\]

---

## 6. Conflict degree off the critical locus

If (22) fails, \(Q\) is a nonzero polynomial of degree at most two.

Hence there are at most two values
\[
\lambda
\]
other than the already-deleted physical reversal which can give exact level
\(-t\).

For every such \(\lambda\), equations (1)--(2) determine
\[
(E,A_2,B_2)
\]
uniquely.

Therefore
\[
\boxed{
\deg_{\rm inv}(e_1)\le2
}
\tag{23}
\]
for root-private inverse-shape successors at a nonexceptional internal turn.

The reverse-degree statement is identical by reversing the two-edge path.

Thus the inverse-shape conflict graph has bounded bipartite degree.

---

## 7. Critical-anchor exceptional arms are negligible on the retained theta

The first-prime generic-secants cleanup already works on an actual root set
whose residues modulo \(p\) are pairwise distinct.

For the depressed cubic,
\[
P_\kappa'(X)=3X^2+\kappa
\]
has at most two residue roots.

Therefore the retained actual root set contains at most
\[
\boxed{2}
\tag{24}
\]
physical roots with
\[
P_\kappa'(C)\equiv0\pmod p.
\]

Choose any genuinely internal turn position in a hard-theta arm.

Distinct theta arms have private internal graph roots at that position.

Hence at most two arms can use a critical shared graph root there.

Deleting those \(O(1)\) arms preserves every polynomial theta exponent and
all reciprocal-row weights up to a negligible amount.

For the special shortest two-edge carrier, the rooted-book selected-germ
degree theorem CP72/73 already handles the selected unit germ directly, so
no internal-turn deletion is needed.

---

## 8. Weighted Schur consequence

After the \(O(1)\) critical-arm deletion, let
\[
K_{\rm inv}(e,f)
\]
be any complex matrix supported on the physical inverse-shape relation with
\[
|K_{\rm inv}(e,f)|\le1.
\]

By (23), forward and reverse degrees are at most two.

Therefore
\[
\boxed{
\|K_{\rm inv}\|_{2\to2}\le2.
}
\tag{25}
\]

Arbitrary reciprocal-row square-root amplitudes and unit phases only reduce
the corresponding weighted Schur norm after the usual normalization.

Thus the genuine positive-dimensional selected-unit identity family from
CP60 is harmless as a physical local conflict on the generic-cubic hard
theta.

---

## 9. Exact scope

This checkpoint pays:

- the full CP60 opposite-sign **redundant-equation** identity family;
- its physical backtracking root;
- its only possible generic-cubic critical-anchor degeneration.

It does **not** classify every possible way a long selected unit return germ
can be the identity.

Non-redundant multi-edge factorization/common-branch mechanisms remain
possible.

So CP61 narrows the full-series obstruction but does not close it.

The pure-cube branch
\[
\kappa=0
\]
is also separate: the critical anchor \(C=0\) can support a larger algebraic
degeneration and must be treated with the pure-cube \(J_{17}\)/full-series
machinery.

---

## 10. Successor

Return to the edge-disjoint return packing after deleting the bounded
inverse-shape conflicts.

The next highest-value target is now:

> classify a selected-unit identity word with no adjacent inverse-shape
> cancellation.

Equivalently, prove that every remaining identity word forces either

1. a nonredundant two-edge factorization on one adjacent block;
2. an edge-like-prefix exceptional component from CP59;
3. or a genuine higher-length relation visible in the full correspondence.

No further work is needed on the abstract CP60 inverse family for
\(D_c\ne0\).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
