# C01 checkpoint — broad critical group shifts force exact-score low doubling or broad literal translations inside one partner

**Status: PROVED two-dimensional stability refinement of C04 CP88 using the full broad-\(a\) menu. Scalar eighth remains OPEN.**

C04 CP88 analyzes one selected popular group shift \(a_f\) for each partner
and decomposes its translated one-port correspondence by the literal exact
outer score translation
\[
U=S(s')-S(s).
\]

C01 now proves that a terminal near-max partner does not have only one
critical group shift.  It has
\[
K^{1-o(1)}
\]
distinct critical \(a\)'s, and every such \(a\)-correspondence contains
\[
K^{1-o(1)}
\]
physical outer-record pairs.

This checkpoint applies the CP88 exact-\(U\) decomposition to **all** of
those shifts simultaneously.

Fix one terminal partner \(f\) on one port.  Then for every fixed
\(\varepsilon>0\), at least one of the following holds.

### I. Exact-score near-extremal branch
The literal strip score set
\[
\mathcal S=\{S(s):s\in\mathcal B\}\subset\mathbf Z
\]
has
\[
\boxed{
E_{\mathbf Z}(\mathcal S)
\ge
K^{3-3\varepsilon-o(1)}.
}
\tag{1}
\]

### II. Broad-\(a\) × broad-\(U\) branch
There are
\[
\boxed{
K^{1-o(1)}
}
\tag{2}
\]
distinct critical group shifts \(a\) whose correspondence graphs have
effective literal-translation support
\[
\boxed{
R_a^{\rm eff}
\ge
K^\varepsilon.
}
\tag{3}
\]

Thus, outside the exact-score low-doubling branch, the terminal inverse is
genuinely two-dimensional:

\[
\boxed{
\text{power-many physical group shifts }a
\quad\times\quad
\text{power-many literal integer translations }U.
}
\]

This is stronger than CP88's trichotomy applied after selecting one shift per
partner.

---

## 1. Critical shift graphs are edge-disjoint

Fix the anchor center-pair \(e_0\) and one terminal partner \(f\).

For one critical group shift \(a\), let
\[
\Gamma_a
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a\}.
\tag{4}
\]

On the terminal branch,
\[
|\Gamma_a|
=
K^{1-o(1)}
\tag{5}
\]
for
\[
|\mathcal A_f|
=
K^{1-o(1)}
\tag{6}
\]
different \(a\)'s.

The graphs
\[
\Gamma_a
\]
are pairwise edge-disjoint, because one ordered physical pair
\[
(s,s')
\]
determines its group shift
\[
a=
\ell_{e_0}(s)\ell_f(s')^{-1}
\]
uniquely.

So the broad-\(a\) inverse really partitions
\[
K^{2-o(1)}
\]
distinct outer correspondence edges.

---

## 2. Exact-translation profile inside one critical shift

For one \(a\), define
\[
m_a(U)
=
\#\{(s,s')\in\Gamma_a:
S(s')-S(s)=U\}.
\tag{7}
\]

Then
\[
\sum_U m_a(U)=|\Gamma_a|.
\]

Define the effective exact-translation support
\[
\boxed{
R_a^{\rm eff}
=
\frac{|\Gamma_a|^2}
{\sum_Um_a(U)^2}.
}
\tag{8}
\]

This is exactly the CP88 statistic, now retained for every critical \(a\).

Call \(a\) **concentrated** if
\[
R_a^{\rm eff}<K^\varepsilon.
\tag{9}
\]

Then
\[
\sum_Um_a(U)^2
>
K^{-\varepsilon}|\Gamma_a|^2.
\]

Hence
\[
\max_Um_a(U)
\ge
\frac{\sum_Um_a(U)^2}{|\Gamma_a|}
>
K^{-\varepsilon}|\Gamma_a|
=
\boxed{
K^{1-\varepsilon-o(1)}.
}
\tag{10}
\]

Choose one maximizing translation
\[
U_a.
\]

---

## 3. One literal translation cannot serve too many concentrated group shifts

Because the exact score map
\[
s\mapsto S(s)
\]
is injective on the canonical strip up to the already-absorbed
\(M^{o(1)}\) physical multiplicity, for a fixed integer \(U\)
\[
r_{\mathcal S}(U)
=
\#\{(S,S')\in\mathcal S^2:S'-S=U\}
\le K.
\tag{11}
\]

Every edge of every \(\Gamma_a\) with translation \(U\) is one of those
ordered exact-score pairs, again up to \(M^{o(1)}\).

The edge sets for different \(a\)'s are disjoint.

Therefore if the same \(U\) is selected as \(U_a\) for \(M_U\) concentrated
group shifts, (10) gives
\[
M_U K^{1-\varepsilon-o(1)}
\le
r_{\mathcal S}(U)M^{o(1)}
\le
K^{1+o(1)}.
\]

Hence
\[
\boxed{
M_U
\le
K^{\varepsilon+o(1)}.
}
\tag{12}
\]

So one literal translation cannot absorb more than a \(K^\varepsilon\)
fraction of the broad critical-shift menu.

---

## 4. Many concentrated group shifts force near-maximal exact score energy

Suppose there are
\[
K^{1-o(1)}
\]
concentrated shifts.

By (12), their chosen translations \(U_a\) contain at least
\[
\boxed{
K^{1-\varepsilon-o(1)}
}
\tag{13}
\]
distinct integer values.

For every such selected \(U\), (10) gives
\[
r_{\mathcal S}(U)
\ge
K^{1-\varepsilon-o(1)}.
\tag{14}
\]

Therefore
\[
\begin{aligned}
E_{\mathbf Z}(\mathcal S)
&=
\sum_Ur_{\mathcal S}(U)^2\\
&\ge
K^{1-\varepsilon-o(1)}
\cdot
K^{2-2\varepsilon-o(1)}\\
&=
\boxed{
K^{3-3\varepsilon-o(1)}.
}
\end{aligned}
\tag{15}
\]

This proves Branch I.

---

## 5. Fixed-power deficit forces broad exact-translation support for almost every critical group shift

Suppose instead that for some fixed
\[
\eta>0
\]
the exact score set satisfies
\[
E_{\mathbf Z}(\mathcal S)
\le
K^{3-\eta}.
\tag{16}
\]

Choose
\[
0<\varepsilon<\eta/4.
\]

Equation (15) shows that the concentrated critical shifts cannot have
cardinality
\[
K^{1-o(1)}.
\]

Since the full critical menu has size
\[
K^{1-o(1)},
\]
after a subpower refinement there remain
\[
\boxed{
K^{1-o(1)}
}
\tag{17}
\]
critical group shifts satisfying
\[
\boxed{
R_a^{\rm eff}\ge K^\varepsilon.
}
\tag{18}
\]

This is Branch II.

So any fixed-power failure of exact-score additive structure produces a
fixed-power amount of **literal carry spread inside almost every group-shift
correspondence**.

---

## 6. Two-port version

The same theorem applies independently to the right CP70 correspondence
graphs
\[
\rho_{e_0}(u)\rho_f(u')^{-1}=a^{-1}.
\]

Therefore, outside the exact-score near-extremal branch, after one refinement
there are \(K^{1-o(1)}\) common critical shifts \(a\) for which

- the left correspondence has \(K^\varepsilon\) effective literal
  translations;
- the right correspondence has \(K^\varepsilon\) effective literal
  translations.

The two translation menus need not coincide.

This is a genuine broad
\[
(a,U,V)
\]
terminal family, not one selected exact translation.

---

## 7. Relation to the second-lift cocycle

On a fixed q-native correspondence, distinct literal translations differ by
the exact CRT second lift:
\[
U-U'
=
pq\,m
\]
after the finite wrap class is fixed.

Thus Branch II contains polynomially many nonzero characteristic-zero
second-lift differences inside power-many genuine group-shift cells.

This is precisely the regime in which C03's second-lift cocycle is
nontrivial.

No additional Fourier coordinate is being claimed here.  The result is a
support/inverse theorem:

\[
\boxed{
\text{failure of exact-score low doubling}
\Longrightarrow
\text{broad nonzero second-lift curvature in broad group-shift support.}
}
\tag{19}
\]

---

## 8. Updated terminal split

The terminal CP73/CP88 obstruction can now be stated as

### Flat branch
\[
E_{\mathbf Z}(\mathcal S)=K^{3-o(1)},
\]
equivalently the exact-score branch already isolated by C01's
zero-curvature popular-translation grid.

### Curved branch
for \(K^{1-o(1)}\) critical group shifts \(a\), the translated-label
correspondence contains a fixed-power menu of distinct literal exact
translations \(U\) (and similarly \(V\) on the other port).

The latter is a truly characteristic-zero spread invisible to the pure
finite-field sharpness examples.

---

## 9. Successor

Do not select one exact \(U\) in the curved branch.

The next useful quantity is the second moment in the exact translation
inside a fixed critical group shift:
\[
\sum_Um_a(U)^2.
\]

Either this moment is large enough to return to the flat exact-score branch,
or the broad \(U\)-support must be retained as a physical Hilbert/cocycle
coordinate.

The missing analytic theorem is therefore a **group-shift-conditioned
second-lift square function**, not another fixed-\((a,U)\) point fibre.

No global STATUS.md / HANDOFF.md edit is made.
