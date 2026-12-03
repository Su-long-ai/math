# C01 checkpoint — the terminal double-correspondence star is controlled by one common approximate direction across both ports

**Status: CORRECTED / PROVED marginal common-direction refinement. Scalar eighth remains OPEN. The earlier same-record overlap claim was withdrawn.**

The previous C01 checkpoint proves that, after subpower refinement, terminal
partners are controlled by one fixed low-doubling direction on the left port
and one fixed low-doubling direction on the right port.

The two directions were not yet related.

This checkpoint uses the fact that CP73 starts from the **same complete word
cross inner product**
\[
\langle \sigma_{e_0},\sigma_f\rangle
=
K^{3-o(1)},
\qquad
\sigma_e=\mu_e^L*\mu_e^R,
\tag{1}
\]
rather than from two unrelated one-port energy statements.

It proves a stronger common-direction normal form:

> after a subpower refinement, there is one fixed
> \(K^{1+o(1)}\)-sized subpower-doubling set
> \[
> H\subset G_q
> \]
> such that for \(K^{1-o(1)}\) terminal partners \(f\), near-full subsets of
> all four physical one-port label supports
> \[
> L_{e_0},\ R_{e_0},\ L_f,\ R_f
> \]
> are each contained in \(K^{o(1)}\) translates of \(H\).

Thus the terminal physical inverse matches C03's translated-low-doubling
sharpness model in its strongest form: **one common internal direction** is
shared across both companion ports and across a near-linear partner star.

The only remaining distinction from the abstract sharp model is the genuine
synchronized exact-\(h\), fixed-p-row, CRT companion arithmetic.

---

## 1. Word-level factorization

For the fixed anchor \(e_0\), write its distinct physical label supports as
\[
X=L_{e_0},
\qquad
Y=R_{e_0}.
\]

For one terminal partner \(f\), write
\[
X_f=L_f,
\qquad
Y_f=R_f.
\]

Point multiplicities are \(D=M^{o(1)}\), so weighted and unweighted energies
differ only by \(K^{o(1)}\) factors.  We work below with the unweighted
supports.

The complete word distribution is
\[
\sigma_{X,Y}=1_X*1_Y
\]
up to the fixed inversion/orientation convention.

CP73 gives, for every retained partner,
\[
\boxed{
\langle
1_X*1_Y,\,
1_{X_f}*1_{Y_f}
\rangle
=
K^{3-o(1)}.
}
\tag{2}
\]

All four support sizes are
\[
K^{1+o(1)}.
\]

The universal Young bound gives
\[
\|1_A*1_B\|_2^2
\le
|A|^2|B|
=
K^{3+o(1)}
\tag{3}
\]
for every pair of port supports of this scale.

---

## 2. Structural decomposition of each fixed anchor port

Apply the iterative BSG decomposition from
\`c01-common-translated-port-directions.md\`
to \(X\).

It gives disjoint structured pieces
\[
X_1,\ldots,X_m,
\qquad
m=K^{o(1)},
\tag{4}
\]
and a residual \(X_{\rm rem}\) such that

\[
|X_i|=K^{1-o(1)},
\qquad
|X_iX_i^{-1}|=K^{1+o(1)},
\tag{5}
\]
while for every terminal partner
\[
E(X_{\rm rem},X_f)
\le
K^{3}/L
\tag{6}
\]
for one arbitrarily large subpower threshold \(L=K^{o(1)}\).

Perform the same decomposition on \(Y\):
\[
Y_1,\ldots,Y_{m'},
\qquad
m'=K^{o(1)},
\tag{7}
\]
with
\[
|Y_jY_j^{-1}|=K^{1+o(1)}
\tag{8}
\]
and a residual whose cross energy against every \(Y_f\) is below the same
subpower threshold.

---

## 3. Residual anchor pieces cannot carry the CP73 word inner product

Expand the anchor word measure:
\[
1_X*1_Y
=
\sum_{i,j}1_{X_i}*1_{Y_j}
+
\text{terms containing }X_{\rm rem}\text{ or }Y_{\rm rem}.
\tag{9}
\]

Consider a term
\[
1_{X_{\rm rem}}*1_B,
\qquad B\subset Y.
\]

Its inner product with the partner word measure can be rewritten in CP70
shift form:
\[
\sum_a
A_{X_{\rm rem},X_f}(a)
B_{B,Y_f}(a).
\]

By Cauchy,
\[
\le
\sqrt{E(X_{\rm rem},X_f)}
\sqrt{E(B,Y_f)}.
\tag{10}
\]

The first factor is at most
\[
K^{3/2}L^{-1/2}
\]
by (6), and the second is at most
\[
K^{3/2+o(1)}
\]
by the trivial energy bound.  Hence every residual-left term contributes
\[
K^3L^{-1/2+o(1)}.
\tag{11}
\]

There are only \(K^{o(1)}\) structured/right pieces.  Choosing \(L\) large
enough in the subpower hierarchy makes the total residual-left contribution
power-subordinate in the exponent ledger.

The same argument handles all terms containing \(Y_{\rm rem}\).

Therefore (2) implies
\[
\boxed{
\sum_{i,j}
\left\langle
1_{X_i}*1_{Y_j},
1_{X_f}*1_{Y_f}
\right\rangle
=
K^{3-o(1)}.
}
\tag{12}
\]

---

## 4. One fixed anchor block pair serves near-linearly many partners

There are only
\[
mm'=K^{o(1)}
\]
ordered block pairs \((i,j)\).

For every terminal partner, (12) therefore has at least one pair satisfying
\[
\left\langle
1_{X_i}*1_{Y_j},
1_{X_f}*1_{Y_f}
\right\rangle
=
K^{3-o(1)}.
\tag{13}
\]

Assign the partner to one such pair.

Since the terminal partner family has size
\[
K^{1-o(1)},
\]
pigeonhole gives one **fixed**
\[
\boxed{(X_*,Y_*)}
\tag{14}
\]
and a subfamily
\[
\boxed{
\mathcal F_*,
\qquad
|\mathcal F_*|=K^{1-o(1)}
}
\tag{15}
\]
such that for every \(f\in\mathcal F_*\),
\[
\boxed{
\left\langle
1_{X_*}*1_{Y_*},
1_{X_f}*1_{Y_f}
\right\rangle
=
K^{3-o(1)}.
}
\tag{16}
\]

Both fixed anchor blocks individually have subpower doubling by construction.

---

## 5. The two fixed anchor directions are commensurate

Apply Cauchy to (16):
\[
\left\langle
1_{X_*}*1_{Y_*},
1_{X_f}*1_{Y_f}
\right\rangle
\le
\|1_{X_*}*1_{Y_*}\|_2
\,
\|1_{X_f}*1_{Y_f}\|_2.
\tag{17}
\]

The second norm squared is at most
\[
K^{3+o(1)}
\]
by Young.

Hence
\[
\boxed{
\|1_{X_*}*1_{Y_*}\|_2^2
=
K^{3-o(1)}.
}
\tag{18}
\]

Asymmetric BSG applied to (18) gives
\[
A\subset X_*,
\qquad
B\subset Y_*,
\]
with
\[
|A|,|B|=K^{1-o(1)}
\tag{19}
\]
and
\[
\boxed{
|AB|=K^{1+o(1)}.
}
\tag{20}
\]

Since \(X_*,Y_*\) already have subpower self-doubling, Ruzsa/Plünnecke gives
\[
\boxed{
|X_*^{-1}X_*\,Y_*^{-1}Y_*|
=
K^{1+o(1)}.
}
\tag{21}
\]

Define
\[
\boxed{
H
=
X_*^{-1}X_*\,Y_*^{-1}Y_*.
}
\tag{22}
\]

Then
\[
|H|=K^{1+o(1)}
\]
and standard Plünnecke inequalities give
\[
\boxed{
|HH|=K^{1+o(1)}.
}
\tag{23}
\]

Moreover
\[
X_*^{-1}X_*\subset H,
\qquad
Y_*^{-1}Y_*\subset H.
\tag{24}
\]

So the left and right anchor directions are commensurate inside one fixed
subpower-doubling direction \(H\).

---

## 6. The same block pair forces near-max one-port cross energy for every retained partner

Return to the CP70 factorization of (16):
\[
\left\langle
1_{X_*}*1_{Y_*},
1_{X_f}*1_{Y_f}
\right\rangle
=
\sum_a
A_f^*(a)B_f^*(a),
\tag{25}
\]
where
\[
A_f^*
=
1_{X_*}*\widetilde{1_{X_f}},
\qquad
B_f^*
=
1_{Y_*}*\widetilde{1_{Y_f}}
\]
up to inversion conventions.

By Cauchy,
\[
\sum_aA_f^*(a)B_f^*(a)
\le
\|A_f^*\|_2\|B_f^*\|_2.
\tag{26}
\]

Each squared norm is at most
\[
K^{3+o(1)}.
\]

Equation (16) therefore forces
\[
\boxed{
E(X_*,X_f)
=
K^{3-o(1)},
}
\tag{27}
\]
and
\[
\boxed{
E(Y_*,Y_f)
=
K^{3-o(1)}.
}
\tag{28}
\]

Apply asymmetric BSG to (27).  There are
\[
X_f'\subset X_f
\]
and a large subset of \(X_*\) with a small cross quotient.  Since \(X_*\)
itself has subpower doubling, Ruzsa covering gives
\[
\boxed{
X_f'
\subset
\bigcup_{z\in Z_f^L}zH,
\qquad
|Z_f^L|=K^{o(1)},
\qquad
|X_f'|=K^{1-o(1)}.
}
\tag{29}
\]

Likewise (28) gives
\[
\boxed{
Y_f'
\subset
\bigcup_{z\in Z_f^R}zH,
\qquad
|Z_f^R|=K^{o(1)},
\qquad
|Y_f'|=K^{1-o(1)}.
}
\tag{30}
\]

The same fixed set \(H\) works on both ports and for every
\(f\in\mathcal F_*\).

---

## 7. Correction: marginal control does not imply same-record overlap

Equations (29)--(30) are **marginal** statements.

They prove that, for one partner \(f\),

- a \(K^{1-o(1)}\)-sized set of physical outer records has its LEFT label in
  \(K^{o(1)}\) translates of \(H\);
- a \(K^{1-o(1)}\)-sized set of physical outer records has its RIGHT label in
  \(K^{o(1)}\) translates of \(H\).

These two record sets need not have power-size intersection.

Indeed two subsets of a \(K\)-element book can each have size
\[
K^{1-o(1)}
\]
and still be disjoint.  The exponent notation does not imply positive
density.

Therefore the earlier inference

\[
\text{large controlled left set}
+
\text{large controlled right set}
\Longrightarrow
\text{large same-record joint set}
\]

was invalid.

In particular, one may **not** yet assert the existence of
\(K^{1-o(1)}\) records satisfying simultaneously
\[
\ell_f(s)\in z_LH,
\qquad
\rho_f(s)\in z_RH.
\]

That claim is withdrawn.

---

## 8. What remains proved after the correction

Sections 1--6 are unaffected.

They prove that after a subpower refinement there is

- one fixed anchor left block \(X_*\);
- one fixed anchor right block \(Y_*\);
- one fixed subpower-doubling set
  \[
  H=X_*^{-1}X_*\,Y_*^{-1}Y_*,
  \qquad
  |H|,|HH|=K^{1+o(1)};
  \]
- a partner family
  \[
  |\mathcal F_*|=K^{1-o(1)};
  \]
- for every \(f\in\mathcal F_*\), a \(K^{1-o(1)}\)-sized LEFT label subset
  contained in \(K^{o(1)}\) translates of \(H\);
- for every \(f\in\mathcal F_*\), a \(K^{1-o(1)}\)-sized RIGHT label subset
  contained in \(K^{o(1)}\) translates of the **same** \(H\).

Thus the left and right marginal approximate directions are genuinely
commensurate and can be represented by one common \(H\).

What is **not** proved is that the two controlled marginals occur on the
same physical outer records.

---

## 9. Exact new obstruction: companion-overlap mass

For one partner define the controlled record sets
\[
\mathcal S_f^L
=
\{s:\ell_f(s)\in \cup_{z\in Z_f^L}zH\},
\]
\[
\mathcal S_f^R
=
\{s:\rho_f(s)\in \cup_{z\in Z_f^R}zH\}.
\]

The proved marginal bounds are
\[
|\mathcal S_f^L|,
|\mathcal S_f^R|
=
K^{1-o(1)}.
\]

The missing quantity is
\[
\boxed{
I_f
=
|\mathcal S_f^L\cap\mathcal S_f^R|.
}
\tag{31}
\]

There is now a clean dichotomy.

### Joint-overlap branch
If
\[
I_f=K^{1-o(1)}
\]
for \(K^{1-o(1)}\) partners, then the desired genuine companion restriction
does hold:
on a subpower refinement one translate pair
\[
(z_f^L,z_f^R)
\]
contains \(K^{1-o(1)}\) same physical records with both labels controlled by
\(H\).

### Marginal-separation branch
If \(I_f\) is power-smaller, then the left and right near-extremal structures
live on essentially different outer-record populations.

That separation is itself a new inverse obligation.  It cannot be modeled
by a single translated subgroup measure on the **same** physical records.

The next operator step should therefore keep the actual outer-record
identity and ask whether CP73's same-shift double correspondence can remain
near-maximal when the two marginal structured populations are physically
separated.

---

## 10. Compatibility with the repeated exact-translation branch

All valid refinements above cost only subpower factors.

Hence inside the fixed-\(D\) / repeated-\(T_*\) branch one may still assume

- fixed exact nonzero \(h\);
- fixed original p-row pair;
- fixed center translation \(T_*\);
- fixed CRT wrap/lift jump when available;
- \(K^{1-o(1)}\) root-private partner center-pairs;
- one fixed common approximate direction \(H\) controlling large left and
  right **marginals**.

But one must carry the companion-overlap statistic \(I_f\) explicitly.

---

## 11. Correct successor

Do not jump directly to a joint companion map.

First prove a **same-record overlap theorem** from the actual CP73
double-correspondence mass, or route the opposite branch.

A sufficient statement is:

> for a near-max CP73 partner, if both left and right one-port correlation
> energies are carried by \(H\)-controlled marginals, then either
> \[
> |\mathcal S_f^L\cap\mathcal S_f^R|
> =K^{1-o(1)},
> \]
> or the double-correlation inner product loses a fixed power.

If the first branch holds, one may legitimately study the joint companion
map
\[
s\mapsto(\ell_f(s),\rho_f(s)).
\]

If the second branch holds, the terminal translated-low-doubling sharpness
model is already excluded before any new algebraic geometry.

No global STATUS.md / HANDOFF.md edit is made.
