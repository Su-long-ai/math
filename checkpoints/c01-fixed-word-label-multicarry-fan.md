# C01 checkpoint — critical broad-carry branch forces one physical word label across many exact carries

**Status: PROVED stability upgrade of the aligned multi-carry branch. Scalar eighth remains OPEN at the final cross-prime arithmetic classification of this fixed-label multi-carry fan.**

The previous checkpoint produced, in the broad-carry branch, many exact
integer carries whose word vectors align with one common Hilbert profile.

The present checkpoint upgrades that abstract profile to a **single genuine
physical relative word label**
\[
(H_*,\nu_*).
\]

The input is the full no-saving chain:

1. local all-boundary Young has a one-cell cap;
2. the sum of local word energies is forced to saturate its \(K^5\) scale;
3. matching Cauchy is forced to saturate its extra factor \(K\);
4. exact horizontal carry has power-large effective support.

The conclusion is:

\[
\boxed{
\text{one native shift }\tau_*
+\text{one physical }(H_*,\nu_*)
+\text{fixed-power many distinct literal carries }D
}
\]
with each carry represented by a center pair carrying
\[
K^{1-o(1)}
\]
actual common-boundary outer words in that same physical cell.

This is the first broad-carry inverse with a fixed concrete B04/B09 word
label rather than an abstract common direction.

---

## 1. Remove the common dyadic row weight

Work on one dyadic q-row block
\[
N_g\asymp G.
\]

For a center pair
\[
e=(r,r')
\]
let
\[
\sigma_e(H,\nu)
\]
be the true weighted common-boundary word measure.

All words in the block have the same row-weight scale
\[
G^{-8}
\]
up to \(M^{o(1)}\).

Write
\[
x_e(H,\nu)
=
G^8\,\sigma_e(H,\nu)
\]
and absorb all harmless \(M^{o(1)}\) provenance into the exponent notation.

Then \(x_e\) is a nonnegative physical word-count measure.

Let
\[
A_e=|L_e||R_e|.
\]

On the dense no-saving center graph,
\[
\boxed{
A_e=K^{2-o(1)}.
}
\tag{1}
\]

Also
\[
\boxed{
\|x_e\|_1
=
K^{2-o(1)}.
}
\tag{2}
\]

---

## 2. One physical relative-label cell has size at most \(K^{1+o(1)}\)

C08's completed all-boundary one-port theorem says:

> fixed two live source chords and one prescribed genuine one-port relative
> label have only \(M^{o(1)}\) target companions across **all physical
> boundaries**.

For one fixed center pair \(e=(r,r')\), the two-port relative label factors
as the product of the left and right one-port relative labels.

Fix one full word label
\[
g=(H,\nu).
\]

Choose one left outer record \(s\in L_e\).  Its left one-port relative label
is fixed.

The required right one-port relative label is then uniquely prescribed by
\(g\).  The all-boundary theorem leaves only \(M^{o(1)}\) right companions.

Therefore
\[
x_e(g)
\le
M^{o(1)}|L_e|
\le
K^{1+o(1)}.
\]

Reversing the roles gives the symmetric bound, so
\[
\boxed{
\|x_e\|_\infty
\le
K^{1+o(1)}.
}
\tag{3}
\]

This is the exact local atom cap behind C02's Young theorem.

---

## 3. Global no-saving forces local Young saturation

The all-boundary Young theorem gives
\[
\|x_e\|_2^2
\le
K^{1+o(1)}A_e.
\tag{4}
\]

Summing all center pairs and using
\[
\sum_eA_e=K^{4+o(1)},
\]
\[
\boxed{
\sum_e\|x_e\|_2^2
\le
K^{5+o(1)}.
}
\tag{5}
\]

On a word-level no-saving strip,
\[
\mathcal E_{\rm word}
=
K^{6-o(1)}G^{-16}.
\]

Matching Cauchy can add at most a factor \(K\) to (5).  Therefore (5)
itself must be exponent-sharp:
\[
\boxed{
\sum_e\|x_e\|_2^2
=
K^{5-o(1)}.
}
\tag{6}
\]

Since the upper in (4) sums to only \(K^{5+o(1)}\), a
\(K^{2-o(1)}\)-sized family of dense center edges satisfies
\[
\boxed{
\|x_e\|_2^2
=
K^{3-o(1)}.
}
\tag{7}
\]

Thus local Young is forced to saturate at exponent scale.

---

## 4. Critical local measures have \(K^{1-o(1)}\) heavy physical labels

Fix a good edge satisfying (1)--(3),(7).

Choose any fixed small \(\epsilon>0\), and define its heavy label set
\[
S_e
=
\{g:x_e(g)\ge K^{1-\epsilon}\}.
\tag{8}
\]

The contribution of the complement to the local square is at most
\[
\sum_{g\notin S_e}x_e(g)^2
\le
K^{1-\epsilon}\|x_e\|_1
\le
K^{3-\epsilon+o(1)}.
\]

This is power-smaller than (7). Hence
\[
\sum_{g\in S_e}x_e(g)^2
=
K^{3-o(1)}.
\tag{9}
\]

By (3), one heavy coordinate contributes at most
\[
K^{2+o(1)}
\]
to the square.

Therefore
\[
\boxed{
|S_e|
\ge
K^{1-o(1)}.
}
\tag{10}
\]

Conversely, from the threshold in (8) and (2),
\[
|S_e|
\le
K^{1+\epsilon+o(1)}.
\tag{11}
\]

So every critical local word measure has an exponent-linear menu of genuine
heavy relative labels.

---

## 5. Choose one matching where Cauchy is sharp

By
\`c01-global-no-saving-exact-low-doubling-or-aligned-multicarry.md\`,
there is an exponent-relevant native shift
\[
\tau_*
\]
with

\[
m_{\tau_*}
=
K^{1-o(1)}
\tag{12}
\]
and
\[
\left\|
\sum_{e\in\mathcal M_{\tau_*}}x_e
\right\|_2^2
=
K^{5-o(1)}.
\tag{13}
\]

The diagonal local energy in this matching is only
\[
K^{4+o(1)}.
\]

Hence the cross-edge inner products contribute
\[
\boxed{
\sum_{\substack{e,f\in\mathcal M_{\tau_*}\\e\ne f}}
\langle x_e,x_f\rangle
=
K^{5-o(1)}.
}
\tag{14}
\]

Discarding the local non-heavy coordinates from Section 4 costs only a
power-small amount in (14).

---

## 6. Heavy-label incidence forces one common physical label

For the surviving good matching edges define
\[
d_g
=
\#\{e\in\mathcal M_{\tau_*}:g\in S_e\}.
\tag{15}
\]

The total heavy-label incidence is at most
\[
\sum_gd_g
\le
K^{2+o(1)}
\tag{16}
\]
by
\[
m_{\tau_*}=K^{1-o(1)}
\]
and (11).

For \(g\in S_e\cap S_f\), the coordinate product is at most, by (3),
\[
x_e(g)x_f(g)
\le
K^{2+o(1)}.
\]

Thus (14) implies
\[
K^{5-o(1)}
\le
K^{2+o(1)}
\sum_gd_g^2.
\]

Therefore
\[
\boxed{
\sum_gd_g^2
\ge
K^{3-o(1)}.
}
\tag{17}
\]

Combine (16)--(17):
\[
\max_gd_g
\ge
\frac{\sum_gd_g^2}{\sum_gd_g}
\ge
K^{1-o(1)}.
\]

Hence there is one genuine physical relative word label
\[
\boxed{
g_*=(H_*,\nu_*)
}
\tag{18}
\]
and a center-edge family
\[
\mathcal F_*
\subset\mathcal M_{\tau_*}
\]
with
\[
\boxed{
|\mathcal F_*|
=
K^{1-o(1)}
}
\tag{19}
\]
such that for every
\[
e\in\mathcal F_*,
\]
\[
\boxed{
x_e(H_*,\nu_*)
\ge
K^{1-o(1)}.
}
\tag{20}
\]

Thus each selected center pair carries a nearly linear number of actual
common-boundary outer words in the **same** physical relative-label cell.

---

## 7. Broad exact carry forces the fixed label across many literal differences

Now assume the broad-carry branch on \(\tau_*\):
\[
\mathfrak C_{\tau_*}
=
\frac{m_{\tau_*}^2}{
\sum_Dr_{\tau_*,D}^2
}
\ge
K^\eta
\tag{21}
\]
for some fixed
\[
\eta>0.
\]

As before,
\[
\max_Dr_{\tau_*,D}
\le
\frac{m_{\tau_*}}{\sqrt{\mathfrak C_{\tau_*}}}
\le
K^{1-\eta/2+o(1)}.
\tag{22}
\]

The family \(\mathcal F_*\) has
\[
K^{1-o(1)}
\]
edges.

Therefore the number of distinct exact integer differences represented in
\(\mathcal F_*\) is at least
\[
\boxed{
K^{\eta/2-o(1)}.
}
\tag{23}
\]

Every one of those differences has the form
\[
D=d_{\tau_*}+pq\,\kappa
\]
with a distinct horizontal CRT carry increment \(\kappa\).

Combining (18),(20),(23):

\[
\boxed{
\begin{array}{l}
\text{one native q-shift }\tau_*,\\
\text{one genuine physical word label }(H_*,\nu_*),\\
K^{\eta/2-o(1)}\text{ distinct literal exact carries }D,\\
\text{and for every selected carry at least one center pair carrying}\\
K^{1-o(1)}\text{ actual outer words in that same }(H_*,\nu_*)\text{ cell.}
\end{array}
}
\tag{24}
\]

This is a concrete physical multi-carry fan.

---

## 8. Strength over the previous aligned-profile theorem

The previous theorem only produced a common Hilbert profile
\[
u_\tau(H,\nu).
\]

Equation (24) produces one literal cell
\[
(H_*,\nu_*).
\]

So any arithmetic classification may now fix all of

\[
\boxed{
(\tau_*,H_*,\nu_*)
}
\tag{25}
\]
and vary only the exact horizontal carry.

No spectral averaging over carry is needed.

The remaining family is simultaneously:

- same exact vertical level \(h\);
- same original p-row pair;
- same native q-shift \(\tau_*\);
- same physical B04/B09 relative word label \((H_*,\nu_*)\);
- root-private;
- polynomially many distinct exact integer score differences;
- each center pair has a large common-boundary outer reservoir.

This is strictly more rigid than every prior broad-carry formulation.

---

## 9. Remaining target

The next arithmetic theorem should now classify the fixed
\[
(\tau_*,H_*,\nu_*)
\]
cross-prime fibre as the exact carry varies.

Two acceptable outcomes:

1. prove that a power-large set of distinct carries in one such physical
   cell lies on a characteristic-zero bounded-degree carrier paid by the
   cross-prime theorem;
2. prove directly that fixed
   \[
   (\tau_*,H_*,\nu_*)
   \]
   admits only subpower many exact horizontal carries under the literal
   common-\(h\), fixed-p-row and root-private constraints.

The one-prime finite-field constant-label counterexample does not address
this object because it lacks the fixed first-prime row and varying exact
integer carries.
