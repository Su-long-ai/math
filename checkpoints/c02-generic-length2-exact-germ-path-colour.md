# C02 checkpoint — generic two-edge composite germ is a two-sided locally subpower path colour

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED generic exact-germ path-colour theorem for the shortest theta. Scalar eighth remains OPEN.

C01 proved that the four-coefficient map
\[
(B_1,L_1,B_2,L_2)\mapsto(c_2,c_5,c_8,c_{11})
\]
for the exact two-edge B04 composite has nonzero Jacobian
\[
\Delta_2.
\]

Hence on
\[
\Delta_2\ne0
\]
a prescribed exact composite germ has only boundedly many shape
factorizations.

This checkpoint adds the physical reconstruction step needed by the
length-two theta:

\[
\boxed{
\text{fixed source graph boundary}
+\text{fixed exact two-edge composite germ}
\Longrightarrow
M^{o(1)}\text{ physical length-two paths}
}
\]
on the full-rank locus.

By reversing the path, the same holds with the target graph boundary fixed.

Thus the exact composite germ is a two-sided locally \(M^{o(1)}\)-bounded
colour for generic length-two paths.

---

## 1. Shape input from C01

For one exact nonzero signed level, write a B04 edge shape as
\[
(B,L),
\qquad
B=\alpha-1\ne0.
\]

For two consecutive edges, C01 defines
\[
\mathcal J_2(B_1,L_1,B_2,L_2)
=
(c_2,c_5,c_8,c_{11}),
\]
four Laurent coefficients of the exact composed branch germ.

C01 proves
\[
\det D\mathcal J_2
=
\Delta_2(B_1,L_1,B_2,L_2)
\not\equiv0.
\]

Therefore on
\[
\Delta_2\ne0
\]
a prescribed value of \(\mathcal J_2\) has an absolute bounded algebraic
shape fibre.

An exact composite germ prescribes \(\mathcal J_2\), so:
\[
\boxed{
\text{fixed exact composite germ}
\Longrightarrow
O_P(1)\text{ shape quadruples}
}
\tag{1}
\]
on the full-rank locus.

---

## 2. Fixed source boundary + first shape determines the first edge up to O(1) residue choices

Fix the source graph root
\[
X_0
\]
and one first-edge shape
\[
(B_1,L_1).
\]

Let the graph scale be
\[
r_1=X_1-X_0.
\]

Once \(X_0,r_1,B_1,L_1\) are fixed, all four physical roots of the first
edge are affine functions of these data.

Substituting into the fixed nonzero exact-level equation gives a
bounded-degree polynomial equation in \(r_1\).

Its value at
\[
r_1=0
\]
is the negative of the prescribed nonzero edge level, so the polynomial is
not identically zero.

Hence
\[
\boxed{
\#\{r_1\}=O_P(1).
}
\tag{2}
\]

Thus \(X_1\) and the entire first physical edge are fixed up to \(O_P(1)\)
residue choices.

---

## 3. The second shape then gives only O(1) second-edge choices

Now fix one of the possibilities from Section 2 and the second shape
\[
(B_2,L_2).
\]

Put
\[
r_2=X_2-X_1.
\]

The second exact nonzero level equation is again a nonzero bounded-degree
polynomial in \(r_2\), with nonzero constant level obstruction at \(r_2=0\).

Therefore
\[
\boxed{
\#\{r_2\}=O_P(1).
}
\tag{3}
\]

The target graph root \(X_2\) and all second-edge companions are then
determined.

Combining (1)--(3):
\[
\boxed{
\text{fixed }X_0+\text{fixed exact composite germ}
\Longrightarrow
O_P(1)\text{ residue paths}
}
\tag{4}
\]
on
\[
\Delta_2\ne0.
\]

At the integer physical scale, restoring exact lifts costs only the standard
fixed-length divisor factor:
\[
\boxed{
\#\{\text{physical paths}\}
\le M^{o(1)}.
}
\tag{5}
\]

---

## 4. Reverse orientation

The exact B04 branch germs are compositional local isomorphisms on the live
simple chart.

Reversing a two-edge physical path replaces its composite germ by its
inverse germ.

Thus the same argument applies with the target graph root fixed:
\[
\boxed{
\text{fixed }X_2+\text{fixed exact composite germ}
\Longrightarrow
M^{o(1)}\text{ physical paths}.
}
\tag{6}
\]

So the germ colour is locally bounded at both ends.

---

## 5. Consequence for a generic common-boundary C4-theta

Let a common-boundary length-two theta have
\[
L
\]
root-private arms, and suppose
\[
L_{\rm gen}
\]
of them satisfy
\[
\Delta_2\ne0.
\]

All arms have the same source boundary \(X_0\).

By (5), one exact composite germ can occur on at most \(M^{o(1)}\) generic
arms.

Hence the generic arms realize at least
\[
\boxed{
L_{\rm gen}M^{-o(1)}
}
\tag{7}
\]
distinct exact two-edge composite germs.

In particular, if a positive fraction/subpower fraction of C01's
\[
L=n^{\chi+o(1)}
\]
theta arms are full-rank, then the shortest theta is already polynomially
germ-rainbow.

No finite return jet needs to be selected.

---

## 6. Exact residual

The only way a shortest-theta family can avoid the germ-rainbow conclusion
is to place most of its arms on
\[
\boxed{
\Delta_2(B_1,L_1,B_2,L_2)=0.
}
\tag{8}
\]

This is one explicit nonzero bounded-degree Jacobian exceptional surface in
the two consecutive edge shapes.

All generic two-edge exact-factorization freedom is now removed from the
problem.

Thus the shortest-theta return problem has been reduced to:

> count/classify root-private common-boundary length-two paths whose two
> physical B04 shapes lie on \(\Delta_2=0\).

The C02 exact-D decoder and the length-two voltage norm theorem remain
available on this exceptional surface.

No global STATUS.md or HANDOFF.md edit is made.
