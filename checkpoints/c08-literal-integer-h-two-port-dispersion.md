# C08 checkpoint — first literal integer-h CRT book is fully dispersed in word-level (tau,H,nu)

**Status: PROVED finite physical regression / positive evidence, not an asymptotic theorem. Scalar eighth remains OPEN.**

C08 has an explicit residue-level sharpness fixture showing that finite-field
center geometry alone can saturate the final fixed-native-shift synthesis:
many centers may share one absolute \((Z,Q)\) state while their native score
\(C\) varies, so a fixed \(\tau=C'-C\) matching can carry the identical
relative label \((H,\nu)=(0,1)\).

The obvious remaining hope is the structure absent from that fixture:
one common **literal integer** exact level \(h\), together with the genuine
two-prime CRT/private-root provenance.

This checkpoint records the first direct test of that hope on a fully
integer five-leaf book.

For
\[
P(X)=X^3,
\]
there is a book of five genuine four-root records with
\[
p=251,\qquad q=389,\qquad h=1,300,427,
\]
all lying between the same two \(p\)-score planes, globally root/score
private at both native primes, and satisfying
\[
q\mid h.
\]

On this book a uniform deterministic live port rule produces the full
complete two-port reservoir.  All 120 ordered four-leaf words have distinct
joint labels
\[
(\tau,H_{\rm word},\nu_{\rm word}).
\]

Even the four native shifts \(\tau\) which occur on two different ordered
center pairs have no word-label collision after synthesis: each such
matching contributes 12 words and all 12 \((H,\nu)\) labels are distinct.

Thus the first available literal-\(h\) fixture lies at the opposite extreme
from the residue-only sharpness model.

This is evidence for, but not a proof of, the current companion-aware
strictness conjecture.

---

## 1. The five genuine records

The book is
\[
\begin{aligned}
R_0&=(128,286,213,244),\\
R_1&=(78,162,37,150),\\
R_2&=(32,373,153,361),\\
R_3&=(195,212,26,250),\\
R_4&=(168,259,97,271).
\end{aligned}
\]

For every
\[
R=(x,w,y,z)
\]
one has the same literal equation
\[
\boxed{
x^3+w^3-y^3-z^3
=
1,300,427.
}
\]

Modulo \(p=251\),
\[
x^3+w^3\equiv1,
\qquad
y^3+z^3\equiv5.
\]

Modulo \(q=389\), the two pair scores agree, because \(q\mid h\).
The five q-native common pair-score residues are
\[
\boxed{
C=(27,119,275,108,183),
}
\]
all distinct.

Across all twenty physical roots:

- signed root residues are globally distinct modulo \(251\);
- signed root residues are globally distinct modulo \(389\);
- signed cubic-score residues are globally distinct modulo \(251\);
- signed cubic-score residues are globally distinct modulo \(389\).

So this is a genuine root-private / score-private two-prime fixture, not a
residue-collision toy model.

---

## 2. Uniform deterministic live port rule

For a center record
\[
R=(x,w,y,z)
\]
use the C02 center ports
\[
c_1=(x,y),
\qquad
c_2=(x,z).
\]

For every outer record
\[
S=(a,b,c,d)
\]
take the lexicographically first positive-negative chord
\[
d(S)=(a,c).
\]

On this five-leaf book, for **every** center port and every distinct outer
record, this first chord is already on the live graph-voltage / nonzero B09
quotient-phase chart.  No fallback choice is ever used.

Hence for every ordered triple of distinct leaves
\[
(s,r,u)
\]
define the physical half-label
\[
Z_r(s,u)
=
-\zeta(c_1(r),d(s))
+
\zeta(c_2(r),d(u)),
\]
\[
Q_r(s,u)
=
\theta(c_2(r),d(u))
\theta(c_1(r),d(s))^{-1}.
\]

The ordered graph boundary is simply
\[
\beta(s,u)
=
(s_{\rm pos,1},u_{\rm pos,1}),
\]
so for fixed outer pair \((s,u)\) it is automatically independent of the
center.

Therefore all
\[
5\cdot4\cdot3=60
\]
ordered triples are live two-port walks, and every eligible pair of centers
over one fixed outer pair is a clean common-boundary word.

---

## 3. Complete word reservoir

For ordered distinct centers \(r,r'\) and ordered distinct outers \(s,u\)
disjoint from them, define
\[
\tau_{r,r'}
=
C_{r'}-C_r\pmod q,
\]
\[
H
=
Z_{r'}(s,u)-Z_r(s,u),
\]
\[
\nu
=
Q_{r'}(s,u)Q_r(s,u)^{-1}.
\]

There are exactly
\[
5\cdot4\cdot3\cdot2
=
120
\]
ordered complete words.

Exact enumeration gives
\[
\boxed{
\#\{(\tau,H,\nu)\text{ cells}\}
=
120.
}
\]

Equivalently, every joint label cell has multiplicity one and
\[
\boxed{
\sum_{\tau,H,\nu}
N_{\tau,H,\nu}^2
=
120.
}
\]

So the complete word label is injective on this finite reservoir.

---

## 4. Native-shift synthesis is also collision-free

The five native scores do have repeated nonzero differences.

Exactly four shifts occur on two distinct ordered center edges:
\[
\begin{aligned}
\tau=92 &: (R_0,R_1),(R_4,R_2),\\
\tau=156 &: (R_0,R_4),(R_1,R_2),\\
\tau=233 &: (R_2,R_1),(R_4,R_0),\\
\tau=297 &: (R_1,R_0),(R_2,R_4).
\end{aligned}
\]

For one fixed ordered center edge there are six ordered outer pairs, hence
six word labels.

For each repeated \(\tau\), combining its two center edges gives 12 words.

The regression finds
\[
\boxed{
12\text{ distinct }(H,\nu)\text{ labels out of }12
}
\]
for every one of the four repeated shifts.

Thus the fixed-\(\tau\) matching synthesis is completely dispersed in this
literal integer-\(h\) fixture.

---

## 5. Contrast with the residue-only sharpness fixture

C08's modular fixture at \(q=23\) has:

- fixed target chords;
- 13 distinct native scores \(C\);
- one common absolute label \((Z,Q)\);
- a nonzero shift \(\tau\) of multiplicity nine;
- relative label \((H,\nu)=(0,1)\) on all nine edges.

That is Cauchy-sharp residue behavior.

The present integer fixture has the opposite behavior:

- all records share one literal exact integer \(h\);
- q-native scores remain distinct;
- repeated native shifts occur;
- nevertheless no two complete words share \((\tau,H,\nu)\).

The first structural feature capable of separating the two examples is
therefore exactly the one identified by the current owner frontier:
**literal integer-level companion / CRT-lift synchronization**.

---

## 6. Scope

This checkpoint is deliberately not promoted to a theorem.

It does not prove that every polynomial synchronized strip has low
word-label collision energy.

In particular:

1. the book has only five leaves;
2. it uses one explicit pure-cubic fixture;
3. the deterministic port rule is a legitimate uniformly live rule on this
   book, but the asymptotic bridge is free to make another fixed finite role
   refinement;
4. no claim is made that the observed injectivity persists at large \(K\).

What it does prove is that the current companion-aware strictness target is
not vacuous: there exists a fully physical integer-\(h\) carrier on which
the desired phenomenon holds at maximum strength.

It also gives a concrete regression target for any proposed exact
integer-level theorem.

---

## 7. Regression

The standard-library regression is

experiments/c08_literal_integer_h_two_port_dispersion.py

and ends with

literal_integer_h_two_port_dispersion=PASS

It checks all integer levels, both-prime privacy, all 60 walks, all 120
words, repeated native shifts, and the complete joint-label collision
table.

---

## 8. Updated verifier frontier

The combined C08 controls now show:

- finite-field center geometry alone can be Cauchy-sharp;
- all-boundary local relative-label geometry alone can be Cauchy-sharp;
- generic center Jacobian/HBL alone can be Cauchy-sharp;
- the first literal integer-\(h\), two-prime private book is instead fully
  dispersed.

Therefore the next theorem should be stated directly in integer form:

> A root-private synchronized CRT strip at one common literal nonzero
> integer level \(h\) cannot support near-maximal fixed-\(\tau\)
> word-label collision energy unless its exact pair-score lifts enter a
> bounded-complexity arithmetic carrier.

That is now the highest-value C08 successor.

No global STATUS / HANDOFF edit is made.
