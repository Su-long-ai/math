# A01 checkpoint — exact conditional kernel; static spectral route is sharp at 1/n

**CLAIM — PROVED representation and obstruction.**

On the injective first-prime score set
\[
S=P(A'_p)\subset\mathbf F_p,
\qquad
N_g=|S\cap(S+g)|,
\]
the genuine row-normalized conditional walk becomes a matrix on pair-score
vertices:
\[
K_p((a,b),(a-g,b+g))
=
\frac1{n^2N_g}.
\]
It is block diagonal by the conserved pair-score sum \(a+b\), and inside
one sum block
\[
K_{c}(a,a')
=
\frac1{n^2N_{a-a'}}.
\]

The exact Hilbert–Schmidt identity is
\[
\|K_p\|_{\rm HS}^2
=
\#(S-S\setminus\{0\})/n^4
\le p/n^4.
\]

However the operator norm cannot be improved to \(n^{-2+o(1)}\) from
these static hypotheses.  Take a symmetric Sidon-type score set
\(S=B\cup(-B)\) of size \(n\) inside a prime field
\(p\asymp n^2,\ p\equiv2\pmod3\).  Then every nonzero difference has
\(N_g=O(1)\), while the sum-zero block has \(n\) vertices, giving
\[
\|K_p\|_{\rm op}\ge n^{-1-o(1)}.
\]
The cube map is bijective, so this is realized by an actual pure-cubic
root set at critical height.

**IMPACT.** A01 must use exact Fourier phase / cross-prime / shared-root
signed structure.  Static Schur, Hilbert–Schmidt, or operator-norm control
of the row-normalized kernel alone is exhausted.

**NEXT.** Analyze the exact phase inside the conserved score-sum blocks,
where the auxiliary exact pair-sum divisor bound is available, and combine
it with the rich-star \((p,\Omega)\) code.
