# C01 checkpoint — generic fixed-graph-voltage native TT* has three-coordinate closure and target-scale S4

**Status: PROVED generic source-synthesis theorem on the legally selected fixed-H native carrier. Scalar eighth remains OPEN only at the algebraic rank-drop source-pair locus / global carrier insertion.**

Recent main results give, on an already-selected genuine graph-voltage fibre
\[
H_{\rm gr}=H_*,
\]
the actual A03 native operator
\[
K_\chi(q,d)
=
\sqrt{b_qb_d}\,
1_{\{H_{\rm gr}(q,d)=H_*\}}\,
\chi\!\left(w(q,d)\right),
\]
where
\[
w(q,d)
=
(A_d-A_q)(B_d-B_q)\ne0,
\]
and every physical record has
\[
0\le b_q\le n^{-2+o(1)}.
\]

C04 checkpoint 53 pays the **forward target cell** at \(n^{-2}\), but main still leaves coherent synthesis in the source variable \(q\).

This checkpoint identifies the exact TT* geometry and proves that the generic source-synthesis branch is already target-scale.

For two fixed source records \(q,q'\), define on the target conditional-record threefold
\[
\boxed{
\Psi_{q,q'}(d)
=
\left(
H_{\rm gr}(q,d),
\;
H_{\rm gr}(q',d),
\;
\frac{w(q,d)}{w(q',d)}
\right).
}
\]

For every fixed rational depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
the universal map \(\Psi\) has generic rank three.

Consequently, outside one proper bounded-degree rank-drop locus, fixed
\[
q,\ q',\ d
\]
leave only
\[
O_P(1)
\]
residue choices for a fourth target \(d'\) satisfying simultaneously
\[
H(q,d')=H(q',d')=H_*
\]
and the native-character rectangle relation
\[
w(q,d)w(q',d')
=
w(q',d)w(q,d').
\]

By reversal, the same bounded completion holds in every one of the four coordinate positions.

Therefore the generic character-surviving TT* relation satisfies the four-variable weighted Loomis--Whitney estimate
\[
\boxed{
\mathbb E_{\chi}
\|K_\chi\|_{S_4}^4
\ll
M^{o(1)}
\left(\sum_q b_q^{4/3}\right)^3
\le
M^{o(1)}\mu^2J,
}
\]
where
\[
\mu=\sum_qb_q,
\qquad
J=\sum_qb_q^2.
\]

Since
\[
J\le
(\max_qb_q)\mu
\le
n^{-2+o(1)}\mu
\]
and \(\mu\le1\),
\[
\boxed{
\mathbb E_\chi\|K_\chi\|_{S_4}^4
\le
n^{-2+o(1)}\mu^2.
}
\]

This is exactly the natural fourth-trace target scale.

No second character, no new voltage projector, and no V2/full-series colour is used.

---

## 1. TT* rectangle condition

Ignore the additive score Fourier phase: at fixed \(\gamma\),
\[
e_p(-\gamma(C_d-C_q))
=
e_p(\gamma C_q)e_p(-\gamma C_d)
\]
is a source/target diagonal unitary gauge and does not change singular values.

Thus the fixed-H native matrix is
\[
K_\chi(q,d)
=
\sqrt{b_qb_d}\,
1_H(q,d)\,
\chi(w(q,d)).
\tag{1}
\]

Expanding the Schatten fourth power,
\[
\|K_\chi\|_{S_4}^4
=
\operatorname{Tr}(K_\chi K_\chi^*K_\chi K_\chi^*),
\]
gives
\[
\sum_{q,q',d,d'}
b_qb_{q'}b_db_{d'}
\prod_{\square}1_H
\;
\chi\!\left(
\frac{
w(q,d)w(q',d')
}{
w(q',d)w(q,d')
}
\right).
\tag{2}
\]

Average over all multiplicative characters of \(\mathbf F_p^\times\).
Orthogonality leaves exactly
\[
\boxed{
w(q,d)w(q',d')
=
w(q',d)w(q,d').
}
\tag{3}
\]

Equivalently, for fixed \(q,q',d\),
\[
\boxed{
\frac{w(q,d')}{w(q',d')}
=
\frac{w(q,d)}{w(q',d)}.
}
\tag{4}
\]

The nonprincipal-character average is no larger than a constant multiple of the full-character average because every individual Schatten fourth power is nonnegative.

So it suffices to control the positive relation (3).

---

## 2. Three physical target coordinates

A target conditional record
\[
d=(a,b,c,d_0)
\]
satisfies
\[
P(a)-P(b)=P(c)-P(d_0).
\tag{5}
\]

Thus its residue variety is three-dimensional.

For fixed sources \(q,q'\), define
\[
\Psi_{q,q'}(d)
=
\left(
H_q(d),
H_{q'}(d),
R_{q,q'}(d)
\right),
\tag{6}
\]
where
\[
H_q(d)=H_{\rm gr}(q,d),
\]
and
\[
R_{q,q'}(d)
=
\frac{w(q,d)}{w(q',d)}.
\tag{7}
\]

A TT* closing target \(d'\) with \(d\) fixed must lie in the fibre
\[
\Psi_{q,q'}^{-1}
\left(
H_*,
H_*,
R_{q,q'}(d)
\right).
\tag{8}
\]

Therefore the source-synthesis problem is exactly the fibre dimension of the three-coordinate map (6).

---

## 3. Parametric source records valid for every kappa

For a chord with midpoint \(m\) and gap \(j\),
\[
P_\kappa(m+j/2)-P_\kappa(m-j/2)
=
j\left(3m^2+\frac{j^2}{4}+\kappa\right).
\tag{9}
\]

Take source chord gaps
\[
1,\quad4.
\]

Equality of the two chord scores is
\[
m^2-4n^2=\kappa+5.
\]

For any nonzero rational \(L\), impose
\[
m-2n=L,
\qquad
m+2n=\frac{\kappa+5}{L}.
\]

This gives a rational conditional record \(q_L(\kappa)\).

Use the two sources \(L=1,2\):
\[
q_1=
\left(
\frac\kappa2+\frac{29}8,\;
\frac\kappa2+\frac{21}8,\;
\frac\kappa4+\frac{49}{16},\;
\frac\kappa4-\frac{15}{16}
\right),
\tag{10}
\]
\[
q_2=
\left(
\frac\kappa4+\frac{45}{16},\;
\frac\kappa4+\frac{29}{16},\;
\frac\kappa8+\frac{69}{32},\;
\frac\kappa8-\frac{59}{32}
\right).
\tag{11}
\]

Both satisfy (5) identically in \(\kappa\).

---

## 4. Two target witnesses cover every kappa

Use target chord gaps
\[
2,\quad8.
\]

The row equality becomes
\[
m^2-4n^2=\kappa+21.
\]

Again use
\[
m-2n=L,\qquad m+2n=(\kappa+21)/L.
\]

For \(L=1\),
\[
d^{(1)}
=
\left(
\frac\kappa2+12,\;
\frac\kappa2+10,\;
\frac\kappa4+9,\;
\frac\kappa4+1
\right).
\tag{12}
\]

For \(L=2\),
\[
d^{(2)}
=
\left(
\frac\kappa4+\frac{29}{4},\;
\frac\kappa4+\frac{21}{4},\;
\frac\kappa8+\frac{49}{8},\;
\frac\kappa8-\frac{15}{8}
\right).
\tag{13}
\]

Both are exact target conditional records for every \(\kappa\).

Take local coordinates \(a,b,c\) on (5) and solve \(d_0\) implicitly.
Compute the \(3\times3\) Jacobian
\[
J^{(r)}
=
\det
\frac{
\partial(H_{q_1},H_{q_2},\log R_{q_1,q_2})
}{
\partial(a,b,c)
}
\Bigg|_{d=d^{(r)}}.
\tag{14}
\]

The logarithm is only a convenient rank-equivalent coordinate on the nonzero native-product chart.

Exact symbolic calculation gives rational functions
\[
J^{(r)}(\kappa)
=
\frac{N_r(\kappa)}{D_r(\kappa)},
\]
with
\[
\deg N_1=\deg N_2=13,
\qquad
\deg D_1=\deg D_2=8.
\tag{15}
\]

The primitive polynomial gcd certificate is
\[
\boxed{
\gcd_{\mathbf Q[\kappa]}
\left(
N_1D_1,
N_2D_2
\right)
=
1.
}
\tag{16}
\]

Thus there is no algebraic value of \(\kappa\) at which both witnesses are simultaneously singular/zero.

Therefore, for every fixed rational \(\kappa\), at least one witness has
\[
\boxed{
\operatorname{rank}d\Psi_{q_1,q_2}=3.
}
\tag{17}
\]

This proves that the universal rank-three locus is nonempty for every depressed cubic.

An exact symbolic regression stores the determinant and gcd certificate.

---

## 5. Generic finite TT* closing fibre

For one fixed \(\kappa\), rank three at one point implies that the Jacobian determinant is not identically zero on the universal source-pair/target incidence variety.

Hence there is a nonempty Zariski-open set on which
\[
\Psi_{q,q'}:
\mathcal D\to\mathbb A^2\times\mathbb G_m
\]
is quasi-finite.

All defining rational functions have bounded degree depending only on the fixed cubic.

Therefore on this open set,
\[
\boxed{
q,\ q',\ H_q=H_{q'}=H_*,
\ R_{q,q'}=\rho
\Longrightarrow
O_P(1)
\text{ target residues}.
}
\tag{18}
\]

After physical lifting/provenance,
\[
O_P(1)
\]
becomes
\[
M^{o(1)}.
\]

The complement is one proper bounded-degree algebraic rank-drop locus.

---

## 6. Four-coordinate completion on the generic relation

Define the TT* relation
\[
\mathcal R_H
\subset
\mathcal Q^4
\]
by
\[
(q,q',d,d')\in\mathcal R_H
\]
iff:
- all four source-target incidences have graph voltage \(H_*\);
- all native products are nonzero;
- the character rectangle equation (3) holds;
- every standard clean/support/provenance condition holds;
- the relevant rank determinants lie in the generic open set.

Equation (18) says:
\[
\sup_{q,q',d}
\#\{d':(q,q',d,d')\in\mathcal R_H\}
\le M^{o(1)}.
\tag{19}
\]

Reverse every source-target edge.
Since
\[
H_{\rm gr}(d,q)=-H_{\rm gr}(q,d)
\]
and
\[
w(d,q)=w(q,d),
\]
the identical theorem applies at voltage \(-H_*\).

Thus the same subpower completion bound holds in every missing-coordinate position.

So \(\mathcal R_H\) satisfies the symmetric four-variable completion hypothesis.

---

## 7. Weighted four-variable Loomis--Whitney

Apply the standard weighted entropy lemma to the four record weights
\[
f(q)=b_q.
\]

Because every three coordinates determine the fourth up to
\[
K=M^{o(1)},
\]
\[
\boxed{
\sum_{(q,q',d,d')\in\mathcal R_H}
b_qb_{q'}b_db_{d'}
\le
M^{o(1)}
\left(
\sum_q b_q^{4/3}
\right)^3.
}
\tag{20}
\]

Interpolation gives
\[
\sum_qb_q^{4/3}
\le
\mu^{2/3}J^{1/3},
\]
hence
\[
\boxed{
\sum_{\mathcal R_H}
b_qb_{q'}b_db_{d'}
\le
M^{o(1)}
\mu^2J.
}
\tag{21}
\]

Since
\[
J
\le
n^{-2+o(1)}\mu,
\qquad
\mu\le1,
\]
\[
\boxed{
\sum_{\mathcal R_H}
b_qb_{q'}b_db_{d'}
\le
n^{-2+o(1)}\mu^2.
}
\tag{22}
\]

This is the target fourth-trace scale.

---

## 8. Schatten consequence

The full-character average of (2) is exactly the positive relation (3).

Therefore
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
\|K_\chi\|_{S_4}^4
\le
M^{o(1)}\mu^2J
}
\tag{23}
\]
on the generic rank-open branch.

The same bound controls the average over nonprincipal characters up to an absolute factor, since every Schatten fourth power is nonnegative.

The additive score frequency \(\gamma\) is a diagonal gauge and does not affect singular values.

Thus the generic fixed-\(H_*\) native operator has target-scale source synthesis.

---

## 9. What remains

This theorem does **not** yet claim a full fixed-H closure.

The unresolved set is the proper algebraic locus where one of the TT* completion maps loses rank.

At a minimum it contains possible source/target degeneracies where the two graph-voltage functions or native-product ratio become algebraically dependent.

Existing main results already pay several likely components:
- shared/identical records;
- full natural-potential coincidence;
- same-potential / distinct-cofactor-phase;
- zero/undefined quotient-phase and equal-gap lanes.

But a complete classification of the rank-drop locus has not yet been written.

So the exact next source-synthesis task is:

\[
\boxed{
\text{classify/pay the fixed-H native TT* rank-drop locus}.
}
\]

No further generic target-fibre theorem is needed.

No global STATUS.md or HANDOFF.md edit is made.
