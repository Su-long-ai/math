# A short mismatch of the actual rough parts of a gap and a sum

**Local positive bound for strict cross-coprime words.** No assertion is
made that general words meet the mismatch condition, or that the S01
bound follows.

Freeze \(2\le y\le C(\log H)^{3/2}\), and let \(A\subseteq[1,H]\)
consist of genuine \(y\)-smooth integers. For a positive integer \(n\),
write \(n=n_{\mathrm{sm}}n_{\mathrm{rough}}\), using its full \(y\)-smooth
part (all powers of primes at most \(y\)); its rough part is the
remaining factor. Consider the genuine ordered words
\[
 x-x'=z-z'=h\ne0,\qquad \gcd(xx',zz')=1,\qquad
 k=x-z>0,\quad S=x'+z=x+z'.
\]
If the two shores are unordered, they can be exchanged to make the
nonzero \(k\) positive. Throughout, \(h\) need not be positive.

## The local count

Let \(k=ur\) and \(S=vs\) use the full decompositions, and suppose the
actual rough parts satisfy \(r,s\ge H^\rho\). Write
\(g=\gcd(u,v),\ u=gp,\ v=gq\); \(p,q\) are coprime smooth
**integers**, not necessarily primes. Once the actual first pair
\((x,x')\) and \(g,p,q\) are fixed, allow at most \(O(H^\lambda)\)
intervals of length \(O(H^\theta)\) for the signed mismatch
\(\Delta=r-s\). These intervals must be specified before seeing the
second shore (or \(r,s\) or \(\Delta\)); their centers may depend on the
already fixed data. Here the exponents are fixed, \(0<\rho<1\) and
\(\theta,\lambda\ge0\).

Put
\[
 c(\rho,\theta)=\frac{2(1-\rho)+(\theta-(1-\rho))_+}{3}.
\]
The number of admissible second shores per eligible true first pair is
\[
 \ll H^{\lambda+c(\rho,\theta)+o(1)}.                         \tag{1}
\]
In particular the count over all first pairs is
\(\ll H^{2/3+\lambda+c(\rho,\theta)+o(1)}\). The error is uniform in the
true first pair and the prescribed interval centers.

To prove (1), retain the physical identity \(T=x+x'=k+S>0\). The
common smooth part \(g\) divides \(T\), so has \(H^{o(1)}\) genuine
choices; it is not a separate smooth menu. For fixed \(g,p,q\) put
\(t=T/g\). The two rough parts are recovered exactly:
\[
 p\Delta\equiv t\pmod{p+q},\qquad
 s=\frac{t-p\Delta}{p+q},\qquad
 r=\frac{t+q\Delta}{p+q}.
\]
The congruence has one residue class, including \(p=q=1\). As
\(\Delta\) advances by \(p+q\), the original \(z=x-gpr\) decreases by
\(gpq\). Thus each prescribed mismatch interval puts \(z\) into a
single actual progression with step \(gpq\) and
\(J\ll 1+H^\theta/(p+q)\) consecutive positions. Then \(z'=z-h\) is
forced. The range and positivity tests and the requirement that the
recovered \(r,s\) really be the rough parts can only reduce the count.

This progression is a **unit** progression whenever it has a valid
word. A prime dividing \(gpq\) divides \(u\) or \(v\). In the first case
\(z\equiv x\) modulo that prime; in the second \(z\equiv-x'\). If it
divided \(z\), either case would contradict \(\gcd(xx',zz')=1\).
The residue for \(z\) modulo \(gpq\) is fixed before using this test.

At the frozen cutoff, an actual unit progression of \(J\) positions
contains \(O(H^{o(1)}J^{1/3})\) smooth integers from \([1,H]\), uniformly
in its offset and step. Indeed terms below \(J\) cost at most
\(\Psi(J,y)\); any larger smooth term has a genuine smooth divisor
\(d\in[J/y,J]\), obtained by multiplying its prime factors up to the
first crossing of \(J/y\) (use \(d=1\) when \(J/y\le1\)). For each
possible \(d\), the index in the progression is one class modulo
\(d\), contributing \(O(1+J/d)=O(1+y)\) indices. Rankin's bound gives
\(\Psi(J,y)\ll J^{1/3}H^{o(1)}\) uniformly for the lengths used here:
for each fixed \(\epsilon>0\), its Euler product at \(1/3+\epsilon\)
has logarithm \(o(\log H)\), and \(J\le H^{O(1)}\). The same Rankin
estimate counts the true \(p,q\) menus.

Since \(r,s\ge H^\rho\), both \(p,q\ll H^{1-\rho}\). In dyads
\(p\asymp H^\sigma,\ q\asymp H^\tau\), the actual smooth menus and
unit-progression cap together cost
\[
 H^{[\sigma+\tau+(\theta-\max(\sigma,\tau))_+]/3+o(1)}.
\]
The exponent is nondecreasing in each variable, so its maximum is
\(c(\rho,\theta)\) up to the dyad endpoint error. Summing the dyads,
the divisors of \(T\), and the permitted intervals proves (1).

## Two uses and the boundary

For \(\lambda=0,\rho=.95,\theta=.18\), the all-first-pairs exponent
is \(.743333\ldots\). Ignoring the progression step at these parameters
and just bounding the enclosing ordinary position window would charge
\(H^{\theta+\max(\sigma,\tau)}\) in length and leads to exponent
\(.776666\ldots\) in the worst dyad. The actual step matters.

For the genuine \(h\)-dyad \(H^a\le r_A(h)<2H^a\), with \(a>0\)
fixed and \(r_A(h)=\#\{(x,x')\in A^2:x-x'=h\}\), the anchor
mass is \(O(QH^{-a})\), where
\(Q=\sum_{h\ne0}r_A(h)(r_A(h)-1)\) is the full ordered
strict energy at this very stock. The present sector is therefore
\[
 \ll Q\,H^{-a+\lambda+c(\rho,\theta)+o(1)}.
\]
For \(a=.22,\rho=.75,\theta=.35,\lambda=0\), it costs
\(QH^{-.02+o(1)}\); no envelope at a smaller height is used.

For a finite genuine example of the rough shape, take \(H=32768\),
\(y=23\) and \((x,x',z,z')=(28561,25921,23120,20480)\).
These are \(13^4,\,7^2 23^2,\,2^4 5\cdot17^2,\,2^{12}5\),
respectively. The shores are coprime, \(h=2640\),
\(k=5441\), \(S=9\cdot5449\), and the two actual rough parts are
the distinct primes \(5441,5449\), with signed mismatch \(-8\).
This is only a nonemptiness example.

The older [score-shape transport](polylog-friable-energy-rough-shape-transports.md)
handles equal rough parts on the sum/gap axes, and a paired
short-mismatch transport on **two gap** axes. The count here uses
the literal **sum/gap** identity \(S+k=T\), with different rough
parts allowed, and uses the exact progression step rather than a
paired mixed norm or a separate menu for each rough label.
A small-cardinality menu of mismatches spread over a long interval
does not by itself give this progression-length gain. Nothing here
forces a prescribed short mismatch window on the general receiver.
