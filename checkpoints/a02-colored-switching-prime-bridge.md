# A02 checkpoint — colored switching first-prime bridge

**CLAIM — PROVED.** For two diagonal pure-cubic records on the same scalar
level, cross-switch their outer/inner root pairs.  With row/column increments
\[
a=\Delta_{\rm row}h,\quad b=\Delta_{\rm col}h,\quad
c=\Delta_{\rm row}q,\quad d=\Delta_{\rm col}q,
\]
and cross scalar offset \(\Delta\),
\[
6\Delta_\square R
=
ab\bigl(6h^2+6h(a+b)+2a^2+3ab+2b^2\bigr)
+2\Delta(a-b)+3cd.
\]

Moreover
\[
a-b
\]
is exactly the difference of the unsigned four-root sums of the two original
same-level records.

The joint scalar/unsigned-sum collision budget is
\[
\sum_{t,\sigma}\mu_{t,\sigma}^2\ll M^\eta n^5.
\]
Since the genuine first prime has \(p=M^{1-o(1)}\), the entire branch
\[
p\mid(a-b)
\]
is \(O(M^\eta n^5)\).

Thus on the surviving high branch \(a-b\) is invertible modulo \(p\), and
\[
\Delta
\equiv
\frac{
6\Delta_\square R
-ab(6h^2+6h(a+b)+2a^2+3ab+2b^2)
-3cd
}{
2(a-b)
}
\pmod p.
\]

**IMPACT.** This is the first explicit interface between the real first-prime
mark and A04/A09's achieved mixed resultant.  The achieved resultant remains
a numerator-side object modulo \(p\); it is not yet a replacement modulus, so
A09's denominator-mismatch warning is preserved.

**FILES.**
- \`notes/a02-colored-switching-prime-bridge.md\`
- \`experiments/a02_colored_switching_checks.py\`

**NEXT.** Combine this recovery formula with the forced
\(n^{8/5-o(1)}\) nonzero mixed-resultant support.  Test whether these achieved
values disperse modulo the actual first primes strongly enough for a signed
mean estimate; otherwise isolate the exact modular concentration obstruction.
