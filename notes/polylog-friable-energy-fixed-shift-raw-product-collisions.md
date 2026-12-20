# Fixed-shift collisions of two raw smooth products

20 December 2026 UTC. **An absolute middle-clock bound for the
nonpermutation part of a fixed-order product receiver. This is not a
bound for the original strict four-root count or a proof of S01.**

Freeze \(L=\log V\), \(y\le C L^{3/2}\), and a fixed eligible prime
bank in \([2,y]\). Let \(B\) be its actual Bernoulli subpalette with
\(t=L^{-b}\). Fix \(a_0>0\), \(V^{a_0}\le H\le V\), and a fixed
integer \(m\ge3\). All roots are genuine positive squarefree integers
at most \(H\).

Count ordered pairs of lower-root tuples \(X=(x_i)_{i\le m}\) and
\(Y=(z_i)_{i\le m}\) at the **same actual** positive integer shift \(h\):
\[
 P=\prod_i x_i=\prod_i z_i,\qquad
 Q=\prod_i(x_i+h)=\prod_i(z_i+h).
\]
All the lower and shifted roots must be supported on \(B\).
Require that \(X\) and \(Y\) are not permutations of one another, and
that the actual shared radical
\(\operatorname{rad}(\gcd(P,Q))\le H^\gamma\). Denote this count by
\(T^{\mathrm{off}}_{m,\gamma}(H;B)\). The case \(\gamma=0\) has
coprime raw products. The definition requires two raw product
equalities, not just equality of the reduced product ratios.

**Claim.** Uniformly for \(b\in[.0669,.0671]\) on the same frozen
macro range,
\[
 \mathbb E_t T^{\mathrm{off}}_{m,\gamma}(H;B)
 \ll H^{\,m(1-4b)/3+(2b/3)\gamma+o(1)} .
\]
Here \(m,a_0,C,\gamma\) are fixed. This allows repeated roots inside
each tuple and repeated prime factors inside either raw product.

## Recovering the physical shift from either raw product

Given raw \(P\), choose the two ordered factorizations of \(P\) into
\(m\) actual lower roots. Their number is at most
\(\tau_m(P)^2=H^{o(1)}\). For these two tuples the polynomial
\[
 \prod_i(U+x_i)-\prod_i(U+z_i)
\]
is nonzero precisely because they are not permutations. Its degree is
at most \(m-1\), since the leading coefficients agree, and it already
has a root at \(U=0\). Hence it has at most \(m-2\) nonzero roots,
in particular at most \(m-2\) eligible positive integer shifts \(h\).
For a fixed raw \(Q\) instead, take the two ordered factorizations
into the shifted roots and run the same argument at \(U=-h\).
Actual positivity and the endpoints through \(H\) only remove choices.
In particular, for \(m=3\) either raw product fixes a divisor-many
list of the whole configurations, with at most one shift per ordered
pair of factorizations.

Write \(r_P=\log\operatorname{rad}(P)/\log H\) and similarly \(r_Q\).
Dyadize the two radicals jointly. Given a radical the exponents of the
raw product are each at most \(m\), because the roots are squarefree;
the factor \(m^{\omega(\operatorname{rad} P)}\) is \(H^{o(1)}\).
Rankin at \(1/3\) on the **frozen** cutoff bounds the two individual
menus by \(H^{r_P/3+o(1)}\) and \(H^{r_Q/3+o(1)}\): the Euler
logarithm is \(o(L)\), uniformly for radicals through \(H^m\).
The two independent recoveries bound the same joint box by the
smaller menu, \(H^{\min(r_P,r_Q)/3+o(1)}\). Dyadic endpoints, the
radical \(1\), and the \(O_m((\log H)^2)\) boxes cost only a
subpower.

## One literal palette expectation

For each actual deterministic collision, the union of the prime
supports of all its genuine roots is exactly
\(\operatorname{rad}(PQ)\). The literal selection probability is
\(t^{\omega(\operatorname{rad}(PQ))}\), with no second average or
independence between different books. For a squarefree \(y\)-smooth
integer \(D\), \(\omega(D)\ge\log D/\log y\). Applying this inequality
directly to the union radical and using the shared-radical cap gives
the upper probability
\[
 H^{-(2b/3)(r_P+r_Q-\gamma)+o(1)} .
\]
In particular one does not separately estimate an inverse probability
on the common primes. The box exponent after selection is at most
\[
 \frac{\min(r_P,r_Q)}{3}
   -\frac{2b}{3}(r_P+r_Q-\gamma)
 \ \le\ m(1-4b)/3+(2b/3)\gamma ,
\]
because \(0\le r_P,r_Q\le m\) and \(1-4b>0\).

For \(m=3\), the coprime case has exponent at most \(.7324\) on the
indicated clock interval (exactly \(.732\) at \(b=.067\)).
Even \(\gamma=.30\) gives at most \(.74578\). In particular, in the
original finite norm with \(\lambda=.748\) and actual
\(X_B=D_*+\int_1^V Q_B(H)H^{-\lambda}\,dH/H\ge1\), its own macro
contribution satisfies
\[
 \mathbb E_t\!\left[
 \frac{1}{X_B}\int_{V^{a_0}}^V
     T^{\mathrm{off}}_{3,.30}(H;B)\,H^{-\lambda}\frac{dH}{H}
 \right]\ll V^{-c(a_0)}
\]
for large \(V\). This uses the deterministic floor and the actual
positive finite weight, not a ratio of separate expectations.
It pays this nonpermutation count only; its diagonal is not
subtracted from another receiver.

As a finite arithmetic example at \(h=436\), the lower triples
\((187,1843,5609)\) and \((209,1207,7663)\) have \(P=1933091369\)
and the shifted triples have \(Q=8582793765\). The products are
coprime, all twelve roots are distinct and squarefree, and all prime
factors are at most \(97\). These cutoffs are compatible with
\(L=21.3,\ H=8099\). This is only nonemptiness.

The fixed-gap ratio moment bound counts reduced-ratio fibres at a
specified physical gap. The recovery here instead uses both raw
products and a nonpermutation polynomial to account for the gap
when summing over all actual gaps. Neither result forces an original
four-root collision into this receiver, and the current divisor and
exponent-assignment costs are not uniform at growing order.
