# C02 checkpoint — the score-swap resonances U=±h have only second-scale many translated record pairs

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED global \(M^{o(1)}n^2\) upper for both resonant exact translations left out of the heavy-derivative divisor normal form. Scalar eighth remains OPEN only on the nonresonant divisor-chart derivative fibre and the broader companion-word terminal.

Let
\[
r(S)
=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}
\]
be the ordered binary exact pair-score representation function on the retained
physical tail.

The integrated uniform exact pair-score theorem gives
\[
\boxed{
\sup_S r(S)\le D:=M^{o(1)}.
}
\tag{1}
\]
Also
\[
\boxed{
\sum_S r(S)=n^2.
}
\tag{2}
\]

Hence
\[
\boxed{
\sum_S r(S)^2
\le
D\,n^2
=
M^{o(1)}n^2.
}
\tag{3}
\]

Now count **all** ordered pairs of exact-\(h\) four-root records whose upper
pair scores differ by
\[
U=\pm h.
\]

No derivative label, row restriction, root privacy, prime mark, or
synchronized-strip restriction is imposed in the count below.  Therefore
the result automatically majorizes every resonant heavy-derivative
subfamily.

The result is
\[
\boxed{
N_{U=h},\ N_{U=-h}
\le
M^{o(1)}n^2.
}
\tag{4}
\]

Thus the two score-swap lanes from
\`c02-heavy-derivative-divisor-normal-form.md\`
can be removed completely before the generic four-divisor elimination.

---

## 1. The U=h lane

Write the first exact-\(h\) record as two ordered binary pairs
\[
R=(A;B),
\]
with
\[
P(A)=S,
\qquad
P(B)=S-h.
\]

Here \(P(A)\) means the sum of the two cubic values on the upper pair.

If the translated record has upper score
\[
S+h,
\]
then
\[
R'=(A';B')
\]
has
\[
P(A')=S+h,
\qquad
P(B')=(S+h)-h=S.
\]

So the first upper pair \(A\) and translated lower pair \(B'\) have the
**same exact score \(S\)**.

For one fixed \(S\), the number of ordered choices is at most
\[
r(S)\,r(S-h)\,r(S+h)\,r(S).
\]

Therefore
\[
N_{U=h}
=
\sum_S
r(S)^2 r(S-h)r(S+h).
\tag{5}
\]

Using (1),
\[
N_{U=h}
\le
D^2
\sum_S r(S)^2.
\]
By (3),
\[
\boxed{
N_{U=h}
\le
D^3n^2
=
M^{o(1)}n^2.
}
\tag{6}
\]

This is the whole resonant translated-record inventory, not merely the
root-private part.

---

## 2. The U=-h lane

Now the translated record has upper score
\[
S-h.
\]

Thus
\[
R'=(A';B')
\]
satisfies
\[
P(A')=S-h,
\qquad
P(B')=S-2h.
\]

The first lower pair \(B\) and translated upper pair \(A'\) share the exact
score
\[
S-h.
\]

Hence
\[
N_{U=-h}
=
\sum_S
r(S)\,r(S-h)^2\,r(S-2h).
\tag{7}
\]

Using (1),
\[
N_{U=-h}
\le
D^2
\sum_S r(S-h)^2.
\]

Translate the summation index and apply (3):
\[
\boxed{
N_{U=-h}
\le
D^3n^2
=
M^{o(1)}n^2.
}
\tag{8}
\]

---

## 3. Why the uniform exact-score theorem is the right input

The divisor normal form isolated \(U=\pm h\) because one pairwise gcd bound
became vacuous:

- \(U=h\): the first upper and translated lower binary equations use the
  same score;
- \(U=-h\): the first lower and translated upper equations use the same
  score.

That apparent arithmetic resonance is exactly what makes the present count
easy.

The shared score does **not** produce a large fibre: the uniform theorem
already gives
\[
r(S)=M^{o(1)}
\]
for every literal exact score, including the formerly exceptional transformed
zero-score lane after the standard positive-tail cleanup.

So the resonance is a bookkeeping degeneracy of the gcd ledger, not a
large physical family.

---

## 4. Compatibility with the synchronized strip

Inside one synchronized strip the exact score map is injective.

Therefore the resonant \(U=\pm h\) edges form directed matchings there, but
the present theorem is stronger in a different direction: it controls the
sum over **all** exact scores and all physical records globally.

Every further condition only decreases (6)--(8), including:

- one fixed physical center \(e\);
- one fixed derivative value \(b\);
- one first-prime row;
- one second-prime CRT column;
- root-private selection;
- endpoint-disjointness;
- any dyadic reciprocal-row weight block.

Thus the heavy-derivative P0 may henceforth assume
\[
\boxed{
U\ne0,\pm h.
}
\tag{9}
\]

---

## 5. Updated divisor-chart P0

After deleting \(U=\pm h\), the four divisor coordinates
\[
\sigma,\tau,\sigma',\tau'
\]
from the preceding normal form have pairwise disjoint prime support outside
the fixed polynomial-height mask
\[
27a^2\,h\,U\,(U-h)(U+h).
\]

So the only remaining derivative-label elimination is the genuinely
nonresonant case with four independently supported divisor codes.

This removes the only lanes in which one cross pair of binary score
equations was literally identical.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
