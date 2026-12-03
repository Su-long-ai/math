# C04 checkpoint 99 — after deleting one q-column, the four divisor codes are q-units; integer prime-support cannot be used as a free finite-field valuation

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED modulus/typing refinement of the C02 four-divisor normal form. Scalar eighth remains OPEN.

C02's heavy-derivative normal form combines two kinds of information:

1. **integer arithmetic**
   \[
   \sigma\mid\Lambda(S),\quad
   \tau\mid\Lambda(S-h),\quad
   \sigma'\mid\Lambda(S+U),\quad
   \tau'\mid\Lambda(S+U-h),
   \]
   together with pairwise fixed-support gcd bounds;

2. **native q-field physical labels**
   \[
   \partial_dF_e=(\zeta,\nu)=b
   \in
   \mathbf F_q\times\mathbf F_q^\times.
   \]

Checkpoint 97 proves on the actual synchronized strip
\[
q\mid h,\qquad q\nmid U.
\]

There is a further simplification.

Because
\[
\Lambda(S)=A S-2c_0,
\qquad A=27a^2,
\]
and every active native prime is good, so
\[
q\nmid A,
\]
there is exactly one q-column
\[
C_{\rm exc}\in\mathbf F_q
\]
for which
\[
\Lambda(S_C)\equiv0\pmod q.
\]

The synchronized strip has distinct q-columns.  Delete the at most one physical record in \(C_{\rm exc}\).

Then for every remaining translated record pair with \(U\ne0\),
\[
\boxed{
q\nmid
\sigma\tau\sigma'\tau'.
}
\tag{1}
\]

Thus the native derivative equations are evaluated on the q-torus
\[
\boxed{
(\sigma,\tau,\sigma',\tau')
\in
(\mathbf F_q^\times)^4
}
\tag{2}
\]
(after the finite square-root/role cover).

This has an important methodological consequence:

\[
\boxed{
\text{an arbitrary integer prime }\ell
\text{ dividing one divisor code cannot be inserted into the q-field derivative equations.}
}
\tag{3}
\]

The fixed-support integer coprimality and the modular \((\zeta,\nu)\) equations live over different primes.  To combine them one needs an explicit characteristic-zero lift / divisibility statement, or a product-group argument which lawfully retains both exact score and native label.

So the next elimination must not argue:

> choose a private integer prime \(\ell\mid\sigma\), reduce the physical derivative equation modulo \(\ell\), and derive a contradiction.

The physical derivative equation is only an equality in the native q-field unless an additional exact-lift theorem is supplied.

---

## 1. Unique transformed zero column

The depressed pair-score map is
\[
\Lambda(S)=A S-2c_0.
\]

On one synchronized q-column
\[
S_C\equiv C\pmod q.
\]

Hence
\[
\Lambda(S_C)
\equiv
A C-2c_0
\pmod q.
\tag{4}
\]

Since
\[
q\nmid A,
\]
equation
\[
A C-2c_0\equiv0\pmod q
\]
has exactly one solution
\[
\boxed{
C_{\rm exc}\equiv 2c_0A^{-1}\pmod q.
}
\tag{5}
\]

The strip contains at most one record in this q-column because its columns are distinct.

Deleting it costs \(O(1)\), negligible against every polynomial-size branch.

---

## 2. Upper and lower transformed scores have the same q-residue

For one exact-\(h\) record,
\[
\Lambda(S-h)
=
\Lambda(S)-Ah.
\]

Because
\[
q\mid h,
\]
\[
\boxed{
\Lambda(S-h)
\equiv
\Lambda(S)
\pmod q.
}
\tag{6}
\]

Therefore on every nonexceptional strip record,
\[
q\nmid\Lambda(S),
\qquad
q\nmid\Lambda(S-h).
\tag{7}
\]

If
\[
\sigma\mid\Lambda(S)
\]
as integers and
\[
q\mid\sigma,
\]
then
\[
q\mid\Lambda(S),
\]
contradicting (7).

So
\[
q\nmid\sigma.
\]

Likewise
\[
q\nmid\tau.
\]

---

## 3. The translated record is also nonexceptional

The translated exact score is
\[
S'=S+U.
\]

Modulo q,
\[
S'\equiv S+U.
\]

Checkpoint 97 gives
\[
q\nmid U,
\]
so the two q-columns are distinct.

If the first record is nonexceptional and the translated record happened to be the unique exceptional column, that pair uses the single deleted strip record and is removed by the same \(O(1)\) deletion.

Thus on the retained strip,
\[
q\nmid\Lambda(S+U),
\qquad
q\nmid\Lambda(S+U-h).
\tag{8}
\]

Hence
\[
q\nmid\sigma',
\qquad
q\nmid\tau'.
\]

Combining with Section 2 proves (1).

---

## 4. The fixed-support gcd ledger remains valid over the integers

Nothing here weakens C02's exact gcd theorem.

For
\[
U\ne0,\pm h,
\]
the six gcds remain supported on
\[
A h,\quad A U,\quad A(U-h),\quad A(U+h).
\]

So outside one polynomial-height mask the four divisor codes have pairwise disjoint **integer** prime support.

Checkpoint 99 only says that this integer prime-support information is not automatically visible to the native q-field derivative equation.

Indeed q itself divides none of the four codes after the exceptional-column deletion.

---

## 5. Why arbitrary-\(\ell\) valuation is illegal

The physical derivative value
\[
b=(b_{\rm add},b_{\rm mult})
\]
belongs to the native group
\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

After clearing live denominators, equations
\[
\zeta(Z',W')-\zeta(Z,W)=b_{\rm add},
\]
\[
\nu(Z',W')=b_{\rm mult}\nu(Z,W)
\]
are polynomial equations **over \(\mathbf F_q\)**.

For integer physical roots, a cleared numerator is therefore divisible by q.

It is not asserted to vanish as an integer.

Let
\[
\ell\ne q
\]
be a private prime factor of \(\sigma\).

Without an additional exact identity,
\[
q\mid N(\sigma,\tau,\sigma',\tau',\ldots)
\]
does not imply
\[
\ell\mid N(\sigma,\tau,\sigma',\tau',\ldots).
\]

Thus reducing the label equation modulo \(\ell\) is invalid.

The integer gcd ledger can interact directly only with exact characteristic-zero equations, or with the same active prime q when q-divisibility is relevant.

But after (1), q does not divide any divisor code.

---

## 6. Lawful bridges between the two structures

There are three legitimate ways to combine the integer divisor chart with the native derivative label.

### A. Characteristic-zero lift

Prove that on a power-rich fixed derivative fibre the modular label equation lifts to a bounded-degree exact rational identity over \(\mathbf Q\).

Then arbitrary integer-prime valuation becomes legal.

### B. Small-value / unique-lift theorem

Show the cleared derivative numerator has archimedean size \(<q\) (or a controlled multiple) on the retained physical range.

Then q-divisibility forces exact vanishing.

At critical height no such bound is currently automatic.

### C. Product-group structure

Retain the literal exact score together with the native label:
\[
\Xi_e(s)=
\bigl(S(s),\ell_e(s)\bigr)
\in
\mathbf Z\times G_q.
\]

C01's joint score-label BSG theorem does exactly this lawfully.

It yields a same-physical-record subset with joint small doubling, without pretending the q-label is an integer identity.

This is currently the strongest proved bridge.

---

## 7. Consequence for the proposed four-divisor elimination

The finite-field algebraic system in the divisor variables remains useful for:

- q-field dimension/rank/factorization;
- detecting reflection/backtrack identities;
- identifying characteristic-zero factors that genuinely lift.

The integer gcd ledger remains useful for:

- counting exact score fibres;
- excluding simultaneous divisor sharing once an exact integer relation forces it;
- controlling resonant/divisor-carrier subfamilies.

But one cannot combine the two by a free private-prime valuation.

Therefore the high-value generic elimination target should be reformulated as:

> classify positive-dimensional q-field components of the fixed-derivative divisor system and determine which ones admit a bounded-degree characteristic-zero lift compatible with the exact divisor conditions.

Any lifted component can then use the integer coprimality.

Purely finite-field components must instead go through the existing two-prime CRT lifting ledger.

---

## 8. Updated successor

Prefer the already-lawful joint-code branch
\[
\Xi_e=(S,\zeta,\nu)
\]
for global structure.

For the four-divisor chart, restrict new work to one of:

1. factor the q-field system and explicitly identify components defined over the fixed characteristic-zero coefficient field;
2. prove a modular component cannot persist over the growing prime bank unless it lifts;
3. derive a true exact identity from simultaneous p/q information before using integer divisor primes.

Do not perform arbitrary-\(\ell\) valuation directly on a native q-label equation.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
