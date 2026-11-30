# Four exclusive contacts: dual singularity and exact inert cancellation

This is a local complete-sum calculation for the genuine pure-cube
[four-exclusive crossed contacts](paired-both-open-four-exclusive-primes.md).
It does not turn the complete sums into an estimate with the
actual sparse \(A\)-weights. It identifies two opposing features
of a delta-method implementation: the relevant uncompleted
frequencies are extremely deep in the dual discriminant at the
marked primes, but at an inert mark their very sparse support
gives stronger elementary cancellation than a generic smooth
hyperplane theorem would supply.

Re-pair the eight slots by the four designated crossed chords
and absorb a possible reversal into \(\varepsilon_j\in\{1,-1\}\):
\[
 F(x,y)=\sum_{j=1}^4\varepsilon_j(x_j^3-y_j^3).
\]
The exact global equation is \(F=0\). Suppose the four
large primes \(q_j\) are distinct, and \(L=p\prod q_j\)
also includes the small common-own prime \(p\). Detect the
four crossed contacts by characters on \(x_j-y_j\bmod q_j\),
and the four own contacts by characters modulo \(p\).
After converting to modulus \(L\), an integer frequency
vector \(c\in\mathbb Z^8\) has this property:
\[
 c\bmod q_j\text{ is supported on }(x_j,y_j)
       \text{ with coefficients }(b,-b).
 \tag{1}
\]
This follows by CRT since every other character numerator
has an \(L/q_k\) or \(L/p\) multiplier divisible by \(q_j\).
Likewise \(c\bmod p\) is a linear combination of the own
pair gap vectors. All statements about (1) precede the
extra frequencies from completing arbitrary sparse weights.

## 1. Exact discriminant valuations without additional completion

For a diagonal cubic \(F=\sum_{i=1}^8 a_i z_i^3\),
\(a_i=\pm1\), the projective dual equation, up to an
irrelevant nonzero fixed factor, is the integer polynomial
\[
 \mathfrak D(c)
   =\prod_{\sigma_2,\ldots,\sigma_8\in\{\pm1\}}
             (A_1+\sigma_2 A_2+\cdots+\sigma_8 A_8),
 \qquad A_i^2=a_i^{-1}c_i^3 .
 \tag{2}
\]
Changing a square-root choice does not change the product:
for \(A_1\) this negates all 128 factors after a sign
permutation. Each variable \(A_i\) thus has even powers
in the expanded product, making (2) integral of degree
192 in \(c\). Its zero locus follows directly from
\(c\) proportional to \((3a_i z_i^2)_i\) at a projective
point \(F(z)=0\), by choosing the square roots. Compare
[Wang, *When does density beat Hua?*, §1](https://wangyangvictor.github.io/supplements_to_thesis_papers/Drafts%20of%20supplementary%20papers/When_does_density_beat_Hua_%20%2813%29%20-%20public%202021-08-07%20rough%20draft.pdf)
for this diagonal discriminant and its role in the
good-modulus estimates; the valuation computation here
uses the exact marked contact form (1).

If the only characters are on the four crossed gaps,
\(c\) satisfies \(c_{y_j}=-c_{x_j}\) as an exact integer
rather than just mod a prime. Every nonzero such \(c\)
is already on the characteristic-zero dual variety:
choose \(x_j=y_j\) with appropriate squares to give the
gradient, or pair-cancel the square roots in (2).

With the own \(p\) characters also included, one cannot in
general assert \(\mathfrak D(c)=0\). However, for each
\(q_j>3\) with nonzero \(b\bmod q_j\), its two supported
square-root radicands in (2) agree modulo \(q_j\):
the cubic signs and frequency signs both reverse. Work
in an algebraic closure of the local field, with valuation
normalized by \(v(q_j)=1\), choose signs so those unit
roots agree modulo its maximal ideal, and note that their
difference has valuation at least one by difference of
squares. The other six square roots in (2) have valuation
at least \(3/2\). In at least half of the 128 factors the
two units cancel modulo the maximal ideal, so those
64 factors all have valuation at least one. Therefore
\[
                    q_j^{64}\mid\mathfrak D(c).
 \tag{3}
\]
If \(b=0\bmod q_j\), then all entries are divisible,
and homogeneity instead gives \(q_j^{192}\).
At the small own prime \(p>3\), apply the same argument to
each active own pair. If there are \(r\) active pairs,
canceling each imposes \(r\) independent relations on
the signs modulo simultaneous sign; at least
\(2^{7-r}\) factors have valuation at least one.
In particular the marked primes cannot be assumed
good for the smooth hyperplane large sieve. This
assertion by itself is not an upper on the local sums.

## 2. At an inert mark, sparse frequencies give exact complete cancellations

Let \(q\equiv2\bmod3\), \(q>3\). For a single coordinate,
and \(a\ne0\bmod q\), completely summing \(e_q(a z^3)\)
over the field is zero by cubing bijective; summing only
over units is \(-1\). It follows that for every nonzero
\(c\) of the form (1), the complete nonzero-frequency
Fourier coefficient of \(1_{F=0}\) over **all** residues
is zero: orthogonality in \(F\) gives a sum over \(a\);
every \(a\ne0\) has a zero-frequency cubic factor, and
the \(a=0\) product vanishes at a nonzero frequency.
In fact this proof works for any nonzero \(c\) with
at least one zero entry in the inert field.

On the true unit version, let
\(S(a,b)=\sum_{z\in\mathbf F_q^\times}e_q(a z^3+bz)\).
In (1) with \(b\ne0\), the pair contributes
\(|S(\varepsilon_j a,b)|^2\), and the six remaining
unit factors are \((-1)^6=1\) for \(a\ne0\).
Exact score orthogonality and cubing injective give
\(\sum_a|S(a,b)|^2=q(q-1)\), while \(S(0,b)=-1\).
Thus the unit Fourier coefficient at this nonzero
frequency is exactly
\[
  q^{-1}\left((q-1)^6+q(q-1)-1\right),
\]
whereas the unit zero coefficient is
\(q^{-1}((q-1)^8+q-1)\). In particular the nonzero
additive-\(a\) contribution before the \(q^{-1}\) is
only \(O(q^2)\), despite the dual valuation (3).

At every \(q^\nu\), \(\nu\ge2\), the primitive-\(a\)
version of the complete unit sum is even simpler. For
a zero frequency mod \(q\), grouping a coordinate as
\(z=z_0+q^{\nu-1}t\) gives a nontrivial linear character
in \(t\bmod q\) since \(3a z_0^2+c_i\) is a unit.
Thus that one coordinate factor vanishes exactly, and
so does the complete product at every primitive \(a\).
This remains true if that frequency is not zero
modulo \(q^\nu\), only zero modulo \(q\).

For comparison, at a single marked inert prime \(q\)
an actual common nonzero score residue \(d\) yields
exactly \((q-1)(q-2)\) unit blocks with the one true
marked crossing. Choose the equal crossed root in
\(q-1\) ways; the other signed cube difference is
\(d\) and has exactly \(q-2\) unit pairs. The other
block's unrestricted complete unit score count
is \(q^{-1}((q-1)^4-1)\) at that same \(d\).
Thus the complete local main is uniform across
nonzero residues rather than an additional exact band
restriction. The actual outer score that is a unit
at all its unmarked pairs is a further deletion,
not assumed in that unrestricted count.

## 3. Exact remaining transfer

These precise complete identities cannot be applied to
the sharply supported weights \(1_A\) without a mechanism
to retain the zero frequency coordinate. Completing each
sparse root weight can put a nonzero independent horizontal
frequency into every slot. That changes both (1) and the
unit cancellation. Likewise the smooth weights
\(\gamma(x/M)\) of [Wang's restricted-moment draft](https://wangyangvictor.github.io/supplements_to_thesis_papers/Drafts%20of%20supplementary%20papers/Restricted_moments_of_cubic_Weyl_sums%20%286%29%20-%20public%202021-08-07%20rough%20draft.pdf)
are not arbitrary subsets of \([1,M]\), even where
its method is unconditional. A productive extension would
control the fully completed configurations in which a new
nonzero local frequency occurs in every slot, or find a
coupled prime average where enough coordinates remain
untwisted. Neither the size of (3) nor the vanishing for
uncompleted frequencies supplies the open target by itself.

[The finite regression](../experiments/exclusive_contact_dual_inert_checks.py) checks exact multiplicity polynomials and integer congruences, not a numerical cancellation proxy.
