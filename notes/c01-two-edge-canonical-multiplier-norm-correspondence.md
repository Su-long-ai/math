# C01 checkpoint — two-edge multiplier-norm relations are finite in the canonical direction/lift once physical colors are fixed

**Status: PROVED exact finite correspondence on the live generic B04 chart.
Scalar eighth remains OPEN because \(h,\Omega\) may still vary globally.**

C02 asked for the following sharp local theorem:

> fix the physical/rainbow data
> \[
> (h_i,t_i,\Omega_i),\qquad i=1,2,
> \]
> on two edges and impose a generic multiplier-norm relation
> \[
> P_1=P_2
> \quad\text{or}\quad
> P_1P_2=1.
> \]
> After the identity/reflection/bad-reduction lanes are removed, show that
> fixing one canonical pair \((a_1,U_1)\) leaves only \(O(1)\) possible
> \((a_2,U_2)\).

This now follows from the completed C02 fixed-color B04 shape theorems.

On the live chart,
\[
\boxed{
(p,t_i,h_i,\Omega_i,a_i,U_i)
\Longrightarrow
\le4\text{ B04 shapes }(\alpha_i,L_i).
}
\tag{1}
\]

Conversely,
\[
\boxed{
(h_i,\alpha_i)
\Longrightarrow
(a_i,U_i)\text{ uniquely}.
}
\tag{2}
\]

C02 proves that for fixed
\[
(h_i,t_i,\Omega_i,P_i)
\]
one prescribed multiplier norm \(P_i\) has only an absolute number of
physical B04 shapes:
\[
\boxed{
\#\{(\alpha_i,L_i)\}\le36
}
\tag{3}
\]
(crude bound; the exact constant is irrelevant).

Therefore:

- under \(P_1=P_2\), a fixed first canonical pair leaves at most
  \(4\cdot36\) second canonical pairs;
- under \(P_1P_2=1\), the same bound holds with \(P_2=P_1^{-1}\).

The split lane \(P=S^2\) and the \(A_2=0\) degree-drop lane have analogous
absolute fixed-color fibres from C02.

Thus all inert-prime multiplier norm/split resonances are genuine bounded
canonical correspondences **after** the physical colors
\((h,t,\Omega)\) are retained.

---

## 1. Canonical data determine the edge shape up to four choices

For one physical edge write
\[
j=A-B,\qquad r=C-D,\qquad h=j-r,
\]
\[
q=P[A,B],\qquad q'=P[C,D],
\]
and
\[
t=jq-rq',\qquad \Omega=jq'-rq.
\]

The canonical first lift is
\[
j-ar=pU.
\]

On \(a\ne1\),
\[
r=\frac{h-pU}{a-1},
\qquad
j=\frac{ah-pU}{a-1},
\]
hence
\[
\alpha=\frac jr
=\frac{ah-pU}{h-pU}.
\tag{4}
\]

The exact pair \((t,\Omega)\) determines
\[
q=\frac{jt+r\Omega}{j^2-r^2},
\qquad
q'=\frac{rt+j\Omega}{j^2-r^2}.
\]

C02 checkpoint 38 then solves the two quadratic divided-difference equations
and leaves at most four values of
\[
L=(B-D)/r.
\]

This is (1).

---

## 2. Shape plus \(h\) recover \((a,U)\) uniquely

Now fix a live shape
\[
(\alpha,L)
\]
and the exact physical gap difference
\[
h=j-r\ne0.
\]

Since
\[
j=\alpha r,
\]
we have
\[
h=(\alpha-1)r.
\]
Thus
\[
\boxed{
r=\frac h{\alpha-1},
\qquad
j=\frac{\alpha h}{\alpha-1}.
}
\tag{5}
\]

The canonical residue slope satisfies
\[
j-ar=pU.
\]
Reducing modulo \(p\),
\[
a\equiv j/r\equiv\alpha\pmod p.
\]

Because \(a\) is chosen in the fixed canonical residue system
\[
1\le a\le p-1,
\]
there is exactly one admissible \(a\).  Then
\[
\boxed{
U=\frac{j-ar}{p}
}
\tag{6}
\]
is fixed exactly.

Therefore one live shape and \(h\) recover one canonical pair
\[
(a,U).
\]

This proves (2).

---

## 3. Norm equality

Fix
\[
(p,t_i,h_i,\Omega_i)
\]
for \(i=1,2\), and fix one first canonical pair
\[
(a_1,U_1).
\]

By (1), edge 1 has at most four shapes and hence at most four multiplier
norm values
\[
P_1.
\]

Impose
\[
P_2=P_1.
\]

For each of the at most four \(P_1\)-values, C02's fixed-color norm theorem
gives at most 36 second shapes
\[
(\alpha_2,L_2)
\]
at
\[
(h_2,t_2,\Omega_2,P_2).
\]

By Section 2, each second shape gives exactly one
\[
(a_2,U_2).
\]

Hence
\[
\boxed{
\#\{(a_2,U_2):P_2=P_1\}
\le144.
}
\tag{7}
\]

No \(M^{o(1)}\) physical lift is needed at the canonical-pair level; the
constant is absolute.

---

## 4. Reciprocal norm relation

The same argument applies to
\[
P_1P_2=1.
\]

For each first norm \(P_1\), prescribe
\[
P_2=P_1^{-1}.
\]

C02's fixed-color norm theorem again leaves at most 36 shapes, then
Section 2 leaves one canonical pair per shape:
\[
\boxed{
\#\{(a_2,U_2):P_1P_2=1\}
\le144.
}
\tag{8}
\]

---

## 5. Split and degree-drop lanes

C02 separately proves:

- fixed \((h,t,\Omega)\) on the split relation
  \[
  P=S^2
  \]
  has absolute finite physical shape fibre (crude \(\le60\));
- fixed \((h,t,\Omega)\) on
  \[
  A_2=0
  \]
  has absolute finite shape fibre (crude \(\le36\)).

By Section 2 these become absolute finite canonical
\((a,U)\)-menus as well.

Thus no live multiplier resonance retains a hidden continuous
direction/lift parameter after
\[
(h,t,\Omega)
\]
is fixed.

---

## 6. Exact scope

This checkpoint closes the **local** two-edge canonical correspondence
requested by C02.

It does **not** yet imply that the corresponding relation is a bounded
conflict on the whole theta/path carrier, because another edge may vary in
\[
h_2,\Omega_2.
\]

So one must not claim:

\[
\text{fixed edge }e_1
\Longrightarrow O(1)\text{ globally conflicting }e_2
\]

without also charging the moving \((h_2,\Omega_2)\)-palette.

The useful conclusion is narrower and exact:

> once the existing physical/rainbow colors \((h,t,\Omega)\) are retained,
> all multiplier norm/split resonances are bounded correspondences in the
> last broad canonical coordinates \((a,U)\).

This is precisely compatible with the small-row phase/first-lift spread:
the only remaining large degree is now aggregation over the already-visible
physical colors, not local B04 shape.

---

## 7. Successor

Use the theorem only after the A05/B03 extraction has made
\[
h,\Omega
\]
rainbow or otherwise bounded-charge.

At that stage the norm/split resonance can be added as a true bounded
conflict on canonical \((a,U)\), and the shortest-theta / cube-product
prefix exceptions no longer consume a power of the broad direction family.

Before such a rainbow extraction, stay with the weighted line-pair or
Hilbert-valued phase/lift formulation; do not sum the local \(O(1)\) bound
over an uncontrolled \((h,\Omega)\)-menu.

No global STATUS.md or HANDOFF.md edit is made.
