# C01 checkpoint 05 — one-anchor row injectivity lowers the reverse-load threshold to sqrt(n)

**Status: PROVED stronger dyadic reverse-degree bound. The scalar eighth remains OPEN.**

This sharpens checkpoints/c01-dyadic-reverse-degree-medium-row-closure.md.
The previous dyadic count used only the global number of rows. Once the
compressed alternate inner endpoint is fixed, the standard A01 cleanup
\(P(A_p)\bmod p\) injective gives a stronger one-anchor fact: a compatible
original row \(g\) determines the entire first alternate outer pair and
therefore its exact level \(t\), up to \(M^{o(1)}\) physical multiplicity.

The resulting pointwise reverse degree is
\[
\boxed{
D_{G,H}(V)\ll M^{o(1)}\frac{n}{GH}.
}
\]
Hence every dyadic block with \(GH\ge n^{1+o(1)}\) is Schur-paid; in the
balanced case the closed threshold improves from \(R\ge n^{2/3+o(1)}\) to
\(R\ge n^{1/2+o(1)}\).

---

## 1. Exact alternate coordinates

Fix one good first prime \(p\), and retain the standard A01 root core on
which
\[
P:A_p\longrightarrow \mathbf F_p
\]
is injective (up to the already absorbed bounded role/lift multiplicity).

Fix the compressed alternate inner endpoint
\[
V=(V_0,V_1),
\qquad
V_0=(y,x'),\quad V_1=(v',u).
\]
A live alternate outer endpoint has
\[
U_0=(x,y'),\qquad U_1=(u',v),
\]
and exact opposite levels
\[
T(U_0)-T(V_0)=t,\qquad
T(V_1)-T(U_1)=t,
\qquad p\mid t\ne0.
\tag{1}
\]

The original A01 rows are
\[
g\equiv P(x)-P(y)\pmod p,
\qquad
h\equiv P(u)-P(v)\pmod p.
\tag{2}
\]

---

## 2. Fixed \(V_0\) and \(g\) determine \(U_0\) modulo bounded multiplicity

From (2),
\[
P(x)\equiv P(y)+g\pmod p.
\tag{3}
\]
Since \(y\) is fixed by \(V_0\) and \(P\) is injective on the retained
root core, (3) determines \(x\) uniquely on that core (or with only the
already-paid \(M^{o(1)}\) physical multiplicity if one keeps the looser
lift convention).

Now reduce the first equation of (1) modulo \(p\):
\[
P(x)+P(y')-P(y)-P(x')\equiv0\pmod p.
\]
Using (3),
\[
\boxed{
P(y')\equiv P(x')-g\pmod p.
}
\tag{4}
\]
Again \(P\)-injectivity determines \(y'\).

Thus
\[
\boxed{
(V_0,g)\quad\text{determines}\quad U_0=(x,y')
\quad\text{up to }M^{o(1)}.
}
\tag{5}
\]

In particular the exact integer
\[
\boxed{
t=T(U_0)-T(V_0)
}
\tag{6}
\]
is also determined up to the same subpower multiplicity.

This is stronger than merely saying that, for a fixed \(t\), only
\(M^{o(1)}\) rows occur. It says that for a fixed compressed inner
anchor, one original row cannot support polynomially many different exact
levels.

The symmetric statement holds for \((V_1,h)\): from
\(h\equiv P(u)-P(v)\) and \(p\mid t\), the roots \(v,u'\), and hence \(t\),
are determined up to \(M^{o(1)}\).

---

## 3. At most \(n^{1+o(1)}\) exact levels hit one compressed inner endpoint

As \(g\) varies, (3) injects the compatible rows into the physical root
choice \(x\in A_p\). Therefore
\[
\boxed{
\#\{g:\exists\text{ live atom incident to }V\}
\le n^{1+o(1)}.
}
\tag{7}
\]
By (6), the number of exact levels generated from these rows is also
\[
\boxed{
\#\{t:\exists\text{ live atom incident to }V\}
\le n^{1+o(1)}.
}
\tag{8}
\]

For one fixed \(t\), both exact pair scores
\[
T(U_0)=T(V_0)+t,\qquad
T(U_1)=T(V_1)-t
\]
are fixed. The positive cubic two-sum fibre theorem leaves only
\(M^{o(1)}\) physical choices for each pair vertex. All finite
pairing/orientation/A02/B09-code multiplicities are already exponent zero.

Consequently
\[
\boxed{
\#\{(U,t):U\leftrightarrow V\}
\le n^{1+o(1)}.
}
\tag{9}
\]

This statement retains exact \(t\); no sum over B09 phase slices is used.

---

## 4. Insert the original dyadic row weights

Restrict to
\[
N_g\asymp G,\qquad N_h\asymp H.
\]
Every physical atom carries the original full row weight
\[
\frac1{N_gN_h}\asymp\frac1{GH}.
\]
Therefore checkpoint 03's reverse weighted degree satisfies
\[
\boxed{
D_{G,H}(V)
\ll
M^{o(1)}\frac{n}{GH}.
}
\tag{10}
\]

The joint row/column Schur criterion requires
\(D_{G,H}(V)\le M^{o(1)}\). Hence every block with
\[
\boxed{
GH\ge n^{1+o(1)}
}
\tag{11}
\]
is closed.

For balanced rows \(G\asymp H\asymp R\),
\[
\boxed{
R\ge n^{1/2+o(1)}
}
\tag{12}
\]
is therefore paid.

This strictly improves the earlier sufficient region
\[
GH\max(G,H)\ge n^{2+o(1)}
\]
and its balanced \(R\ge n^{2/3+o(1)}\) threshold.

---

## 5. Exact residual box

C01 may now restrict the reverse-load obstruction to
\[
\boxed{
2\le G,H<n^{1-o(1)},\qquad GH<n^{1+o(1)}.
}
\tag{13}
\]
In the balanced case,
\[
R<n^{1/2+o(1)}.
\]

This is also compatible with the maximal-excess self-bootstrap, whose live
rows can be much smaller. Thus (10) is a genuine reduction, not yet a
contradiction.

---

## 6. Why the argument is not double-counting the A01 one-anchor theorem

The usual checkpoint-11 one-anchor bound says a prime divisibility class
can contain \(n^{1+o(1)}\) inner pair vertices while exact \(t\) varies.

Here the inner pair \(V_0\) itself is fixed. Equations (3)--(6) instead
show that varying the original row \(g\) parametrizes the exact levels
through a near-injective physical-root map. The two statements are
different directions of the same alternate-pairing geometry.

No class-square saving has been claimed beyond this support bound.

---

## 7. Successor

The only pointwise reverse-load region left is \(GH<n^{1+o(1)}\).
A further pointwise counting argument cannot get the needed power from the
one-anchor support size alone, because linear matching controls are allowed.

The next attack should therefore use a **second moment of the reverse
loads**:
\[
\sum_V D_{G,H}(V)^2,
\]
expand two atoms meeting the same compressed inner endpoint, and use the
anchored B03 label
\[
(w,k,m,U,V)
\]
with its true fibre \(\le4\), not the false anchor-free subpower fibre.
A fixed-power excess must then be converted into a genuine two-label
rectangle / \(C_4\), where the new C04 two-label rigidity can be applied.

No global STATUS.md or HANDOFF.md edit is made.
