# Summed prime tables: height penalty and precise limits

**PROVED, original scalar moment OPEN.** For \(n\) distinct
integer roots of height \(M\le n^{2+\mu+o(1)}\) with
\(0\le\mu<1/2\), take \(d=1\), \(H=2\max(M,n^2)\) in
[the summed-table proof (1)](../notes/original-summed-prime-translations.md)
after enlarging the height parameter to \(\max(M,n^2)\).
One may take any \(0<\eta<1-2\mu\) there.
For every fixed \(\epsilon>0\), for sufficiently large fixed
order \(s\), on actual \(s\)-term words:
\[
 \begin{split}
 |\{\Delta_2:\Delta_1=0\}|,\quad |\{\Delta f:\Delta_1=0\}|
       &\ge n^{2-\mu-\epsilon},\\
 |sV-sV|&\ge n^{4-\mu-\epsilon},\qquad V=\{(x,f(x)):x\in X\}.
 \end{split}
\]
Here \(\Delta_j\) compares powers of degree \(j\),
\(f\) is a fixed integral cubic, and the word lengths are
increased by padding equally. These estimates persist on
\(n^{1-o(1)}\) subsets with the same exponents and fixed slack.

Consequently the [projection and flattening deductions](original-prime-translation-chords.md)
now hold with **penalty \(\mu\)** in place of \(2\mu\).
This does not change the outer restriction \(\mu<1/2\).

* The normalized joint collision on \(V\) is at most
\(n^{-4+\mu+\epsilon}\) for sufficiently large fixed order by
the first flattening. By the [actual vertical equivalence](original-projected-high-vertical-equivalence.md)
the measure of cubic angles allowing normalized amplitude
\(n^{-o(1)}\) with freely retuned linear phase and fixed bounded
weights is at most \(n^{-2+\mu+o(1)}\).
The latter uses the raw-zero support bound directly, **not**
a discretization paying for the full raw diameter.
* For the [hereditary assumption (1)](../notes/original-excess-joint-returns.md)
at \(T\ge n^{5+\delta}\) assume
\(\mu<\min(\delta,1/2)\) on the hereditary set.
Its raw spread (6) and the present square bound give a joint
raw-plus-square support exponent \(3+\delta-\mu-\epsilon-o(1)\)
on every full-exponent subpalette, by translating the vertical
by one representative per raw gap. Choose any
\(0<\eta'<\delta-\mu\) and use slack \(<\eta'/8\) in the
support and then the flattening; hence (8) there at lower
exponent \(3+\delta-\mu-\eta'/4\). With \(E=\log n/\log\log n\),
the identical bridge in §4 with \(g=\delta-\mu\) proves
\[
    \Pr(\Delta_1=\Delta_2=0,\ |\Delta_3|\le W)
                         \le n^{-6}e^{-c E\log t}
\]
for \(t_0\le t\le\log n\), \(1\le W\le n^{\delta-\mu-\eta'}\),
and the same cap \(e^{D E}\) per interval of length \(W^{1/3}\)
for fixed \(D>0\). The exact upper needs no spacing condition:
take \(W=1\). The [original marks](original-excess-joint-returns.md)
remain normalized by the full mass \(T\).

**Limit and next falsifiable test.** The scale choice still
requires \(R\gg\sigma^{-2}\) by a fixed power while \(R\)
must lie below \(\sigma H/n\) by a fixed power. At
\(\mu\ge1/2\) these may be incompatible. More importantly
at \(\mu=0\) the bound is still \(n^{2-o(1)}\) over raw zero,
not a new power there. Does the same large prime table force
additional growth when its *scalar* cubic column also belongs
to a small-doubling physical host? The translation argument
alone is compatible with a joint table of size \(R^{2+o(1)}\).
