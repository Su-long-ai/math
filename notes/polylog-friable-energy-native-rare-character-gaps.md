# Native rare-character counts past no-wrap and the signed gap receiver

2026-12-15 UTC. **Unconditional exceptional-character saving
and exact projections; the original fourth-energy bound is open.**

Let \(L=\log T\), keep \(y\asymp L^{3/2}\) at the original
cutoff, and let \(\mathcal B\) be a fixed positive-density
subpalette of actual top primes in one bounded-ratio
band, with \(B=|\mathcal B|=L^{3/2+o(1)}\).
For any genuine polynomial-size modulus \(q\) define
\[
                S_\chi=B^{-1}\sum_{p\in\mathcal B}\chi(p).
\]
Primes dividing \(q\) contribute zero; one can instead
remove them from the palette, changing \(B\) only
subpower-negligibly. No ordinary-prime modulus
substitution is used.

## 1. A uniform native moment beyond the short no-wrap length

Choose \(k\) with \(Z=y^k=q^{1+\rho+o(1)}\)
for sufficiently small fixed \(\rho>0\).
The actual \(k\)-fold prime-product coefficients satisfy
\(v(n)\le k!/B^k=Z^{-1/3+o(1)}\), are nonnegative
of total mass at most one, and are supported on true
smooth integers through \(Z\). The normalization is
at the polynomial height \(Z\), not a formal model
of independent modular residues.
Complete character orthogonality gives exactly the
positive congruent-product moment on unit products.
The true zero gap costs \(Z^{-1/3+o(1)}\); every nonzero
gap is a literal multiple of \(q\).
Using the previously proved
[uniform nonzero smooth-gap estimate](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts),
\[
 \varphi(q)^{-1}\sum_{\chi\bmod q}|S_\chi|^{2k}
 \ll Z^{-1/3+o(1)}+
          (Z/q)Z^{1/3-\epsilon_0+o(1)}Z^{-2/3+o(1)}
 \ll Z^{-1/3+o(1)}+q^{-1}Z^{2/3-\epsilon_0+o(1)}.
\]
A sufficiently small fixed \(\rho\) makes both terms
\(q^{-1/3-c+o(1)}\), with a fixed \(c>0\).
Consequently for a sufficiently small fixed \(a>0\)
\[
                \#\{\chi:|S_\chi|\ge L^{-a}\}
                          \ll q^{2/3-c'+o(1)}                 \tag{1}
\]
at **each individual** \(q\). The Markov factor is
\(L^{2ak}=q^{(4/3)(1+\rho)a+o(1)}\).
The strict surplus beyond no-wrap comes from actual
short smooth gaps, not a claim of modular independence.

There is a sharper bank-average version. For genuine
smooth moduli \(q\asymp Q\) in a bank of
\(Q^{1/3+o(1)}\) labels, in the nonzero exceptional
sum the real gaps \(\Delta=qj\) occupy at most
\(ZQ^{-2/3+o(1)}\) places with divisor-many repeated
labels. Cauchy with the **same** actual
\(E(\mathcal S(Z;y))\le Z^{1-\eta+o(1)}\) gives
\[
 \mathbb E_{q,\chi}|S_\chi|^{2k}
    \ll Z^{-1/3+o(1)}+Z^{1/3-\eta/2+o(1)}Q^{-2/3}.
\]
Choose \(\rho=3\eta/(4-3\eta)\); the saving beyond
\(Q^{-1/3}\) is \(c=\eta/(4-3\eta)\).
This is an exceptional-character inventory improvement
on the same scales as the
[factorized conductor second moment](polylog-friable-energy-factorized-conductor-second-moment.md),
not a near-diagonal second moment of the full stock.
The good-character threshold in (1) can be very small;
it does not say all but that many full root coefficients
are at square-root scale.

## 2. Two exact signed cubic uses

On primitive additive frequencies \(a\in U_q\), each
unit root x supplies the local function
\(e_p(c_pa_px_p)\) at \(p\mid q\) if \(q\) is squarefree.
Its average on \(U_p\) is \(-1/(p-1)\).
Projecting onto the multiplicative characters of
**exact conductor \(d\mid q\)** therefore replaces
the local function at \(p\mid d\) by
\(e_p(c_pa_px_p)+1/(p-1)\), and at \(p\nmid d\) by
\(-1/(p-1)\). Multiplying these literal factors
gives the pointwise bound \(Nd/\varphi(q)\) for that
conductor part of a positive unit root sum of mass \(N\).
This is better than taking absolute values of all its
Gauss coefficients. Summing up to \(d\le D\) costs
only the divisor multiplicity. Replacing these pieces
by zero in the primitive cubic incurs at most
\(T^{o(1)}(ND/Q)\sqrt{L_2 L_3}\) per modulus and per
choice of the discarded leg, with the exact
primitive additive second moments \(L_i\).
If those were near diagonal, the genuine outer cost
would be at most \(T^{o(1)}N^2 D/Q^{2/3}\).
At \(\nu\downarrow3/8\) this would pay all terms with
any one conductor below \(T^{1/3-\epsilon}\).
It is a conditional application, not the proof of
near-diagonality.

More generally, removing any set of \(K\) multiplicative
modes in one leg costs at most
\(T^{o(1)}\sqrt K(L_1L_2L_3)^{1/2}\) per \(q\)
by Bessel in the actual primitive additive frequency group.
Thus (1) is enough for those modes once the three actual
second moments are near diagonal and \(\nu\) is close
enough to \(3/8\). Their actual current bounds are weaker.

There is a different signed test requiring only one
root coefficient and the genuine gap coefficient.
Reorient the signed cubic as \(F_1 F_2\overline{F_3}\).
For a **full primitive multiplicative** character \(\chi\)
the Gauss expansion of one unit-root sum and the
complete weighted additive sum in the other two
legs give, up to a harmless unit sign and conjugation,
the term
\[
   \varphi(q)^{-1} C_\chi\, R_\chi,\qquad
   R_\chi=\sum_{\substack{h=x_2-x_3\\(h,q)=1}}
                                 r_{23}(h)\overline{\chi(h)}.
\]
Indeed the two Gauss factors have product of magnitude
\(q\) (with the fixed conjugate Gauss sign); the additive
completion on the other two legs reads the original
integer gap and vanishes at nonunit h. An imprimitive
multiplicative conductor has additional local
Ramanujan factors and is not covered by this identity.

For the rare full-conductor modes of size
\(K\le q^{2/3-c+o(1)}\), a hypothetical centered bound
\(\sum_{\chi\in K}|R_\chi|^2\ll qE\) on these **same**
gap coefficients would give outer cost
\[
             T^{1/3+\beta/2+\nu(1/6-c/2)+o(1)}
\]
when \(E=T^{\beta+o(1)}\), by Cauchy and the true \(q\)
bank. Even optimistically taking
\(\eta=1/4,\ c=1/13,\ \nu=3/8,\ \beta=3/4\),
this is \(3/4+1/156\), not the target.
At that optimistic point another \(q^{-4/117-\epsilon}\)
on either squared side of the same Cauchy would suffice.
Neither the centered gap bound itself nor the extra
power has been established here; one must not replace
the positive primitive fourth residue variance by
literal E without paying its nonzero aliases.

## 3. Primitive cycle and subgroup guardrails

A fixed true prime-pattern substock can obstruct an
arbitrary positive-stock averaged \(S_8\) assertion
even after the **primitive additive** CRT projection.
Fix a real smooth squarefree core \(d\sim Q^\gamma\)
from the native mark palette. Use a fixed positive-density
sign class of top **root** primes for a primitive quadratic
character of conductor \(d\), and products of an even
number of those actual primes in each of finitely many
disjoint factor palettes. Keep a bounded narrow logarithmic
interval in each block by pigeonhole if a true dyadic
product stock is wanted. These are genuine unit smooth
roots of mass \(T^{1/3+o(1)}\), with the original cutoff
kept by using a slightly lower top band.
They are fixed independently of q after the fixed core
is chosen.

For every actual \(q\) divisible by d, factor the lifted
character into the b and c CRT factors. Their full
primitive additive projections lose exactly the respective
norms \(\sqrt{d_b/b},\sqrt{d_c/c}\), by squarefree Gauss
orthogonality. Their product is still constant on this
actual root stock before projection. The exact projected
matrix operator norm is therefore at least
\(N\sqrt d/q\) up to subpower factors. The native bank
has \((Q/d)^{1/3+o(1)}\) such multiples with balanced
splits and the total bank has \(Q^{1/3+o(1)}\) labels.
It follows that its mean primitive \(S_8^8\) is at least
\(T^{o(1)}N^8 d^{11/3}/Q^8\), with a matching lower
subpower interpretation. This exceeds the proposed
\(N^4Q^{-3/2}\) scale near \(\nu=3/8\) when
\(\gamma>53/176\). It does not refute a density-one
receiver for the fixed full stock, a signed cubic
bound, or a high-energy-condition receiver; it
prevents the raw conditional \(S_8\) from being
claimed for every positive product inventory.

One can rule out an exact large-subgroup explanation
on a restricted exponent-full arithmetic bank.
By [Baker--Harman, Theorem 8.3](https://bibliotekanauki.pl/articles/1390777.pdf)
there is a positive-density bank of top primes p
whose \(p-1\) has a prime factor \(\ell_p>y^\theta\)
with fixed \(2/3<\theta<.677\), taking a dyadic
lower band and decreasing theta if necessary.
When constructing q from this bank one can require
these factors distinct: the previously chosen
\(O(L/\log L)\) marks forbid
\(O((L/\log L)y^{1-\theta})=o(y/\log y)\)
further candidates. This preserves the
\(Q^{1/3+o(1)}\) bank size. Each chosen prime factor
\(\ell_p\) is then private in the other chosen
\(r-1\), since two primes \(>y^\theta\) cannot
both divide an \(r-1\) of size \(O(y)\).
In the full character group, holding all but one
local component fixed, the one-coordinate second
moment shows the large-\(|S_\chi|\) set has at most
\(L^{2a+o(1)}\) members per fiber; the literal
root-prime interval has \(O(1)\) representatives
per residue at any top modulus.
If a coset of a subgroup lies inside that large set,
the subgroup cannot contain the unique order
\(\ell_p\) part of any local group (take \(a\) small).
Its order is therefore at most
\(\prod_{p\mid q}(p-1)/\ell_p<q^{1/3+o(1)}\).
This excludes a large exact subgroup on the
selected bank. It proves neither avoidance of
approximate groups or cyclic progressions, nor
a supply of these selected primes on all
original fourth roots.
