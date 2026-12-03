# C04 checkpoint 76 — fixed exact horizontal translation has only finitely many bounded-degree isogeny score values off the pure cubic

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact characteristic-zero payment for bounded-degree horizontal isogeny lanes in the CP74 repeated-\(T\) branch. Scalar eighth remains OPEN because the CP73/74 correspondence has not yet been proved graph-type/isogenous.

Work with the depressed non-pure cubic
\[
P_\kappa(X)=X^3+\kappa X,
\qquad
\boxed{\kappa\ne0}.
\]

For an exact integer pair score \(S\), let
\[
E_S:
\qquad
X^3+Y^3+\kappa(X+Y)=S.
\tag{1}
\]

Outside the three already-known singular score values, \(E_S\) is a smooth
genus-one curve.

Fix

- one nonzero exact horizontal translation
  \[
  T\ne0;
  \]
- one degree bound \(D\).

Then:

\[
\boxed{
\#\left\{
S:
E_S\ \text{and}\ E_{S+T}
\text{ are linked by an isogeny of degree }\le D
\right\}
=
O_{\kappa,D}(1).
}
\tag{2}
\]

The bound is over the algebraic closure and is independent of the physical
root height.

Consequently, in checkpoint 74's repeated-\(T_*\) substar, only
\[
M^{o(1)}
\]
physical center edges can lie on a bounded-degree **graph/isogeny**
horizontal pair-state lane.  A polynomial-size repeated-\(T_*\) star must
therefore use either

- a genuinely non-isogeny/higher-genus correspondence;
- or the pure-cubic \(\kappa=0\) exception.

This is exactly the scope-correct use of the elliptic machinery: an
arbitrary bounded-degree correspondence is **not** declared an isogeny.

---

## 1. Reuse the exact \(j\)-invariant

C02 proves that on every smooth row
\[
\boxed{
j(S)
=
-\frac{4096\kappa^6}
{S^2(16\kappa^3+27S^2)}.
}
\tag{3}
\]

Since \(\kappa\ne0\), the numerator is nonzero.

Thus the pole set of \(j(S)\) over the algebraic closure is
\[
\boxed{
\mathcal P
=
\left\{
0,\ 
\alpha,\ 
-\alpha
\right\},
\qquad
27\alpha^2=-16\kappa^3,
}
\tag{4}
\]
with multiplicities irrelevant for the argument.

It is a finite nonempty set of at most three points.

---

## 2. A nonzero translation cannot preserve the pole set

Consider
\[
j_T(S):=j(S+T).
\]

Its pole set is
\[
\mathcal P-T.
\tag{5}
\]

If every pole of \(j(S)\) were also a pole of \(j_T(S)\), then
\[
\mathcal P\subseteq\mathcal P-T.
\]
The two finite sets have the same cardinality, hence
\[
\mathcal P=\mathcal P-T.
\tag{6}
\]

But no nonempty finite subset of a characteristic-zero field is invariant
under translation by a nonzero element: iterating the translation would
produce infinitely many points.

Therefore for
\[
T\ne0
\]
there exists
\[
S_0\in\mathcal P
\]
such that
\[
\boxed{
j(S)\to\infty
\quad\text{as }S\to S_0,
\qquad
j(S+T)\ \text{is finite at }S_0.
}
\tag{7}
\]

---

## 3. Modular-polynomial relation is never an identity

Fix
\[
1\le m\le D.
\]

If two elliptic curves are connected by a cyclic isogeny of degree \(m\),
their \(j\)-invariants satisfy the classical modular polynomial
\[
\Phi_m(j_1,j_2)=0.
\tag{8}
\]

The polynomial
\[
\Phi_m(X,Y)
\]
is monic in \(X\) and monic in \(Y\).

Define the rational function
\[
F_{m,T}(S)
=
\Phi_m\bigl(j(S),j(S+T)\bigr).
\tag{9}
\]

Suppose for contradiction that
\[
F_{m,T}\equiv0.
\]

Take the pole \(S_0\) from (7).  As \(S\to S_0\),

- \(X=j(S)\to\infty\);
- \(Y=j(S+T)\to Y_0\) remains finite.

Since \(\Phi_m(X,Y)\) is monic of positive degree in \(X\),
\[
\Phi_m(X,Y_0)
=
X^{\psi(m)}
+
O_{Y_0}(X^{\psi(m)-1}),
\tag{10}
\]
where \(\psi(m)>0\) is the usual degree.

Hence
\[
F_{m,T}(S)
\]
has a pole at \(S_0\), contradicting the assumed identity zero.

Therefore
\[
\boxed{
F_{m,T}(S)\not\equiv0
}
\tag{11}
\]
for every
\[
m\ge1,\qquad T\ne0.
\]

---

## 4. Bounded number of exact score values

The rational map \(j(S)\) has fixed degree independent of \(S,T\).

For fixed \(m\), the modular polynomial has fixed bidegree depending only on
\(m\).

Therefore, after clearing the fixed denominators in (9),
\[
F_{m,T}(S)=0
\]
becomes a nonzero polynomial equation in \(S\) of degree
\[
O_{\kappa,m}(1).
\]

Thus
\[
\boxed{
\#\{S:F_{m,T}(S)=0\}
=
O_{\kappa,m}(1).
}
\tag{12}
\]

Summing over
\[
1\le m\le D
\]
gives (2).

The finite singular score menu may be added at an absolute cost.

---

## 5. Physical consequence for the CP74 repeated-\(T\) star

Checkpoint 74 branch B supplies
\[
K^{1-\eta-o(1)}
\]
root-private center edges
\[
j\to j'
\]
with the same exact pair-score translation
\[
S_{j'}-S_j=T_*,
\qquad
T_*\ne0,
\tag{13}
\]
on both shores.

The source exact scores \(S_j\) are distinct because the q-columns are
distinct.

Suppose a subfamily of these horizontal upper-pair transitions is induced
by bounded-degree isogenies
\[
E_{S_j}\to E_{S_j+T_*}
\]
of degree at most \(D\).

By (2), only
\[
O_{\kappa,D}(1)
\]
different exact scores \(S_j\) can occur.

For each fixed exact score, the physical binary cubic pair has only
\[
M^{o(1)}
\]
integer realizations by the standard binary pair-score divisor theorem.

Hence the entire bounded-degree horizontal isogeny lane contains only
\[
\boxed{
M^{o(1)}
}
\tag{14}
\]
physical center edges at fixed \(T_*\).

It cannot carry the polynomial-size branch-B star.

The same argument applies to the lower pair scores
\[
S_j-h
\longrightarrow
S_j-h+T_*.
\]

---

## 6. Scope correction

Equation (14) may be used **only after** a physical stability theorem has
upgraded the CP73/74 relation to a graph/isogeny statement.

It does not pay an arbitrary curve
\[
\Gamma\subset E_S\times E_{S+T_*}
\]
with finite projections.

Main's scope correction remains in force: higher-genus bounded-degree
correspondences between non-isogenous elliptic curves exist.

So checkpoint 76 is a ready-made payment theorem, not the missing upgrade.

---

## 7. Pure cubic exception

When
\[
\kappa=0,
\]
all smooth nonzero rows have
\[
j=0.
\]

The pole argument disappears and the modular-polynomial test cannot
distinguish horizontal rows.

Checkpoint 75 kills the common diagonal homogeneous-scaling action, and
main pays rational homogeneous scaling ratios at fixed exact difference by
divisor sparsity.

The remaining pure-cubic graph-type possibilities are genuine Fermat
translations/isogenies or non-diagonal correspondences.

---

## 8. Successor

The non-pure repeated-\(T_*\) branch is now reduced to one precise theorem:

> show that a CP73 simultaneous two-port correspondence star on
> \(K^{1-\eta-o(1)}\) fixed-\(T_*\) center edges forces a graph-type /
> genus-one horizontal pair-state component.

Once that upgrade is proved, checkpoint 76 pays the graph/isogeny lane
immediately.

If the rich component is necessarily higher-genus, quantify its physical
root-set population instead; do not invoke isogeny sparsity.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
