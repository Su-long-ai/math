# C04 checkpoint 92 — low-doubling lift graph synchronizes the two same-center autocorrelations up to one fixed base translation

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED companion-aware combinatorial synchronization on the doubly-nonexpanding branch. Scalar eighth remains OPEN at rigidity of the resulting translated two-port discrete derivative.

C02's newest same-center reduction produces one physical center-pair \(f\), two distinct critical shifts \(a\ne b\), fixed nonzero canonical lift differences
\[
d_L,\qquad d_R,
\]
and two large base sets
\[
A_L,\ A_R\subset\Gamma
\]
such that
\[
|A_L|,|A_R|
\ge
K^{1-4\varepsilon-o(1)}
\tag{1}
\]
and
\[
\boxed{
\ell_f(x+d_L)\ell_f(x)^{-1}=c
\quad(x\in A_L),
}
\tag{2}
\]
\[
\boxed{
\rho_f(z+d_R)\rho_f(z)^{-1}=c^{-1}
\quad(z\in A_R),
}
\tag{3}
\]
where
\[
c=a^{-1}b\ne1.
\]

Checkpoint 91 shows that either one-port relation alone has a three-dimensional ambient characteristic-zero fibre and cannot by itself yield the desired exact curve.

The low-doubling CRT lift structure supplies a missing synchronization.

Because
\[
|\Gamma-\Gamma|
=
K^{1+O(\varepsilon)+o(1)},
\tag{4}
\]
there exists one canonical base translation
\[
\boxed{t\in\Gamma-\Gamma}
\]
and a set
\[
\boxed{
X_*\subset\Gamma,
\qquad
|X_*|
=
K^{1-O(\varepsilon)-o(1)}
}
\tag{5}
\]
such that for every \(x\in X_*\),
\[
x\in A_L,
\qquad
x+t\in A_R.
\]

Consequently every retained base point satisfies the simultaneous physical identities
\[
\boxed{
\partial_{d_L}\ell_f(x)=c,
\qquad
\partial_{d_R}\rho_f(x+t)=c^{-1}.
}
\tag{6}
\]

Equivalently,
\[
\boxed{
\partial_{d_L}\ell_f(x)\,
\partial_{d_R}\rho_f(x+t)
=
1
}
\tag{7}
\]
on a near-linear family of synchronized physical four-record configurations
\[
x,\quad x+d_L,\quad x+t,\quad x+t+d_R.
\tag{8}
\]

All of
\[
f,\quad d_L,\quad d_R,\quad t,\quad c
\tag{9}
\]
are fixed.

The anchor center \(e_0\), the original critical shifts \(a,b\), and their popular translations have disappeared completely.

This is strictly stronger than C02's two independent autocorrelations: the two ports are now coupled by one common base variable.

---

## 1. Difference-set pigeonhole

Use the C02 notation after anchor cancellation.

Let
\[
A_L
=
\{x:
x,x+d_L\in\Gamma,\ 
\partial_{d_L}\ell_f(x)=c\},
\tag{10}
\]
\[
A_R
=
\{z:
z,z+d_R\in\Gamma,\ 
\partial_{d_R}\rho_f(z)=c^{-1}\}.
\tag{11}
\]

Equation (1) holds.

Count all ordered pairs
\[
(x,z)\in A_L\times A_R.
\]

Associate to each pair the canonical lift difference
\[
t=z-x.
\]

Since
\[
A_L,A_R\subset\Gamma,
\]
every such \(t\) belongs to
\[
\Gamma-\Gamma.
\]

Therefore, using (4),
\[
\max_t
\#\{(x,z)\in A_L\times A_R:z-x=t\}
\ge
\frac{|A_L||A_R|}{|\Gamma-\Gamma|}.
\tag{12}
\]

Insert (1) and (4):
\[
\frac{|A_L||A_R|}{|\Gamma-\Gamma|}
\ge
K^{2-8\varepsilon-o(1)}
K^{-1-O(\varepsilon)-o(1)}
=
K^{1-O(\varepsilon)-o(1)}.
\tag{13}
\]

Choose a maximizing \(t\).

For every contributing pair
\[
z=x+t,
\]
so the corresponding source set \(X_*\) has the same cardinality.  This proves (5).

No probabilistic independence between the two autocorrelations is assumed.

---

## 2. Four literal exact score states are fixed translations of one base score

Write one canonical lift state as
\[
x=(\rho,L)
\]
with exact upper pair score
\[
S(x)=\rho+pqL.
\tag{14}
\]

For any canonical translation
\[
d=(\Delta\rho,\Delta L)
\]
put
\[
T(d)
=
\Delta\rho+pq\,\Delta L.
\tag{15}
\]

Thus on every configuration (8),
\[
S(x+d_L)
=
S(x)+T_L,
\]
\[
S(x+t)
=
S(x)+T_0,
\]
\[
S(x+t+d_R)
=
S(x)+T_0+T_R,
\tag{16}
\]
where
\[
T_L=T(d_L),\qquad
T_R=T(d_R),\qquad
T_0=T(t)
\]
are three fixed literal integers.

So the synchronized two-port autocorrelation is a fixed three-translation pattern in the true exact pair scores.

The strip score map is injective, and the uniform binary cubic pair-score theorem gives only \(M^{o(1)}\) physical records for one prescribed exact score.

Hence the family (8) is arithmetically indexed, up to subpower multiplicity, by the single literal base score
\[
S(x).
\]

This is much narrower than the ambient algebraic product of four unconstrained record varieties.

---

## 3. Physical word identity

Equations (2)--(3) imply (7):
\[
\ell_f(x+d_L)\ell_f(x)^{-1}
\,
\rho_f(x+t+d_R)\rho_f(x+t)^{-1}
=
1.
\tag{17}
\]

Rearranging,
\[
\boxed{
\ell_f(x+d_L)\rho_f(x+t+d_R)
=
\ell_f(x)\rho_f(x+t).
}
\tag{18}
\]

Thus one fixed center-pair \(f\) sees two translated two-port words with exactly the same complete group label.

This is a genuine physical equality in
\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

It does not introduce a new projector or a selected frequency.

---

## 4. Important special case: true companion derivative

If
\[
t=0,
\qquad
d_L=d_R=d,
\tag{19}
\]
then (18) becomes
\[
\boxed{
\bigl(\ell_f\rho_f\bigr)(x+d)
=
\bigl(\ell_f\rho_f\bigr)(x).
}
\tag{20}
\]

This is the exact same-record companion-complete discrete derivative requested by checkpoint 91.

In that special case the fixed-\(h\), fixed-\(T(d)\), full two-port label equations are dimensionally curve-scale.

No claim is made that (19) is forced in general.

---

## 5. General case is a translated companion word

For arbitrary fixed
\[
(t,d_L,d_R),
\]
equation (18) compares
\[
W_f(x)
=
\ell_f(x)\rho_f(x+t)
\tag{21}
\]
with its anisotropically translated version
\[
W_f^{+}(x)
=
\ell_f(x+d_L)\rho_f(x+t+d_R).
\tag{22}
\]

The terminal identity is
\[
\boxed{
W_f^{+}(x)=W_f(x)
}
\tag{23}
\]
for
\[
K^{1-O(\varepsilon)-o(1)}
\]
physical base states.

This is the correct companion-aware local object on the structured branch.

It uses both physical ports, all three exact score translations, and one common base score.

---

## 6. Why this is stronger than two unrelated rich curves

C02's original output had:

- one large left matching at \(d_L\);
- one large right matching at \(d_R\).

Those could a priori live on disjoint regions of the strip.

Checkpoint 92 turns them into one family indexed by the same \(x\), after paying only the genuine lift-difference-set size.

Thus any future elimination may retain the exact score pattern (16) **before** forgetting either port.

The unused companion roots which caused checkpoint 91's three-dimensional no-go are now sampled simultaneously through the second port at a fixed translated record.

---

## 7. What remains

Equation (23) is still not automatically one characteristic-zero curve.

The four records in (8) are distinct physical records in general, and the two port evaluations occur at different translated records.

The next theorem must exploit the actual cubic formulas together with the fixed exact score pattern
\[
S,\quad S+T_L,\quad S+T_0,\quad S+T_0+T_R.
\tag{24}
\]

Useful outcomes:

1. **fixed-score word fibre:** for all but \(O_P(1)\) base scores \(S\), (23) has only \(M^{o(1)}\) physical realizations;
2. **exact carrier:** a power-rich family of base scores satisfying (23) lies on one bounded-degree characteristic-zero curve/surface with a nonconstant root projection, paid by the existing cross-prime ledger;
3. **identity classification:** the only positive-dimensional families of (23) are explicit reflection/backtrack/isogeny carriers already paid;
4. **countermodel:** construct a genuine cubic synchronized strip realizing (23) on a near-linear base-score set without a paid carrier.

---

## 8. Successor

Do not return to independent one-port resultants.

Fix
\[
f,\quad t,\quad d_L,\quad d_R
\]
and write the two sides of (18) in physical roots.

Then use the exact-score identities (16) to eliminate the three translated companion records relative to the base score \(S\).

The first discriminating calculation should test whether the resulting equality is identically true on the formal score-translation family.

- If not, its numerator is the desired genuine cubic obstruction.
- If yes, factor the identity component and compare it with the already-paid reflection/isogeny/backtrack lanes.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
