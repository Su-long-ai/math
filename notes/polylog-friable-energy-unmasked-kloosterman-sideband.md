# An unmasked same-gap Kloosterman sideband

2026-12-15 UTC · **Exact positive supplier without an adaptive
parity slice. No globally sufficient receiver is proved.**

Keep the actual marked two-lane words \(a-c=b-d=h\ne0\)
and their positive weights. Work first at one ordinary
prime \(p>y\), so \(a,c\) are units. With \(A=4ac\), define
\[
 {\cal K}_{h,A}(t)=\frac{e_p(th)}{p-1}
                 \sum_{j\ne0} e_p(Aj-t^2/(4j)),\qquad e_p(z)=e(z/p).
\]
All inverses in this expression are genuine mod \(p\).
These are ordinary primitive-numerator Kloosterman sums
multiplied by the **same literal gap phase**; the
additional product reading \(4ac\) is from that same
physical pair.

## 1. Positive source survives removal of the zero frequency

First complete in \(t\). For \(\chi\) the primitive quadratic
character, the inner Gaussian sum is
\(\chi(-1)\chi(j)\tau(\chi)e_p(j h^2)\).
Completing in \(j\) and using \(\tau(\chi)^2=\chi(-1)p\)
gives the exact identity
\[
             \sum_{t\bmod p}{\cal K}_{h,A}(t)
                =\frac p{p-1}\,\chi(A+h^2).
\]
For an actual word \(A+h^2=(a+c)^2\), while
\({\cal K}_{h,A}(0)=-1/(p-1)\) because \(A\) is a unit.
Consequently the nonzero-\(t\) sum is
\((p+1)/(p-1)\) if \(p\nmid a+c\) and \(1/(p-1)\) otherwise.
In particular both contributions are positive. For a
typical ordinary prime in a polynomial bank the second
sector is negligible on the same true weighted words,
by the divisor bound on the actual positive \(a+c\).
The source after removing \(t=0\) is therefore comparable
to the whole \(W_{\ne0}=\sum_{h\ne0}r_1(h)r_2(h)\).
No Legendre sign-splitting of the root stocks is used.
The formula also tensors over a fixed collection of
distinct ordinary primes on the same words: CRT gives
the product of these local positive factors when \(t\)
is primitive at all coordinates.

The product reading is essential. For the chirp \(j h^2\)
alone, completing that chirp leaves its whole basic
Gaussian mean at \(t=0\). Here \(A=4ac\) makes that
frequency only a primitive Ramanujan factor. This does
not show that the surviving \(t\)'s have mean-zero
covariance: the exact square identity still supplies
a distributed nonzero-frequency mean.

## 2. Exact crossed Gram on two physical readings

For two words with readings \((h,A),(H,B)\), put
\(\Delta=h-H\). For units \(A,B\), exactly
\[
 \begin{split}
 \sum_{t\bmod p}{\cal K}_{h,A}(t)\overline{{\cal K}_{H,B}(t)}
 &=\frac p{(p-1)^2}{\bf1}_{\Delta=0\bmod p}c_p(A-B)\\
 &\quad+\frac{\chi(-1)p}{(p-1)^2}
 \sum_{\lambda\ne0,1}\chi\!\left(
          \lambda[B\lambda^2-(A+B+\Delta^2)\lambda+A]\right).
 \end{split}                                                    \tag{1}
\]
Indeed equal primitive numerators yield the first term.
For the others put their ratio \(k/j=\lambda\). The
\(t\)-Gaussian has coefficient
\((1-\lambda)/(4\lambda j)\) and produces the linear
\(j\)-phase \(-\Delta^2\lambda j/(1-\lambda)\). Complete
the remaining quadratic \(j\)-character against the
combined linear phase. Removing \(t=0\) changes (1) by
only \(1/(p-1)^2\).

The cubic in (1) has a simple zero at \(\lambda=0\) for
unit \(A\); it is never a square even when its quadratic
factor has a double root. Weil therefore gives
\(O(p^{-1/2})\) for the normalized offdiagonal Gram
except at the joint literal congruence \((h,A)=(H,B)\bmod p\).
Over the integers a positive pair \(a,c\) is determined by
its \(a-c\) and \(ac\) (the other solution is the swapped
negative pair). Over a prime bank different physical
pairs match both literal readings at only subpower many
primes. Thus the true duplicate contribution is the
actual pair weight squared after grouping by the same
physical \(a,c\), not the full word count squared.
Nevertheless a generic absolute \(O(p^{-1/2})\)
offdiagonal upper is larger than the \(W_{\ne0}^2/p\)
benchmark imposed by the positive source and Cauchy in
the \(t\) variable. The signed cubic-character average in
(1), not just its zero locus, is needed at this scale.

## 3. A conditional collision receiver and its exact limit

For one fixed literal \(h\), group physical same-gap
words by \(A\bmod p\) with positive weights \(U_h(A)\).
The \(j\mapsto j^{-1}\) permutation and the at-most-two
preimages of \(t^2\) give the separate exact operator bound
\[
  \sum_t\left|\sum_A U_h(A){\cal K}_{h,A}(t)\right|^2
                            \le \frac{2p^2}{(p-1)^2}\sum_A U_h(A)^2 .
\]
Averaging the genuine \(A\bmod p\) collision over ordinary
prime banks pays all but the physical duplicates at scale
\(p^{-1+o(1)}\) by the divisor bound. For a fixed \(h\),
the only literal equality of products is the same actual
first pair; indeed \(ac-a'c'=(a-a')(a+a'-h)\), and the
second factor never vanishes for two positive pairs at
this same shift. This reaches the scale of the lower
bound but cannot improve it: already the square constraint
\(A+h^2\) forces support in a translated quadratic residue
slice. In particular a rowwise collision upper is not an
estimate for the weighted sum over all different \(h\)'s.
With a joint residue table \(U(h,A)\), a two-variable
Parseval/Cauchy estimate instead costs
\(\frac{p^2}{p-1}\sum_{h,A}U(h,A)^2\); identifying
\((h,A)\) as a two-to-one pair-residue address does not
provide the needed strong genuine collision bound.
Hence this is a new source and precise nonsquare Gram,
not a proof by replacing an old diagonal with a uniform
finite-field pair.


### Literal Fourier form and a related positive kernel

In fact \({\cal K}_{h,A}\) is exactly the counting additive
Fourier transform of
\((p-1)^{-1}\chi((x-h)^2+A)\) (the choice of sign in the
transform fixes the sign of \(x\)). Thus the lower
\(W_{\ne0}^2/p\) Gram scale is the literal unit-valued
\(x=0\) atom, not an avoidable weakness of Weil.
On a fixed true \(h\) stock there is also the second
atom \(x=2h\) whenever \(h\ne0\bmod p\), from the same
exact square. A related **factorable** row is
\[
                  \chi((1-x/a)(1-x/c)).
\]
On the full paired stock its weighted sum is a genuinely
nonnegative mixed fourth moment with lane coefficients
\(\chi(1-x/a)\), because the factors separate into the
two original lane roots. Its complete \(x\bmod p\)
sum is exactly
\[
          p\sum_{p\mid h}r_1(h)r_2(h)
              -\int |F_{1,\chi}(\theta)|^2|F_2(\theta)|^2\,d\theta .
\]
For \(a\not\equiv c\) this is the elementary complete
quadratic character sum \(-\chi(ac)\); for \(a=c\bmod p\)
it is \(p-1\). The first term is still the same ordinary
gap alias and its sign is identically one on that alias.
Removing that sector removes the positivity guarantee.
With opposite signs of \(x\) on the two factors there is
instead an exact moving second atom at \(x=-h\) (the
two original roots are swapped), but the crossed lane
integral is no longer itself a nonnegative norm.
Neither rewriting gives an automatic second
independent signed lower.


For the factorable row with a **shared physical owner** \(a\)
there is another exact elementary Gram. With arbitrary
real weights \(w_c\) on genuine unit mates \(c\), one has
\[
 \begin{split}
 \sum_x \left|\sum_c w_c\chi((1-x/a)(1-x/c))\right|^2
 &=p\sum_{r\bmod p}\left|\sum_{c\equiv r}w_c\right|^2
       -\left|\sum_c w_c\chi(c)\right|^2\\
 &\quad-\left|\sum_c w_c\chi(1-a/c)\right|^2.
 \end{split}
\]
With the owner shared, the common factor squares and
only excludes \(x=a\). The full quadratic inner Gram
is \(p{\bf1}_{c=C\bmod p}-\chi(cC)\), followed by removal
of that one point. This removes the cubic trace but also
changes the original source from the square of the entire
weight to the sum of squared weights of individual
owners. For injective residue projections the first
term is the physical diagonal \(p\sum_c w_c^2\), not
a near-random bound on the all-owner covariance.
