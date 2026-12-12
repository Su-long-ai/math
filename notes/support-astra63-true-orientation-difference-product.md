# A true orientation-difference product is a fourth-scale exact reading

**A second literal native reading, not the main upper bound.** This is
different from fixing the full shift \(A_3\) in an eight-root word.
Here one records a product of three linear **raw** differences on
each original four-root layer, before looking at the other layer.

For \(X=(x_0,x_1,x_2,x_3)\) put
\[
 v(X)=f(x_0)-f(x_1)+f(x_2)-f(x_3),
 \quad t_0=(x_1-x_0)^3+(x_3-x_2)^3,\quad
 t_1=(x_3-x_0)^3+(x_1-x_2)^3 .
\]
Then
\[
 \Delta(X)=t_1-t_0
   =3(x_0-x_2)(x_1-x_3)(x_1+x_3-x_0-x_2).
\]
It is the difference of two true target pairings in the
shift-cube read, not the shift-cube read itself. Write \(A\) for the
original integer alphabet and \(n=|A|\); all estimates below have
\(L=M^{o(1)}\) loss at polynomial height, or the corresponding
\(n^{o(1)}\) when \(M=n^{O(1)}\).

## Exact decoder and its exceptional layer

For any nonzero integer \(\Delta_0\), there are \(L\) choices of
its three ordered signed factors, after division by 3. With them fixed,
the four roots are determined by one common integer translation:
the three linear equations are independent. On that line \(v(X)\)
is a quadratic whose leading coefficient is
\(3a(x_0+x_2-x_1-x_3)\), nonzero by the third factor. Thus
for every true prescribed score \(v\)
\[
 \#\{X:v(X)=v,\ \Delta(X)=\Delta_0\}\le L\qquad(\Delta_0\ne0).
\]

If \(\Delta=0\) but the two same-sign pairs are internally
distinct, then \(x_0+x_2=x_1+x_3\). Write the two opposite raw
differences as \(h\) and \(-h\), with bases \(x,y\).
Their true score sum has the factorization, up to overall sign,
\[
                 v=h(x-y)\big(3a(x+y+h)+2b\big).
\]
At \(v\ne0\) this gives \(L\) possibilities by signed divisors and
two linear equations. At \(v=0\) use the ordinary true cubic
fourth moment \(r_0=T_4\le Ln^2\). If a same-sign pair is repeated,
choose its true root and solve the binary cubic score on the other
pair. At any fixed \(v\) this costs \(Ln\), by the usual divisor
estimate except at the one reflected zero level of the depressed
cubic, where at most three choices of the repeated root occur and
the remaining bin has \(O(n)\) pairs. There are \(O(n^3)\) repeated
same-sign owners total. Therefore their squared multiplicities,
summed over \(v\), cost \(Ln^4\), including their cross terms with
the first \(\Delta=0\) branch by Cauchy.

It follows that the true eight-root relation
\[
                     v(X)=v(Y),\qquad \Delta(X)=\Delta(Y)
\]
always has at most \(Ln^4\) ordered solutions. On completely proper
words the same proof gives the stronger early integer-menu bound:
for each actual source \(X\), choose arbitrarily \(J\) possible
integer values for \(\Delta(Y)\) using \(X\) but not \(Y\).
The true accepted count is \(L(J+1)n^4\). The only large exceptional
fibre is \(v=\Delta=0\), whose entire overlap costs \(Ln^4\).
This menu is in the **integers**, not the field of a live prime.

## Keep the same real signed winner under a native product mark

For a native prime \(p\), let \(c_{v,t}\) count a true layer with
\(v(X)=v\) and \(\Delta(X)\equiv t\bmod p\), and \(r_v=\sum_t c_{v,t}\).
Use the layer-pair weight
\[
                      a_v=\frac{r_v^2}{p\sum_t c_{v,t}^2}\le1
\]
for nonempty fibres. Then
\(p\sum_t a_v c_{v,t}^2=r_v^2\) **coefficient by coefficient** in
the actual integer lag \(v\). Thus this product mark retains the
identical real signed \(H(d)\) prior to pruning, at any native \(p\).
The integer-equal pieces cost at most \(Lp n^4\) in normalized
units. Over a bank \(p\asymp P\) with at least \(P/L\) primes,
the nonzero literal differences \(\Delta(X)-\Delta(Y)\) are
each visible on at most \(L\) primes. The same argument therefore
removes repeats at subpower average loss when the unmarked repeat
count is \(Ln^5\): the exact equality part was already paid at the
fourth scale. In particular from \(T\ge n^{5+\delta}\), a vanishing
exceptional fraction of the bank suffices so that each remaining
\(p\le n^{1+\delta-\eta}\) retains the same physical winner
\(H(d)\ge T/L\) with genuine unequal integer products.

One can simultaneously read a second owner label, for example the
first actual binary score modulo the same native \(p\). Cauchy and
the same clipping say this with \(p^2\) in place of \(p\).
The exact product self still costs only \(Lp^2n^4\). For nonexact
repeat terms the divisor-bank argument now loses one more \(P\),
so **properness is not free at the \(p^2n^4\) threshold**: either
supply a sharper repeat count first, or take \(P\le
n^{\min(\delta,(1+\delta)/2)-\eta}\). This distinction is immaterial
for unpruned coefficient identity but essential for genuine stock.

In the symmetric near-sixth short-grid setting of
[the genuine signed short grids](support-astra63-two-short-grids-true-signed-stock.md),
the exact product self costs only \(LK^2\) in unnormalized units.
Indeed there are \(LK^2\) actual layers, each nonzero product
fibre above \(v\) has \(L\) owners; the \(\Delta=0,v\ne0\) proper
layer also has \(L\) owners. At \(v=0\), choose the first genuine
short chord in \(LK\) ways and use the binary score divisor bound
on the other chord, whose score must be nonzero.
Remove repeated same-sign vertices from each layer before this
statement if needed; removing them is quantitatively dealt with
by the ordinary short-grid degree bound, not by that stronger exact
self estimate. The product read is therefore also available at
the usual balanced prime for eligible long \(K\), on the same
proper original short-grid winner by the single-label bank result.

What this does **not** give: a source-only small menu for
\(\Delta(Y)\bmod p\) under an independently supplied mark; two
individual roofs at their infinity values; or a power saving on
the residual dispersion just from equality of two modular
products. The fixed-score real decoder needs the actual integer
product, not merely its congruence.

## A same-physical-shift Fourier receiver for one modular product

At an odd native prime \(p\nmid3\), suppose each raw residue
contains at most \(B\) actual roots. In this section omit layers
with \(x_0=x_2\bmod p\) or \(x_1=x_3\bmod p\), just for the
estimates below. Define plus row coordinates
\((r,A)=(x_0-x_2,x_0+x_2)\) and minus row coordinates
\((s,C)=(x_1-x_3,x_1+x_3)\) in \(\mathbf F_p\).
For any nonzero \(u\bmod p\) the matrix
\[
      K_{(r,A),(s,C)}=e_p(3u\,rs(C-A)),\qquad r,s\ne0
\]
has operator norm exactly \(p\). Indeed in \(KK^*\) the sum over
\(C\) kills every entry with \(r\ne r'\); a block with fixed \(r\)
has entries \(p(p-1)\) at \(A=A'\) and \(-p\) otherwise. It is
\(p(pI-J)\). No size or smoothness of angular weights is
used here.

For arbitrary product of four per-root weights of modulus at most
one, rounded labels are never inserted into the actual phase
\(\theta v(X)\). The true layer sum with additional
\(e_p(u\Delta(X))\) has modulus at most \(p n^2 B^2\):
the push-forward of each product of two root sequences has
\(\ell^2\) norm at most \(Bn\), by Cauchy within true residue
fibres. One can also put any bounded complex multiplier on
each full plus pair, or on each full minus pair. Pair coefficients
defined *before* passing to residues give the same norm estimate.
Consequently
\[
   \left|\int \sum_X e(\theta v(X)) e_p(u\Delta(X))
       |F(\theta+d)|^4\,d\theta\right| \le L p n^4 B^2
\]
uniformly in the same original real \(d\), by the fourth moment.
An additional fixed Fourier character of a crossed binary score
can be inserted on this layer, since it factors into its true
per-slot weights; no statement of extra native-mark persistence
after normalizing its \(1/p\) cost is intended.

For cyclic intervals \(I=I(x_0,x_2)\) on the \(\Delta\)-residue,
arbitrary **after the actual same-sign root pair** (even its raw
lifts), apply the same matrix estimate with the row multiplier
\(\widehat{\mathbf1_I}(u)\). For \(u\ne0\) its uniformly bounded
modulus is \(O(1/|u|_p)\). Summing gives a one-layer interval test:
the actual signed \(H(d)\) numerator with \(\Delta(X)\in I\) differs
from the numerator with the local fractional weight \(|I|/p\) by
at most \(L p n^4 B^2\log p\). If the lower and upper ends of the
cyclic interval are given independently by the true plus and
minus pairs, respectively, the same estimate follows because
the nonzero Fourier coefficient is the difference of one phase
depending on the plus pair and one depending on the minus pair,
divided by \(p(1-e_p(-u))\). A union of a subpower number of such
intervals is permitted, with the corresponding sum penalty where
the masks form a disjoint union. This is a signed estimate around
the **actual retained fractional-weight stock**, not an unconditional
lower bound for a small menu.

At a usual balanced raw-capped prime \(p\asymp n\), this is an
absolute fifth-scale error for any fixed shift. The omitted
same-sign zero residues must be paid separately: exact repeated
endpoints are paid in the proper stock; for distinct true roots
the raw same-residue mark is visible at only \(L\) such primes,
so its absolute unnormalized weight is small for almost all primes
in a dense balanced bank. Either leave these exclusions explicit
or apply the standard raw-cap preprocessing there; the Fourier
comparison itself does not delete unknown true lifts. Even at the
balanced scale this is **one-sided**; applying the operator norm to
both layers only gives a sixth-scale error. It supplies dispersion
of this mark but does not solve the required early paired menu.

## Same-prime binary match when early frequencies per touched pair are few

A restricted continuation of the previous bound keeps the actual
native binary match \(t=\sum f(\text{the touched pair})\bmod p\)
between the four positive source roots and four negative target
roots. At each source one may select a nonzero \(j\), using the
original source but before seeing the target. Assume that for
each fixed residue pair of touched source roots at most \(J\)
values of \(j\) are used as its other two roots vary. Thus an
arbitrary choice after two touched roots is permitted (with their
raw lifts, paying at most \(B^2\)), not an arbitrary choice after
four roots without a bound on \(J\).

Assume \(p\) is sufficiently large in terms of \(f\), omit
\(r=0\) and \(s=0\) modulo \(p\), and omit the finitely many
singular binary values \(t\). These omissions are part of the
statement. In normalized depressed cubic coordinates the actual
binary curve is \(E_t:4t=S(S^2+3r^2+4\kappa)\). Also require
that \(S=0\) (or the corresponding fixed inflection-centred
sum before normalization) does not occur. This is automatic
on the smooth native \(t\ne0\) here.

For a fixed \(t\), group a source using
\((A,A S)\), \(A=3j r\). There are \(O(Jp)\) such source labels:
\(S\) and \(t\) determine the unordered residue pair to at most one
choice, since the coefficient of its product in the cubic binary
sum is a unit. The target labels are the actual \(E_t\) points
\((r',S')\), \(r'\ne0\), with projected coordinates
\((r',r'S')\), injective. The row Gram matrix for this restricted
finite Fourier matrix has \(O(p)\) diagonal and \(O_f(\sqrt p)\)
off diagonal. For distinct rows the off diagonal is the sum on
\(E_t\) of a nontrivial additive character of \(a r'+b r'S'\).
If \(b\ne0\), this has a double pole at an infinity with
\(S'\ne0\); if \(b=0\), it has a simple pole there. These orders
are prime to \(p\), so the one-variable Weil bound applies on
the smooth projective model, with only boundedly many excluded
points. The distinct-pole argument is over the algebraic closure
and does not presume that all infinity points are rational.
Gershgorin, and separately the full finite Fourier norm, give
\[
                  \|K_t\|_{\rm op}\ll_f
                      \min\{p,\sqrt{p+Jp^{3/2}}\}.
\]

Group source true angular amplitudes by these labels and \(t\),
then integrate their squared norm over original real \(\theta\).
Equality of labels implies equality of \(S\) modulo \(p\), since
\(A\ne0\). Along with \(t\) this forces the same unordered residue
prefix, with at most \(2B^2\) raw alternatives. Once the two
physical prefixes are fixed, equality of total integer source
score costs at most \(T_4\), by Cauchy for the two complementary
pair-score lists at a prescribed true integer shift. Therefore
the integrated source norm squared is at most \(L n^4B^2\),
uniformly over the choice of \(j\). The target pair's squared
raw amplitude across all \(t\) is at most \(n^2B^2\) pointwise.
The last two target roots supply \(\overline{F^2}\), of
\(L^2\) norm \(\le Ln\). All phase arguments are actual integer
scores; Cauchy gives the exact-conservation **unnormalized**
modular marked numerator
\[
           \ll L n^4 B^2 \min\{p,\sqrt{p+Jp^{3/2}}\}.
\]
For a balanced prime and \(J=n^\gamma\), this beats
\(T_8/p\) when \(\delta>3/4+\gamma/2\), if the usual old proper
stock supplies that marked scale. No cutoff on real angles was
used. For arbitrary four-root adaptation the source rows may
fill the two-dimensional space, and this proof then only recovers
the full Fourier norm \(p\), without the required marked saving.
