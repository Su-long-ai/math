# C01 correction — apparent cross-prime translated-label synchronization was entirely outside terminal root-private scope

**Status: CORRECTED finite-regression routing. No cross-prime synchronization theorem is claimed. Scalar eighth remains OPEN.**

A finite regression initially observed the following pattern on genuine
literal-\(h\) books:

> if two center pairs lie in the same q-native \(\tau\)-matching and two
> outer correspondence edges collide in the q translated one-port label,
> then the corresponding p translated labels also coincide.

After expanding the corpus to seven private books, every observed collision
still had that property.

However, a role audit shows that **all observed collisions violate the
terminal CP73/74 root-private shape**.

Each collision uses at least one of:

1. the two center edges share a book leaf; or
2. an outer leaf for one correspondence is one of the two center leaves of
   the other correspondence.

Those are only \(O(1)\) conflicts per fixed center pair and are deleted in
the exponent-relevant root-private star.

After imposing the actual terminal conditions

\[
e_0\cap f=\varnothing
\]
at the leaf level and
\[
s,s'\notin e_0\cup f,
\]
the entire seven-book corpus has

\[
\boxed{
0
}
\]
repeated q translated-label cells.

Thus the earlier empirical synchronization does not support a live
cross-prime lemma.

The corrected regression is
\[
\texttt{experiments/c01\_same\_tau\_q\_collision\_p\_sync.py}
\]
(commit \`4fd939b9...\`).

---

## 1. Why this matters

The current determinant barrier says that a fixed p-row contributes only one
independent p-normal direction after the exact center translation is already
fixed.

An automatic theorem of the form
\[
\text{same-\(\tau_q\) q translated-label equality}
\Longrightarrow
\text{p translated-label equality}
\]
would therefore be a major new input and could break the factor-two barrier.

The corrected corpus gives no evidence for such a theorem on the actual
terminal support.

So it must not be inserted into the proof ledger on the basis of the earlier
finite observation.

---

## 2. What the corrected corpus does support

The genuine conclusion is dispersion:

> once the four center leaves are made private, none of the current
> literal-\(h\), two-prime private fixtures contains even a repeated q
> translated-label cell in the terminal shape.

This is consistent with the current physical pullback conjecture:

\[
\boxed{
\text{synchronized exact-\(h\) strip}
+
\text{root privacy}
+
\text{genuine cubic one-port map}
\Longrightarrow
\text{translated-overlap expansion unless an exact carrier appears.}
}
\]

But it remains finite evidence only.

---

## 3. Correct successor

Return to the true curved inverse already proved in C01:

- a low-doubling critical shift core
  \[
  A_f^\circ\subset G_q;
  \]
- superlinear joint effective support in
  \[
  (a,\omega),\qquad \omega\ne0.
  \]

The next proof must use the genuine cubic map directly.

Two type-correct routes remain:

1. **strip-incidence pullback:** near-linear translated overlap inside the
   root-private strip forces a bounded-degree exact carrier;
2. **curvature pullback:** broad \((a,\omega)\) support forces a
   characteristic-zero resultant / divisor constraint.

Do not assume an extra p-side label equality.

No global STATUS.md / HANDOFF.md edit is made.
