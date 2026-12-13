# From a true surface cutoff to three readings at an auxiliary prime

**Proved conditional transfer.** This note isolates which part of the
[original three-coordinate and three-reading proof](original-three-slot-marked-boundary-and-jacobian.md)
requires an excess above \(1/2\). That numerical condition occurs
only in its standalone physical surface bound. Replacing that bound
by a true per-score surface theorem replaces the threshold in the
marked partition, auxiliary inverse sieve and three-reading decoder.
In particular when the complete low-degree surface cutoff above
\(\delta=1/12\) is available at \(M\le n^{2+o(1)}\), these consequences
hold at that threshold. This note does not assert that a useful
low-degree cut or an early reading menu is supplied by arbitrary excess.

## 1. Exact input and conclusions

Use \(L=n^{o(1)}\) with adjustable losses, \(M\le n^{O(1)}\),
and an original fixed integral cubic \(f\). Let \(T\ge n^{5+\delta}\)
for a fixed \(\delta>0\). For one prescribed sign pattern and role
ordering, write \(H\) for the true signed four-root score and \(r_H\)
for its representation count. Fix one projection \(\pi\) onto three
actual coordinates. Assume the following uniform inequality for this
input, for some fixed \(c_s>0\):
\[
 \sum_H r_H\,\#\{P:\ H(P)=H,\ G_H(\pi(P))=0\}
                      \ \le\ L T n^{-c_s}                             \tag{S}
\]
for every independently chosen nonzero polynomial \(G_H\) of degree
at most \(n^{c_s}\). The sign, projection and degree convention
is exactly that of the surface theorem; a finite list can be used
simultaneously after taking its minimum \(c_s\).

Let \(p\asymp n^\beta\), with \(0<\beta<1+\delta\) fixed. Let
\(t(P)\) be the true first signed binary score and \(i=(H,t\bmod p)\)
the original cell of size \(m_i\). Define
\[
 \rho=\min(c_s/4,\,1,\,\delta,\,1+\delta-\beta),\qquad
 K=\lfloor n^{\rho/64}\rfloor,\quad
 D=\lfloor n^{\rho/512}\rfloor,\quad
 \tau=n^{-\rho/512}.
\]
For an auxiliary prime \(q\asymp Q=n^\gamma\), take
\(0<\gamma\le\rho/512\) fixed. On the **original** actual stock:

* If \(b_i\) counts the owners of cell \(i\) on any preassigned
  nonzero three-slot polynomial of degree at most \(D\), allowed to
  depend on \(p,H,t\bmod p\), then
  \[
                        \sum_{p,i}m_i b_i\le LT\tau.                 \tag{1}
  \]
  There is no coefficient-height restriction on these polynomials.
* For \(0<\eta<1\), discard owners of any projected residue class
  of a cell that has more than \(m_i q^{-3+\eta}\) owners. Its
  incoming cost satisfies
  \[
         \mathbb E_q \sum_{p,i}m_i b_i(q)
                      \le LT\big(\tau+Q^{-\eta/3}\big).             \tag{2}
  \]
* In the positive orientation, choose any three of the four
  genuine within-block interchange orientations on the same
  actual secant, now their readings taken modulo \(q\). For
  \(0<\eta\le3/4\), on typical old \(p\) and typical auxiliary
  \(q\) after it, the number of original exact matched pairs
  accepting an arbitrary source-adaptive list of \(J\) triples
  is at most
  \[
                   L\,\frac{T}{p}
                         \big(Q^{-\eta/3}+Jq^{-3+\eta}\big).         \tag{3}
  \]
  One may charge all undefined readings as accepted. The list
  can depend on both primes and the actual source, but not see
  the target. No second congruence mark is inserted at \(q\);
  field reconstruction uses weighted actual lifts, not injectivity
  of reduction of the raw alphabet.

The old prime and score labels are not changed. Arbitrary signed
weights of absolute value at most one, including the original real
lag, do not increase (3). Nothing in (1)–(3) produces a list or
a nonzero signed frequency.

## 2. The only numerical replacement

Reuse the proof of §§3–6 in the linked original note, with the
following explicit budget. The original divisor identity gives
\[
       \sum_{p,i}m_i^2\le L(T+n^{4+\beta})\le LT
\]
and removes initial, diagonal and fixed-root exceptional stock
at cost \(\le L(T^{7/8}+n^2\sqrt T+n^{4+\beta})\).
These are power-small with the given \(\rho\). Discard cells
with \(b_i<\tau m_i\) by the square census, and cells with
\(m_i<n^{\rho/4}\) by the first-moment census over the old primes.
They cost at most \(L T\tau+O(n^{4+\beta+\rho/4})\).

On a size dyad \(m\), fix a true score \(H\), colour the projected
points so that no integer binary mark is repeated in each
colour, and retain \(\ge \tau m/L\) hits of one colour per
heavy label \((p,t\bmod p)\). A pair of points of this colour
has distinct integer marks, so belongs to at most \(L\) labels,
by divisors of their true mark difference. A degree-\(K\)
partition has at most \(O(r_H/K^3)\) points in each open cell.
Let \(v_H\) be the largest number of points on a degree-\(K\)
boundary among all such colours. Its maximum can be realized on
one true subset even though the coefficients range arbitrarily.
Independently choose that maximizing polynomial on each \(H\).
As \(K\le n^{c_s}\), input (S) gives
\(\sum_H v_H^2\le\sum_H r_H v_H\le LTn^{-c_s}\).

For the labels with half their marks on the boundary, pair
codegree bounds their squared size by \(L\tau^{-2}v_H^2\).
For the other labels, a degree-\(D\) zero set meets \(O(DK^2)\)
open cells by refined sign-component counting, and Cauchy inside
a component gives incidence bound by its number of labels plus
the product of its point count and the square root of its
number of labels. The linear term in that estimate is absorbed
by \(\tau m/L\gg DK^2\). Squaring and summing over labels gives
\(L\tau^{-2}r_H^2 D/K\) for this part. After dyads and colours the
two contributions are bounded by
\[
        LT\left(n^{-c_s+2\rho/512}+n^{-5\rho/512}\right),
\]
which proves (1) with the discarded pieces. This input is
the sole replacement for the original standalone geometry
at \(\delta>1/2\).

For (2), a sample list of \(\lceil8Q^{3-\eta}\rceil\) actual
owners from one cell covers a fixed proportion of the averaged
heavy mass. One list can be fixed before \(q\) is tested.
Bounded integer evaluation minors (or the original pigeonhole
version) give a nonzero polynomial of degree
\(O(Q^{1-\eta/3})\le D\) vanishing on the samples, logarithmic
height \(O(Q^{1-\eta/3}\log(3M))\). A covered point outside its
true physical zero set can only occur at prime divisors of its
nonzero evaluation; the resulting fraction in the dyad is
\(LQ^{-\eta/3}\). Use (1) on the physical zero set and the
square census on the divisor contribution. The cap and its
deletion are on the original cell, not on an independent sample
or a new completed surface.

For (3) the unchanged three-gradient witness from §5 of the
linked proof has a bounded level polynomial \(B_0(H)\).
Its exact zeros cost \(\le L(n^4+n^{4+\beta})\); nonzero bad
values cost \(LT/Q\) averaged over \(q\) by divisors. On a good
level the bad source locus projects to \(O(q^2)\) residue triples,
as does the bad target locus for each good source. The contribution
is at most \(O(q^{-1+\eta})m_i^2\) per cell after (2), absorbed by
\(Q^{-\eta/3}\) when \(\eta\le3/4\). Each specified reading
triple gives at most 24 isolated field targets by the same
Jacobian and Bézout; the cap on three raw residues from (2)
then gives the claimed actual lift allowance. Markov on the
two bank averages absorbs typical exceptional old primes
and typical auxiliary primes at subpower cost, since
\(\tau\le Q^{-\eta/3}\). The ordinary original single-mark
Jensen lower \(W\gg T/p\) can be kept on the compatible
typical old primes, but is not used as an upper-bound hypothesis.

In particular the conditional statement applies to any already
verified surface threshold for the same height and sign regime,
with no assumption on whether the per-level maximizing surfaces
or the auxiliary field charts have a common form. It makes no
claim about the existence of a surface cut capturing the original
moment, or about resolving the scalar upper bound.
