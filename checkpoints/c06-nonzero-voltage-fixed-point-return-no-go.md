# C06 checkpoint — nonzero voltage plus common boundary fixed points does not bound return-map multiplicity

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED abstract return-germ no-go. Scalar eighth remains open.

The current physical split is now sharp:

- C08 shows the full A01/A04 covariance does not carry an automatic
  zero-voltage projector;
- C05 checkpoint 09 gives a row-global bounded fibre on the genuine
  zero-voltage carrier using the true local voltage
  \(\zeta=t_er/h\);
- C04 proves that a superlinear bad carrier is overwhelmingly
  **nonzero-voltage** at the shortest multi-level cycle scale.

The remaining Route-B idea is therefore to use the nonidentity B04 return
germ.  A tempting shortcut is:

> a nonzero first return coefficient together with the common physical
> boundary fixed point(s) should force only a bounded number of return maps.

That statement is false at the level of rational return germs.

The countermodel below matches the exact B04 asymptotic shape at infinity:
\[
F(W)=W+\frac{\delta}{W^2}+O(W^{-3}).
\]

Thus nonidentity + common boundary is not itself a counting theorem.  A
successful physical argument must retain additional return data such as a
terminal cofactor, multiplier, or a bounded exact path code.

---

## 1. A one-parameter family with two common fixed points

Fix two distinct nonzero scalars
\[
u\ne v.
\]

For every nonzero parameter \(a\), define
\[
\boxed{
F_a(W)
=
W
+
a\frac{(W-u)(W-v)}{W^4}.
}
\tag{1}
\]

This is a rational map of uniformly bounded degree, independent of the size
of the parameter set.

At the two prescribed boundary points,
\[
\boxed{
F_a(u)=u,
\qquad
F_a(v)=v
}
\tag{2}
\]
for every \(a\).

Thus all maps share the same two fixed points.

---

## 2. The first return coefficient is arbitrary and nonzero

Expand (1) at infinity:
\[
\frac{(W-u)(W-v)}{W^4}
=
\frac1{W^2}
-
\frac{u+v}{W^3}
+
\frac{uv}{W^4}.
\]

Hence
\[
\boxed{
F_a(W)
=
W
+
\frac{a}{W^2}
-
\frac{a(u+v)}{W^3}
+
\frac{auv}{W^4}.
}
\tag{3}
\]

The first nontrivial near-identity coefficient is exactly
\[
\boxed{\delta(F_a)=a.}
\tag{4}
\]

For every
\[
a\ne0,
\]
the return germ is nonidentity.

Moreover different \(a\)'s give different rational maps and different
nonzero voltage coefficients.

Therefore, over a field with \(K\) admissible nonzero parameters, there are
\(K\) distinct nonidentity bounded-degree return maps with:

- the same two boundary fixed points;
- the same tangent \(1\) at infinity;
- the same order of first nontrivial term;
- arbitrary distinct nonzero \(W^{-2}\) coefficients.

---

## 3. Polynomial-size finite-field family

Over \(\mathbf F_p\), choose
\[
u,v\in\mathbf F_p^\times,\qquad u\ne v.
\]

For every
\[
a\in\mathbf F_p^\times
\]
equation (1) gives one map.

Thus there are
\[
\boxed{p-1}
\tag{5}
\]
distinct nonidentity return germs sharing the two physical boundary values
\(u,v\).

Nothing about the finite number of common fixed points controls the number
of maps.

The same construction works over \(\mathbf Q\) with arbitrarily many
distinct integer/rational \(a\)'s.

---

## 4. Relation to the B04 all-unity expansion

C02's exact multi-level B04 expansion has the form
\[
F_{\mathcal P}(W)
=
W
+
\frac{
9A^2\mathcal V_{\rm multi}(\mathcal P)
}{W^2}
+
O(W^{-3}).
\tag{6}
\]

The model (3) has precisely the same formal near-infinity structure, with
\[
a
\leftrightarrow
9A^2\mathcal V_{\rm multi}.
\]

Therefore the implication
\[
\boxed{
\mathcal V_{\rm multi}\ne0
+
\text{common boundary fixed points}
\Longrightarrow
\text{bounded number of return germs}
}
\tag{7}
\]
cannot follow from the first Laurent coefficient and fixed-point data alone.

This is the return-map analogue of the repository's earlier finite-jet
voltage warning.

---

## 5. What additional data can make the statement true

The physical B04 maps occupy a much smaller algebraic family than arbitrary
rational maps such as (1).  Existing repository results already identify
useful extra coordinates:

- terminal graph pair / closing cofactor;
- nontrivial multiplier \((S,P)\);
- B03 four-coordinate turn code;
- exact switched-level vector;
- A05 primitive determinant / lift selectors.

C02 checkpoint 24 proves:
\[
\text{prefix + closing graph pair + target voltage}
\Longrightarrow
M^{o(1)}
\text{ physical closing records}.
\tag{8}
\]

C06's augmented-B03 theorem proves:
\[
\text{graph boundary + middle anchor + four-turn code}
\Longrightarrow
\le108
\text{ three-edge residue paths}.
\tag{9}
\]

Those are genuine physical restrictions absent from (1).

Thus the surviving Route-B theorem must retain at least one such
return-attached code before using the common fixed boundary.

---

## 6. Consequence for the A05 common-boundary theta

A05 supplies
\[
L=n^{\chi+o(1)}
\]
internally private arms with the same two graph endpoints.

For two arms \(i,j\), the return map
\[
H_i^{-1}\circ H_j
\]
fixes the common boundary by construction.

C04 says polynomially many arm-pair cycles can have nonzero voltage, and the
previous C06 checkpoint shows edge-rainbow data does not force arm-voltage
dispersion.

The present no-go adds:

> even after one proves many distinct nonzero arm-pair voltages, the common
> fixed boundary alone does not turn them into a contradiction.

One must show that many of those arm-pair return maps lie in a **bounded
physical code family** in which a nonidentity map has only bounded physical
fixed points / completions.

---

## 7. Highest-value successor

The correct Route-B target is now:

1. retain the A05 common boundary;
2. attach one bounded exact return code to each arm (or arm pair);
3. prove that fixed code + nonzero voltage determines the return map up to
   \(M^{o(1)}\);
4. only then use the shared physical boundary as a fixed-point constraint.

C06's 108-branch augmented B03 theorem supplies such a code for a length-three
segment once its middle anchor is fixed.  The unresolved task is the
combinatorial realignment from the polynomial-arm theta to a bounded number
of those augmented path-code states.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
