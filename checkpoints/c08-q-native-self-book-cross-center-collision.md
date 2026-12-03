# C08 checkpoint — q-native root-private self-books can have genuine cross-center word collisions

**Status: PROVED finite-field counterexample. Scalar eighth remains OPEN.**

The current synchronized-strip frontier asks whether the final fixed-native-
shift center synthesis becomes strict because centers and outers come from
the same q-native root-private book.

That statement is false at the finite-field level.

There is a six-record self-book for

\[
P(X)=X^3,\qquad q=59
\]

such that:

- every record has q-native exact level zero;
- the six native pair scores \(C\) are distinct;
- all 24 physical residues are globally private up to sign;
- all centers and all outers are chosen from this same book;
- the lexicographically first live physical two-port rule is used;
- the complete word reservoir has genuine cross-center collisions in the
  full label
  \[
  (\tau,H_{\rm word},\nu_{\rm word}).
  \]

In particular

\[
\boxed{
(\tau,H,\nu)=(25,33,8)
}
\]

occurs on both

\[
(r,r';s,u)=(0,1;4,5)
\]

and

\[
(r,r';s,u)=(4,0;2,5),
\]

which are two different ordered center pairs.

Therefore the following data do **not** suffice for the missing strictness:

\[
\boxed{
\text{q-native level}
+
\text{root privacy}
+
\text{same self-book}
+
\text{native score}
+
\text{physical }(H,\nu).
}
\]

This sharply separates the finite-field geometry from the empirical behavior
of the genuine two-prime literal-integer-\(h\) books, where thousands of
tested books exhibit no cross-center joint collision.

The remaining candidate mechanism is therefore genuinely integer / CRT:
the common literal level \(h\), fixed original p-rows, and exact pair-score
lifts.

---

## 1. The six-record q-native book

Take

\[
\begin{aligned}
R_0&=(17,5,15,52),\\
R_1&=(38,36,46,49),\\
R_2&=(57,47,58,20),\\
R_3&=(31,56,4,32),\\
R_4&=(45,22,24,6),\\
R_5&=(48,19,29,51).
\end{aligned}
\]

For every record

\[
R=(x,w,y,z)
\]

one has

\[
x^3+w^3\equiv y^3+z^3\pmod{59}.
\]

The six common pair-score residues are

\[
\boxed{
C=(23,48,34,28,57,41),
}
\]

all distinct.

The 24 roots are globally distinct up to sign modulo 59.

Since the cube map is bijective for \(59\equiv2\pmod3\), signed root
privacy also gives signed cubic-score privacy.

Thus this is a genuine q-native private book, not a repeated-residue toy.

---

## 2. Physical two-port construction

For center

\[
R=(x,w,y,z)
\]

use the two C02 source ports

\[
c_1=(x,y),
\qquad
c_2=(x,z).
\]

For an outer record use the lexicographically first live
positive-negative chord among

\[
(x,y),\ (x,z),\ (w,y),\ (w,z).
\]

On each ordered triple of distinct book leaves this gives a live physical
walk with the genuine B04 voltage and B09 quotient phase.

For a common-boundary pair of walks define

\[
\tau=C_{r'}-C_r,
\]

\[
H=Z_{r'}-Z_r,
\]

\[
\nu=Q_{r'}Q_r^{-1}.
\]

The complete six-leaf reservoir has

\[
6\cdot5\cdot4\cdot3
=
360
\]

ordered words.

---

## 3. Genuine cross-center collisions

The 360 words occupy 358 joint cells.

Exactly two joint cells have multiplicity two, and both are
**cross-center** collisions:

\[
\boxed{
(25,33,8):
\quad
(0,1;4,5),\ (4,0;2,5),
}
\]

\[
\boxed{
(34,26,37):
\quad
(0,4;2,5),\ (1,0;4,5).
}
\]

Thus the collision is not merely the already-allowed same-center-pair
outer provenance.

It occurs after retaining the full native shift and the complete word-level
voltage/quotient label.

---

## 4. Why this is stronger than the earlier residue sharpness control

The earlier C08 center-state fixture fixed two external target chords and
showed that many centers can lie in one absolute \((Z,Q)\) cell.

One could object that those targets were not themselves leaves of the same
synchronized book.

The present counterexample removes that objection:

- every center is a book leaf;
- every outer is a book leaf;
- all words are constructed internally from the same six-record family;
- root privacy is global across the book.

So finite-field self-synchronization still does not force injectivity.

---

## 5. What differs from the literal-integer books

Using the displayed representatives as ordinary integers, their literal
levels are

\[
-138945,\ -113457,\ 85904,\ 172575,\ 87733,\ -39589.
\]

They are all multiples of 59, but they are not equal.

Therefore this q-native book does **not** satisfy the canonical
heavy-strip condition

\[
P(x)+P(w)-P(y)-P(z)=h
\]

for one common nonzero integer \(h\).

It also does not impose one fixed pair of original p-score rows from a
second prime.

This is precisely the structure present in the genuine CRT books and absent
here.

A direct lift stress test preserving every q-residue found no common
literal level among all coordinate lifts

\[
r\mapsto r+59k,\qquad 0\le k\le11
\]

for the six records, nor among the more structured simultaneous
positive-pair / negative-pair translations tested up to shift 100.

Those lift searches are only diagnostics, not proofs.  They do show that
synchronizing the counterexample to one exact integer \(h\) is not an
immediate small-lift operation.

---

## 6. Comparison with genuine integer books

C08 independently found more than three thousand genuine two-prime
same-\(h\) root/score-private books in the \(p=251\) translated-score
search.

Across the first 3330 such books checked:

- local same-center-pair word-label collisions occur occasionally with
  constant multiplicity;
- **zero** joint cells contain two different ordered center pairs.

Representative literal books of sizes 5, 6, 7 and 8 are recorded in the
batch regression

experiments/c08_literal_integer_h_two_port_batch_dispersion.py

and are completely joint-label injective under the same first-live port
rule.

This computational separation is not a theorem, but it identifies the
right arithmetic frontier.

---

## 7. Consequence

The remaining possible strictness theorem must genuinely use at least one
of:

1. common literal integer level \(h\);
2. fixed original p-row pair;
3. exact CRT lift variables / pair-score integers;
4. an equivalent arithmetic consequence of those data.

A theorem using only the q-native algebraic state

\[
(C,H,\nu)
\]

and root-private self-book geometry is false.

This rules out one more purely finite-field closure route and prevents the
latest center-HBL theorem from being overinterpreted.

---

## 8. Regression

The standard-library regression is

experiments/c08_q_native_self_book_cross_center_collision.py

and ends with

q_native_self_book_cross_center_collision=PASS

It verifies the six native scores, 360 complete words, 358 cells and the two
explicit cross-center collisions.

---

## 9. Verifier ledger

- q-native level + root privacy + self-book gives strict center synthesis:
  **FALSE**;
- full word \((\tau,H,\nu)\) can collide across different center pairs:
  **PROVED by explicit physical finite-field fixture**;
- common literal integer \(h\) is irrelevant:
  **NOT SUPPORTED; empirical evidence points the opposite way**;
- current highest-value target:
  **integer/CRT lifting obstruction for cross-center word collisions**.

No global STATUS / HANDOFF edit is made.
