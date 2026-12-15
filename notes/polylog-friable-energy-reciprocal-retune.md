# Reciprocal moment and real polynomial-retuning receivers

2026-12-15 UTC · **Proved controls for auxiliary operators.
The smooth fourth-moment target is still open.**

## 1. Genuine reciprocal moments

Let \(B\) be any subset of positive \(y\)-smooth integers
at most \(U\le X^C\), with \(y=(\log X)^{3/2}\).
For fixed \(r\ge1\), let \(E_r(B^{-1})\) count literal rational
equalities \(\sum_{i=1}^r1/b_i=\sum_{i=r+1}^{2r}1/b_i\).
Set \(D=\operatorname{lcm}(b_i)\). For every prime \(p\),
the maximum valuation \(v_p(b_i)\) is attained at least
twice if it is positive: otherwise after multiplying the
equality by \(D\), the unique summand with that maximum
is the only unit modulo \(p\). Thus \(D^2\mid\prod_i b_i\),
so \(D\le U^r\). Counting the genuine \(y\)-smooth \(D\)
and then its \(2r\) divisor labels gives
\[
                   E_r(B^{-1})\le U^{r/3} X^{o(1)}.
\]
No squarefreeness or coprime choices are assumed.
For fixed nonzero integer coefficients other than signs,
separate the finitely many primes dividing a coefficient:
their powers in \(D\) contribute only a polylogarithmic menu,
and the same size bound applies to the remaining part.
For coefficients varying with \(X\), this exceptional-prime
step must be charged separately.

For ordinary prime \(p>y\), replacing inverses by residues
can only add false rational aliases. For a fixed nonzero
rational difference in \(2r\) chosen slots, the reduced numerator
has magnitude at most \(2r U^{2r}\). Thus over all ordinary
\(p\sim Q=X^b\) the total false aliases are \(O_{r,C,b}(|B|^{2r})\).
On a density-\(1-o(1)\) set of those primes this gives
\[
 E_r(B^{-1}\bmod p)
       \le X^{o(1)}\left(U^{r/3}+\frac{|B|^{2r}}Q\right).
\]
This statement fixes the genuine stock before varying \(p\).
It is not a density-one statement for a thin bank of native
smooth marks. It also does not allow the count of \(1/b_i\)
to replace the original additive moment of \(b_i\).

## 2. Exact reciprocal retune for three and four slots

For an odd prime \(q>y\), on the same actual unit triple,
let \(x=1/c,y=1/a,z=1/b\) in the residue field. Multiplying
\(a+b-c\) by \(xyz\) gives
\(Q(x,y,z)=xy+xz-yz\). This multiplies the numerator in a
**complete** unit-frequency sum by a unit, not the Fourier
argument pointwise. In general a fixed true real offset
\(e(t(a+b-c))\) stays on the same original triple. Its sign
must not be replaced by a phase for the rational retune.

For arbitrary functions \(f,g,h\) on the residue field,
using \(\widehat f(u)=\sum_x f(x)e_q(-ux)\) and quadratic
character \(\chi_q(0)=0\), the signed exact expression is
\[
 \sum_{x,y,z} f(x)g(y)h(z)\mathbf1_{Q(x,y,z)=0}
  =\frac{\widehat f(0)\widehat g(0)\widehat h(0)}q
   +\frac1{q^2}\sum_{u,v,w}\widehat f(u)\widehat g(v)\widehat h(w)
       \chi_q\big((u+v+w)^2-4vw\big).
\]
The symmetric matrix of \(Q\) has determinant \(-1/4\);
its inverse has rows \((1,1,1),(1,1,-1),(1,-1,1)\).
Completing the square gives the displayed dual form.
Summing the nonzero additive frequency by inversion
produces the fourth quadratic Gauss factor; the two
determinant signs cancel and its modulus gives \(q^2\)
before the four normalization factors. For four true
root slots the separately legitimate complete retune is
the cubic equation
\(x_2x_3x_4+x_1x_3x_4-x_1x_2x_4-x_1x_2x_3=0\).

Even diagonal-optimal **literal** inverse moments do not
force cancellation of this paired quadratic. For integer
\(A=[1,N]\), the same lcm proof gives \(E_r(A^{-1})
\le N^{r+o(1)}\) using all possible \(D\le N^r\), and generic
ordinary primes have the same rational-alias comparison.
Nevertheless for \(q>2N\) the inverse quadratic still has
\(\asymp N^2\) solutions, via the original integer
\(a+b=c\). This non-smooth example does not meet the true
raw AP occupancy cap. It shows that a separate reciprocal
moment theorem cannot replace the missing weighted
correlation in the transformed phase.

## 3. True real polynomial retune with two known roots

On the original integer four-word write \(H=a+b-c-d\).
The zero coefficient of
\[
  G(\theta)=\sum_{a,b,c,d\in A} e\big(\theta\,ab H\big)
\]
is precisely \(E=E^+(A)\), for \(A\) positive up to \(X\);
write \(N=|A|\). For \(m=abH\ne0\), both \(a,b\) are literal
divisors of \(m\), and the target sum is fixed at
\(a+b-m/(ab)\). Charge the square of the coefficient by
Cauchy over at most \(\tau(|m|)^2=X^{o(1)}\) source
pairs. Summing \(m\) for each fixed source pair is just
the squared true target sum representation ledger.
It follows that
\[
      \int_0^1|G(\theta)-E|^2\,d\theta\le X^{o(1)}N^2 E.
\]
In particular any hypothetical \(E\ge X^{3/4-\delta}\)
with \(\delta<1/12\) forces \(G(\theta)\asymp E\) at all
but an \(X^{-1/12+\delta+o(1)}\) set of angles. By comparison,
multiplying \(H\) by all four roots makes each nonzero
coefficient \(X^{o(1)}\) and further improves variance to
\(X^{o(1)}N^4\), but raises degree from three to five.
Both are real-frequency statements, with no modular
rational inverse substitution.

On a bank of ordinary prime moduli \(p\sim Q\), bounding
alias pairs of nonzero retuned polynomial values by
literal divisor counting adds at most \(X^{o(1)}N^8/Q\)
to the averaged squared budget. With \(E\) near \(X^{3/4}\),
\(Q>X^{7/6+\epsilon}\) suffices for this crude transfer.
It does not transfer the variance assertion to the
existing real arc scale near \(X^{11/18}\).
A proof must still produce a sufficiently broad region
where the signed polynomial \(G\), not just one of its
absolute completions, is small.

## 4. Fixed-sum ratio and a shifted product identity

For a fixed actual sum \(S\), orient pairs \(0<u<v=S-u\).
For a product \(b=\rho_1\rho_2\) of two actual ratios
\(\rho_i=u_i/v_i\), \(0<b<1\). With \(\kappa=(b-1)/S=m/n\)
in lowest terms, the identity
\[
      (m v_1+n)(m v_2+n)=n^2+mnS
\]
holds. Its right side is nonzero, and all quantities
have polynomial height at fixed \(S\). The divisor count
gives at most \(X^{o(1)}\) twofold representations.
The argument does not produce this bound for manyfold
products at order growing with \(X\). After cancelling
the actual gcd of each pair, a single random split of
prime palettes can ensure no cancellation across
numerators and denominators of a retained \(X^{-o(1)}\)
fraction of the ratios. It does not supply small
multiplicative doubling of the original fixed-sum fibre.

Independently in an ordinary prime field, let \(D_h\)
count \((a+h)(b+h)=(c+h)(d+h)\) on four predeclared
genuine stocks. For every word the difference is
\(ab-cd+h(a+b-c-d)\). Therefore the exact full shift sum is
\[
       \sum_h D_h=N_aN_bN_cN_d-E_{\mathrm{add},q}
                                    +q E_{\mathrm{sym},q},
\]
where \(E_{\mathrm{sym},q}\) imposes equality of both the
sum and the product. At identical unit stocks one would
need a lower bound on the shifted product energy
retaining both the uniform part and this symmetry part,
with error smaller than the energy target divided by \(q\).
Plain Cauchy gives only the uniform part and is not such
a receiver.
