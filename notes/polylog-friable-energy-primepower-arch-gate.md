# Actual large-gap residue gates and a prime-power Gauss tensor

2026-12-16 UTC. Two exact ways to drop the short real Fourier
window. They preserve every literal original equality and give
sub-target bounds on offeq noise. The unconditioned signed upper
on true roots and the selected global theorem stay open.

## 1. Independently average an actual ordinary gate

Keep the true old difference \(g=c-b\ne0\) with
\(n\mid g\) for the actual future tag \(n\), and
let the genuine one-new-prime root be \(x=pd\).
Write \(h=a+b-c-x\) and \(U=xabc\), with every physical
root in \([1,T]\). Allow arbitrary fixed weights on this
stock, independent of the ordinary probe below, with the
genuine tag weight \(w_n\le W=T^{\nu(1-\beta)+o(1)}\)
on \(n\asymp T^\nu\) and \(\nu>c_0>0\).
The unchanged [true gap-pair inverse](polylog-friable-energy-smooth-gap-pairs.md)
bounds \((n,b,c)\) by \(T^{2/3-\eta_c}\);
the two other roots have size at most \(T^{1/3+o(1)}\)
each, so the expanded actual Cartesian stock is
at most \(T^{4/3-\eta_c+o(1)}\).

Independently average over ordinary primes \(P\asymp
T^\lambda\), \(P\equiv2\bmod 3\), with a fixed exponent
\(\lambda>0\). These are **auxiliary** primes, not new
root factors or replacement native labels. They are units
against every literal \(y\)-smooth root. Impose the
genuine gate \(P^r\mid h\), for fixed \(r\ge1\);
this changes no original \(h=0\) word. Choose a
fixed integer \(m>r+1\) so large that
\(P^{m-1}\gg T^9\). For each \(P\) take an independent
complete unit numerator \(t_P\bmod P^m\) and on the
gate use the phase
\[
                    e_{P^m}(t_P h\,\bar U).
\]
There is no short real \(h\)-window, additive continuum,
or unmasked substitute for the old gap gate.

For distinct signed rational readings \(h/U,h'/U'\),
the nonzero cross determinant has absolute value
\(O(T^5)\). All denominators are units at \(P\).
Neither a single nonzero reading nor a distinct
difference can therefore be zero even modulo
\(P^{m-1}\). Ramanujan averaging over the \(t_P\)'s
makes the nonzero means vanish and keeps only equal
actual rational readings in every same-\(P\) second
moment. Different ordinary primes are independent in
this average. Using \(T^9\) is an inessential safe
margin, not a sharp depth requirement.

For a common nonzero reduced rational \(A/Q=h/U\),
every physical word is of the form \(U=Qe\), \(h=Ae\)
with \(e\) an actual positive smooth integer. If the
word is accepted by \(P^r\mid h\) then \(P^r\mid A\)
since every factor of \(e\) is in the root palette.
Consequently \(e\ll T/P^r\), and the number of
candidate smooth \(e\)'s is at most
\(T^{(1-r\lambda)/3+o(1)}\) when \(r\lambda\le1\).
Each true \(U\) has divisor-many ordered root
factorizations and the actual old nonzero gap gives
only divisor-many \(n\)'s. Each physical nonzero
\(h\) is divisible by only \(O_\lambda(1)\) such
ordinary \(P\)'s. With normalization \(1/\#\{P\}\)
and the weighted Cauchy in each real rational fiber,
the squared offeq RMS is at most
\[
   W^2\,T^{5/3-\eta_c-\lambda(2+r/3)+o(1)}.                 \tag{1}
\]
If \(r\lambda>1\) the nonzero stock is simply empty
for sufficiently large \(T\). At \(\beta=3/4\) and
\(\nu\) near one, (1) is sub-target for
\(\lambda>2/(r+6)\), or a slightly smaller
fixed threshold using the existing \(\eta_c\).
The original zero stays exactly, so (1) controls
noise and not the desired arithmetic count.

One may instead use independent small smooth
fixed-numerator probes on \(h/U\) as in the
[scalar receiver](polylog-friable-energy-windowed-moderate-retune.md#7-a-single-scalar-on-the-full-heterogeneous-stock),
and use \(P\) solely as the arithmetic gate.
There are \(O(T^{2\zeta})\) possible rational offsets
of bounded magnitude having denominator at most
\(T^\zeta\), because \(|h/U|\le4\) on positive roots.
Offeq equal-zone comparisons cost those many
choices times the same exact fiber degree; larger
true denominators are paid by repeated reciprocity
as before. Choosing the fixed \(\zeta\) small
retains the strict saving. This distinct variant
uses \(\Psi\) on actual auxiliary palettes,
not a claim that their total combined completion
modulus stays small.

## 2. Exact prime-power Gauss product with a true index gate

Let \(P\equiv2\bmod 3\), \(Q=P^m\), \(1\le r<m\),
and \(t\in U_Q\). Sum the local gate kernel over
all four unit arguments, with arbitrary
multiplicative twists \(\chi_i\bmod Q\).
Let \(\mu=\chi_x\chi_a\chi_b\chi_c\),
and let \(\eta\) be its unique cube root in
the character group. Then the complete twisted
value is exactly
\[
 \boxed{\quad{\bf1}_{\eta\ {\rm factors\ through}\ P^{m-r}}
      \eta(t)(\chi_x\chi_c)(-1)\prod_{i}G_Q(\chi_i\eta^{-1})\quad}   \tag{2}
\]
with \(G_Q(\xi)=\sum_{v\in U_Q}\xi(v)e_Q(v)\).
For \(m\ge2\) each individual Gauss factor vanishes
unless its shifted character is primitive. When
all four are primitive its magnitude is \(\sqrt Q\).
Formula (2) thus has the exact **low total
conductor / high four individual conductors**
selection on the physical gap gate.

For clarity, introduce the literal product variable
\(U\) and expand its constraint with a complete
multiplicative \(\xi\)-sum. Project \(P^r\mid h\)
by adding \(kP^{m-r}\), \(k\bmod P^r\), to the
coefficient \(t/U\); it is still primitive.
The individual additive sums are Gauss factors
with characters \(\chi_i\xi\). The only extra
multiplier from the field coefficient is
\(\overline{\mu\xi^4}(1+kP^{m-r}U/t)\).
As \(k\) varies uniformly this is the complete
character average on the actual unit subgroup
\(1+P^{m-r}\mathbb Z/Q\mathbb Z\), for every unit
\(U\); it does not require a first-order
Taylor expansion, even when \(r>m/2\).
It is 1 exactly when \(\mu\xi^4\) factors
through \(P^{m-r}\), otherwise 0. Completing \(U\)
now forces \(\mu\xi^3=1\), hence \(\xi=\eta^{-1}\),
and \(\mu\xi^4=\eta^{-1}\). The signs follow
from the negative slots \(x,c\).
There is no common additive-coefficient arch
resonance: \(t/U+kP^{m-r}\) is a unit for every
allowed \(U,k\).

This exact low-conductor constraint is not an
independence or cancellation theorem for the
real weighted rare-mode coefficients. At useful
RMS depths \(Q\) can be much larger than the
physical height, and the low total conductor
does not force typical weight distribution.
A signed contraction on the actual pair books
must still be proved.

## 3. An alternative real divisor gate

A different literal way to avoid the arch phase
is useful on charts where \(a\asymp T\).
Require the actual old \(a\mid h\). This
keeps every original \(h=0\) word. Put
\(L=x+c-b\) and \(h=j a\), so
\(a=L/(1-j)\). The old tag \(n\mid c-b\),
\(n\nmid x\), implies \(L\ne0\), and \(j=1\)
cannot occur. The integer \(j\) is bounded by
the fixed comparability margins. The scalar is
now \(j/(xbc)\). At one true nonzero equal
frequency a choice of \(j'\) from this bounded
menu fixes the genuine three-root product
exactly; then recover \(a'\) by the same actual
division and pay the true old tag divisor count.
Old positive Cartesian stock times \(x\) times
bounded \(j\) is \(T^{1-\eta_c+o(1)}\).
The scalar's real magnitude is \(O(T^{-c_0})\)
because the old nonzero tagged difference forces
at least one of \(b,c\ge T^{c_0}\). Thus
nonzero rational differences have polynomial
conductor, and the same fixed-numerator probe
argument gives \(WT^{1/2-\eta_c/2+o(1)}\) RMS
without a short real window at all.

The actual \(a\mid L\) congruence and \(n\mid c-b\)
expand on moduli coprime to the auxiliary
ordinary probe fields, so they do not create a
common local field arch drift. They remain two
giant physical residue conditions: at fixed
\(a,n,x,b\), the real \(c\) is CRT-unique for
\(an\gg T\). No independent dense
factorization on those *constrained* lines is
provided. The unshifted three-root completed
polynomial after freezing its fourth inverse
has shape \(xbc+xc-xb-bc\); its local
character bounds alone cannot replace a joint
bound on those literal residue lines.

## 4. Exact ledger and a paid small-model branch

[Development exact job 153168456431](https://github.com/Su-long-ai/math/actions/runs/49722283740/job/153168456431)
independently compared the complete word sum and (2)
on 36 cases at \(Q=25,8\), with \(r=1,2\) and both
zero and nonzero outputs. The comparisons take place
in finite fields admitting the required roots of unity,
not floating-point Fourier checks. It is only a finite
regression; the character calculation proves (2).

On the **separate** \(P^r\mid h\) arch-gate model with a
small total squarefree auxiliary completion modulus
\(M=T^\sigma\) and \(r=1\), the principal old
\(n\)-character contribution can already be discarded.
Write \(2/7<\lambda<1/3\) for the ordinary arch prime
size \(P\asymp T^\lambda\). At \(k=0\) in that genuine
arch gate, the original full zero frequency contributes
at most \(W\,\#\{n\} T^{4/3+o(1)}/(Pn)\), which has
exponent \(11/12-\lambda+o(1)\) near \(\nu=1,\beta=3/4\).
For the other arch modes, the same-scale two equal
actual factors of one root have genuine residue
second moments of physical order at a typical \(P\):
the additive bilinear completion gives
\(T^{1/6+\lambda/2+o(1)}\) for each individual
nonzero \(k\), uniformly in the multiplicative
twists on the separate true factors. Exact canonical
product windows have logarithmic Fourier costs;
enlarging the two factor stocks, where used, is
after positive Parseval. For four full root factors,
take this pointwise estimate in two slots and
use complete \(k\)-Parseval and the genuine
ordinary-prime averaged residue second moments
\(T^{2/3-\lambda+o(1)}\) in the other two.
This pays \(T^{1+o(1)}\) for their product average.
The ordinary four-root twisted Gauss estimate
contributes \(M^2\); the principal \(n\)
mode contributes \(1/\varphi(n)\). Hence the
total is
\(T^{1-\nu(\beta-1/3)+2\sigma+o(1)}\),
below the intended exponent with margins when
\(\nu\) is near 1 and \(\sigma<1/12\).
The physical nonprincipal \(n\)-character terms
are not paid by this computation. Also, the
small total \(M\) assumed in this branch cannot
be conflated with the much larger product of
smooth fixed-numerator probes sometimes used
to control the offeq variance.

## 5. What exact low-frequency averaging does not give

When \(m=2r\), writing a primitive high character
on \(1+P^r z\) gives a literal upper frequency
\(\omega_i\bmod P^r\). The stationary class in
its Gauss sum is exactly \(b_i\equiv-\omega_i\).
An additional low character in (2) factors
there as \(\eta^{-1}(b_i)\). Completing **all**
these low characters forces the four corresponding
actual root residues proportional to the signed
\(b_i\)'s with a common unit proportionality,
and \(\sum_i\omega_i=0\) reads the original
\(P^r\mid h\). This reproduces the physical
gate and is not a signed saving. At larger
no-wrap depths the RMS stays valid even on any
prescribed low-digit coset of the unit numerator,
with a fixed number \(k\) of prescribed digits
and \(P^{m-k}\gg T^9\): average the remaining
digits by true additive orthogonality.
Averaging those remaining digits **inside an
upper** would once again just impose \(h=0\).
One still needs a genuine signed upper on the
actual vectors in a compatible frequency bank.

## 6. True lower old conductors, on the deep merged receiver

In the chronological setup the physical roots all use
primes \(\le p\); actual squarefree \(n\) uses only future
primes \(>p\). Thus there is no hidden \(n\)-dependent
unit guard on the enlarged physical stock. Expand its
true old gate by characters on \(n\), then group by their
actual primitive conductor \(d\mid n\). Before any
absolute value, one may sum the primitive characters
at given \(d\):
\[
 \sum_{\chi\ {\rm primitive}\bmod d}\chi(c/b)
   =\sum_{e\mid d}\mu(d/e)\varphi(e)\,
                         {\bf1}_{e\mid(c-b)}.                   \tag{3}
\]
For each \(e\) the \(d\)-multiplicity is divisor-many
per \(n\); the original \(w_n/\varphi(n)\) and actual
count of future smooth \(n/e\)'s bound the final coefficient
by
\[
                  T^{-\nu(\beta-1/3)+o(1)}e^{2/3}.
\]
This derivation works *on* the original weighted
\(1_{P^r\mid h}e_{P^m}(t_P h/U)\) receiver of §1:
the phase does not depend on the old character.
It is not regularization of the actual shape.

For \(e\le T^\kappa\), the genuine \(h=0\) term is at
most
\(K T^{\beta-\nu(\beta-1/3)+2\kappa/3+o(1)}\) under
the envelope \(E(T)\le K T^\beta\): the old gap is
nonzero, so its actual \(e\)'s are divisor-many.
For \(h\ne0\), ordinary \(P\)-averaging costs
\(T^{-\lambda+o(1)}\) by the true divisibility of
that finite integer; use the actual old pair
inverse at polynomial \(e\), or the trivial
\(T^{2/3+o(1)}\) sum for subpolynomial \(e\) with
the genuinely smaller \(e\) weight. The resulting
offeq positive upper on a polynomial \(e\) bin is
\(T^{4/3-\eta_c-\lambda-\nu(\beta-1/3)+2\kappa/3+o(1)}\).
Thus a choice \(\lambda>4/3-\beta\) and
\(\kappa<\frac32\nu(\beta-1/3)\) with margins pays
the whole low \(e\) part without a small auxiliary
completion assumption. Near \(\nu=1,\beta=3/4\)
this cutoff approaches \(5/8\). No use is made
of the nonexistent \(b=c\) diagonal in this physical
stock.

This does not pay the high primitive terms.
On a true \(n\mid c-b,\ h=0\) word the single
largest primitive conductor \(d=n\) contributes the
exact fraction
\(\prod_{\ell\mid n}(\ell-2)/(\ell-1)\),
which is \(T^{-o(1)}\) and tends to 1 on the
usual large future palette. Low conductor terms
on such a word sum to at most \(T^{o(1)}T^\kappa/n\).
Consequently the high primitive correction is not
centered on the actual source by subtracting \(b=c\).
Moreover if one imposes \(d\) also on the mixed
gap with \(dP>4T\), it forces the real \(h=0\)
exactly; removing the residue diagonal would
remove the desired source.

An auxiliary check on the size of that remainder:
for actual \(e\asymp D\) and nonzero \(g=e j\),
the total possible real \(g\)'s is at most
\(T D^{-2/3+o(1)}\), with divisor-many duplicate
labels. Therefore the raw first moment of the
smooth old pair stock on these labels is bounded
under the extremal envelope by
\(K^{1/2} T^{\beta/2+1/2+o(1)}D^{-1/3}\).
At the near-full tag scale this is about
\(K^{1/2}T^{13/24}\) near \(\beta=3/4\), whereas
the target weighted one-new-prime comparison
would need an aggregate matched-gap upper
below \(T^{1/2}\) after removing the outer
\(T^{1/4+o(1)}\) weight. Even an unrealistic
unit-fiber assumption would leave a first-moment
gap. No theorem here bounds the required high
real mode.
