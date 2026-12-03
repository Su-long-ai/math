# C02 checkpoint — nonpure smooth p-score rows have only boundedly many bounded-isogeny translates

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED elliptic-row arithmetic cut for \(\kappa\ne0\). Scalar eighth remains OPEN; the pure cubic \(\kappa=0\) is explicitly not covered.

Recent C02 work reduces the power-dominant CRT heavy strip to two **smooth** fixed p-score rows.  For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
one row is
\[
E_\Lambda:\qquad
x^3+y^3+\kappa(x+y)=\Lambda.
\tag{1}
\]

This checkpoint computes the exact \(j\)-map of that row family and proves a useful rigidity statement.

For
\[
\boxed{\kappa\ne0}
\]
and every fixed degree bound \(D\), outside a fixed finite set of bad primes depending only on \((\kappa,D)\), every nonzero row shift
\[
H\in\mathbf F_p^\times
\]
has only
\[
\boxed{O_{\kappa,D}(1)}
\]
values of \(\Lambda\in\mathbf F_p\) for which the two smooth rows
\[
E_\Lambda,\qquad E_{\Lambda-H}
\]
are connected by an isogeny of degree at most \(D\) over \(\overline{\mathbf F}_p\).

Thus any inverse which forces the upper/lower p-score rows of a nonpure heavy strip onto a bounded-degree **genus-one correspondence** has only a bounded row menu.  Such a sector is not a generic surviving elliptic family.

The theorem is uniform in the nonzero shift \(H\).

For the pure cubic
\[
\kappa=0
\]
all smooth rows have \(j=0\) and are geometrically isotrivial Fermat twists, so this argument gives no saving.  Pure cubic needs a separate twist/cubeclass descent, not a fake \(j\)-variation argument.

---

## 1. Exact Weierstrass form

Put
\[
s=x+y,\qquad d=x-y.
\]

Then
\[
x^3+y^3
=
\frac{s^3+3sd^2}{4}.
\]

Equation (1) becomes
\[
s^3+3sd^2+4\kappa s=4\Lambda.
\tag{2}
\]

On the chart \(s\ne0\), set
\[
X=\frac1s,\qquad Y=\frac d s.
\]

Dividing (2) by \(s^3\) gives
\[
\boxed{
3Y^2
=
4\Lambda X^3-4\kappa X^2-1.
}
\tag{3}
\]

After scaling the \(Y\)-coordinate over the algebraic closure, this is the Weierstrass model
\[
y^2
=
X^3
-\frac{\kappa}{\Lambda}X^2
-\frac1{4\Lambda}.
\tag{4}
\]

Thus
\[
a_1=a_3=a_4=0,\qquad
a_2=-\frac{\kappa}{\Lambda},
\qquad
a_6=-\frac1{4\Lambda}.
\]

The standard invariants give
\[
c_4
=
\frac{16\kappa^2}{\Lambda^2},
\]
\[
\Delta
=
-\frac{27\Lambda^2+16\kappa^3}{\Lambda^4},
\]
and therefore
\[
\boxed{
j(\Lambda)
=
-\frac{4096\kappa^6}
{\Lambda^2(27\Lambda^2+16\kappa^3)}.
}
\tag{5}
\]

For \(\kappa\ne0\), the singular row set is exactly contained in
\[
\boxed{
\Lambda=0
\quad\text{or}\quad
27\Lambda^2+16\kappa^3=0,
}
\tag{6}
\]
hence has size at most three, agreeing with the independent singular-row theorem.

For \(\kappa=0\),
\[
j\equiv0
\]
on every smooth row.

---

## 2. Pole set of the nonpure \(j\)-map

Assume \(\kappa\ne0\).

Over \(\overline{\mathbf Q}\), let
\[
S
=
\left\{
0,\ a,\ -a
\right\},
\qquad
27a^2+16\kappa^3=0.
\tag{7}
\]

These are exactly the finite poles of \(j(\Lambda)\), with multiplicities
\[
2,1,1
\]
respectively.

For a row translate by \(H\),
\[
j_H(\Lambda)
=
j(\Lambda-H),
\]
whose finite pole support is
\[
H+S.
\tag{8}
\]

A nonzero translation cannot preserve a finite subset of characteristic zero:
\[
\boxed{
S=H+S
\Longrightarrow
H=0.
}
\tag{9}
\]

Indeed otherwise iteration by \(H\) would give infinitely many elements in the finite set \(S\).

---

## 3. No moving isogeny identity for a nonzero row shift

Fix
\[
N\ge1.
\]

Let
\[
\Phi_N(U,V)
\]
be the classical modular polynomial for a cyclic \(N\)-isogeny.

Consider
\[
\Phi_N\bigl(j(\Lambda),j(\Lambda-H)\bigr).
\tag{10}
\]

For any fixed
\[
H\ne0
\]
in characteristic zero, (10) is **not** identically zero as a rational function of \(\Lambda\).

Suppose it were.

Then the generic elliptic curves
\[
E_\Lambda,\qquad E_{\Lambda-H}
\]
over the function field would be cyclically \(N\)-isogenous after algebraic extension.

Potential multiplicative reduction is invariant under isogeny.  Equivalently, the set of places where the \(j\)-invariant has negative valuation is the same on two isogenous elliptic curves.

Hence the pole supports of
\[
j(\Lambda)
\quad\text{and}\quad
j(\Lambda-H)
\]
would coincide.

By (7)--(9), that forces
\[
H=0,
\]
contradiction.

Therefore
\[
\boxed{
H\ne0
\Longrightarrow
\Phi_N(j(\Lambda),j(\Lambda-H))
\not\equiv0.
}
\tag{11}
\]

This argument is uniform in \(N\).

---

## 4. Uniform specialization in the nonzero shift

Clear the fixed denominators in (10):
\[
F_N(\Lambda,H)
\in
\mathbf Z[\kappa][\Lambda,H].
\tag{12}
\]

Write
\[
F_N(\Lambda,H)
=
\sum_r c_{N,r}(H)\Lambda^r.
\]

By (11), the coefficient polynomials
\[
c_{N,r}(H)
\]
have no common nonzero root over characteristic zero.

After removing the largest common power of \(H\), their gcd in
\[
\mathbf Q(\kappa)[H]
\]
is \(1\).

Therefore a Bézout identity gives a nonzero fixed integer
\[
B_{\kappa,N}
\]
after the fixed rational \(\kappa\) is inserted and denominators are cleared:
\[
\sum_r u_{N,r}(H)c_{N,r}(H)
=
B_{\kappa,N}.
\tag{13}
\]

Exclude primes dividing this integer, the denominators of \(\kappa\), the discriminant constants, and \(N\).

Then for every
\[
H\in\mathbf F_p^\times
\]
the specialization
\[
F_N(\Lambda,H)
\]
is a nonzero polynomial in \(\Lambda\).

Its degree is \(O_N(1)\).  Hence
\[
\boxed{
\#\{\Lambda:
\Phi_N(j(\Lambda),j(\Lambda-H))=0\}
=
O_N(1).
}
\tag{14}
\]

The singular rows in (6) add only \(O(1)\) further values and are already separately paid.

---

## 5. From arbitrary bounded isogeny degree to cyclic degree

Suppose two smooth rows are connected by some nonzero isogeny of degree at most \(D\).

Choose one of minimal degree.

Its kernel is cyclic.

Indeed, if the kernel contained the full \(\ell\)-torsion
\[
E[\ell]
\]
for some prime \(\ell\), the isogeny would factor through multiplication by \(\ell\), producing a strictly smaller-degree isogeny to the same target, contradicting minimality.  A finite subgroup of an elliptic curve which is not cyclic contains such a full \(\ell\)-torsion subgroup for some \(\ell\).

Therefore the minimal isogeny is cyclic of some degree
\[
1\le N\le D.
\]

Apply (14) and sum over this finite \(N\)-menu:
\[
\boxed{
\#\{
\Lambda:
E_\Lambda\sim_{\deg\le D}E_{\Lambda-H}
\}
=
O_{\kappa,D}(1)
}
\tag{15}
\]
for every nonzero \(H\), outside one fixed finite bad-prime set.

---

## 6. Interface with the canonical heavy strip

On the physical CRT strip, the two fixed p-score rows differ by
\[
H\equiv h\pmod p.
\]

The prime selection already ensures
\[
p\nmid h,
\]
so
\[
H\ne0\pmod p.
\]

Recent C02 work pays the singular row values at no exponent cost.  Thus the power-dominant branch has two smooth rows
\[
E_\Lambda,\qquad E_{\Lambda-H}.
\]

If a future physical inverse produces a bounded-degree genus-one carrier whose two coordinate projections to these rows are nonconstant and whose normalization has genus one, then after choosing origins both projections are isogenies.  Their composition gives a bounded-degree isogeny between the two score rows.

Equation (15) then says that such a carrier can occur for only
\[
O_{\kappa,D}(1)
\]
upper row residues \(\Lambda\) for each nonzero \(H\).

This is a genuine row-menu reduction and can be routed into the existing row/level counting ledger.

---

## 7. Pure cubic exception is structural

When
\[
\kappa=0,
\]
equation (1) is
\[
x^3+y^3=\Lambda.
\]

Every smooth geometric row is a Fermat cubic twist with
\[
j=0.
\]

After adjoining a cube root of the score ratio, two nonzero rows become geometrically isomorphic by scaling.

Hence no argument based only on geometric \(j\)-variation or modular polynomials can thin the pure-cubic row menu.

For \(\kappa=0\), any corresponding closure must retain arithmetic twist descent / cubeclass information over the original field or use the exact integer lift.  Treating all rows as “different elliptic curves” would be false.

---

## 8. What this does and does not close

**Proved:**
- explicit \(j\)-invariant of every smooth p-score row;
- for every nonpure fixed cubic, bounded-degree isogeny between rows separated by nonzero \(H\) occurs on only a bounded row menu, uniformly in \(H\);
- therefore bounded-degree genus-one correspondence carriers are not a generic surviving branch.

**Not proved:**
- that the current no-saving synchronized book already lies on a genus-one correspondence;
- that every bounded-degree correspondence between the two rows has genus one;
- any analogous pure-cubic row thinning.

Thus the highest-value remaining elliptic inverse is now sharper:

> force a low-degree correspondence from the regular dense popular-shift / word-collision structure.  If its normalization is genus one, the nonpure branch is paid by this checkpoint; if it has higher genus, use that extra complexity rather than treating it as an arbitrary elliptic carrier.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
