# C08 checkpoint — equality in the critical rooted joint-label bound forces a large low-doubling physical \((\zeta,\nu)\) label set

**Status: PROVED stability inverse via Balog--Szemerédi--Gowers. Scalar eighth remains OPEN.**

The integrator's genuine rooted-book theorem uses the already-present
physical label
\[
\ell_i=(\zeta_i,\nu_i)
\in
\mathcal G
:=
(\mathbf F_p,+)\times(\mathbf F_p^\times,\cdot)
\]
on each leaf.

For two leaves,
\[
\ell_j\ell_i^{-1}
=
(\zeta_j-\zeta_i,\ \nu_j\nu_i^{-1})
\]
is exactly the physical relative path label.

On a \(K\)-leaf dyadic rooted book with leaf weights
\[
\beta\le w_i<2\beta,
\qquad
P=\sum_iw_i\asymp K\beta,
\]
the fixed-source all-row fibre theorem gives
\[
\sum_\ell \mu(\ell)^2
\ll
M^{o(1)}\beta P,
\]
and Young gives the critical bound
\[
\boxed{
E_{\rm rel}
:=
\sum_h
\left(
\sum_{\ell_j\ell_i^{-1}=h}
w_iw_j
\right)^2
\ll
M^{o(1)}K^{-1}P^4.
}
\tag{1}
\]

At the critical rooted scale
\[
K\ge n^{2-\varepsilon-o(1)},
\]
(1) is the genuine first-prime \(p^{-1}\) saving.

This checkpoint identifies the exact equality mechanism.

If for some
\[
0<\eta\le1
\]
\[
\boxed{
E_{\rm rel}
\ge
\eta\,M^{-o(1)}K^{-1}P^4,
}
\tag{2}
\]
then the set of **actual physical joint labels** contains a subset
\[
L'\subset\mathcal G
\]
with
\[
\boxed{
|L'|
\ge
\eta^{O(1)}M^{-o(1)}K
}
\tag{3}
\]
and
\[
\boxed{
|L'(L')^{-1}|
\le
\eta^{-O(1)}M^{o(1)}|L'|.
}
\tag{4}
\]

Thus near-equality in the critical \(p^{-1}\) bound is equivalent, up to
subpower/polynomial losses, to a large **low-doubling carrier in the genuine
voltage × quotient-phase group**.

In particular, if the physical label support has no
\(K^{1-o(1)}\)-sized subpower-doubling subset, then the rooted joint-label
bound has a strict power saving below the \(n^4\) critical pair line.

This answers the integrator's “if it still reaches equality, identify the
exact equality mechanism” request.

---

## 1. Collapse only identical physical labels

For one fixed physical source chord, C01's all-row theorem gives
\[
\boxed{
\#\{i:(\zeta_i,\nu_i)=\ell\}
\le
D,
\qquad
D=M^{o(1)}.
}
\tag{5}
\]

Define the actual label measure
\[
\mu(\ell)
=
\sum_{i:\ell_i=\ell}w_i.
\tag{6}
\]

Then
\[
\|\mu\|_1=P
\]
and, by dyadicity plus (5),
\[
\boxed{
\|\mu\|_\infty
\le
2D\beta.
}
\tag{7}
\]

Let
\[
L=\operatorname{supp}\mu.
\]

Since every label receives at most \(D\) leaves,
\[
\boxed{
|L|
\ge
K/D.
}
\tag{8}
\]

No synthetic label or projector is introduced: \(L\) consists of the
existing physical \((\zeta,\nu)\) states.

---

## 2. Relative collision energy is multiplicative/additive energy in one genuine group

Define
\[
\widetilde\mu(\ell)=\mu(\ell^{-1}).
\]

Then
\[
\rho=\mu*\widetilde\mu
\]
on the abelian group
\[
\mathcal G=(\mathbf F_p,+)\times(\mathbf F_p^\times,\cdot).
\]

Explicitly,
\[
\rho(h)
=
\sum_{\ell_j\ell_i^{-1}=h}
\mu(\ell_i)\mu(\ell_j).
\]

The rooted relative-label collision is exactly
\[
\boxed{
E_{\rm rel}
=
\|\mu*\widetilde\mu\|_2^2.
}
\tag{9}
\]

Equivalently,
\[
E_{\rm rel}
=
\sum_{\ell_1\ell_2^{-1}
=
\ell_3\ell_4^{-1}}
\mu(\ell_1)\mu(\ell_2)\mu(\ell_3)\mu(\ell_4).
\tag{10}
\]

So this is the genuine multiplicative/additive energy of the physical label
measure.

---

## 3. Near-critical energy forces large unweighted label energy

Let
\[
E(L)
=
\#\{
(\ell_1,\ell_2,\ell_3,\ell_4)\in L^4:
\ell_1\ell_2^{-1}
=
\ell_3\ell_4^{-1}
\}.
\]

Using (7),
\[
E_{\rm rel}
\le
(2D\beta)^4 E(L).
\tag{11}
\]

Now
\[
P\asymp K\beta.
\]

Assumption (2) gives
\[
E_{\rm rel}
\ge
\eta M^{-o(1)}K^3\beta^4.
\tag{12}
\]

Combining (11)--(12),
\[
\boxed{
E(L)
\ge
\eta M^{-o(1)}D^{-4}K^3.
}
\tag{13}
\]

Since
\[
|L|\le K,
\]
\[
\boxed{
E(L)
\ge
\eta M^{-o(1)}D^{-4}|L|^3.
}
\tag{14}
\]

Thus the physical label set has additive/multiplicative energy within a
polynomial/subpower factor of the maximum possible \(|L|^3\).

---

## 4. Apply Balog--Szemerédi--Gowers in the physical label group

The group
\[
\mathcal G
\]
is finite abelian.

By the classical Balog--Szemerédi--Gowers theorem applied to (14), there is
a subset
\[
L'\subset L
\]
such that
\[
|L'|
\ge
\eta^{O(1)}D^{-O(1)}M^{-o(1)}|L|
\tag{15}
\]
and
\[
|L'(L')^{-1}|
\le
\eta^{-O(1)}D^{O(1)}M^{o(1)}|L'|.
\tag{16}
\]

Using (8) and \(D=M^{o(1)}\),
\[
\boxed{
|L'|
\ge
\eta^{O(1)}M^{-o(1)}K,
}
\]
which is (3), and (16) is (4).

---

## 5. Critical near-equality branch

At the scalar critical rooted book,
\[
K=n^{2-o(1)}
\]
and the first prime has
\[
p=n^{2+o(1)}.
\]

If the joint-label energy remains within only a subpower factor of the
critical upper bound, i.e.
\[
\eta=n^{-o(1)},
\]
then
\[
\boxed{
|L'|=n^{2-o(1)}
}
\tag{17}
\]
and
\[
\boxed{
|L'(L')^{-1}|=n^{2+o(1)}.
}
\tag{18}
\]

Thus almost a full critical-size leaf population lies on a
subpower-doubling subset of the actual physical label group.

This is much sharper than saying merely that the \(p^{-1}\) estimate reaches
the \(n^4\) cardinality line.

---

## 6. Exact equality examples

The bound is genuinely sharp at the abstract group level.

If \(L\) is a finite subgroup of \(\mathcal G\) of size \(K\) and all
weights are equal,
\[
w_i=\beta,
\]
then for every
\[
h\in L
\]
there are exactly \(K\) ordered pairs with relative label \(h\).

Hence
\[
\rho(h)=K\beta^2
\]
on \(K\) values, and
\[
E_{\rm rel}
=
K(K\beta^2)^2
=
K^3\beta^4
=
K^{-1}P^4.
\tag{19}
\]

Arithmetic progressions / low-doubling sets in the additive coordinate give
the same critical order up to constants.

So the low-doubling inverse is not an artifact: it is exactly the sharp
mechanism.

---

## 7. Consequence for the physical problem

The new rooted joint-label theorem has only two branches.

### Dispersed physical labels

If every
\[
K^{1-o(1)}
\]
subset of the leaf label support has a fixed-power doubling expansion, then
BSG contraposition gives
\[
\boxed{
E_{\rm rel}
\le
K^{-1-\delta+o(1)}P^4
}
\tag{20}
\]
for some fixed \(\delta>0\).

At
\[
K\asymp p\asymp n^2,
\]
this is a strict power saving below the scalar \(n^4\) critical line.

### Structured physical labels

Otherwise there is a large actual set
\[
L'\subset
\mathbf F_p\times\mathbf F_p^\times
\]
with subpower doubling.

This is the exact remaining equality carrier.

It must now be attacked using the physical relation between voltage and
quotient phase — not by another generic energy estimate.

---

## 8. Safe successors

The low-doubling branch suggests three legal next routes.

1. **Projection inverse.**
   Study the additive voltage projection
   \[
   \pi_1(L')\subset\mathbf F_p
   \]
   and multiplicative quotient-phase projection
   \[
   \pi_2(L')\subset\mathbf F_p^\times.
   \]
   At least one must retain large physical mass.  Use the fixed-source
   algebraic relation between \(\zeta\) and \(\nu\) to rule out simultaneous
   low complexity.

2. **Return-germ conflict.**
   Combine a low-doubling \((\zeta,\nu)\)-carrier with C03's
   \(K^{2-o(1)}\) full-series return colours.  The full germ is only a
   deterministic conflict colour, but many distinct germs over a
   low-complexity spectral carrier may force a nonidentity terminal return.

3. **Finite-fibre algebraic image / physical-row expansion.**
   For a fixed source chord, the physical map
   \[
   d\mapsto(\zeta(d),\nu(d))
   \]
   has \(O_P(1)\) fibres on the live chart, but the target chord \(d\) can
   retain two algebraic degrees of freedom unless an additional row/boundary
   condition is frozen.  Therefore one should not treat the full image as a
   one-dimensional curve without that extra localization.

   The correct successor is to pull the low-doubling label set back through
   this finite-fibre algebraic map **together with the actual exact-level /
   row / boundary constraints** and prove expansion there.  On a genuinely
   fixed-row or fixed-boundary slice this may reduce to a curve problem; in
   the all-row setting it is a higher-dimensional finite-fibre image
   problem.

No new Fourier coordinate is required.

---

## 9. Verifier ledger update

- genuine rooted \((\zeta,\nu)\) \(p^{-1}\) upper: **PROVED**;
- this upper alone strictly beats the critical line: **FALSE**;
- exact equality mechanism: **large low-doubling physical joint-label set**;
- absence of such a set \(\Rightarrow\) strict power saving: **PROVED by BSG
  contraposition**;
- remaining critical branch: **physical low-doubling subset of the
  fixed-source voltage/quotient-phase image, with its true row/level
  constraints retained**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
