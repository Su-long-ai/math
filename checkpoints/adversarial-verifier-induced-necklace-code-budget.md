# Adversarial verifier — induced-necklace code budget cannot be closed by incidence combinatorics alone

**Audited inputs:** true-score induced necklace extraction, compact Sidon control, hereditary-private rectangles/two-arc blockers, and witness-half moment transfer.  
**Status:** the extraction and conditional moment theorems survive. The unrestricted code budget remains open, with \(\ell=2\) a separate leading obstruction.

---

## 1. What the positive reduction genuinely gives

On a hard nonzero scalar dyad \(R_t\sim U\), the induced-cycle extraction supplies, for some bounded
\[
2\le\ell\le k,
\]
true codes
\[
(z;h_1,\dots,h_{\ell-1};g_1,\dots,g_{\ell-1})
\]
with:

- both shores having one common integer translate into the genuine cubic score set;
- every on-cycle cross mark represented by a true cubic difference;
- for \(\ell\ge3\), every off-cycle cross mark nonzero and absent from the **full** original difference set;
- two true same-shore secants recovering the base at divisor cost.

The reduction is correctly scaled. To finish by this route one still needs
\[
\boxed{
\mathcal I_\ell(U)
\ll
M^{o(1)}
n^3(U/n)^{2\ell-2}.
}
\tag{1}
\]

No current extraction theorem proves (1).

---

## 2. The compact Sidon model kills every purely combinatorial shortcut

The positive-integer Sidon construction already in main has, simultaneously for each fixed \(2\le\ell\le k\), hard dyads with
\[
R_t\asymp n^2
\]
and
\[
\mathcal I_\ell(U)\gg n^{2\ell+2}.
\tag{2}
\]

At that scale the desired budget is
\[
n^3(n^2/n)^{2\ell-2}
=
\boxed{n^{2\ell+1}}.
\tag{3}
\]

So the model exceeds the target by a whole factor \(n\).

Yet it has all of the following:

- Sidon nonzero differences;
- all same-shore secants represented;
- one common translate on each shore;
- all off-cycle cross marks genuinely absent;
- unique complementary representations;
- mutually distinct witness endpoints;
- exact scalar recovery from the code;
- positive integer order and bounded ambient height \(O(n^2)\).

Therefore none of those properties, separately or together, implies (1).

This is an exact adversarial obstruction to any proof which does not use the fact that the scores are
\[
X=P(x)
\]
for one fixed cubic evaluated on the **same original integer root set**.

The Sidon model is not a cubic counterexample, so it does not refute the target theorem itself.

---

## 3. \(\ell=2\) cannot be paid by missing corners

For a four-cycle,
\[
\ell=2,
\]
the induced grid has no off-cycle cross positions at all.

The target is
\[
\boxed{
\mathcal I_2(U)
\ll
M^{o(1)}nU^2.
}
\tag{4}
\]

Hence every argument whose gain comes from:

- many missing cross marks;
- two blockers on an off-cycle chord;
- hole density;
- long-cycle chord avoidance

has zero leverage on the \(C_4\) output.

This is not a lower-order nuisance. The adaptive induced-cycle reduction is allowed to return \(\ell=2\), and the hereditary-private refinement explicitly leaves
\[
\mathcal I_2^{\rm hp}(U)
\]
as the leading short branch.

A proof of the general necklace route must therefore either:

1. prove the true cubic \(C_4\) budget directly; or
2. show that super-budget \(C_4\) mass forces a different already-paid arithmetic carrier.

---

## 4. The witness-half moment theorem is valid but conditional on the **arc subtotal**

For \(\ell=2,3\), the genuine witness stream gives two half-signatures
\[
(v,\sigma),\qquad(w,\sigma),
\]
where
\[
\sigma
\]
is the actual cubic subtotal of the witness arc.

If a kernel
\[
K_\sigma(v,w)
\]
dominating the admissible two-arc relation has
\[
\sup_\sigma\|K_\sigma\|_{2\to2}\le B,
\]
then the moment-curve theorem gives
\[
\#\text{codes}
\ll
M^{o(1)}B\,n^{2\ell}.
\tag{5}
\]

This is a correct and useful theorem.

The projection-order gate is that
\[
\boxed{\sigma\ne t\text{ in general}.}
\tag{6}
\]

The existing exact regression finds this mismatch in 256 of 259 sampled true cycles.

Therefore an adaptive menu chosen separately for the ancestor scalar \(t\) cannot be inserted into (5) as if it were a bounded operator on each actual arc subtotal \(\sigma\). The union over the possible \(\sigma\)'s, or a genuine lift from \(t\) to \(\sigma\), must be paid.

This is another instance of the fibre-to-global rule: fixing the wrong scalar coordinate is not a direct sum decomposition of the true moment operator.

---

## 5. Exact exponent thresholds of the moment route

For \(\ell=2\), (5) gives
\[
M^{o(1)}B n^4.
\]
Comparing with (4) requires
\[
\boxed{
B\le U^2/n^3.
}
\tag{7}
\]

Even the best nonzero discrete relation has \(B\gtrsim1\). Therefore this route cannot by itself pay a rectangle dyad below
\[
\boxed{U\ge n^{3/2-o(1)}}.
\tag{8}
\]

For \(\ell=3\), the target is
\[
U^4/n.
\]
The moment bound is \(B n^6\), so one needs
\[
\boxed{
B\le U^4/n^7.
}
\tag{9}
\]
Again \(B\gtrsim1\) forces
\[
\boxed{U\ge n^{7/4-o(1)}}.
\tag{10}
\]

Thus a bounded two-way arc prediction is a genuine high-dyad terminal, not an unrestricted necklace closure.

For low hard dyads, another cubic input is mandatory.

---

## 6. Hereditary-private blockers survive but do not remove the \(C_4\) bill

The hereditary-private refinement correctly proves:

- if the strong private-rectangle budget is available, the locally sparse branch produces long fully induced necklaces;
- without that hypothesis, shortest hereditary-private cycles give either true holes or two blockers from opposite arcs;
- at sufficiently high \(U\), chorded long outputs can be discarded;
- blocked chords have finite exact menus derived from true witness scores.

None of these statements proves the rectangle budget itself.

In fact the note correctly identifies
\[
\mathcal I_2^{\rm hp}(U)
\]
as the leading remaining short branch.

A later proof must not use the long-cycle conclusion as evidence that the private \(C_4\) count was already paid: the long-cycle theorem is conditional on exactly that bill in its locally sparse branch.

---

## 7. Strongest surviving cubic targets

The adversarial audit leaves three genuinely useful positive tasks.

### A. True cubic private \(C_4\) count

Exploit the actual four-root/twelve-root cubic identities, proper secants, rectangle switching, or a hollow-code inverse to prove
\[
\mathcal I_2^{\rm hp}(U)
\ll M^{o(1)}nU^2,
\]
or send every failure to an already-paid carrier.

### B. Cubic enhancement of general necklace codes

The Sidon obstruction says the extra datum must live below the score values. Candidate information must retain actual roots, such as:

- divisors of root increments;
- coupled ordinary/quadratic moments on several crosses using the same roots;
- proper-secant restrictions;
- an exact characteristic-zero relation shared across the translated rosters.

### C. High-dyad witness-half operator

For \(U\ge n^{3/2}\) on \(C_4\) or \(U\ge n^{7/4}\) on \(C_6\), a genuinely supplied bounded two-way relation on the **arc subtotal** can already pay the target. This is worth keeping as a terminal, but it cannot be extrapolated below its exponent threshold.

---

## 8. Verifier verdict

**SURVIVES**

- induced true-score necklace extraction;
- missing-corner certification for \(\ell\ge3\);
- hereditary-private refinement and two-arc blocker menus;
- witness-half moment theorem on its actual subtotal;
- high-dyad terminals at their stated thresholds.

**FALSE SHORTCUTS**

- missing corners imply the code budget;
- common translated rosters imply the code budget;
- endpoint-private witnesses imply the code budget;
- integer Sidon/divisor thinness is enough;
- the ancestor scalar \(t\) may replace the witness-arc subtotal \(\sigma\);
- the \(\ell\ge3\) hole argument automatically pays \(\ell=2\);
- a bounded arc relation closes low \(U\) where its required norm threshold is \(<1\).

The unrestricted positive code budget remains OPEN. The shortest honest obstruction is still the true cubic private \(C_4\) branch.
