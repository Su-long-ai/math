# Signed ordinary-modulus scattering and the exact square-level Gram

2026-12-15 UTC · **Genuine signed real-word control, not an
upper bound for the unsigned energy.**

## 1. Sign balance on the true integer diagonal

Let \(A\) be a fixed set of positive squarefree \(y\)-smooth
roots at height \(X\), \(N=|A|\). For ordinary **odd squarefree**
\(m\asymp M=X^\nu\), \(\nu>1/2\), take \(q=m^2\). Restrict
each original word to units modulo \(m\), without replacing
its actual values. At every \(p^2\parallel q\) impose the
half-depth crossed-read mask
\[
      W_p(z,A_0,B_0)=\left(\frac{z(z-B_0)}p\right).
\]
The [complete physical ray identity](polylog-friable-energy-crossed-conductor-masks.md#5-all-deep-projective-masks-are-actual-physical-filters)
sends it to \((ac/p)\mathcal R_{p^2}(H)\), where
\(H=a+b-c-d\) is the literal integer difference. This uses
\(z=-ua,\ z-B_0=-uc\), so the common unit cancels in
the quadratic symbol. CRT gives
\[
         \left(\frac{ac}{m}\right)\mathcal R_{m^2}(H).
\]

For a fixed nonsquare \(C=ac\le X^2\), the Jacobi symbol of
\(C\) is a nonprincipal quadratic character of modulus
\(O(X^2)\), with the square factors and all unit checks inserted
by divisor inclusion--exclusion. The odd conductor is squarefree;
the possible factor at 2 is handled by splitting into classes
modulo 8. Use the [Burgess theorem](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/plms/s3-13.1.524)
with integer \(t>2,\ t>1/(2(\nu-1/2))\).
Expand \(\mu^2(m)\) by a divisor \(\ell^2\). After the
remaining unit exclusions by \(e\mid abcd\), the resulting
interval lengths are \(O(M/(\ell^2e))\); surviving nonempty
intervals have this quantity at least \(1/2\). The
\(\ell\)-cost \(\sum\ell^{-2+2/t}\) is bounded, and the
\(e\)-cost is at most \(X^{o(1)}\). Thus the normalized
mean has size at most \(X^{-\sigma+o(1)}\), where
\[
       \sigma=\frac{\nu-1/2}{t}-\frac{1}{2t^2}>0.
\]
For squarefree roots \(ac\) is square only when \(a=c\);
on the true equality this forces \(b=d\), costing \(N^2\).
In particular this is suppression of actual \(H=0\) mass,
not just elimination of modular aliases.

For \(H\ne0\), \(\mathcal R_{m^2}(H)=0\) unless \(m\mid H\),
and then
\[
      |\mathcal R_{m^2}(H)|
       \le X^{o(1)}\frac{(m,H/m)}m
       \le \frac{X^{1+o(1)}}{M^2}.
\]
Only \(X^{o(1)}\) actual \(m\)'s can divide nonzero \(H\).
The entire signed averaged ledger is therefore
\[
       \ll N^2+X^{-\sigma+o(1)}E^+(A)
                    +X^{7/3-3\nu+o(1)} .
\]
At \(\nu=11/18,t=9\) this has \(\sigma=1/162\)
and the last exponent \(1/2\). This statement alone
gives **sign balance**, not small unsigned energy.
A change of variables twisting the two Gauss factors
also twists their Mellin coefficients by the same
physical sign. The compensating signs cancel; one
cannot discard just one of them to apply Burgess.

## 2. A true mixed-square receiver from an early slope

Keep a fixed rational nonzero slope \(S/D\) with
\(S,D\ne0\) of polynomial height. For another true
word \((a',b',c',d')\), let
\[
  J'=b'c'-a'd',\qquad
  x'=\frac{b'c'}{a'd'}, \qquad
  \Delta=(S+D)^2+\frac{4SD}{x'-1}.
\]
With the source slope selected early, a rational-square
\(\Delta\) costs at most \(N^2X^{o(1)}\) actual second
words, unless \(J'=0\), which is an actual diagonal
by equality of sum and product. Fix \(a',d'\) and put
\(c'=a'+b'-d'\). For any prime outside the fixed
\(C=4SD a'd'\), a nonzero denominator valuation of \(J'\)
forces \(v_p(\Delta)=-v_p(J')\). If \(\Delta=0\) then
\(J'\mid C\) and is even simpler. Otherwise its being
a square forces the signed squarefree part \(r\) of
\(J'\) to divide the radical of \(C\), up to the sign.
There are \(X^{o(1)}\) such choices. Write \(J'=r u^2\).
Then
\[
     (2b'+a'-d')^2-4r u^2=(a'+d')^2 .
\]
If \(r=1\) use divisor factorization. Otherwise this
is a quadratic norm equation with fixed nonzero
polynomial-height norm and polynomially bounded
variables. Factor ideals at primes of \(a'+d'\);
there are at most \(\tau((a'+d')^2)^2\) principal ideals
of this norm. Each contributes \(O(\log X)\) units
in the real case, since every real quadratic
fundamental unit has absolute logarithm bounded away
from zero, and at most a constant in the imaginary
case. This gives \(X^{o(1)}\) uniform choices per \(r\).
Thus a menu of \(X^{1/12-\delta-\epsilon}\) early slopes
would pay its **supplied** mixed-square sector.
Repeated independent ordinary moduli can reject
nonsquare rational discriminants by the same Burgess
test after polynomial-height denominators are cleared,
provided the modulus scale exceeds the fourth-root
conductor threshold. No early mixed candidate is
supplied by this observation: on a word's own ray
the discriminant is already \((a'-d')^2\).

## 3. Square-level crossed kernel cross-covariance

On \(q=p^2\) with all four inputs units let
\[
       F_{\mathbf x}(v,w)=a v w+bv-cw-d .
\]
Let \(K_{\rho,\eta}(\mathbf x)\) be the crossed kernel
completed in \(\chi\) but not \(\rho,\eta\), in Haar
probability normalization of the character axes.
Opening the Gauss arguments and then completing only
\(\chi\) gives
\[
 K_{\rho,\eta}(\mathbf x)
  =\frac{\varphi(q)^3}{q^2}
    \mathbb E_{v,w\in U_q}
    \rho(v)\eta(w)\mathcal R_q(F_{\mathbf x}(v,w)).
\]
Thus the exact Gram after completing the other two axes is
\[
 \mathbb E_{\rho,\eta}K_{\rho,\eta}(\mathbf x)
                      \overline{K_{\rho,\eta}(\mathbf x')}
  =\frac{\varphi(q)^4}{q^4}
     \mathbb E_{v,w\in U_q}
       \mathcal R_q(F_{\mathbf x})\mathcal R_q(F_{\mathbf x'}).
\]

In a base cell \(v_0,w_0\in U_p\), the Gram vanishes unless
both forms vanish modulo \(p\), in which case the lift
\(v=v_0+ps,w=w_0+pt\) gives two affine linear forms
\(L,L'\bmod p\) after division by \(p\). The local
Ramanujan value is \((p\mathbf1_{L=0}-1)/(p-1)\).
If gradients are independent, the two forms are
independent uniform residues, so their product has
mean **exactly zero**. If the nonzero gradients are
proportional and \(L'=\lambda L+\delta\), the
contribution of that base cell to the normalized full
Gram is exactly
\[
                  \frac{p\mathbf1_{\delta=0}-1}{p^4}.
\]
Thus even a tangent has a signed negative contribution
unless its *actual lifted affine offset* agrees.

For \(\mathbf x'=(A,B,C,D)\), assume the two determinants
\(bc-ad,BC-AD\) are units. Eliminating \(w\) gives the
integer polynomial
\[
  P(v)=(aB-bA)v^2+(dA+bC-Da-Bc)v+(Dc-dC).
\]
At a base intersection the denominator \(av-c\) is
a unit, since otherwise nondegeneracy rules out an
intersection on the first curve. Tangency is exactly
\(P(v)=P'(v)=0\bmod p\).
On two literal equality words, both curves pass
\((1,1)\); for nonproportional curves, a tangent must
therefore be at this point (there can be at most two
intersections counted with multiplicity). Its condition is
\[
           (a+b)(A-C)=(A+B)(a-c)\bmod p.
\]
Here the lift offsets agree on true equality. For two
words of the same nonzero true gap \(H\), if \(p\mid H\)
but \(p^2\nmid H\), the same base point instead has
\(\delta=(1-\lambda)H/p\), so the covariance is negative
unless the two gradients agree rather than merely
being proportional. More generally at an odd prime
where \(P\) has a unit leading coefficient, a positive
compatible tangent forces the eliminant discriminant
to be divisible by \(p^2\): a common true lift solves
\(P(v)=0\bmod p^2\) while \(P'(v)=0\bmod p\).

This is a cross-word signed transversality reduction.
A diagonal-only Cauchy at \(q=p^2\) would cost \(p N^2\)
after restoring the original normalization, acceptable
for \(p=X^\nu\) with \(\nu<1/12\). The corresponding
remaining compatible-tangent inventory on the same
actual shift, after pairing the same real offset, is
not controlled. Ignoring its negative contributions
does not yield a proof.


## 4. Small moduli still permit the strong-mode trim on the real circle

At a bank of ordinary primes \(p\sim P_0=X^\nu\), \(p>y\),
\(q=p^2\), let \(c_\chi(\theta)=N^{-1}\sum_{n\in A}
\overline{\chi(n)}e(\theta n)\) and \(M(\theta)=\sum_\chi
|c_\chi(\theta)|^4\). On a density-one set of primes, ordinary
divisor charging gives
\[
 \sup_\theta M(\theta)\ll X^{o(1)}P_0,\qquad
 \int M(\theta)\,d\theta\ll X^{o(1)}
       (P_0^2/N^2+P_0 E/N^4).
\]
For the first bound open the four Mellin coefficients and
discard their real phases; the true product equalities are
at most \(N^2 X^{o(1)}\). For the second bound keep the exact
real integral: it forces the same \(a+b=c+d\), and then
\(ab=cd\) is only the unordered diagonal. The nonzero
product differences can be divisible by \(p^2\) for at most
a bounded number of primes in the bank. A subpower slack
in Markov is taken separately for the two estimates.

For the Fourier part on \(|c_\chi(\theta)|\ge t\), use
Hausdorff--Young on the common unit numerator and
\(\sum_{|c|\ge t}|c|^{4/3}\le t^{-8/3}M(\theta)\).
After taking fourth powers the prefactor in Haar probability
is at most \(O(N^4 P_0^{-4})\). Thus the joint real and
unit-frequency fourth power is at most
\[
             X^{o(1)} t^{-8}\bigl(N^2+E/P_0\bigr),
\]
using \(\int M^3\le(\sup M)^2\int M\).
If \(t=X^{-\kappa}\) and \(8\kappa<\nu<1/12\), this pays
the strong part at a hypothetical extremizing target height
with its exponent near \(3/4\). Every imprimitive character
has zero Gauss amplitude modulo \(p^2\). This reduction
preserves the real offset throughout. The cutoff on \(c_\chi\)
depends on both the full character and the actual angle,
so the completed Gram above cannot be applied unchanged to
the remaining weak weights.
