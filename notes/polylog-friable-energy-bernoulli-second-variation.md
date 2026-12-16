# Exact private-to-repeated second variation in the true prime palette

2026-12-16 UTC. No bound for the joint repeated-gcd tail is
claimed. The statement below has an exact finite-height
variant; the clean homogeneous formula does not silently
use a height-independent gcd factor in a finite count.

## 1. True two-prime comparison

Fix a finite old palette \(I\) and two distinct new primes
\(p,q\notin I\). Give each physical root weight \(x^{-s}\)
with \(s=\beta/4>0\). Let \(C_{pq,I}\) be the true energy
contribution with \(p\) at valuation one on one fixed slot,
\(q\) at valuation one on another fixed slot, and all
unscaled factors in \(I\); the remaining two slots are old.
No two marked primes are present in any other slot.
When the marked slots are on the same original sign side,
group by the true sum of the two roots; if on opposite
sides, group by their true difference. Cauchy gives
\[
                  C_{pq,I}^2\le E_I\,B_{pq,I},
\]
where \(B\) is the physical four-root count
\(p(d-d')=\pm q(e-e')\), with **both** members of
one physical pair carrying \(p\) and both members
of the other carrying \(q\). The \(p,q\)-roots
use their actual physical weights, and their
unscaled roots are old. The inequality is valid
at every sharp height, with the same height
bound in all three quantities. This is not a
completion of a weighted residue box.

For the infinite homogeneous old palette the
common gcd of each physical word is genuinely
old: it cannot contain either \(p\) or \(q\),
which are in disjoint classes. Splitting the
actual common gcd out in each of \(C,E,B\)
therefore multiplies each primitive count by
the same finite \(\prod_{\ell\in I}(1-\ell^{-\beta})^{-1}\).
This gives exact primitive homogeneous Cauchy.
It is not a proof of primitive sharp-height
Cauchy without the radial integration below.

## 2. Exact finite-height radial envelope

Integrate sharp-height Cauchy over \(1\le H\le T\)
with measure \(\beta H^{-\beta-1}dH\), then apply
Cauchy to the same \(H\)-integral. Separate the
derived power weight from any auxiliary tagging
weights. A word of primitive maximum physical root
\(h_*\), including any \(p,q\) multipliers already
placed on its physical roots, acquires the exact
common old-gcd kernel
\[
 W_{T,I}(h_*)=\sum_{\substack{g\ {\rm old}\\gh_*\le T}}
                       ((g h_*)^{-\beta}-T^{-\beta}).
\]
Here the sharp \(C,E,B\) before radial integration
are **unweighted in physical root height** (one
may use fixed spectrally compatible auxiliary
weights). This is a separate finite-height version,
not double application of the homogeneous weight
\(x^{-\beta/4}\). For every missing prime \(p\),
\[
 W_{T,I+p}(h_*)=\sum_{j\ge0}p^{-j\beta}W_{T/p^j,I}(h_*).
\]
Thus \(W_{T,I}\le W_{T,I+p+q}\le
(1-p^{-\beta})^{-1}(1-q^{-\beta})^{-1}W_{T,I}\)
uniformly, including boundary heights where the old
weight vanishes. Replace the output \(B\) kernel
by the larger final one, and the input private
kernels by the common final kernel at a
\(1+O(P^{-\beta})\) cost for \(p,q\asymp P\).
This handles sharp/primitive bookkeeping without
forgetting that the original Cauchy was a full
height count. Taking \(T=2X\) recovers a constant
multiple of \(X^{-\beta}E(X)\) from the integrated
potential for the final palette.

## 3. Bernoulli comparison and its true endpoint

Independently activate each label of a fixed prime
bank of \(M\) primes with probability \(t\). Any
outside base palette is fixed. Write \(\Phi(t)\) for
the true positive primitive weighted potential, and
\(\mathcal P,\mathcal B\) for its respective moments
of (i) the product of the private valuation-one
mark counts in the two chosen input slots, and
(ii) the product of the two repeated-pair
valuation-one mark counts on the output.
For a physical word with \(k\) distinct bank
primes, its unmarked weight is proportional
to \(t^k\); forcing two actual tags outside the
independent activation gives the exact \(t^{k-2}\)
weight. Repeated-pair tags on opposite pairs are
private to their own pair in a primitive physical
word: a prime on both members of a pair and either
other root divides all four. This is valid for
the actual additive equality, not a claim about
arbitrary joint support.

Apply Cauchy over the Bernoulli palette and then
the \(p,q\) choices in the true comparison:
\[
        \mathcal P(t)
          \ll \frac{M}{t}\sqrt{\Phi(t)\,\mathcal B(t)}.          \tag{1}
\]
In the homogeneous version the factor from
finite radial kernels is absent. For a typical
private supply \(K^2\) per true weighted word,
(1) makes a repeated-pair moment of size
\(K^4t^2/M^2\) per word necessary. At
\(P\asymp(\log T)^{3/2}\), with
\(K\asymp\log T/\log P\) and \(t\) fixed
positive, this is \(P^{2/3+o(1)}\).
The ordinary centered estimate for the same
full-bank comparison still yields a repeat
upper of order \(P^{5/3-\beta+o(1)}\),
near \(P^{11/12}\) at \(\beta=3/4\).
The missing factor is genuinely relative to
the weighted energy and is not proved by a
pair-count or AP cap alone.

For a squarefree primitive bank model the optional
weight \(t^k z^r\), with \(r\) the number of repeated
labels, has the straightforward positive
realization with root weights \(z^{\omega}\)
and Bernoulli inclusion \(t/z\), valid for \(t\le z\).
Both input/output missing-tag comparisons carry
the same removal factor \((z/t)^2\); the analogue
of (1) has \(M t/z\) instead of \(M/t\) when
moments are on this full weighted convention.
Stopping at a fixed \(t<z<1\) loses only
\(\exp(O(\log T/\log P))=T^{o(1)}\) in the
sharp target, so the endpoint itself is not the
problem. A power \(t/z=P^{-\epsilon}\) can help the
one-step inequality but recovering all original
marks costs up to \(T^{4\epsilon}\); at the generic
repeat exponent it would require \(\epsilon>
(1-\beta)/2\), far too large. The spectrum of
actually repeated marks must still be estimated.
A local positive split gate with absent/private/
shared weights \(b,a,c\) also needs \(a^2\le bc\);
taking \(a=b=1\) and \(c<1\) is not a positive
Cauchy gate. The failure here is not a claim that
all correlated or signed changes of palette fail.

## 4. An independent polylogarithmic AP cap on real roots

On a fixed polynomial dyad \(n\asymp T\), suppose
each retained actual \(y\)-smooth root derives a
fixed positive part of its logarithmic size from
prime valuations bounded by a fixed \(K_0\).
In one literal progression \(n=a+k j\), let
\(g=(a,k)=T^{o(1)}\) (or \(g\le T^\epsilon\)
for a sufficiently small fixed \(\epsilon\)).
After dividing \(g\), each prime dividing a
residual root is coprime to the residual step.
It can hit at most \(1+J/p\) indices of a
\(J\)-index interval. The total real bounded
valuation logmass thus gives
\[
          \#\{\text{retained roots in the progression}\}
                   \ll \frac{y+J\log y}{\log T}.
\]
At \(J\asymp P\asymp y\) this is \(P^{1/3+o(1)}\),
with the loss in \(P\), not \(T\).
The bounded-valuation hypothesis can be made
cheap at this project's target scales: for a
root failing it with bounded part at height
\(T^\rho\), extract a true \(d^k\) from the
factors of valuation \(>K_0\), \(k=\lfloor
\sqrt{K_0}\rfloor\). The surviving real cofactor
has height at most \(T^{\rho+O(k/K_0)}\) and
\(d\le T^{1/k}\). Counting both as genuine smooth
stocks makes the bad-root cardinal exponent
arbitrarily small by choosing fixed \(\rho>0\)
small and then \(K_0\) large. A single bad
root then costs below the target via the direct
three-free-root count. At an extremizing height
the pair-gcd cutoff paying the other exceptional
progressions is supplied by the
[primitive envelope](polylog-friable-energy-primitive-envelope.md).

This AP count is useful on the actual ruler
\(a-kp\) as the new prime \(p\) varies in a top
band. It still permits all different \(p\)'s
to be supplied by different old pivots; without
a joint weighted comparison it does not bound
the relative second variation in (1).


## 5. Limits of replacing a high smooth gap by a second label

On a true original word write \(x=a+g,\ b=c+g\),
with \(x\) the sole new-\(p\) root and \(g>0\)
the actual tagged smooth gap. If there is also
a genuine expansion \(x-b=d g+r\) with \(d,r\)
smooth and **oppositely signed**, the four real
positive roots \(x,b,|dg|,|r|\) form a true
two-versus-two equality, moving the two terms
with their original signs. Same-sign \(dg,r\)
give a one-versus-three equation and are not
silently counted as additive energy. In the
extreme \(|d|,|r|<p\) case the actual future
squarefree prefix of \(g=n j\), \(|j|<p\),
is the true future part of \(|dg|\). Divisor-many
allocations of its short old factor recover \(g\)
and then \(a,c\). If a new primitive common gcd
is divided out, it divides \(d\) on an originally
primitive word and is short. There is no assumed
general supply of these short, appropriately
signed smooth remainders. In fact, at
\(g\ge T^{1-\epsilon}\) each fixed genuine mixed
pair \((x,a)\) puts allowable \(b\)'s in only
\(O(1+T/g)\) real intervals of length
\(O(p)\), and the unweighted sector pays
\(T^{2/3+\epsilon+o(1)}\) even using the ordinary
real AP cap. A large general unweighted source
cannot be forced into that sector on density
grounds. Its genuine heavily weighted version
still needs a separate comparison.

When the four original roots are pairwise
coprime up to \(T^{o(1)}\) and \(g\) has
height \(>T^{1/2+\epsilon}\), all five real
forms \(a,c,g,a+g,c+g\) share only subpower
pair gcds. A bounded-degree Laurent monomial
of same height with a subpower rational
coefficient cannot have an uncancelled
negative exponent on one of the five (its
large denominator cannot be canceled by the
other forms), and cannot use two positive
large factors. Thus the elementary same-height
multiplicative closure reduces to subpower
rescalings of the individual forms. A
four-term linear identity retaining both
independent \(a,c\) lanes needs both forms
from each lane; this cannot introduce \(g\)
as a new free root. This is a restricted
no-go, not a claim ruling out correlated
integer transformations or the true smooth
remainder construction above.
