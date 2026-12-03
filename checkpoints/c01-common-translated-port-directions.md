# C01 checkpoint — terminal partners share common translated low-doubling directions on both ports

**Status: PROVED stability refinement of the broad-shift / low-doubling terminal star. Scalar eighth remains OPEN.**

C01 and C03 now prove that in the terminal CP73 no-saving star

- one anchor center-pair \(e_0\) has \(K^{1-o(1)}\) partners \(f\);
- on each port the anchor/partner cross-correlation energy is
  \[
  K^{3-o(1)};
  \]
- every participating one-port physical label support has size
  \[
  K^{1+o(1)}
  \]
  and point multiplicity \(M^{o(1)}\);
- every individual support has a \(K^{1-o(1)}\)-sized low-doubling subset.

The last statement by itself allows the low-doubling direction to depend
arbitrarily on the partner.

This checkpoint proves a stronger simultaneous inverse.

After a subpower refinement of the partner family, there exist fixed subsets
\[
A_L\subset \operatorname{supp}\mu_{e_0}^{L},
\qquad
A_R\subset \operatorname{supp}\mu_{e_0}^{R}
\]
with
\[
|A_L|,|A_R|=K^{1-o(1)}
\]
and
\[
|A_LA_L^{-1}|,\ |A_RA_R^{-1}|
=K^{1+o(1)}
\]
such that for
\[
\boxed{K^{1-o(1)}}
\]
common partners \(f\),

- the left label support of \(f\) contains a
  \(K^{1-o(1)}\)-sized subset covered by \(K^{o(1)}\) translates of the
  **same fixed direction**
  \[
  H_L:=A_L^{-1}A_L;
  \]
- the right label support of \(f\) contains a
  \(K^{1-o(1)}\)-sized subset covered by \(K^{o(1)}\) translates of the
  **same fixed direction**
  \[
  H_R:=A_R^{-1}A_R.
  \]

Moreover
\[
|H_L|,|H_R|=K^{1+o(1)}
\]
and both have subpower doubling.

Thus C03's translated-low-doubling sharpness mechanism is not merely an
abstract adversary at the terminal star: modulo subpower losses, the physical
inverse actually forces the participating port measures to organize around
common translated low-doubling directions.

The remaining arithmetic question is correspondingly sharper:

> can one synchronized exact-\(h\), fixed-p-row, root-private CRT book
> support \(K^{1-o(1)}\) distinct center-pair states whose left and right
> physical one-port label images are simultaneously controlled by two fixed
> approximate directions \(H_L,H_R\)?

A closure must now use the companion relation between those two directions,
or turn one common direction into a paid exact score/lift carrier.

---

## 1. Remove physical point multiplicity

Work first on the left port.

Let
\[
X
=
\operatorname{supp}\mu_{e_0}^{L}
\]
be the anchor label support and
\[
Y_f
=
\operatorname{supp}\mu_f^{L}
\]
the support for one terminal partner.

The physical point-fibre theorem gives
\[
1\le \mu(g)\le D,
\qquad
D=M^{o(1)}
\]
after discarding zero cells.

CP73 plus the broad-shift theorem gives weighted cross energy
\[
\|\mu_{e_0}^{L}*\widetilde{\mu_f^{L}}\|_2^2
=
K^{3-o(1)}.
\]

Since one unweighted label pair receives weight at most \(D^2\),
\[
\boxed{
E(X,Y_f)
:=
\|1_X*\widetilde{1_{Y_f}}\|_2^2
=
K^{3-o(1)}.
}
\tag{1}
\]

Also
\[
|X|,|Y_f|=K^{1+o(1)}.
\]

So the terminal problem can be treated at the level of distinct physical
label values without losing a power.

---

## 2. Iteratively extract structured pieces from the fixed anchor

Fix one explicit subpower parameter
\[
L=K^{o(1)}
\]
large enough to absorb every current point-fibre and stability loss.

Start with
\[
R_0=X.
\]

Suppose at stage \(j\) there exists a terminal partner \(f\) with
\[
\boxed{
E(R_j,Y_f)\ge K^3/L.
}
\tag{2}
\]

The cross-energy identity and Cauchy give
\[
E(R_j,Y_f)^2
\le
E(R_j)\,E(Y_f).
\tag{3}
\]

The trivial energy bound is
\[
E(Y_f)\le |Y_f|^3=K^{3+o(1)}.
\]
Hence (2) implies
\[
\boxed{
E(R_j)\ge K^3/L^{2+o(1)}.
}
\tag{4}
\]

Quantitative Balog--Szemerédi--Gowers applied to \(R_j\) therefore yields
\[
A_j\subset R_j
\]
with
\[
\boxed{
|A_j|\ge K/L^{O(1)}
}
\tag{5}
\]
and
\[
\boxed{
|A_jA_j^{-1}|
\le
L^{O(1)}|A_j|.
}
\tag{6}
\]

Remove this piece:
\[
R_{j+1}=R_j\setminus A_j.
\]

The pieces are disjoint, and every one has size at least
\(K/L^{O(1)}\).  Since \(|X|=K^{1+o(1)}\), this process creates at most
\[
\boxed{
m=L^{O(1)}K^{o(1)}=K^{o(1)}
}
\tag{7}
\]
pieces.

After enlarging the implicit exponent in \(L\), the terminal remainder
\(R_m\) satisfies
\[
\boxed{
E(R_m,Y_f)<K^3/L
\quad
\text{for every retained terminal partner }f.
}
\tag{8}
\]

If the process stops only because the remainder has
\[
|R_m|<K/L^{O(1)},
\]
then (8) follows from the trivial bound
\[
E(R_m,Y_f)\le |R_m|^2|Y_f|.
\]

So (8) is unconditional after a subpower choice of the threshold.

---

## 3. Every terminal partner correlates strongly with one structured anchor piece

For one partner \(f\), decompose
\[
1_X
=
1_{R_m}+\sum_{j=1}^{m}1_{A_j}.
\]

Convolving with
\[
\widetilde{1_{Y_f}}
\]
and using the triangle inequality in \(\ell^2(G_q)\),
\[
\sqrt{E(X,Y_f)}
\le
\sqrt{E(R_m,Y_f)}
+
\sum_{j=1}^{m}\sqrt{E(A_j,Y_f)}.
\tag{9}
\]

The left side is
\[
K^{3/2-o(1)}
\]
by (1), while the remainder term is smaller by the chosen subpower
threshold (8).

Because
\[
m=K^{o(1)},
\]
there is at least one structured piece \(A_j\) for which
\[
\boxed{
E(A_j,Y_f)
=
K^{3-o(1)}.
}
\tag{10}
\]

Assign \(f\) to one such \(j\).

There are only \(K^{o(1)}\) possible \(j\)'s and
\(K^{1-o(1)}\) terminal partners.  Pigeonhole gives one fixed piece
\[
\boxed{A_L}
\tag{11}
\]
and a partner subfamily
\[
\boxed{
\mathcal F_L,
\qquad
|\mathcal F_L|=K^{1-o(1)}
}
\tag{12}
\]
such that
\[
E(A_L,Y_f)=K^{3-o(1)}
\qquad(f\in\mathcal F_L).
\tag{13}
\]

By construction,
\[
|A_L|=K^{1-o(1)},
\qquad
|A_LA_L^{-1}|=K^{1+o(1)}.
\tag{14}
\]

So the anchor low-doubling direction can be chosen **once for a near-linear
partner family**.

---

## 4. Every retained partner is controlled by translates of the same direction

Fix
\[
f\in\mathcal F_L.
\]

Apply asymmetric BSG to (13).  There are subsets
\[
A_f\subset A_L,
\qquad
B_f\subset Y_f
\]
with
\[
|A_f|,|B_f|=K^{1-o(1)}
\tag{15}
\]
and
\[
\boxed{
|A_fB_f^{-1}|=K^{1+o(1)}.
}
\tag{16}
\]

Since \(A_f\) is a large subset of \(A_L\),
\[
A_f^{-1}A_f
\subset
A_L^{-1}A_L
=:H_L.
\tag{17}
\]

Ruzsa's covering lemma applied to (16) gives a set
\[
Z_f,
\qquad
|Z_f|=K^{o(1)},
\]
such that
\[
\boxed{
B_f
\subset
\bigcup_{z\in Z_f} zH_L
}
\tag{18}
\]
(up to the harmless left/right inversion convention in the abelian group).

Thus every retained partner has a near-full physical label subset contained
in only subpower many translates of the **same**
\[
H_L.
\]

From (14) and Plünnecke/Ruzsa,
\[
\boxed{
|H_L|=K^{1+o(1)},
\qquad
|H_LH_L|=K^{1+o(1)}.
}
\tag{19}
\]

So \(H_L\) itself is a fixed subpower-doubling direction.

---

## 5. Repeat on the companion right port

Now restrict to
\[
\mathcal F_L.
\]

Every partner in this family still has the CP73 near-max right-port
cross-correlation with the same anchor center pair.

Repeat Sections 1--4 for the right supports.

This yields a further subfamily
\[
\boxed{
\mathcal F_{LR}\subset\mathcal F_L,
\qquad
|\mathcal F_{LR}|=K^{1-o(1)}
}
\tag{20}
\]
and one fixed anchor-right structured piece
\[
A_R
\]
with direction
\[
H_R=A_R^{-1}A_R
\]
such that
\[
\boxed{
|H_R|,|H_RH_R|=K^{1+o(1)}
}
\tag{21}
\]
and for every
\[
f\in\mathcal F_{LR}
\]
there is a
\[
K^{1-o(1)}
\]
subset of the right physical label support contained in
\[
K^{o(1)}
\]
translates of \(H_R\).

Thus the same near-linear partner family is simultaneously controlled by
fixed left and right approximate directions.

---

## 6. Compatibility with exact-translation localization

All refinements above cost only \(K^{o(1)}\) partner factors.

Therefore they may be performed inside C01's fixed-\(D\) branch or C04's
repeated-\(T_*\) branch.

In particular the hardest terminal branch may assume simultaneously:

- fixed exact nonzero \(h\);
- fixed original p-row pair;
- fixed native q-shift \(\tau\);
- fixed literal center translation \(T_*\);
- fixed CRT wrap / lift jump when that branch is chosen;
- global root privacy;
- \(K^{1-o(1)}\) partner center-pairs;
- one fixed left approximate direction \(H_L\);
- one fixed right approximate direction \(H_R\);
- every partner has near-full port-label mass in \(K^{o(1)}\) translates of
  the corresponding direction.

No selected existential \(a_f\) has been promoted to a center coordinate.

---

## 7. Relation to C03's sharp translated model

C03 checkpoint 58 gives the exact abstract sharpness mechanism:

> different boundary/center label measures may be translates of one common
> low-doubling direction; autocorrelation erases the translations and the
> final spectral loss survives.

The present theorem shows that the terminal physical no-saving star really
forces this architecture, portwise, after subpower refinement.

Therefore the proof frontier has moved again.

It is no longer enough to show:

- one port has low doubling;
- every partner has some approximate group;
- a translated overlap is large.

Those are now consequences of criticality.

The next theorem must use the physical fact absent from the abstract model:

\[
\boxed{
\text{the two common directions }H_L,H_R
\text{ arise from companion ports of the same exact-}h
\text{ synchronized CRT records.}
}
\tag{22}
\]

A successful closure can take either form:

1. companion coupling forces one of \(H_L,H_R\) to expand by a fixed power;
2. simultaneous nonexpansion forces a bounded-degree exact score/lift carrier
   with above-threshold occupancy;
3. construct an exact synchronized countermodel realizing two such common
   directions.

---

## 8. Exact successor

Keep one common partner family \(\mathcal F_{LR}\).

For every physical outer record \(s\) in the synchronized strip, retain its
two companion one-port labels
\[
\bigl(
\ell_f(s),\rho_f(s)
\bigr)
\in
G_q\times G_q.
\]

The next discriminating object is therefore the **joint companion image**
rather than either marginal image.

Test whether
\[
\ell_f(s)\in z_LH_L,
\qquad
\rho_f(s)\in z_RH_R
\]
on a power-large common record set can occur for
\(K^{1-o(1)}\) different partner center-pairs \(f\).

A bounded-fibre / expansion theorem for this joint companion map would rule
out the translated-low-doubling sharpness model using only already-physical
coordinates.

No global STATUS.md / HANDOFF.md edit is made.
