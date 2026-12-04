# Parallel ladder B09 holonomy is gauge-equivalent to the opposite-transition paired-B09 kernel

**Status: PROVED exact operator reduction. The only missing input for the existing \(p^{-1}\) paired-B09 theorem is a legal native first-prime mark on the same horizontal increment. Scalar eighth remains OPEN.**

Continue from

- \`notes/integrator-parallel-ladder-s4-b09-holonomy.md\`;
- \`notes/b09-a02-two-transition-hilbert-unitary-placement.md\`;
- \`notes/integrator-shared-character-voltage-paired-b09-plancherel.md\`.

A parallel ladder cell consists of four physical chord states

\[
a,\quad b,\quad a',\quad b'
\]

with exact scores

\[
d(a)=s,\qquad
d(b)=s+D,
\]

\[
d(a')=s+\Delta,\qquad
d(b')=s+D+\Delta,
\]

where

\[
D\ne0,\qquad \Delta\ne0.
\]

The genuine one-character ladder holonomy is

\[
\mathcal H_{\rm B09}
=
\frac{
\theta(a,b)\theta(b',a')
}{
\theta(a,a')\theta(b',b)
}.
\tag{1}
\]

The previous checkpoint correctly proves that (1) is not forced to equal
one by the exact raw-moment parallelogram.

The new point is that (1) is not a new four-state spectral kernel.

For every fixed physical character \(\chi\), the two horizontal factors are
left/right diagonal unitaries on the two chain states.  After removing those
unitaries, the only coupled phase is

\[
\chi(\theta(a,a'))^{-1}
\chi(\theta(b',b))^{-1},
\]

which is exactly the existing opposite-transition paired-B09 character for
the covariance atom

\[
q=(a,b),\qquad d_{\rm rec}=(a',b').
\]

Thus the ladder holonomy matrix and the vertical paired-B09 matrix have
identical singular values for every fixed \(\chi\).

When a good native prime \(p\) satisfies

\[
p\mid D,\qquad p\nmid\Delta,
\]

the two horizontal chord pairs are genuine same-row records at exact level
\(-D\), while the two vertical transitions have opposite nonzero modular
levels.  On the cleaned live chart the existing two-transition Hilbert
placement and shared-character/voltage theorem therefore apply verbatim to
the vertical kernel, with all chain provenance retained as Hilbert
decoration.

Hence on a **native-marked ladder family** the nonlinear B09 upper is already
the existing \(M^{o(1)}/p\) paired-B09 upper.  No new four-point incidence
theorem is required.

The unresolved issue is now a quantifier/order issue:

> the present long-necklace/high-\(R\) ladder extraction does not itself
> attach such a root-scale good prime to each fixed horizontal increment
> \(D\).

Target-selecting a prime divisor of \(D\) after the ladder has been chosen is
not legal.  The next supplier must attach the prime before the signed
operator is invoked, or produce a positive-mass subfamily for which the
native mark is already part of the physical provenance.

---

## 1. Exact ladder matrix

Fix one ladder position \(j\).

Let \(\mathscr C\) be the selected family of physical witness chains with the
same cubic increment word.  For \(C,C'\in\mathscr C\), write

\[
a(C)=c_j,\qquad
b(C)=c_{j+1},
\]

\[
a(C')=c'_j,\qquad
b(C')=c'_{j+1}.
\]

Restrict to the good ordered pairs from the parallel-chain theorem, so the
two chains are root-disjoint and

\[
\Delta(C,C')
=
d(a(C'))-d(a(C))
\ne0.
\]

Let

\[
A(C,C')
\]

be an arbitrary scalar or Hilbert-operator coefficient carrying the original
physical weight and every deterministic decoration.  No factorization of
\(A\) is assumed.

For a multiplicative character \(\chi\), define the literal ladder kernel

\[
\boxed{
M_\chi(C,C')
=
A(C,C')\,
\chi\!\left(
\mathcal H_{\rm B09}(C,C')
\right).
}
\tag{2}
\]

---

## 2. Horizontal B09 factors are chain-side diagonal gauges

Define

\[
u_\chi(C)
=
\chi(\theta(a(C),b(C))),
\tag{3}
\]

and

\[
v_\chi(C')
=
\chi(\theta(b(C'),a(C'))).
\tag{4}
\]

Both have modulus one on the cleaned live chart.

Define the vertical kernel

\[
\boxed{
K_\chi(C,C')
=
A(C,C')\,
\chi(\theta(a(C),a(C')))^{-1}
\chi(\theta(b(C'),b(C)))^{-1}.
}
\tag{5}
\]

Then directly from (1),

\[
\boxed{
M_\chi(C,C')
=
u_\chi(C)\,
K_\chi(C,C')\,
v_\chi(C').
}
\tag{6}
\]

If \(D^L_\chi,D^R_\chi\) are the corresponding diagonal operators on
\(\ell^2(\mathscr C)\), then

\[
\boxed{
M_\chi
=
D^L_\chi
K_\chi
D^R_\chi.
}
\tag{7}
\]

Therefore, for every fixed \(\chi\),

\[
\boxed{
s_k(M_\chi)=s_k(K_\chi)
}
\tag{8}
\]

for every singular value, and consequently

\[
\boxed{
\|M_\chi\|_{S_r}
=
\|K_\chi\|_{S_r}
}
\tag{9}
\]

for every Schatten exponent \(1\le r\le\infty\), including operator norm and
Hilbert--Schmidt norm.

This step uses no character averaging and no approximation.  It is an exact
unitary equivalence.

---

## 3. The vertical kernel is literally an opposite-transition covariance kernel

Put

\[
c=a,\qquad c'=b,
\]

\[
d=a',\qquad d'=b'.
\]

Then the two record levels are

\[
d(c)-d(c')
=
s-(s+D)
=
-D,
\tag{10}
\]

and

\[
d(d)-d(d')
=
(s+\Delta)-(s+D+\Delta)
=
-D.
\tag{11}
\]

Thus

\[
\boxed{
q=(c,c')=(a,b),
\qquad
d_{\rm rec}=(d,d')=(a',b')
}
\tag{12}
\]

are a genuine equal-exact-level covariance pair whenever they lie in the
same first-prime rows.

The two opposite crossed B09 transitions in the repository convention are

\[
R_+=(c,d)=(a,a'),
\tag{13}
\]

\[
R_-=(d',c')=(b',b).
\tag{14}
\]

These are exactly the two vertical ladder edges occurring in (5).

The character exponents in (5) are both \(-1\).  The two-transition Hilbert
placement theorem allows arbitrary fixed orientation signs

\[
\varepsilon_\pm\in\{\pm1\},
\]

so this orientation is already covered.  Equivalently one may replace
\(\chi\) by \(\bar\chi\); the full physical character family is unchanged.

Hence

\[
\boxed{
K_\chi
=
\text{the genuine opposite-transition paired-B09 character kernel}
}
\tag{15}
\]

with the ladder/chain data retained as external Hilbert decoration.

---

## 4. Exact native-prime condition

Let \(p\) be a good first prime.

For \(q=(a,b)\) to be a record inside one original source row, its two chord
scores must agree modulo \(p\):

\[
d(a)\equiv d(b)\pmod p.
\]

By the ladder score formula this is equivalent to

\[
\boxed{
p\mid D.
}
\tag{16}
\]

The same condition makes

\[
d(a')\equiv d(b')\pmod p,
\]

so \(d_{\rm rec}=(a',b')\) is also one same-row record.

Write

\[
g=d(a)\pmod p,
\qquad
h=d(a')\pmod p.
\]

Then the crossed row difference is

\[
g-h
\equiv
-\Delta
\pmod p.
\tag{17}
\]

Thus the live nonzero crossed-level branch requires

\[
\boxed{
p\nmid\Delta.
}
\tag{18}
\]

On (16)--(18), the ladder is exactly a physical B09 covariance atom with

- equal exact record level \(-D\);
- source row \(g\);
- target row \(h\);
- nonzero crossed modular level \(-\Delta\bmod p\);
- opposite transitions (13)--(14).

The standard root/score-clean and nonzero-phase restrictions are the same
finite/paid lanes already present in the paired-B09 theorem.

---

## 5. Row aggregation is intrinsic on the ladder matrix

For a fixed physical chord \(a\), its score residue

\[
g=d(a)\pmod p
\]

is unique.  Once \(p\mid D\), the paired horizontal chord \(b\) lies in the
same row \(g\).

Similarly a vertical target \(a'\) has the uniquely determined row

\[
h=g-\Delta\pmod p.
\]

Therefore a ladder cell is not copied into several row pairs.

The source chord \(a\) can be kept as the orthogonal source coordinate in the
paired-B09 transform, exactly as in

\`notes/integrator-shared-character-voltage-paired-b09-plancherel.md\`.

Different source rows are then orthogonal because they contain disjoint
physical source chords.  Chain provenance may be retained as an additional
Hilbert coordinate; each selected ladder cell is inserted exactly once.

Thus the old general A01 “cross-row aggregation” obstruction is not a new
copy loss for a **fixed native-marked ladder family**.  The row pair is read
from the physical cell itself.

What remains nontrivial is supplying the native mark \(p\mid D\) before the
ladder is selected.

---

## 6. Exact-level carry placement is already legal

The horizontal exact record level is

\[
-D.
\]

It may vary across different cubic increment words / ladder blocks.

The C05 row-carry/B09 commutation theorem proves that an exact record level
does not need to be copied into an orthogonal edge label.  Its equality may
be imposed by the ordinary carry Fourier variable before applying the paired
B09 transform.

Therefore variation in the integer quotient

\[
D/p
\]

does not create a new power loss once \(p\mid D\) is already a physical
native mark.

This removes exact-lift placement from the ladder reduction.

---

## 7. Existing \(p^{-1}\) theorem on the native-marked ladder

Retain the graph-gap/voltage frequency \(\xi\) used by the physical paired-B09
theorem and all opposite-transition / exact-carry information as Hilbert
coordinates.

For arbitrary Hilbert-valued physical coefficients on the native-marked
ladder, the two-transition theorem gives

\[
\boxed{
\sum_{\chi,\xi}
\left\|
\frac{
\mathcal K_{\chi,\xi}
}{
p\sqrt{p-1}
}
\right\|^2
\le
\frac{5M^{o(1)}}p
\sum_{\text{ladder cells}}
\|A_{\rm cell}\|^2
}
\tag{19}
\]

on the cleaned generic chart (with the repository's harmless constant
depending on the selected paired-B09 version).

By (7)--(9), inserting the two horizontal ladder B09 factors changes no
singular value for each fixed character.  Hence the same estimate applies
to the literal ladder holonomy transform:

\[
\boxed{
\text{native-marked ladder holonomy upper}
=
\text{existing paired-B09 }M^{o(1)}p^{-1}\text{ upper}.
}
\tag{20}
\]

There is no new nonlinear-holonomy incidence theorem to prove on this
subfamily.

---

## 8. Why the current long-necklace extraction does not yet satisfy (16)

The current private long-necklace refinements prove, for the true cubic edge
marks,

- \(D_j\ne0\);
- the marks are rainbow;
- broad three-transition support forces a high-\(R\) clique;
- parallel chains give many genuine ladder rectangles.

None of these statements attaches, to one **already selected fixed**
horizontal increment \(D_j\), a good root-scale first prime \(p\) with

\[
p\mid D_j.
\]

The global two-native-prime supplier proves that a fixed-power scalar excess
has large mass after averaging over marked increments \(t\) with
root-scale primes \(p\mid t\).  Its quantifier order is

\[
\text{positive scalar source}
\to
\text{choose/average native }p
\to
\text{retain }p\mid t.
\]

The current ladder route has instead reached

\[
\text{long-necklace/full-label extraction}
\to
\text{fixed cubic word }(D_0,D_1,D_2)
\to
\text{parallel ladder}.
\]

One cannot reverse these quantifiers and, after reading \(D_j\), simply
choose a convenient prime divisor of it.

Therefore (16) is a genuine **prime-attachment gate**, not a missing
algebraic identity.

---

## 9. Precise successor

There are two legal ways to close the gate.

### A. Native-marked full-label block extraction

Redo the broad full-label / parallel-chain extraction inside a positive
first-prime-marked source, retaining a prime \(p\) for which one chosen
horizontal increment satisfies

\[
p\mid D_j,
\qquad
p\nmid\Delta.
\]

The prime must be part of the physical provenance before the block/ladder
pigeonhole.

If this preserves a polynomial fraction of the broad support, (20) applies
immediately.

### B. Bank-average ladder theorem

Avoid fixing one \(p\) after the fact.  Prove directly, over the predeclared
root-scale bank,

\[
\sum_{p}
\sum_{\substack{\text{ladder cells}\\p\mid D,\ p\nmid\Delta}}
(\text{original physical ladder weight})
\]

retains a polynomial fraction of the positive ladder source.

Then apply (19) separately at each \(p\) and sum using the bounded divisor
attachment of each nonzero exact \(D\).

This is the more natural formulation if the ladder source is already
weighted across many horizontal increments.

---

## 10. What is and is not solved

**PROVED**

\[
\boxed{
\chi(\mathcal H_{\rm B09})
\text{ on a ladder}
\quad\stackrel{\rm unitary}{\sim}\quad
\text{opposite-transition paired-B09 kernel}.
}
\]

More precisely:

- horizontal B09 phases are left/right diagonal gauges;
- vertical edges are exactly \(R_+=(a,a')\), \(R_-=(b',b)\);
- the two horizontal record levels are both \(-D\);
- \(p\mid D,\ p\nmid\Delta\) makes the cell a genuine live B09 covariance
  atom;
- rows are read uniquely from physical chords, so the ladder does not create
  a new cross-row copy loss;
- exact-level carry variation is already paid by C05;
- on a legitimately native-marked ladder, the existing \(M^{o(1)}/p\)
  paired-B09 upper applies.

**OPEN**

\[
\boxed{
\text{attach the native prime to the ladder before target selection}.
}
\]

The nonlinear holonomy itself is no longer the arithmetic upper
obstruction.  The live issue is the positive-source quantifier/prime
attachment, followed—as always—by the lower transfer into the nonprincipal
spectral object.

**Main scalar theorem remains OPEN.**
