# C02 checkpoint — nonzero projective q-divisibility has a valid cross-prime multiplicity bound, but no automatic global saving

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED exact cross-prime ledger / no-go for the remaining native-only projective-collision branch.

Consider the native-only projective collision
\[
\boxed{
0\ne \mathcal N_{\rm proj}(\omega),
\qquad
q\mid \mathcal N_{\rm proj}(\omega),
}
\tag{1}
\]
where \(\omega\) denotes one literal physical configuration and
\[
\mathcal N_{\rm proj}
=
r_2(j_1-r_1)r_1'(j_2-r_2')
-r_2'(j_1-r_1')r_1(j_2-r_2)
\]
is the explicit integer polynomial from the complementary-voltage reduction.

For a **fixed** physical configuration \(\omega\), the integer
\[
\mathcal N_{\rm proj}(\omega)
\]
has polynomial height in the original root scale.

Therefore the number of root-scale native primes q satisfying (1) is divisor-bounded:
\[
\boxed{
\#\{q\asymp n:
q\mid \mathcal N_{\rm proj}(\omega)\}
\le
\tau(|\mathcal N_{\rm proj}(\omega)|)
=
M^{o(1)}.
}
\tag{2}
\]

Consequently, for any q-independent family \(\Omega\) of literal physical configurations,
\[
\boxed{
\sum_{q\asymp n}
\#\{
\omega\in\Omega:
0\ne\mathcal N_{\rm proj}(\omega),\
q\mid\mathcal N_{\rm proj}(\omega)
\}
\le
M^{o(1)}|\Omega|.
}
\tag{3}
\]

This is the legal cross-prime statement.

However, (3) does **not** by itself give a power saving for the current P0, because the synchronized configuration family supplied at each q may depend on q.

A lower bound of the form
\[
\#\Omega_q\ge K_q^{1-o(1)}
\]
for each typical q does not imply that the same q-independent configurations recur across many q.

Thus:
\[
\boxed{
\text{bounded-height q-divisibility}
\not\Rightarrow
\text{global cross-prime saving}
}
\tag{4}
\]
without one additional reuse/ambient-count theorem.

---

## 1. Polynomial height

Every gap
\[
j_1,j_2,r_1,r_2,r_1',r_2'
\]
is a literal difference of physical roots in the original interval.

Hence
\[
|j_i|,|r_i|,|r_i'|
\ll M.
\]

The polynomial \(\mathcal N_{\rm proj}\) has fixed total degree four.

Therefore
\[
\boxed{
|\mathcal N_{\rm proj}(\omega)|
\ll_P M^4
}
\tag{5}
\]
up to the fixed affine-depression scale of the cubic.

For nonzero integer N of polynomial height,
\[
\tau(|N|)=M^{o(1)}.
\]

This proves (2).

---

## 2. Double counting

Define the incidence set
\[
\mathcal I
=
\{
(q,\omega):
q\asymp n,\ 
\omega\in\Omega,\ 
0\ne\mathcal N_{\rm proj}(\omega),\
q\mid\mathcal N_{\rm proj}(\omega)
\}.
\]

Count first by \(\omega\):
\[
|\mathcal I|
=
\sum_{\omega\in\Omega}
\#\{q:q\mid\mathcal N_{\rm proj}(\omega)\}.
\]

Apply (2):
\[
|\mathcal I|
\le
M^{o(1)}|\Omega|.
\]

This is (3).

No characteristic-zero carrier is needed for this elementary incidence bound.

---

## 3. Why per-q largeness is insufficient

Suppose for every q one independently chooses a disjoint family
\[
\Omega_q
\]
of configurations whose projective numerator is divisible by q.

Then every fixed configuration may be incident to only one prime, fully respecting (2), while every q still has a large configuration family.

Abstractly one may arrange
\[
\mathcal N_{\rm proj}(\omega_q)=q
\]
for one symbolic configuration label \(\omega_q\) per q.

Then
\[
\#\{q:q\mid\mathcal N_{\rm proj}(\omega_q)\}=1
\]
for every configuration, but there is no contradiction to having one incidence at every prime.

The physical problem is more constrained, but this model shows that divisor multiplicity alone is not the missing theorem.

---

## 4. What additional statement would close the divisor lane

Any one of the following would make (3) useful.

### A. q-independent ambient configuration bound

Construct one q-independent physical family \(\Omega\) containing all retained native-only projective collisions for typical q, with
\[
|\Omega|
\]
strictly below the total lower incidence count across q.

Then (3) yields a power saving.

### B. cross-prime configuration reuse

Show a fixed-power fraction of the per-q configurations recur as the same literal \(\omega\) for a fixed-power number of q.

This would contradict (2) unless
\[
\mathcal N_{\rm proj}(\omega)=0,
\]
routing mass to the characteristic-zero projective carrier.

### C. bounded-degree full-record carrier

Show the q-divisibility family at each q is supported on one q-independent bounded-degree exact full-record carrier.

Then the already-integrated cross-prime rich-carrier theorem supplies the required reuse control.

### D. direct ambient count after exact synchronization

Use the exact score translation, root privacy, and 16-factor chart to show the total number of literal \(\omega\)'s that can occur over all q is small enough.

---

## 5. Relation to the exact collision branch

The exact branch
\[
\mathcal N_{\rm proj}=0
\]
does not suffer from the divisor-multiplicity issue.

It is one characteristic-zero bounded-degree relation and should be handled by algebraic carrier/rank arguments.

Only
\[
0\ne\mathcal N_{\rm proj}\equiv0\pmod q
\]
requires the cross-prime ledger above.

---

## 6. Updated native-only P0

The native-only projective lane is now sharply separated into:

1. **local q geometry:** fixed projective factor gives a Möbius gap graph, with bounded full-record q-fibre after one absolute label is fixed;
2. **cross-prime arithmetic:** each fixed literal configuration supports only \(M^{o(1)}\) root-scale q;
3. **missing global bridge:** prove q-independent configuration reuse, a small ambient family, or a full-record exact carrier.

Do not claim a cross-prime saving from (2) alone.

No global status or handoff file is edited.
