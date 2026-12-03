# C02 checkpoint — the zero-gap reciprocal curve is the unique positive-dimensional critical component of the redundant-equation surface

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact classification inside the two-edge unit-equation redundancy locus. Scalar eighth remains OPEN.

The preceding checkpoint found the exact one-parameter full-rank-drop family
\[
(\alpha_1,L_1)=(\alpha,1-\alpha),
\qquad
(\alpha_2,L_2)=(\alpha^{-1},0),
\]
whose unit-unit composite is the fixed zero-gap cubic translation
\[
P_D(F(W))=P_D(W)-3K.
\]

This checkpoint shows that this is not one accidental family among many
similar redundancies.

Consider the entire two-dimensional locus on which the second unit-edge
implicit equation becomes exactly the same polynomial equation as the first
after a scalar rescaling of the common increment.

On the live chart, the reciprocal zero-gap curve above is the **only
positive-dimensional critical component** of that redundancy surface.

There is one second reciprocal algebraic branch, but it is critical only at
the finite exceptional equation
\[
B^2+2B+2=0.
\]

Thus any further positive-dimensional full-unit-germ rank-drop component must
come from a genuinely different mechanism in which the two edge equations
are not identical.

---

## 1. General redundant-equation ansatz

Write the first edge shape as
\[
(B,L),
\qquad
B=\alpha-1,
\]
and the second as
\[
(C,M),
\qquad
C=\beta-1.
\]

Let the first unit increment be
\[
\Delta,
\]
so the intermediate variable is
\[
U=W+\Delta.
\]

Assume the second unit increment is
\[
\eta=s\Delta.
\]

The unit leading terms force
\[
\frac{K}{C}=s\frac{K}{B},
\]
hence on \(BC\ne0\)
\[
\boxed{
s=\frac BC.
}
\tag{1}
\]

For one shape define
\[
A_1(B,L)=2(B+1)L+(B+1)^2-1,
\]
\[
A_2(B,L)
=
3(B+1)L^2
+3(B+1)^2L
+(B+1)^3-1.
\]

The first unit equation is
\[
A_2(B,L)\Delta^3
+3A_1(B,L)W\Delta^2
+3B(W^2+D)\Delta
=
3K.
\tag{2}
\]

Substitute
\[
U=W+\Delta,
\qquad
\eta=\frac BC\Delta
\]
into the second-edge equation.

Equality of the two cubic polynomials in \(W,\Delta\) is equivalent to
\[
\boxed{
A_1(C,M)\left(\frac BC\right)^2
+2B
=
A_1(B,L),
}
\tag{3}
\]
\[
\boxed{
A_2(C,M)\left(\frac BC\right)^3
+
3A_1(C,M)\left(\frac BC\right)^2
+3B
=
A_2(B,L).
}
\tag{4}
\]

The coefficient of
\[
(W^2+D)\Delta
\]
already agrees by (1).

---

## 2. Eliminate the second shape parameter

On the live chart
\[
B C(C+1)\ne0,
\]
equation (3) is linear in \(M\) and gives
\[
\boxed{
M
=
\frac{
C^2L(B+1)-B^2C
}{
B^2(C+1)
}.
}
\tag{5}
\]

Substitute (5) into (4).

After removing the nonzero chart factors, the entire redundant-equation
surface is
\[
\boxed{
\mathscr R(B,C,L)=0,
}
\tag{6}
\]
where
\[
\begin{aligned}
\mathscr R
={}&
B^4
-B^3CL
+B^3L
+B^2C^2L
-B^2CL^2
+B^2L\\
&+BC^2L^2
+BC^2L
-BCL^2
+BCL
+C^2L^2.
\end{aligned}
\tag{7}
\]

Thus the identical-equation family is a two-dimensional algebraic surface
in the original four-dimensional shape space.

---

## 3. Effective composite unit equation

On \(\mathscr R=0\), both edges use the same \(\Delta\), and
\[
\eta=\frac BC\Delta.
\]

Therefore the total composite increment is
\[
\delta
=
\Delta+\eta
=
\frac{B+C}{C}\Delta.
\tag{8}
\]

The common equation (2) becomes an effective one-edge unit equation
\[
A_{2,\mathrm{eff}}\delta^3
+3A_{1,\mathrm{eff}}W\delta^2
+3B_{\mathrm{eff}}(W^2+D)\delta
=
3K,
\tag{9}
\]
with
\[
\boxed{
B_{\mathrm{eff}}
=
\frac{BC}{B+C},
}
\tag{10}
\]
\[
\boxed{
u_{\mathrm{eff}}
:=
\frac{A_{1,\mathrm{eff}}}{B_{\mathrm{eff}}}
=
\frac{A_1(B,L)C}{B(B+C)},
}
\tag{11}
\]
\[
\boxed{
v_{\mathrm{eff}}
:=
\frac{A_{2,\mathrm{eff}}}{B_{\mathrm{eff}}}
=
\frac{A_2(B,L)C^2}{B(B+C)^2}.
}
\tag{12}
\]

Equivalently use
\[
c_{\mathrm{eff}}
=
\frac{K}{B_{\mathrm{eff}}}
=
K\frac{B+C}{BC}.
\tag{13}
\]

By the level-free unit-germ rigidity theorem, the exact unit germ is
locally determined by
\[
(c_{\mathrm{eff}},u_{\mathrm{eff}},v_{\mathrm{eff}}).
\]

Hence the full unit-germ map drops rank on the redundancy surface exactly
where the two-dimensional map
\[
\mathscr R=0
\longrightarrow
(c_{\mathrm{eff}},u_{\mathrm{eff}},v_{\mathrm{eff}})
\]
drops rank.

---

## 4. Critical minors on the redundancy surface

Use coordinates
\[
(B,C,L)
\]
before solving \(\mathscr R=0\).

The restricted map has rank \(<2\) only if
\[
\det D(\mathscr R,c_{\mathrm{eff}},u_{\mathrm{eff}})=0,
\]
\[
\det D(\mathscr R,c_{\mathrm{eff}},v_{\mathrm{eff}})=0,
\]
\[
\det D(\mathscr R,u_{\mathrm{eff}},v_{\mathrm{eff}})=0.
\tag{14}
\]

Clear the live denominators and call the three resulting numerators
\[
G_{cu},\qquad G_{cv},\qquad G_{uv}.
\]

Eliminate \(L\) against \(\mathscr R\).

The three resultants factor as
\[
\operatorname{Res}_L(\mathscr R,G_{cu})
=
(\text{chart units})
\,(BC+B+C)\,R_{cu}(B,C),
\]
\[
\operatorname{Res}_L(\mathscr R,G_{cv})
=
(\text{chart units})
\,(BC+B+C)\,R_{cv}(B,C),
\]
\[
\operatorname{Res}_L(\mathscr R,G_{uv})
=
(\text{chart units})
\,(BC+B+C)\,R_{uv}(B,C).
\tag{15}
\]

The exact common gcd of the three projected resultants is
\[
\boxed{
\gcd
=
B^5C\,(BC+B+C),
}
\tag{16}
\]
before deleting the live factors \(B,C\).

Therefore every **positive-dimensional** critical component of the
redundancy surface must project to
\[
\boxed{
BC+B+C=0.
}
\tag{17}
\]

Equivalently,
\[
\boxed{
(B+1)(C+1)=1.
}
\tag{18}
\]

This is precisely the reciprocal relation
\[
\beta=\alpha^{-1}.
\]

Other simultaneous zeros of the projected residual factors can occur only
over a zero-dimensional set in the \((B,C)\)-plane.

---

## 5. The reciprocal projection has exactly two redundancy branches

Put
\[
C=-\frac{B}{B+1}.
\tag{19}
\]

Then the redundancy polynomial factors exactly:
\[
\boxed{
\mathscr R
\propto
(B+L)
\left(
B^2+BL+B+2L
\right).
}
\tag{20}
\]

Hence there are two branches.

### Branch I

\[
\boxed{
L=-B.
}
\tag{21}
\]

Equation (5) gives
\[
\boxed{
M=0.
}
\tag{22}
\]

This is exactly the previously proved zero-gap composite curve
\[
(\alpha_1,L_1)=(\alpha,1-\alpha),
\qquad
(\alpha_2,L_2)=(\alpha^{-1},0).
\]

All three critical minors in (14) vanish identically on this branch.

### Branch II

\[
\boxed{
L=-\frac{B(B+1)}{B+2},
}
\tag{23}
\]
and
\[
\boxed{
M=\frac{B}{B+2}.
}
\tag{24}
\]

This is a genuine redundancy branch, but it is **not** generically
critical.

Substitution into the three critical minors gives, up to live units,
\[
G_{cu}
\propto
B^5(B^2+2B+2),
\tag{25}
\]
\[
G_{cv}
\propto
-B^5
(B^2-2B-4)
(B^2+2B+2),
\tag{26}
\]
\[
G_{uv}
\propto
B^6
(B^2+2B+2)
(B^4+10B^3+22B^2+24B+12).
\tag{27}
\]

Therefore Branch II is critical only when
\[
\boxed{
B^2+2B+2=0.
}
\tag{28}
\]

Over characteristic zero this leaves at most two algebraic points.

It does not produce a positive-dimensional rank-drop component.

---

## 6. Classification theorem inside the redundancy surface

Combining Sections 4--5:

\[
\boxed{
\text{the unique positive-dimensional critical component of }
\mathscr R=0
\text{ is Branch I, the reciprocal zero-gap curve.}
}
\tag{29}
\]

Every other critical point of the identical-equation mechanism lies in a
finite algebraic menu, apart from the already-deleted chart boundaries.

Thus the full-rank-drop problem splits sharply:

1. **redundant-equation mechanism:** completely classified at positive
   dimension by the zero-gap reciprocal curve;
2. **nonredundant mechanism:** any remaining rank-drop curve must involve
   two genuinely different unit-edge cubic equations.

This matches finite-field regression: a majority of the observed full
rank-drop points are explained by the redundancy surface, but a smaller
\(O(p)\) family remains outside it.

---

## 7. Consequence for selected-unit-germ merging

The clean-core/full-correspondence route needs to understand how many
distinct full correspondences can share one canonical unit composite germ.

The classification above proves that one major global merging mechanism is
not mysterious:

\[
\boxed{
\text{live reciprocal factor pairs}
\longrightarrow
\text{one fixed non-live zero-gap unit germ}.
}
\]

Within the entire identical-equation class there is no second
positive-dimensional merging family.

Therefore any additional polynomial selected-germ multiplicity must use the
remaining nonredundant rank-drop geometry, not another hidden
same-equation factorization.

---

## 8. Successor

Classify the nonredundant full-rank-drop points.

A useful next test is to eliminate the redundancy equations from the full
six-output rank-drop ideal and factor the remaining one-dimensional
components.

The finite-field counts indicate that this residual is still curve-sized,
but substantially smaller than the full rank-drop set.

The exact target is now:

> prove that every nonredundant positive-dimensional component is another
> explicit finite-menu factorization symmetry, or prove that the
> nonredundant full-rank-drop locus is zero-dimensional.

No further shared-base \(J_m\) calculation is needed.

No global STATUS/HANDOFF edit is made.
