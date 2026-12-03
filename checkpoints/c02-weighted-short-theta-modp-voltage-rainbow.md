# C02 checkpoint — weighted short theta is rainbow in the physical voltage residue

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED modular strengthening of the short-theta selector. Scalar eighth remains OPEN.

The earlier short-theta checkpoints made the exact arm voltages pairwise
different.  The genuine spectral variable, however, is the additive
character
\[
e_p(\xi H),
\]
so the useful selector is the residue
\[
H\bmod p.
\]

On the cleaned first-prime root-injective chart, the same quartic fibre
argument is uniform for one prescribed residue. Therefore the weighted
short theta may be chosen so that its arm voltages are pairwise distinct
**modulo the actual first prime \(p\)** while retaining the same polynomial
reciprocal-row mass.

This makes the additive spectral consequence exact: on the selected arms,
voltage-frequency Parseval is literally diagonal.

---

## 1. Fixed boundary pair and one voltage residue

Use the same clean fixed boundary chords
\[
c_1=(X_1,Y_1),\qquad c_2=(X_2,Y_2)
\]
as in
\`c02-weighted-short-theta-voltage-retention.md\`.

For a variable internal chord
\[
c=(X,Y),\qquad J=X-Y,
\]
the arm voltage differs by a fixed boundary constant from the triangle
voltage
\[
\mathcal H(c_1,c_2,c).
\]

The fixed-pair voltage proof clears denominators and obtains, for every
prescribed value \(H_0\), a polynomial equation in \(J\) whose leading
coefficient is
\[
\boxed{
a\,(J_1-J_2)(X_1-X_2),
}
\tag{1}
\]
where \(a\) is the cubic leading coefficient.

On the live first-prime chart:

- \(p\nmid a\);
- physical roots are injective modulo \(p\);
- \(J_1\not\equiv J_2\pmod p\);
- \(X_1\not\equiv X_2\pmod p\).

Hence (1) is a \(p\)-unit.

Therefore, for one fixed actual root \(X\) and one prescribed residue
\[
\bar H\in\mathbf F_p,
\]
the congruence
\[
\mathcal H(c_1,c_2,c)\equiv\bar H\pmod p
\]
has at most four possible residues \(J\).

Root injectivity modulo \(p\) then gives at most one actual \(Y=X-J\) for
each residue.

Thus
\[
\boxed{
\#\{c\in A^2:
\mathcal H(c_1,c_2,c)\equiv\bar H\pmod p\}
\le4n.
}
\tag{2}
\]

Because arm voltage is
\[
\mathcal V_{\rm arm}(c)
=
\Phi(c_1,c_2)-\mathcal H(c_1,c_2,c),
\]
the same bound holds for one prescribed arm-voltage residue:
\[
\boxed{
\#\{c:
\mathcal V_{\rm arm}(c)\equiv v_0\pmod p\}
\le4n.
}
\tag{3}
\]

This is stronger than merely counting one exact rational/integer voltage
value.

---

## 2. Weighted residue bucket

On the C08 hard level, use the reciprocal-row chord measure
\[
m(c)\le D=M^{o(1)},
\qquad
\mu=\sum_cm(c)\ge n^{1+\delta-o(1)}.
\]

From (3),
\[
\boxed{
\sum_{\mathcal V_{\rm arm}(c)\equiv v_0\;(p)}
m(c)
\le4Dn.
}
\tag{4}
\]

Thus one modular voltage cell has exactly the same \(n^{1+o(1)}\) load as
one exact-voltage cell.

---

## 3. Add modular voltage equality to the conflict graph

Use the refined atoms
\[
a=(c,\ell),
\qquad
\ell=(k,m,U)
\]
from
\`c02-weighted-short-theta-line-rainbow.md\`.

Join two atoms if any of the following holds:

1. their internal physical chords share an endpoint;
2. they have the same physical chord;
3. their exact B01 line labels are equal;
4. their arm voltages are congruent modulo \(p\).

The first three conflict degrees are already
\[
n^{1+o(1)}.
\]
By (3), the fourth contributes at most
\[
4Dn=n^{1+o(1)}
\]
refined atoms.

Hence
\[
\boxed{
\Delta_{\rm conf}\le n^{1+o(1)}.
}
\tag{5}
\]

Proper coloring therefore gives an independent class \(\mathcal A\) with
\[
\boxed{
\sum_{a\in\mathcal A}m(a)
\ge n^{\delta-o(1)},
\qquad
|\mathcal A|\ge n^{\delta-o(1)}.
}
\tag{6}
\]

Inside \(\mathcal A\):

- internal full chords are pairwise root-disjoint;
- exact B01 line labels are pairwise distinct;
- arm-voltage residues in \(\mathbf F_p\) are pairwise distinct.

At most one arm has zero voltage residue; delete it.

Thus the retained family is rainbow in
\[
\boxed{
\mathcal V_{\rm arm}\in\mathbf F_p^\times.
}
\tag{7}
\]

---

## 4. Exact additive orthogonality on the selected arms

Let arbitrary complex/Hilbert coefficients \(a_c\) be attached to the
selected arms.  For any fixed physical multiplicative character
decoration \(\chi(Q_c)\), define
\[
F_\xi
=
\sum_{c\in\mathcal A}
a_c\,
\chi(Q_c)\,
e_p\!\left(\xi\mathcal V_{\rm arm}(c)\right).
\tag{8}
\]

Because the voltage residues are pairwise distinct, additive Parseval gives
the exact identity
\[
\boxed{
\frac1p\sum_{\xi\in\mathbf F_p}|F_\xi|^2
=
\sum_{c\in\mathcal A}|a_c|^2.
}
\tag{9}
\]

The multiplicative phase is irrelevant to this diagonalization because
\[
|\chi(Q_c)|=1
\]
on the live nonzero-phase chart.

Therefore, **if** this short full-boundary carrier appears before the
physical voltage Fourier average is collapsed, there is no remaining
cross-arm voltage synthesis loss at all.

Equation (9) is not an invented projector: it is only a statement about the
already-existing C08/C02 voltage frequency.  It must still be inserted in
the correct scalar proof order.

---

## 5. Interaction with exact-line rainbow

The same class \(\mathcal A\) is exact-line rainbow, so the B01
phase-or-first-lift dichotomy remains:
\[
\max(|\mathcal P|,|\mathcal U|)
\ge n^{\delta/2-o(1)}.
\tag{10}
\]

Thus the short carrier simultaneously has

1. physical voltage residues pairwise distinct;
2. B01 exact line labels pairwise distinct;
3. polynomial original reciprocal-row mass;
4. pairwise private internal physical roots.

No extra thinning is needed to pass from exact voltage diversity to the
actual modular spectral coordinate.

---

## 6. What remains

The modular selector problem is now closed.

What is **not** yet proved is that the positive hard-level chord measure
used to build this theta is a literal submatrix of the signed two-port
operator \(K_{\xi,\chi}\) with the same coefficients.  The role-switched
arms are genuine physical B09 transitions, but the scalar proof must still
show that the corresponding arm coefficients are inherited from the actual
A01/A04 covariance rather than merely carried as external positive
decorations.

So the next interface is no longer spectral:

> identify/charge the exact coefficient map from the hard-level
> reciprocal-row chord measure to the short full-boundary arm operator.

Once that coefficient placement is legitimate, (9) gives the voltage
orthogonality for free.

No scalar-eighth closure is claimed.
