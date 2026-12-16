# Single ordinary prime and full interval quotient source

OPEN. This is a further change of carrier preserving all genuine
trace words from [the squarefree receiver](polylog-friable-energy-ordinary-squarefree-source.md).
It removes all q-frequency restrictions and makes the q variable a
literal interval, not an arbitrary character-selected set.

Work in the retained true dyads \(d\sim T^\nu,q\sim T^\theta,j\sim T^b\);
\(\theta+b\le1-\nu+o(1)\). After recording the genuine source,
enlarge the receiver's q menu to **all integers in the real q dyad**,
retain the actual d,j factor menus with their multiplicities, and
omit any coprimality or roughness restriction on q in this enlarged
receiver. This enlarges true match counts; the false population of
the *enlargement* is paid below. Use one independent ordinary prime
\(r\sim R=T^{.72}\). All actual q,d,j are individually units mod r:
q,j are smaller than r, and d is genuinely smooth. The receiver is
\[
 \sum_{q,t}\sum_{x\ne y}r^{-1}c_r(h-qt),\qquad h=x-y,\quad t=\pm dj .
\]
The true population is positive with identical weight \(1-1/r\),
and includes the original score-trace population. For false
nonzero \(W=h-qt\), the mean of \(|c_r(W)|/r\) across those actual primes
is \(T^{-.72+o(1)}\) whether W is positive, negative, or small. The
whole enlarged population costs at most \(T^{2/3+\theta+\nu/3+b/2+o(1)}\)
before this averaging (full root pairs and full score products).
Therefore the absolute false cost is at most
\[
 T^{5/3-2\nu/3-.72+o(1)} < T^{e-\epsilon},
\]
with a uniform margin >.009 over .62≤ν≤.754. Choose one r by Markov.
This is a single prime conductor and holds without q-address
caps, tame/wild indices or keeping any q-gate on false words.

On the same prime the auxiliary principal rows and multiplicative
diagonal remain paid. The principal cross has a factor O(1/r) even
if x=qt or y=−qt on the enlargement. Bounding that exceptional part
by the entire real population times 1/r, rather than wrongly
claiming the smooth-versus-rough gate, still has the same power
margin. The rest, and the exact nonprincipal diagonal on real
nonzero h, also average this well. Thus the primitive quotient is
at r alone and both root characters there are distinct nonprincipal.

## Exact geometry and the remaining inequality

With \(F(c)=\sum_{x\in A}e_r(cx)\), the relevant signed frequency
pairing has root autocorrelation \(|F(c)|²-N\) and score amplitude
\[
 G(c)=\sum_{\text{real }d,j,\pm}\sum_{q\sim Q}e_r(-c q(\pm dj)).
\]
For each fixed genuine score t, the inner ordinary interval is
exactly geometric; its large amplitudes localize to smooth-score
major arcs \(\|ct/r\|\lesssim Q^{-1}\) (or the corresponding dyadic
enlargements). Near a rational with denominator t this is true real
width about \(1/(Q|t|)\), at most a small dyadic multiple of the
physical resolution on the long-gap substock. The score set is
explicitly factored, and each actual integer product qt has at most
divisor-many factor representations. In particular, averaging
\(\sum_c|G(c)|²/r\) over the same r-bank costs at most
\(X^{o(1)}(M+M²/R)\) with \(M=T^{\theta+\nu/3+b/2}\);
zero physical product differences are handled by genuine divisor
multiplicity, nonzero differences by averaging actual divisors.
But absolute Parseval/Cauchy with this estimate and the root's
fourth moment still does not give T^e. The missing estimate is
genuine sign cancellation (or actual root distribution on the
weighted smooth-score arcs), not unverified generic large-sieve
energy. This checkpoint creates an ordinary interval handle and
a smaller prime carrier, not a proof of the dyadic fourth moment.
