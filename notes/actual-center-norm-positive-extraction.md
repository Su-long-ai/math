# A positive sieve for the *actual* quadratic center norm

This is an unconditional extraction from a putative large eighth
moment, not an upper for the extracted genuine marked tuples.
It is independent of assuming that the signed comparison
\(d-rH\) itself is a quadratic norm.

Use the same fixed depressed \(f(x)=x^3+kx\) and positive actual
tail as in [the normalized profile](normalized-resultant-profile-and-signed-mean.md).
Write \(F(\alpha)=\sum_{x\in A}e(\alpha f(x))\),
\(n=|A|\), \(T=\int |F|^8\).
For an actual ordered chord \(e=(x,y)\) let
\[
  V(e)=f(x)-f(y),\qquad L(e)=(x-y)(x+y)^2.
\]
Both labels reverse sign upon reversing the chord.
Use the **same** re-pairing of the first block as before:
\(u=x_1-x_2,\ v=y_2-y_1\) and \(S_u=x_1+x_2,\ S_v=y_2+y_1\).
The normalized resultant is \(r=-uv\). The actual norm tag is
\[
 N=uS_u^2+vS_v^2,\qquad
 4d=(u+v)((u+v)^2+3r+4k)+3N. \tag{1}
\]
No independently supplied or fictitious center is used.

## 1. Genuine large split-prime divisors

For a prime \(p\) write
\(G_a(\alpha)=\sum_{e:L(e)\equiv a\bmod p}e(\alpha V(e))\).
Because chord reversal negates both labels, the exact count of
eighth tuples having \(p\mid N\) is
\[
 J_p=\int |F|^4\sum_{a\bmod p}|G_a|^2
                \ \ge\ \frac1p \int |F|^4
                              \left|\sum_a G_a\right|^2
                \ =\ T/p .
 \tag{2}
\]
On the left the two re-paired chords are in the first four-root
block with the original exact common subtotal \(d\).
The inequality is pointwise Cauchy; no equidistribution of the
underlying roots, or independence at fixed \(d\), is assumed.
The same reasoning applies to any residue modulus, to a finite
product of antisymmetric labels with the product of their bank
sizes in the denominator, and to arbitrary cells of a single chord
compared with the reverse of the other chord.

Take \(n\ge M^\mu\) for fixed \(\mu>0\) and suppose
\(T\ge n^{5+\delta}\). Take primes \(p\sim P_0=n^{1+\kappa}\)
with \(0<\kappa<\delta\). One can restrict to any fixed positive-density
progression of good primes. For all but a vanishing proportion
of these primes, at least \(cT/P_0\) true tuples from (2) also
have distinct roots, meet the standard target-scale public
exclusions, and satisfy
\[
             N\ne0,\quad p\mid N,\quad p\nmid uv S_uS_v .
 \tag{3}
\]
Here the true zero-tag branch is \(O(M^\eta n^4)\) by the prior
resonance cut (both zero gaps are already \(d=0\)).
It can be removed for every \(p\) since \(P_0n^4=o(T)\) with
a sufficiently small internal exponent \(\eta\).
Repeats and the other discarded public configurations with
\(N\ne0\) have total \(O(M^\eta n^5)\), and each one has only
boundedly many prime labels in this range. Their average cost
per prime is \(o(T/P_0)\).

For the units, let \(W_p\) be the number of nonzero actual
chords having \(p\mid L(e)\). The nonzero heights are polynomial,
so \(\sum_{p\sim P_0}W_p\ll_\mu n^2\). For a prime not dividing
\(2\), any nonunit in (3) forces **both** actual \(L\) labels to
be zero modulo \(p\). After removing zero ordinary gaps, such
tuples cost \(O(M^\eta W_p^2 n^2)\), by the absolute
fixed-subtotal cap for the other block. For almost every prime,
\(W_p\ll_\eta M^\eta n^2/P_0\), by Markov and the prime count;
the resulting bound is \(o(T/P_0)\), since
\(n^6/(P_0T)\ll n^{-\kappa-\delta}\).
True gaps and positive sums were not replaced by ambient residues.

On (3), the norm equation forces a **genuine split-prime test**
in the actual square class of the normalized resultant:
\[
          r=-uv \equiv (uS_u/S_v)^2\not\equiv0\pmod p .
 \tag{4}
\]
Also \((u+v)((u+v)^2+3r+4k)\equiv4d\bmod p\).
Summing \(p\) yields \(\gg T/\log n\) labelled true
configurations. Every survivor has only boundedly many prime
labels, so this is also an unlabelled lower up to a constant.
In particular a generic Legendre mask at one freely chosen prime
is not the statement: this prime actually divides the quadratic
norm with its true squared centers.

## 2. Smaller primes on actual extremal inputs

At a fixed ambient height assume the subset comparison
\[
 T(f,B)\le (|B|/n)^5 T(f,A)\qquad(B\subseteq A). \tag{5}
\]
It holds when \(A\) maximizes the fifth-power ratio over
subsets of a given input, also for the affine-family
record construction at the same height when applicable.
Passing to a maximizing subset can **change density**.
Section 1 does not require (5).

Let \(A_c\) be the actual root cells modulo \(p\), with
\(K=\max_c|A_c|\). The zero \(L\) bin is contained in the union
of the genuine rectangles \(x\equiv y\) or \(x\equiv-y\bmod p\).
Its fourth norm is bounded by \(2\sum_c\|F_{A_c}\|_8^2\):
each rectangle gives the product of two actual root sums,
and Hölder then Cauchy handle the reflected cells. If
subtracting any overlaps or dropping slots, apply the
bound first to the nonnegative-coefficient enlargement
(the even moment can only increase). By (5),
\[
 \left(\int |F|^4|G_0|^2\right)^{1/2}
      \le \|F\|_8^2\|G_0\|_4
      \ll T^{1/2}(K/n)^{1/4} .
\]
Thus when \(K=o(n)\) one may remove the zero bin **before**
Cauchy in (2), and still get \(\gg T/p\) on unit bins.
At every polynomial prime scale \(p\sim n^\beta\), \(\beta>0\),
almost all primes have \(K=o(n)\): the off-diagonal sum of
\(\sum_c |A_c|^2\) over primes is \(O_{\mu,\beta}(n^2)\)
by actual nonzero differences. Removing other exceptions
then proceeds as in §1 whenever \(n^\beta n^4=o(T)\).
This variant asserts no critical-density condition after a
subset maximization. Without (5), the simpler mixed bound
\(\int|F|^4|G_0|^2\ll M^\eta(n^4+\sqrt{T}\,W_p^{3/2})\)
from the true nonzero chord score divisor bound suffices for
removing \(G_0\) before Cauchy at
\(\beta>(1-\delta)/3\). The diagonal \(n\) term itself
can instead be bounded by \(O(M^\eta n^4)\) in the mixed moment.

## 3. Combining the actual norm mark with a different signed tag

At critical density \(M\asymp n^2\) one may first choose
\(q\sim n^\beta\) with \(\beta>0,\ \kappa+\beta<\delta\)
and retain \(q\mid N\) in the first block. The unit version
is available for good \(q\) when the hypotheses of §2
or its unconditional threshold are retained. Without a unit
claim at \(q\), this combination needs neither hypothesis.
After nonresonance, zero-gap and \(d=0\) removal, the true
paired mass \(J\) satisfies \(J\gg T/q\) on typical \(q\),
by (2) and the bounded exact nonzero labels of exclusions.
Only the first block is \(q\)-restricted, so its total
at each fixed \(d\) is no larger than the outer total.

For typical \(q\), the first block exact \((d,r)\) square
budget is \(O(M^\eta n^4/q)\). Indeed the \(L\) labels
of actual chords have fixed nonzero multiplicity bounded
by divisors, since the length divides \(L(e)\) and the
positive center is then fixed. Two equal nonzero \(L\)'s
have total \(O(M^\eta n^2)\) across the whole input.
Unequal exact \(L\)'s can collide modulo \(q\) for only
boundedly many of the \(q\)'s. The resulting typical
actual block count is \(O(M^\eta(n^2+n^4/q))\);
the fixed \((d,r)\) lifting bound gives the same square
budget. Our exponent condition implies \(q\ll n\).
The outer ordinary-gap square budget is \(O(M^\eta n^4)\).

Apply the [direct normalized signed extraction](normalized-resultant-profile-and-signed-mean.md)
at independent primes \(p\sim P_0=n^{1+\kappa}\), \(p\mid d-rH\),
where \(H\) is an actual gap of the other block. The inner and
outer centered variance budgets are respectively
\(O(M^\eta(P_0 n^4/q+J))\) and \(O(M^\eta P_0 n^4)\).
The inner unequal residue-label sum is bounded by \(J\)
because the first total is dominated by the second.
A true tag \(\Theta=d-rH=0\), even on the \(q\)-marked
subset, costs \(O(M^\eta n^4)\) per \(p\) test; its total
\(O(M^\eta P_0n^4)=o(J/\log n)\) under the displayed
margin. Other excluded nonzero labels are removed by
averaging \(q\) and the bounded multiplicity of \(p\);
the exact zero-\(N\) branch was already removed. Thus
the same genuine tuples admit independent
\[
       q\mid N\ne0,\qquad p\mid d-rH\ne0
\]
with \(\gg T/(q\log n)\) labelled configurations for
each good \(q\). Summing \(q\) loses only a second logarithm.
When the \(q\) unit assertion is justified, it also gives
the local condition (4) at that independent \(q\).

These are distinct tags. In particular one must not
identify the synthetic signed comparison \(d-rH\) with the
quadratic center norm \(N\), infer both same-prime equalities,
or replace the actual norm-divisibility by membership of
one global square class. The missing upper is for the
actual marked norm distribution, including its relation to
the other preserved marks.
