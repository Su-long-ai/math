# C08 checkpoint — near-maximal cross-level loss forces a near-full pair-score plane with many popular exact carry shifts

**Status: PROVED positive inverse for the only remaining \(n\)-scale exact-level aggregation loss. Scalar eighth remains OPEN.**

The preceding C08 checkpoint proves
\[
\sum_{t\ne0,C}U_C(t;G)^2
\ll
M^{o(1)}\,n\,V_p,
\qquad
V_p=\sum_Cd_C^2.
\tag{1}
\]

Thus the global all-level positive square can lose at most one power \(n\)
relative to the fixed-level \(V_p\)-budget.

This checkpoint identifies the structure required to approach that last
power.

If, for some fixed \(\sigma>0\),
\[
\boxed{
\sum_{t\ne0,C}U_C(t;G)^2
\ge
n^\sigma V_p,
}
\tag{2}
\]
then there is one actual pair-score residue plane \(C_*\) satisfying
\[
\boxed{
d_{C_*}
\ge
n^{\sigma-o(1)}.
}
\tag{3}
\]

Moreover its exact-level square density satisfies
\[
\boxed{
\frac{
\sum_{t\ne0}U_{C_*}(t;G)^2
}{
d_{C_*}^2
}
\ge
n^{\sigma-o(1)}.
}
\tag{4}
\]

Since one fixed exact level obeys
\[
U_C(t;G)\le Dd_C,
\qquad D=M^{o(1)},
\tag{5}
\]
(4) forces a polynomial family of popular exact carry shifts.

In the near-maximal case
\[
\sigma=1-o(1),
\]
one obtains
\[
\boxed{
d_{C_*}=n^{1-o(1)}
}
\tag{6}
\]
and, after a subpower loss, at least
\[
\boxed{
n^{1-o(1)}
}
\tag{7}
\]
distinct exact nonzero levels \(t=pK\), each carrying
\[
\boxed{
U_{C_*}(t;G)\ge n^{1-o(1)}
}
\tag{8}
\]
actual records in the same pair-score residue plane.

So the only way to saturate the remaining all-level \(n\)-loss is a
near-full residue score plane supporting a near-linear family of
near-maximal exact carry translations.

This is exactly the long/high-additive-energy carry object that the existing
resultant/defect machinery can attack.  The residual is no longer a
normalization ambiguity.

---

## 1. Plane-wise notation

For one residue pair-score plane \(C\), set
\[
d_C
=
\#\{(u,v)\in A^2:P(u)+P(v)\equiv C\pmod p\}.
\]

Let
\[
U_C(t)=U_C(t;G)
\]
be the actual retained record population at exact level \(t\) in the chosen
original row dyadic.

Put
\[
\boxed{
E_C
=
\sum_{t\ne0}U_C(t)^2.
}
\tag{9}
\]

The previous checkpoint gives
\[
\boxed{
E_C\le Dd_C^3,
\qquad D=M^{o(1)}.
}
\tag{10}
\]

Also, because every record in plane \(C\) is an ordered pair of exact
pair-score pairs from that same residue class,
\[
\boxed{
\sum_tU_C(t)\le d_C^2.
}
\tag{11}
\]

Finally C02's fixed-level theorem gives the pointwise cap
\[
\boxed{
U_C(t)\le Dd_C.
}
\tag{12}
\]

---

## 2. A global all-level excess forces one broad residue plane

Assume (2).  Since
\[
V_p=\sum_Cd_C^2,
\]
we have
\[
\sum_CE_C
\ge
n^\sigma\sum_Cd_C^2.
\]

Therefore some \(C_*\) satisfies
\[
\boxed{
E_{C_*}
\ge
n^\sigma d_{C_*}^2.
}
\tag{13}
\]

This proves (4).

Comparing (13) with the universal upper (10),
\[
n^\sigma d_{C_*}^2
\le
Dd_{C_*}^3.
\]

Hence
\[
\boxed{
d_{C_*}\ge n^\sigma/D
=
n^{\sigma-o(1)}.
}
\tag{14}
\]

This proves (3).

Thus a global cross-level loss of size \(n^\sigma\) cannot be carried by
only narrow pair-score planes.

---

## 3. Popular exact-level lemma

Fix one plane and abbreviate
\[
d=d_{C_*},
\qquad
U_t=U_{C_*}(t),
\qquad
E=E_{C_*}.
\]

Suppose
\[
E\ge \eta Dd^3
\tag{15}
\]
for some
\[
0<\eta\le1.
\]

Define the popular-level set
\[
\boxed{
\mathcal T_{\rm pop}
=
\left\{
t\ne0:
U_t\ge\frac{\eta}{2}Dd
\right\}.
}
\tag{16}
\]

The nonpopular levels contribute
\[
\sum_{t\notin\mathcal T_{\rm pop}}U_t^2
\le
\frac{\eta}{2}Dd
\sum_tU_t.
\]

Using (11),
\[
\sum_{t\notin\mathcal T_{\rm pop}}U_t^2
\le
\frac{\eta}{2}Dd^3.
\tag{17}
\]

Therefore the popular set carries at least half the square energy:
\[
\boxed{
\sum_{t\in\mathcal T_{\rm pop}}U_t^2
\ge
\frac{\eta}{2}Dd^3.
}
\tag{18}
\]

Using the pointwise cap \(U_t\le Dd\),
\[
\sum_{t\in\mathcal T_{\rm pop}}U_t^2
\le
Dd
\sum_{t\in\mathcal T_{\rm pop}}U_t.
\]

Hence
\[
\boxed{
\sum_{t\in\mathcal T_{\rm pop}}U_t
\ge
\frac{\eta}{2}d^2.
}
\tag{19}
\]

In particular, since every popular level has \(U_t\le Dd\),
\[
\boxed{
|\mathcal T_{\rm pop}|
\ge
\frac{\eta}{2D}d.
}
\tag{20}
\]

Conversely, from (11) and the threshold in (16),
\[
\boxed{
|\mathcal T_{\rm pop}|
\le
\frac{2}{\eta D}d.
}
\tag{21}
\]

Thus, up to the subpower factor \(D\),
\[
\boxed{
|\mathcal T_{\rm pop}|
\asymp_\eta d.
}
\tag{22}
\]

A fixed positive fraction of all ordered exact-pair-score pairs in the plane
lies on these popular translations.

---

## 4. Express \(\eta\) from the global exponent

For the selected plane,
\[
E
\ge
n^\sigma d^2.
\]

Therefore in (15) we may take
\[
\eta
=
\frac{n^\sigma}{Dd}.
\tag{23}
\]

Because \(d\le nM^{o(1)}\), if
\[
\sigma=1-\varepsilon
\]
and
\[
d=n^{1-o(1)},
\]
then
\[
\eta
=
n^{-\varepsilon-o(1)}.
\]

The popular-level conclusions become
\[
|\mathcal T_{\rm pop}|
\ge
n^{1-\varepsilon-o(1)}
\tag{24}
\]
and
\[
U_t
\ge
n^{1-\varepsilon-o(1)}
\qquad
(t\in\mathcal T_{\rm pop}).
\tag{25}
\]

At exact near-saturation \(\varepsilon=o(1)\), this gives (7)--(8).

---

## 5. Translation into integer carry support

Write exact pair-scores in the plane as
\[
S=C_*+pk.
\]

Let
\[
a(k)
=
r(C_*+pk).
\]

Then a level
\[
t=pK
\]
has positive majorant
\[
A(K)
=
\sum_ka(k)a(k-K).
\]

The popular-level conclusion says that the actual physical record family
inherits a large set of differences \(K\) with almost maximal weighted
overlap.

In particular, in the near-maximal branch there are
\[
n^{1-o(1)}
\]
distinct integer translations \(K\) each supporting
\[
n^{1-o(1)}
\]
actual same-plane records.

This is the precise integer additive object hidden behind the cross-\(t\)
normalization loss.

---

## 6. Why this is stronger than “large additive energy”

The usual additive-energy statement would only say that
\[
\sum_KA(K)^2
\]
is large.

Here the physical fixed-level caps and total mass additionally force:

1. the residue plane itself has near-maximal population \(d_C\);
2. there are polynomially many distinct popular translations;
3. a positive fraction of the actual record mass lies on those translations.

So the surviving branch is not one isolated heavy exact level.

It is a **many-translation high-overlap carry graph** inside one broad
pair-score residue plane.

---

## 7. Relation to existing arithmetic machinery

This object is compatible with the earlier main-line conclusions:

- heavy levels are broad in ordinary defects and resultants;
- fixed-resultant concentration is divisor-thin;
- short ordinary-carry menus cannot carry a genuine high branch;
- exact pair-score fibres themselves are subpower.

Therefore the next arithmetic question is now sharply stated:

> can one near-full pair-score residue plane support
> \(n^{1-o(1)}\) distinct exact integer translations, each with
> \(n^{1-o(1)}\) actual cubic pair-score matches, while retaining the
> first-prime/root/row provenance?

If not, the remaining all-level \(n\)-loss is closed.

If yes, the resulting long translation graph should expose a low-doubling /
resultant structure and can be passed to the existing A02/A03/A04
arithmetic cuts.

---

## 8. Verifier consequence

The global exact-level normalization problem now has a strict inverse:

\[
\boxed{
\text{large cross-}t\text{ loss}
\Rightarrow
\text{broad pair-score plane}
+
\text{many popular exact translations}.
}
\]

In particular the maximal missing factor \(n\) cannot come from diffuse
level participation.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
