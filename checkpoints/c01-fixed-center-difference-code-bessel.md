# C01 checkpoint — a fixed physical center turns the three-code difference map into a bounded-fibre vertex relabelling

**Status: PROVED operator-order bridge on the critical fixed-center book. Scalar eighth remains OPEN.**

The native A01 quartic acts on the autocorrelation
\[
b=f*\widetilde f.
\]
Globally, the map from one physical record into all of its code differences
is a genuine replication map and cannot be treated as free.

The critical-saturation inverse changes this completely: it fixes one
physical center record
\[
q_*.
\]

On that rooted carrier, the full three-code difference
\[
\boxed{
d(s)
=
\operatorname{code}(s)-\operatorname{code}(q_*)
=
(\Delta C,\Delta A,\Delta B)
}
\tag{1}
\]
is a **single-record vertex label** of the outer record \(s\), not an
edge-copy coordinate.

Because the original three-code map has physical fibre at most \(36\),
\[
\boxed{
d(s)=d_0
\Longrightarrow
\#\{s\}\le36.
}
\tag{2}
\]

Thus the rooted record space and the rooted full-difference-code space are
related by a two-sided bounded-degree incidence operator.

In particular:

1. retaining \(d(s)\) on the fixed-center book costs only an absolute
   \(L^2\) constant;
2. a family of \(K\) distinct outer records contains
   \(K/O(1)\) distinct full difference codes;
3. the near-critical fixed-center degree
   \[
   d_{q_*}\ge n^{2-\varepsilon-o(1)}
   \]
   therefore forces
   \[
   \boxed{
   n^{2-\varepsilon-o(1)}
   }
   \]
   distinct physical full difference codes from one center;
4. after the fixed-boundary pigeonhole, any port supporting
   \(K\ge n^{1-\varepsilon-o(1)}\) distinct outer records still carries
   \(K^{1-o(1)}\) distinct full difference codes.

This is the exact operator-order bridge needed after the native-quartic
difference-state rewrite: the dangerous global autocorrelation copy map
becomes harmless once the stability inverse has localized to one actual
center.

---

## 1. Three-code fibre

For a physical first-prime record \(q\), let
\[
\mathfrak c(q)
=
(C(q),A(q),B(q)).
\]

A01 proves
\[
\boxed{
\#\{q:\mathfrak c(q)=\xi\}\le36
}
\tag{3}
\]
at the residue level, with only the standard subpower lift multiplicity when
literal physical lifts are retained.

Fix
\[
q_*.
\]

The map
\[
s\mapsto d(s)=\mathfrak c(s)-\mathfrak c(q_*)
\]
is just translation by one fixed code vector.

Hence
\[
d(s)=d_0
\iff
\mathfrak c(s)
=
\mathfrak c(q_*)+d_0.
\]

Equation (3) immediately gives (2).

No additive-energy argument is used.

---

## 2. Hilbert-space analysis map

Let \(\mathcal R(q_*)\) be any retained family of physical outer records
incident to the fixed center.

Define
\[
(\mathcal A_{q_*}f)(d)
=
\sum_{\substack{s\in\mathcal R(q_*)\\d(s)=d}}
f(s).
\tag{4}
\]

Every column \(s\) has exactly one image \(d(s)\), while every row \(d\)
contains at most \(36M^{o(1)}\) physical records.

Therefore
\[
\boxed{
\|\mathcal A_{q_*}\|_{2\to2}
\le
6M^{o(1)}.
}
\tag{5}
\]

The adjoint synthesis map has the same bound.

This remains true with arbitrary Hilbert-valued coefficients carrying:

- original reciprocal-row weights;
- port labels;
- fixed boundary labels;
- B04/B09 phases;
- exact lifts and role data.

So full code difference may be inserted **before** the remaining rooted-book
operator without an endpoint-replication loss.

---

## 3. Near-critical degree becomes broad full difference support

C08's critical-saturation theorem gives one physical center with
\[
\boxed{
d_{q_*}
=
|N(q_*)|
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{6}
\]

Every element of \(N(q_*)\) is a distinct physical outer record.

By (2), one full difference code accounts for at most
\(36M^{o(1)}\) such records. Therefore
\[
\boxed{
\#\{d(s):s\in N(q_*)\}
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{7}
\]

Since the first-prime field has
\[
p=n^{2+o(1)},
\]
the rooted near-extremizer occupies an exponent-near-full set of full
three-code differences.

This is substantially stronger than merely knowing that one scalar
difference coordinate is broad.

---

## 4. Fixed-boundary book

The same critical inverse produces one ordered physical boundary
\(\beta_*\) carrying
\[
|\mathscr W_{q_*,\beta_*}|
\ge
n^{2-2\varepsilon-o(1)}
\tag{8}
\]
ordered two-port walks.

Let
\[
S=\{s:\exists u,\ (s,u)\in\mathscr W_{q_*,\beta_*}\},
\]
\[
U=\{u:\exists s,\ (s,u)\in\mathscr W_{q_*,\beta_*}\}.
\]

Since
\[
|\mathscr W_{q_*,\beta_*}|
\le
|S|\,|U|,
\]
at least one port, say \(S\), has
\[
\boxed{
|S|
\ge
n^{1-\varepsilon-o(1)}.
}
\tag{9}
\]

Then
\[
\boxed{
\#\{d(s):s\in S\}
\ge
n^{1-\varepsilon-o(1)}.
}
\tag{10}
\]

Thus even after the fixed-boundary localization there remains a polynomial,
indeed near-linear, menu of distinct full physical difference states on one
port.

---

## 5. Compatibility with the clean-core/rooted split

C08 further thins the fixed-center book to one of:

1. a non-core repeated-root fan of size \(n^{1-\varepsilon-o(1)}\); or
2. a clean-core packing of the same polynomial size.

Equation (5) is stable under arbitrary support deletion, so the full
difference code remains a legitimate vertex coordinate on either branch.

In the clean-core branch, the outer physical roots are pairwise disjoint
outside the fixed common core, while their full difference codes retain only
constant physical multiplicity.

In the repeated-root branch, retaining both the repeated physical root role
and \(d(s)\) can only decrease the fibre.

---

## 6. What this bridge does not claim

Broad support in
\[
d=(\Delta C,\Delta A,\Delta B)
\]
is not cancellation.

Nor does (7) imply broad support in every projection such as
\[
(\Delta C,\Delta A\Delta B).
\]

A large set may still lie on a structured surface.

The result is an **operator-order statement**:

> on the fixed-center inverse carrier, one may keep the complete native
> difference state as a Hilbert coordinate at constant cost.

This is exactly what fails before the center is fixed.

---

## 7. Successor

Use the rooted full difference state
\[
d(s)
\]
together with the already-retained physical two-edge/B04 data.

The next sharp alternatives are:

1. prove that the near-full rooted difference set cannot concentrate on
   only \(n^{1-o(1)}\) values of the native split-product projection
   \[
   (\Delta C,\Delta A\Delta B);
   \]
   or
2. if it can, use the clean-core/rooted physical structure plus the exact
   full B04 correspondence/unit-germ colour to classify that concentration.

No new Fourier projector is introduced.

No global STATUS/HANDOFF edit is made.
