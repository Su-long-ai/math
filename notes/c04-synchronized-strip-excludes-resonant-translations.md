# C04 checkpoint 97 — synchronized q-columns eliminate every resonant heavy-derivative translation

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED removal of the \(U=0,\pm h\) resonant lanes from C02's four-divisor normal form on the actual synchronized strip. Scalar eighth remains OPEN on the generic pairwise-coprime divisor elimination.

C02's new heavy-derivative divisor coordinates separate the generic translation
\[
U\notin\{0,\pm h\}
\]
from the score-swap resonances
\[
U=\pm h.
\]

On the actual synchronized two-prime strip, those resonances are impossible before any derivative-label equation is used.

Let the physical strip records be indexed by distinct native q-columns
\[
C\in J.
\]

Their literal upper pair scores satisfy
\[
\boxed{
S_C\equiv C\pmod q.
}
\tag{1}
\]

The common literal record level satisfies
\[
\boxed{
q\mid h.
}
\tag{2}
\]

Take two distinct strip records
\[
R_C,\qquad R_{C'}
\]
and their exact upper-score translation
\[
U=S_{C'}-S_C.
\]

Since the q-columns are distinct,
\[
C'\not\equiv C\pmod q.
\]

Therefore
\[
\boxed{
U\equiv C'-C\not\equiv0\pmod q.
}
\tag{3}
\]

But
\[
0,\ h,\ -h
\]
are all divisible by \(q\).

Hence
\[
\boxed{
U\ne0,\qquad U\ne h,\qquad U\ne-h.
}
\tag{4}
\]

Thus **every live distinct-record fixed-lift derivative pair lies on C02's generic nonresonant four-divisor chart**.

No score-swap branch survives in the P0.

---

## 1. Canonical CRT form

Use C02's synchronized-strip decomposition
\[
S_C=\rho_C+pqL_C,
\tag{5}
\]
where
\[
\rho_C\bmod q=C.
\]

For two records,
\[
U
=
S_{C'}-S_C
=
(\rho_{C'}-\rho_C)
+
pq(L_{C'}-L_C).
\tag{6}
\]

Reducing modulo \(q\),
\[
U\equiv \rho_{C'}-\rho_C\equiv C'-C\pmod q.
\]

The strip construction has pairwise distinct \(C\)'s, proving (3).

This argument is independent of the low-doubling refinement, the popular shift, and the derivative value.

---

## 2. The common level is q-divisible

The q-native book is built from exact-\(h\) records whose two same-sign pair scores lie in the same q-column.

Equivalently, for one record,
\[
S_C-(S_C-h)=h
\]
has zero q-column difference.

Thus
\[
q\mid h.
\]

This is part of the literal synchronized-book provenance, not a new congruence assumption.

Therefore
\[
\pm h\equiv0\pmod q.
\]

Combined with (3), \(U=\pm h\) is impossible.

---

## 3. Consequence for the four divisor codes

Use C02's depressed-coordinate divisor codes
\[
\sigma,\tau,\sigma',\tau'
\]
for the two translated records.

Their pairwise gcd ledger is
\[
\begin{aligned}
\gcd(\sigma,\tau)&\mid Ah,\\
\gcd(\sigma',\tau')&\mid Ah,\\
\gcd(\sigma,\sigma')&\mid AU,\\
\gcd(\tau,\tau')&\mid AU,\\
\gcd(\sigma,\tau')&\mid A(U-h),\\
\gcd(\tau,\sigma')&\mid A(U+h),
\end{aligned}
\tag{7}
\]
with
\[
A=27a^2.
\]

By (4), all four integers
\[
h,\quad U,\quad U-h,\quad U+h
\]
are nonzero.

Hence the complete fixed mask
\[
\boxed{
A\,h\,U\,(U-h)(U+h)
}
\tag{8}
\]
is a nonzero polynomial-height integer.

Every common gcd among the four divisor codes has only
\[
M^{o(1)}
\]
possibilities.

Outside the prime support of (8),
\[
\boxed{
\sigma,\tau,\sigma',\tau'
\text{ have pairwise disjoint prime support.}
}
\tag{9}
\]

This applies to every live heavy-derivative pair in the synchronized strip.

---

## 4. Stronger q-adic orientation of the translation

The synchronized strip also gives
\[
q\nmid U.
\tag{10}
\]

So the exact derivative translation is not merely nonzero over \(\mathbf Z\).

It is genuinely transverse to the q-native column direction.

This matches the earlier canonical lift-graph statement that a popular nonzero translation has a nonzero residue jump in the q-coordinate.

In particular a heavy fixed-\(U\) derivative family cannot hide on a q-vertical exact-score swap.

---

## 5. Relation to fixed p-row provenance

On the fixed original p-row strip, the same translation obeys the existing p-congruence restriction
\[
p\mid U
\]
after the standard affine normalization / role convention used by C02.

Thus the live translation has the asymmetric arithmetic type
\[
\boxed{
p\mid U,\qquad q\nmid U.
}
\tag{11}
\]

This asymmetry is available to the next divisor elimination.

It is especially useful because the four-code mask (8) contains one forced p-factor through \(U\) but no forced q-factor through \(U\).

No claim is made that every other factor in (8) is p/q-coprime.

---

## 6. P0 simplification

The heavy derivative branch no longer needs a resonant case split.

The actual P0 is uniformly:

1. fixed center \(e\);
2. fixed nonzero exact translation
   \[
   U,\qquad p\mid U,\ q\nmid U;
   \]
3. fixed derivative label
   \[
   b=(b_{\rm add},b_{\rm mult});
   \]
4. four divisor coordinates
   \[
   \sigma,\tau,\sigma',\tau'
   \]
   with pairwise disjoint outside-mask prime support;
5. the two exact rational derivative equations for \((\zeta,\nu)\).

So C02's proposed next step may be run **only on the generic divisor chart**.

There are no \(U=\pm h\) score-swap exceptions to pay separately.

---

## 7. Successor

Factor the cleared additive and multiplicative derivative numerators in the four-divisor chart under
\[
U\ne0,\pm h,
\qquad
q\nmid U.
\]

Any factor which forces two of
\[
\sigma,\tau,\sigma',\tau'
\]
to share a prime outside (8) is impossible on the live strip.

The only surviving identity factors should therefore be explicit physical symmetries or a genuine characteristic-zero carrier.

This is now the single arithmetic elimination problem for the heavy derivative fibre.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
