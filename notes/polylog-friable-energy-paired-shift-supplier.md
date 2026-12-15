# Genuine paired nonzero shifts from private banks

2026-12-15 UTC · **A positive supplier, not a global payoff.**
The supplier keeps the actual same cofactor stocks, both literal
gaps and all residue conditions. It does not assert a spread
or cancellation of the resulting nonzero moduli.

## 1. Choice of banks and the smaller physical diagonal

At a putative extremal height, use the
[primitive reduction](polylog-friable-energy-primitive-envelope.md)
to obtain one coefficient cell and globally disjoint prime palettes
for the four slots, with subpower loss. Apply Cauchy across
\(F_1F_2\) and \(F_3F_4\) in the literal four-color integral.
One two-color product Gram
\[
       E_{12}=\int |F_1(\theta)|^2|F_2(\theta)|^2\,d\theta
\]
is then at least the retained energy. Here the two prime colors
and the removed fixed coefficients are kept, so a mark in one
color is always coprime to roots of the other color. The auxiliary
word inventory in this Gram repeats two roles; it is not
identified with the original four-color inventory.

Use genuine divisors \(q\asymp Q=T^a\) and \(r\asymp R=T^b\)
from the respective fixed colors (dyadic stretches by \(y\) are
subpower), and decompose each same \(F_i\) into marked polynomials
with positive weights \(1/(\#\text{allowed marks on its root})\).
The actual long private squarefree parts guarantee each root
can be marked by a greedy prime prefix. Put \(D_0=QR\)
and \(D=qr=D_0T^{o(1)}\).
Their label counts are \(B_1\le Q^{1/3+o(1)}\),
\(B_2\le R^{1/3+o(1)}\).
Pointwise two-bank Cauchy and positivity imply there is a
single actual choice \(q,r\) with marked Gram
\[
   G(q,r)=\int |F_{1,q}(\theta)|^2|F_{2,r}(\theta)|^2\,d\theta
        \ \ge\ E_{12} /(B_1^2B_2^2)
        \ \ge\ E_{12} D^{-2/3-o(1)}.
\]
Let the marked polynomials be temporarily bounded by the
unweighted corresponding root slices (only in the nonnegative
coefficient ledger, never as a pointwise complex comparison).
In both the weighted and unweighted selected Gram the physical
zero-gap term is bounded by the **marked** diagonal
\[
       N_{1,q}N_{2,r}\ll T^{2/3+o(1)}D^{-1/3}.
\]
Consequently, if \(E_{12}\ge T^{\beta-o(1)}\),
\(D\le T^{3\beta-2-\epsilon}\), the genuine nonzero-gap mass
in this selected Gram is \(\gg E_{12}D^{-2/3-o(1)}\).
For \(\beta\) near \(3/4\), the total native scale approaches
\(T^{1/4}\), not \(T^{1/8}\). The latter would result from
incorrectly subtracting the full unmarked diagonal first.

Each counted record has actual nonzero \(h=a-c=d-b\) with
\(D\mid h\), where \(q\mid a,c\) and \(r\mid b,d\).
Both \(a,c\) are units at \(r\), and both \(b,d\) are units
at \(q\). Thus the same literal cross-bank cofactors satisfy
\(a/q-c/q=r\ell,\ d/r-b/r=q\ell\) with the required unit
conditions and actual \(\ell=h/D\). No common-gcd substitution
or independently sampled cofactor image was used.
A short-gap subset \(|h|\le H\) is at most
\(T^{2/3+o(1)}D^{-1/3}(1+H/D)^{1/3}\), by an actual AP
bound for the first pair and the stock cap on the other pair.
Hence one may additionally keep \(|h|>T^{3\beta-2-\epsilon'}\)
for suitable fixed slack.

For the external real paired correlation
\(I_{12}(t)=\int |F_1(\theta)|^2|F_2(\theta+t)|^2\,d\theta\),
put \(N_1N_2\) for its true zero Fourier coefficient.
The exact **diagonal-subtracted** grid identity gives
\[
 \sum_{j=1}^{D-1}\big(I_{12}(j/D)-N_1N_2\big)
   =D\sum_{\substack{h\ne0\\D\mid h}}r_1(h)r_2(h)
        -(E_{12}-N_1N_2).
\]
The selected marked records are a positive lower bound
for the sum over nonzero \(h\) here. Thus there is genuinely
positive excess at nonprincipal real shifts, even in the
range where the marked nonzero amount is smaller than
\(N_1N_2\). This does not assert a pointwise relation
between marked and unmarked Fourier polynomials.

## 2. Add an ordinary prime on the same literal gap

Let \(P=T^\nu\) with \(\nu>0\) fixed, and take the ordinary
primes \(p\asymp P\), all larger than the smooth cutoff.
For each \(p\), before selecting any \(q,r\), average the
true nonnegative paired integrals over \(j/p\).
The \(j=0\) term gives at least \(E_{12}/p\).
Apply the two-bank Cauchy inequality pointwise with the
actual arguments \(\theta,\theta+j/p\), then sum over
\(j\) and over the prime bank. Choose **one common** \(q,r\)
after these sums. Orthogonality now gives a genuinely marked
mass on the same \(h\) with \(D\mid h\) and actual \(p\mid h\),
summed over \(p\), of at least
\[
          E_{12} D^{-2/3-o(1)}\sum_{p\asymp P}1/p.
\]
Its \(h=0\) part is at most the marked diagonal times the
number of these primes. It is negligible if
\(D P^3\le T^{3\beta-2-\epsilon}\). Remove it. For nonzero
\(h\) the number of prime labels is \(O_\nu(1)\) by direct
divisor counting, and hence this yields
\(E_{12}D^{-2/3-o(1)}\) distinct weighted nonzero marked
records with a genuine ordinary divisor label from the bank.
All true roots are units at this extra ordinary prime.
Moreover \(1\le v_p(h)\le O_\nu(1)\), so a single actual
depth can be retained at constant cost. This is not a
uniform distribution statement about \(h\), nor about
independent prime labels on different coordinate gaps.

At such marks, the cofactor pair ratios are both \(1\bmod p\)
and each is \(1\) modulo its opposite native bank. This
is an actual source for multiplicative tests on the same
real shift. It remains to bound its weighted paired
contribution by more than the current AP/elementary divisor
baseline. The resulting smooth and ordinary-denominator
budgets are too small to reach the external \(p\asymp T^{1/3}\)
reciprocal charts without a new argument.
