# Main integrator correction — do not treat the second C4 pairing as a fresh high book after fixing the first opposite transition pair

**Status: enumeration/proof-order correction. The unrestricted scalar eighth remains OPEN.**

This note corrects the counting interpretation used in

- \`notes/integrator-c4-regular-codegree-critical-curve-two-half-powers.md\`;
- \`notes/integrator-c4-exact-critical-modular-principal-bezout.md\`;
- and the earlier sequential-book discussion in
  \`notes/successor-c4-critical-two-curve-high-book-reduction.md\`.

The algebraic statements in those notes about

- the root-injective principal graph;
- the exact characteristic-zero Jacobian carrier;
- modular-vs-exact curve intersections;

remain useful in their proper variable order.

What is withdrawn is the claim that, **after one complete opposite transition pair has already been exposed**, the second root-disjoint pairing still contributes an independent rooted book of size \(n^{3/2-o(1)}\).

It does not.

---

## 1. One complete opposite transition pair already exposes the four matching roots

Work at the original switch
\[
t_0.
\]

Take the opposite pair
\[
E_{02}=(c_{02},e_{02}),
\qquad
E_{13}=(c_{13},e_{13}).
\]

The source chords are
\[
c_{02}=(a_0,a_2),
\qquad
c_{13}=(a_1,a_3).
\]

Therefore fixing the two complete transitions fixes all four matching-0 incidence roots
\[
a_0,a_1,a_2,a_3.
\]

It also fixes the two target physical chords
\[
e_{02},e_{13}.
\]

This is exactly the setup of
\`c4-l2-parallel-b09-transitions-at-original-switch.md\`, §10.

---

## 2. The remaining two edge scores are then fixed exactly

From the source roots,
\[
h=P(a_1)-P(a_0).
\]

From the fixed target edge \(e_{02}\),
\[
d(e_{02})=h+r,
\]
so
\[
r=d(e_{02})-h.
\]

From the fixed target edge \(e_{13}\),
\[
d(e_{13})=s.
\]

Thus all six physical edge scores are fixed:
\[
h,\quad h+r,\quad h+s,\quad r,\quad s,\quad s-r.
\]

In particular the two target chords in the second root-disjoint pairing have fixed exact nonzero scores:
\[
d(e_{03})=h+s,
\qquad
d(e_{12})=r.
\]

---

## 3. Fixed nonzero cubic score has only subpower physical lifts

For a fixed nonzero exact cubic difference \(D\), the true ordered chord fibre
\[
P(x)-P(y)=D
\]
has
\[
M^{o(1)}
\]
physical lifts by the standard divisor theorem.

Therefore, after \(E_{02},E_{13}\) are fixed,
\[
\boxed{
\#\{(e_{03},e_{12})\text{ physical completions}\}
\le M^{o(1)}.
}
\tag{1}
\]

Consequently
\[
\boxed{
(E_{02},E_{13})
\Longrightarrow
M^{o(1)}
\text{ complete twelve-root hollow C4 states}.
}
\tag{2}
\]

The same is true with the two pairings exchanged.

---

## 4. Why the six large rooted books do not contradict (2)

The six rooted proper books in
\`c4-l2-six-rooted-proper-books-three-level-core.md\`
are attached to the six selected actual secants **before** a complete opposite B09 transition pair has been exposed.

A large rooted book says that one selected physical secant admits many proper six-root face marks.

It does **not** say that, after the four matching roots and one opposite target pair have been fixed, the target chord \(e_{12}\) can still vary through the full rooted-book size.

Those are different conditional enumerations.

Thus the implication
\[
B_{12}\ge n^{3/2-o(1)}
\quad\Longrightarrow\quad
\text{\(n^{3/2-o(1)}\) choices for \(e_{12}\) after \(E_{02},E_{13}\) are fixed}
\]
is false.

---

## 5. Withdrawal of the sequential two-book exponent ledger

The following counting step is withdrawn:

1. choose a full first opposite transition pair;
2. then choose one transition in the second pairing from a book of size \(B\ge n^{3/2-o(1)}\);
3. use a critical/principal curve to reduce that book to \(O(n)\) or \(O(1)\);
4. count the ratio as an additional \(n^{-1/2}\) or \(n^{-3/2}\) saving.

After step 1 the second pairing has only \(M^{o(1)}\) physical completions already, so the denominator \(B\) is not an available free factor at that stage.

Accordingly, the claimed top-dyad closure in
\`integrator-c4-regular-codegree-critical-curve-two-half-powers.md\`
and
\`integrator-c4-exact-critical-modular-principal-bezout.md\`
must not be used as a completed exponent argument.

---

## 6. What remains valid from those notes

The following facts remain correct.

### Root-injective principal graph

For fixed \(t_0\), the retained transition set
\[
\mathscr E_{t_0}
\]
is a genuine physical vertex set, and the retained hollow C4s define a graph on opposite transition pairs.

One opposite pair determines a full C4 with only \(M^{o(1)}\) ambiguity, so
\[
\#\{\text{C4s at }t_0\}
\le
M^{o(1)}
e(\mathscr G_{t_0}).
\tag{3}
\]

The literal B09 principal graph lives on exactly the same transition vertices.

Outside its dimension-two modular rank-one escape,
\[
e(\mathscr G_{t_0,\rm prin})
\ll
M^{o(1)}
\left(
N_{t_0}^{3/2}n^{1/2}+N_{t_0}
\right),
\tag{4}
\]
with
\[
N_{t_0}=|\mathscr E_{t_0}|
\le M^{o(1)}U.
\]

At the top scale \(U\asymp n^2\), this is a genuine \(n^{-1/2+o(1)}\) saving relative to \(N_{t_0}^2\).

### Characteristic-zero critical carrier

The two full root-disjoint B09 principal equations are generically independent.

Any oversized simultaneous-principal component lies on
\[
\mathfrak J_{\rm hol}=0
\]
or on already-separated denominator/lambda charts.

This remains an exact characteristic-zero statement.

### Mixed exact/modular common-factor idea

If, in a **correct edge-level parametrization**, one obtains

- a genuine exact bounded-degree curve; and
- a literal modular principal equation

in the same two free coordinates, then coprime reduction modulo \(p\) gives \(O_P(1)\) residue intersections by Bézout.

What is withdrawn is only the incorrect choice of the “unread second-book transition” as those free coordinates after a complete first pair was fixed.

---

## 7. Correct short-C4 counting variable

The lawful global object is the fixed-\(t_0\) **transition graph**.

A vertex is one complete transition
\[
E=(c,e)\in\mathscr E_{t_0}.
\]

An edge
\[
E\sim F
\]
means that \(E,F\) occur as one opposite transition pair of a retained hollow C4.

By (2), once the graph edge \(E,F\) is chosen, the full C4 is already determined up to subpower multiplicity.

Therefore every additional exact critical/principal saving must be formulated as a condition on the **transition pair \((E,F)\) before the graph edge is selected**, not as a large conditional book after it is selected.

---

## 8. Correct next target

The next high-value theorem should push the exact critical condition to the opposite-transition graph edge itself.

A useful form would be:

> for fixed \(E\in\mathscr E_{t_0}\), the set of \(F\in\mathscr E_{t_0}\) such that some retained hollow completion of \((E,F)\) lies on
> \[
> \mathfrak J_{\rm hol}=0
> \]
> has size
> \[
> M^{o(1)}n
> \]
> or smaller, unless \(E\) lies on a stricter exact prefix carrier.

Combined with the transition-graph enumeration, such a statement would give the missing one-power saving at the correct proof order.

The difficulty is that the two auxiliary target chords in the full C4 completion are physical divisor-thin fibres rather than a finite algebraic cover over \((E,F)\). Any elimination must retain that arithmetic fact honestly.

Do not reintroduce a fictitious post-\((E,F)\) high-book factor.

**Main scalar eighth remains OPEN.**
