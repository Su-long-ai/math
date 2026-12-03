# C01 checkpoint — three independent companion edges fill the all-unity Heisenberg jet group

**Status: PROVED generic rank-three short-path return map. Scalar eighth remains OPEN.**

The preceding checkpoint identifies the truncated all-unity B04 jet group
through \(W^{-8}\) with the three-dimensional Heisenberg group
\[
\mathbb H
=
\{(C,E,Z)\},
\]
with multiplication
\[
(C,E,Z)\star(C',E',Z')
=
\left(
C+C',
E+E',
Z+Z'-\frac32(CE'-C'E)
\right).
\tag{1}
\]

This checkpoint proves the rank-three statement left as the exact
successor there.

Fix one clean graph skeleton of a physical path and allow the companion
pairs on three distinct graph edges to vary independently on their
nonzero exact-level cubic-difference curves.  Each edge gives one
irreducible algebraic curve in \(\mathbb H\).

The key fact is:

\[
\boxed{
\text{no such edge-jet curve is contained in a coset of a proper
positive-dimensional algebraic subgroup of }\mathbb H.
}
\tag{2}
\]

It follows by a general stabilizer argument that the product of the first
two edge curves has dimension two, and multiplying by the third has
dimension three.

Therefore on every generic fixed-graph-skeleton path component with at
least three independently variable companion edges,
\[
\boxed{
\operatorname{trdeg}
\mathbf k(\mathcal V_1,\mathcal V_2,\mathcal V_3)=3.
}
\tag{3}
\]

Equivalently the first three all-unity path coordinates give a dominant
map to the full Heisenberg jet group.

Combined with C06's finite fixed-boundary refined-turn decoder, a prescribed
full return-jet triple is generically codimension three in the short-theta
code.

---

## 1. The edge curve in the Heisenberg abelianization

Fix graph endpoints
\[
D,C,\qquad r=C-D\ne0,
\]
and one exact nonzero level \(t\).

Use
\[
S=A+B,\qquad
j=A-B,\qquad
G=C+D.
\]

Put the normalized shape variables
\[
\boxed{
x=\frac jr,
\qquad
y=\frac{S-G}{r}.
}
\tag{4}
\]

The companion cubic becomes, after division by a nonzero scalar,
\[
\boxed{
\mathcal F:
\quad
x^3+3xy^2+\mathfrak a\,xy+\mathfrak b\,x-\mathfrak k=0,
}
\tag{5}
\]
where
\[
\mathfrak a,\mathfrak b,\mathfrak k
\]
are constants determined by the fixed graph edge, exact level and ambient
cubic, with
\[
\mathfrak k\ne0
\]
on the clean nonzero-level branch.

The curve is irreducible by the standard nonzero cubic-difference theorem.

Strip the fixed nonzero scalar factors depending only on \(a,t\).  The
first two Heisenberg coordinates are
\[
\boxed{
X=\frac1{x-1},
}
\tag{6}
\]
and
\[
\boxed{
Y=\frac{xy}{(x-1)^3}.
}
\tag{7}
\]

Thus the abelianization projection of the physical edge-jet curve is
\[
\mathcal F\longrightarrow\mathbb A^2,
\qquad
(x,y)\longmapsto(X,Y).
\]

---

## 2. The abelianized edge curve is not an affine line

The projective closure of (5) has, on the line at infinity, the cubic
\[
x(x^2+3y^2)=0.
\tag{8}
\]

Take the two nonzero branches
\[
y/x\to q_\pm,
\qquad
3q_\pm^2+1=0,
\qquad
q_+\ne q_-.
\tag{9}
\]

Along either branch,
\[
X\sim x^{-1}\to0,
\]
and
\[
Y
=
\frac{xy}{(x-1)^3}
\sim
q_\pm x^{-1}
=
q_\pm X.
\tag{10}
\]

Therefore the closure of the \((X,Y)\)-image approaches the origin with
two distinct tangent slopes
\[
q_+,\qquad q_-.
\]

Hence
\[
\boxed{
\text{the abelianized edge curve is not contained in any affine line.}
}
\tag{11}
\]

Equivalently, the second/first voltage ratio is genuinely nonconstant.
This is also consistent with the absolute fixed-shape fibre proved in the
previous checkpoint.

---

## 3. Proper subgroups of the three-dimensional Heisenberg group

Let
\[
\pi:\mathbb H\to\mathbb G_a^2,
\qquad
(C,E,Z)\mapsto(C,E)
\tag{12}
\]
be the abelianization map.

The Lie algebra has basis
\[
X_0,Y_0,Z_0
\]
with
\[
[X_0,Y_0]\ne0
\]
a nonzero central multiple of \(Z_0\).

Let \(H<\mathbb H\) be a proper connected positive-dimensional algebraic
subgroup.

If the image of \(\operatorname{Lie}H\) in
\[
\operatorname{span}(X_0,Y_0)
\]
had dimension two, then it would contain two independent horizontal
directions; their bracket supplies \(Z_0\), forcing
\[
\dim H=3,
\]
contrary to properness.

Therefore
\[
\boxed{
\dim\pi(H)\le1
}
\tag{13}
\]
for every proper connected positive-dimensional subgroup.

Consequently every coset of a proper positive-dimensional subgroup has
abelianization contained in an affine line or a point.

By (11), the physical edge-jet curve cannot lie in any such coset.

This proves (2).  Finite subgroup components do not matter for an
irreducible curve.

---

## 4. Stabilizer dimension lemma

We use the following standard elementary algebraic-group fact.

**Lemma.**
Let \(G\) be an algebraic group, \(X\subset G\) an irreducible closed
subvariety, and \(Y\subset G\) an irreducible curve.
If
\[
\dim\overline{XY}=\dim X,
\tag{14}
\]
then \(Y\) is contained in one right coset of a positive-dimensional
algebraic subgroup of \(G\).

**Proof.**
Put
\[
Z=\overline{XY}.
\]
For generic \(y\in Y\), the translate \(Xy\) is irreducible of dimension
\(\dim X=\dim Z\) and is contained in \(Z\).  Since it is closed, it must
equal \(Z\).

Fix one generic \(y_0\).  Then for every generic \(y\),
\[
Xy=Xy_0,
\]
hence
\[
X(yy_0^{-1})=X.
\]
Thus
\[
yy_0^{-1}\in\operatorname{Stab}_R(X).
\]
A dense subset of the curve \(Yy_0^{-1}\) lies in this stabilizer, so the
whole curve does.  The stabilizer therefore has positive dimension, and
\(Y\) lies in its right coset. \(\square\)

The same statement holds with fixed left/right translations or conjugates
of \(Y\), since those only replace the stabilizer by a conjugate subgroup.

---

## 5. First two variable edge curves give dimension two

Let
\[
\mathcal C_1,\mathcal C_2\subset\mathbb H
\]
be the jet curves of two independently variable physical companion pairs,
with all graph endpoints and exact levels fixed.

Each is irreducible of dimension one and satisfies (2).

Suppose
\[
\dim\overline{\mathcal C_1\mathcal C_2}=1.
\]
Apply the stabilizer lemma with
\[
X=\mathcal C_1,
\qquad
Y=\mathcal C_2.
\]
Then \(\mathcal C_2\) lies in a coset of a proper positive-dimensional
subgroup, contradicting (2).

Therefore
\[
\boxed{
\dim\overline{\mathcal C_1\mathcal C_2}=2.
}
\tag{15}
\]

---

## 6. The third edge forces full dimension three

Let
\[
X=\overline{\mathcal C_1\mathcal C_2},
\qquad
\dim X=2,
\]
and let \(\mathcal C_3\) be a third independently variable edge-jet curve.

If
\[
\dim\overline{X\mathcal C_3}=2,
\]
the stabilizer lemma again implies that \(\mathcal C_3\) lies in a coset of
a proper positive-dimensional subgroup of \(\mathbb H\), contradicting
(2).

Hence
\[
\boxed{
\dim\overline{\mathcal C_1\mathcal C_2\mathcal C_3}=3.
}
\tag{16}
\]

Since
\[
\dim\mathbb H=3,
\]
the product is Zariski dense in \(\mathbb H\).

---

## 7. Fixed maps between the three variable edges do not change the result

A physical path has fixed edge maps between the three companion curves.
Its variable jet product has the form
\[
g_0\mathcal C_1g_1\mathcal C_2g_2\mathcal C_3g_3
\tag{17}
\]
with fixed
\[
g_i\in\mathbb H.
\]

Left/right translation and conjugation are algebraic automorphisms of
\(\mathbb H\).  They preserve dimension and the property of being
contained, or not contained, in a coset of a proper algebraic subgroup.

Therefore the same stabilizer argument applies to (17), giving
\[
\boxed{
\dim
\overline{
g_0\mathcal C_1g_1\mathcal C_2g_2\mathcal C_3g_3
}
=3.
}
\tag{18}
\]

Thus fixed intervening path edges do not reduce the jet rank.

---

## 8. Rank-three path theorem

Take any clean fixed-graph-skeleton physical path with at least three
edges whose companion pairs are allowed to vary independently on their
exact nonzero-level cubic-difference curves.

The path all-unity jet
\[
\mathcal J(\mathcal P)
=
\bigl(
\mathcal V_1(\mathcal P),
\mathcal V_2(\mathcal P),
\mathcal V_3(\mathcal P)
\bigr)
\in\mathbb H
\tag{19}
\]
is exactly the ordered product of the individual edge jets.

By (18),
\[
\boxed{
\overline{\mathcal J(\mathcal X)}
=
\mathbb H.
}
\tag{20}
\]

Hence
\[
\boxed{
\operatorname{trdeg}
\mathbf k(
\mathcal V_1,\mathcal V_2,\mathcal V_3
)
=3
}
\tag{21}
\]
on every generic irreducible physical path component containing such a
three-edge independent companion slice.

For a length-\(3\) arm this is the whole generic companion freedom.
For a longer fixed arm, freeze all edges outside one three-edge window.

---

## 9. Transfer to the C06 code

C06 gives a finite branch decoder from

- fixed common graph boundary;
- one internal graph anchor;
- signed exact levels;
- full refined turn vector

to the physical path.

Every \(C,E,Z\) edge coordinate is bounded-degree rational in the physical
edge roots.  Therefore the full Heisenberg path jet is bounded-degree
algebraic over the C06 path code.

A finite map preserves dimension, so (21) implies:

\[
\boxed{
\text{on every generic C06 short-path code component, the full
all-unity return-jet triple has algebraic rank three.}
}
\tag{22}
\]

Thus a prescribed triple
\[
(\mathcal V_1,\mathcal V_2,\mathcal V_3)
=(u_1,u_2,u_3)
\]
is generically codimension three in the code image.

The rank-drop set is a proper bounded-degree algebraic subset; after taking
the finite branch norm/resultant it may be inserted into B03's bounded
hypersurface-avoidance menu.

---

## 10. Impact on the hard-level theta

The main frontier asked for a genuinely non-coboundary return invariant on
the short-theta code.

The current chain now gives more:

1. \(\mathcal V_1\) is nonconstant;
2. \((\mathcal V_1,\mathcal V_2)\) has generic rank two;
3. \((\mathcal V_1,\mathcal V_2,\mathcal V_3)\) has generic rank three;
4. \(\mathcal V_3\) is order-sensitive through the Heisenberg area law;
5. the rank-drop locus is a proper bounded-degree code condition.

So there is no remaining **local algebraic flatness** through the first
noncommutative all-unity jet order.

Any surviving power-large flat-return family must concentrate on a proper
rank-drop code locus or exploit aggregation across many different code
components.  It cannot be an identity component forced by the exact B04
edge algebra.

---

## 11. Successor

Use B03 four-coordinate hypersurface avoidance to remove the rank-drop
locus on a selected three-edge window of every hard-level arm.

After that refinement, attack the weighted collision energy of the full
Heisenberg return-jet triple across the common-boundary arms.

The remaining problem is now genuinely global/combinatorial:

\[
\boxed{
\text{control many distinct rank-three C06 code points mapping to the same
Heisenberg jet value.}
}
\]

Do not return to another local edge or fixed-code fibre theorem; the local
jet map is now full rank.

No global STATUS.md or HANDOFF.md edit is made.
