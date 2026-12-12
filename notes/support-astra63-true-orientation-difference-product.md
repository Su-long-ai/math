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

## Same-prime binary match with arbitrary true source frequencies: no raw cap

Keep the actual native binary match \(t=\sum f(\text{the touched
pair})\bmod p\) between four positive source roots and four
negative target roots. The two remaining scores match modulo
\(p\) automatically because the full score \(c\) is an **exact
integer equality**. The same true factorable crossed-lag phase
\(e(dv)\) is allowed. Apply the argument with arbitrary separately
bounded source and target weights: it does not assert the same
bound for an arbitrary weight depending jointly on both owners.

After seeing the whole actual source \(P\), allow any arbitrary
nonzero \(j(P)\bmod p\). In normalized depressed coordinates put
\(r=P_0-P_1,\ S=P_0+P_1,\ A=3j(P)r\bmod p\).
The phase tested on the touched target pair \(Q_0,Q_1\) is
\[
 K_{(A,AS),(r',S')}=e_p(A r'(S'-S)),
       \qquad r'=Q_0-Q_1,\quad S'=Q_0+Q_1 .
\]
This is the product of the two raw differences and the difference
of their true same-sign raw sums, up to weight \(3j\).
Assume \(p\) is sufficiently large in terms of \(f\); omit
\(r=0\) or \(r'=0\) modulo \(p\), and omit the finitely many
singular native binary values \(t\), including the normalized
\(t=0\). These are explicit exclusions. The exact same
geometry follows after an invertible affine change from any
fixed integral cubic, at all primes outside the fixed conductor.

Let \(i=(c,t)\) index each **exact** full score and modular binary
score fibre. Write \(r_i\) for the number of actual four-root
owners in that fibre, after the indicated regularity tests,
and \(W=\sum_i r_i^2\). Define \(E_i\) as the sum of squared
owner counts in the unordered two-root raw residue-prefix
classes of that fibre. The same \(E_i\) also majorizes both
the grouped source and the grouped target squared amplitude
norms with independent weights of modulus at most one.
The decisive global bound is
\[
             \sum_i E_i \le 2 T_4\bigg(\sum_{a\bmod p}n_a^2\bigg)^2,
             \qquad n_a=|\{x\in A:x\equiv a\bmod p\}|.            \tag{3}
\]
Indeed first fix the two actual touched prefixes whose unordered
raw residue classes agree. Their actual score difference is now
fixed. Their two complementary actual pair sums must differ by
that integer; the shifted binary-pair list correlation is at
most \(T_4\) by Cauchy, including a reflected or exceptional
complementary score. Finally the number of raw ordered prefix
pairs with common unordered residue pairs is at most
\(2(\sum n_a^2)^2\). Thus no per-residue raw cap and no exclusion of
complementary true central sum is required for (3).

In one fibre \(i\), merge all source rows with the same
\((A,AS)\) to get coefficients \(\alpha_\rho\). Since \(A\ne0\)
there, the grouped vertex fixes \(S\bmod p\). On the native
curve
\[
                          E_t:4t=S(S^2+3r^2+4\kappa),
\]
\(S\ne0\) because \(t\ne0\), and \(S,t\) fix the unordered
root pair uniquely modulo \(p\). Hence
\(\sum_\rho|\alpha_\rho|^2\le E_i\) irrespective of how late
\(j(P)\) was selected; also \(\sum_\rho|\alpha_\rho|\le r_i\).
On the target side group each physical pair by its residue
point \((r',r'S')\) (injective as a map of ordered residue
pairs when \(r'\ne0\)); its vector \(b\) satisfies
\(\|b\|_2^2\le E_i\).

For distinct source rows the Gram entry is the complete sum over
the target \(E_t\) of a nontrivial character of
\(a r'+b r'S'\), with boundedly many affine exclusions.
If the coefficient of \(r'S'\) is nonzero there is a double pole
at either of the infinities with \(S'\ne0\); otherwise there is
a simple pole there. In projective coordinates the roots at
infinity satisfy \(S'(S'^2+3r'^2)=0\), are simple in the local
curve chart, and the two with \(S'\ne0\) also have \(r'\ne0\).
The argument holds over the algebraic closure, and the pole
orders are prime to \(p\), so Weil gives \(O_f(\sqrt p)\).
The diagonal Gram terms are \(O_f(p)\). Thus the actual
vector, despite using arbitrary late rows, satisfies
\[
 \left\|\sum_{\rho}\alpha_\rho K_\rho\right\|_2^2
            \ll_f p E_i+\sqrt p\,r_i^2 .
\]
Multiply by \(\|b\|_2\le\sqrt{E_i}\), sum over the true fibres,
and use Cauchy on the cross term. This proves the unnormalized
old marked bound
\[
                  |J(d)|\ll_f
                  \sqrt p\sum_i E_i
                    +p^{1/4}\sqrt{W\sum_i E_i}.                 \tag{4}
\]
No angular cutoff was used. In particular no unverified
interchange has replaced the original integer equality by a
real-angle band integral.

On a dense balanced bank \(p\asymp n\), for almost all primes
\(\sum n_a^2\ll Ln\) by true integer divisor averaging on raw
differences and the \(n\) exact raw diagonals. Also
\(W\ll L(T_8/p+n^4)\) for almost all such primes, using the
literal prime divisors of nonzero differences of the touched
binary scores. Its true exact-score-diagonal exception costs
at most \(T_4^2\): the touched and complementary true binary
scores agree separately. Therefore when \(T_8\ge n^{5+\delta}\),
(4) is
\[
             \ll L\big(n^{9/2}+n^2p^{1/4}\sqrt{T_8/p}\big).
\]
This beats a supplied **unnormalized** native real winner of
size \(T_8/(Lp)\) by a fixed power when \(\delta>1/2\).
It gives neither this cancellation for all fixed \(\delta>0\)
nor any early secant menu or proof of the unrestricted upper.
The use of true \(c\) fibres is important: it lets the late source
reading be arbitrary without assuming two-root adaptation.

For comparison one obtains a power saving for every \(\delta>0\)
on the same old \(p\) match with an **independent, different**
small-modulus score probe. Take \(q\asymp n^{\delta+\eta}\),
\(0<\eta<\min(\delta,1-\delta)\), and a fixed nonzero Fourier
multiplier \(u\bmod q\); the test phase is \(e_q(u D_P D_Q)\),
where \(D_P=f(P_0)-f(P_1)\) and similarly for \(Q\), not the raw
secant product above. Keeping the true \((c,t)\) fibres, a
literal divisor average over \(q\) gives
\[
 \sum_{i,a\bmod q}\#\{P\in i:D_P\equiv a\bmod q\}^2
                      \ll L(W/q+n^4)
\]
on a typical bank, after removal of the \(O_f(1)\) raw
nonmonotone equal-score exceptions if needed. Indeed a nonzero
difference of true \(D\)'s has \(L\) prime visibility. For
exact nonzero \(D\) equality, the ordered cubic chord has
\(L\) representations (binary difference divisor). Sum over
the two actual prefixes specifying such a common nonzero
\(D\), with at most \(Ln^2\) choices, and bound complementary
exact-pair-score correlation by \(T_4\); thus total \(Ln^4\).
At \(D=0\) and injective scores the touched pair is literally
equal-root; treat this separately or omit it in the probe.
The finite one-dimensional Fourier norm \(\sqrt q\) and
Cauchy over the true \(i\)'s now give \(L n^4\sqrt q=o(T_8/(Lp))\).
This alternative probe is not a bound on the old native
secant reading: the independent prime and the *score*
difference in its operand are essential to this argument.
