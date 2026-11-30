# Power-class and cubic-image cuts on the normalized resultant tag

These are upper bounds for marked eighth collisions, including those
already marked by a dominant prime. They do not assert a short list of
marks for the unmarked collision.

Use the true nonresonant profiles in [the normalized resultant
note](normalized-resultant-profile-and-signed-mean.md). At exact
nonzero subtotal \(d\), the first block has label \(r=R/(h_1h_2)\ne0\),
and the other has an actual nonzero re-paired gap \(H\), a factor of
its normalized resultant. The two actual profiles have
\[
 \sum_{d,r}m_d(r)^2+\sum_{d,H}b_d(H)^2\ll_{P,\eta}M^\eta n^4 .
 \tag{1}
\]
Below the genuine comparison is \(\Theta=d-rH\ne0\).
Its exact zero branch was already cut at fourth scale.

## 1. A sparse two-factor sieve for a shifted product

Let two nonnegative weighted multisets of polynomial-height integers
\(x,y\) have masses \(B,C>0\) and exact squared norms \(E_B,E_C\)
after aggregating equal labels. For fixed \(k\ge2\) and nonzero
polynomial-height integers \(D,s\), the actual pairs for which
\(\Theta_0=D-xy\ne0\) and the class \([\Theta_0/s]\) in
\(\mathbb Q^\times/\mathbb Q^{\times k}\) equals a prescribed class
have total weight at most
\[
       O_{k,\eta}(M^\eta(B\sqrt{E_C}+C\sqrt{E_B})).
 \tag{2}
\]
The prescribed class may vary as \([u(X)v(Y)]\) for separately
supplied nonzero polynomial-height rational sample labels. Signs,
inverse twists, and different twists at one common integer value
are allowed.

At an auxiliary prime \(q\nmid D\), take a nontrivial
multiplicative character \(\chi\) extended by zero at zero.
On the unit group the kernel \(\chi(D-xy)\) is a
multiplication-convolution after reflection \(y\mapsto y^{-1}\).
Its eigenvalue magnitudes are
\[
 \left|\sum_{z\in\mathbb F_q^\times}\chi(D-z)\psi(z)\right|
   = \left|\sum_{z\in\mathbb F_q}\chi(1-z)\psi(z)\right|
   \le\sqrt q .
\]
Here \(\psi\) runs through all unit characters (also extended by zero),
and the equality scales \(z\) by \(D\). If \(\psi,\chi,\psi\chi\)
are nonprincipal, this is the Jacobi identity
\(G(\psi)G(\chi)/G(\psi\chi)\), obtained by grouping the two Gauss
variables by their sum. Its magnitude is \(\sqrt q\). When
\(\psi\) or \(\psi\chi\) is principal, removing zero or substituting
\(z/(1-z)\) gives magnitude one. The added zero row and column
have rank one each and norm at most \(\sqrt q\); the full operator
has norm at most \(3\sqrt q\). The shift is essential: at \(D=0\)
the unit kernel is separable and has rank one with large norm.

Use auxiliary primes \(q\in[Q,2Q]\) with \(q\equiv1\bmod 2k\),
omitting those dividing \(Ds\), and characters of order \(k\).
On each tested true tuple the twisted test equals one at all but
\(O(\log(2M)/\log Q)\) such primes, by the nonzero numerator and
denominator height bounds. Use a squared sum of the tests as in
[the additive sieve](bilinear-power-class-sieve.md).
For distinct primes the kernel norm is \(O(\sqrt{q_1q_2})\)
by CRT tensorization. Absorb the separate twists into the
sample weights before aggregating modulo \(q_1q_2\); each
twisted bucket is bounded by its original mass in modulus.
Averaged modular exact squared norms satisfy
\[
 \overline{E_B(q_1q_2)} \ll E_B+B^2\log^2(2M)/Q^2,
\]
since unequal actual labels have only
\(O((\log(2M)/\log Q)^2)\) ordered pairs of distinct prime
divisors of their difference, and similarly for \(C\).
For \(L\asymp_k Q/\log Q\) auxiliary primes the resulting upper is
\[
 O\!\left(\frac{BC}{L}
   +Q(E_B+B^2\log^2(2M)/Q^2)^{1/2}
       (E_C+C^2\log^2(2M)/Q^2)^{1/2}\right).
\]
Choose \(Q=K(\log(2M))^4\min(B/\sqrt{E_B},C/\sqrt{E_C})\),
which is valid even for singleton supports. The two effective
sizes are at least one and at most polynomial in \(M\);
the logarithmic losses prove (2). This chooses the scale separately
per cell if needed, not assuming uniformity at any fixed modulus.

The same proof tests the class of a fixed-degree rational \(G(xy)\)
with polynomial coefficient heights, away from its zeros and poles,
provided \(G\) has a nonzero finite algebraic zero or pole of
order not divisible by \(k\). Except at prime divisors of its
coefficient and root-separation data, \(\chi(G(z))\psi(z)\) in
a generator of the unit character group has nontrivial order at
that nonzero point whatever \(\psi\) is. The complete multiplicative
Weil bound gives \(O_{\deg G}(\sqrt q)\); a pole or zero at product
zero does not have to be detected. A monomial times a \(k\)-th
power cannot meet this criterion.

## 2. A cubic image instead of a power class

Without sample-dependent twists, (2) also bounds pairs with
\(\Theta_0/s=F(z)\) for some integer \(z\), where \(F\) is a
polynomial-height integral cubic **not** an affine pure cube
over \(\mathbb Q\). No bound on \(z\) is needed. Quadratic
images and affine pure cubes are covered by the appropriate
shifted class test, **provided the shifted comparison constant
is nonzero** after clearing rational denominators.

For the nonpure cubic, omit primes dividing the fixed-height
depression data or \(6s\), and change the input affinely to
\(F(X)=u(X^3+eX)+v,\ ue\ne0\). Write \(\nu(w)\) for its
root count over the auxiliary field and \(\nu_{\ne}(w)\)
for the number of ordered distinct pairs in that fibre.
Use the bounded detector
\[
 K(w)=-\nu(w)^2+4\nu(w)-2=3\nu(w)-\nu_{\ne}(w)-2,
\]
which is at least one at any attained \(w\). The unit convolution
multiplier is \(\sum_{z\ne0}K((D-z)/s)\psi(z)\).
The principal multiplier is \(O(1)\), since
\(\sum_w\nu(w)=q\), whereas \(\sum_w\nu_{\ne}(w)=q+O(1)\)
by counting the smooth conic \(X^2+XY+Y^2+e=0\) after
deleting infinity and its intersection with the diagonal.
Omitting \(z=0\) changes the sum by \(O(1)\).

For nonprincipal \(\psi\) the \(\nu\)-term is
\(\sum_X\psi(D-sF(X))\). The polynomial has at least one
simple root (a triple root would force \(e=0\)), so Weil gives
\(O(\sqrt q)\). The \(\nu_{\ne}\)-term is the same character
on the conic with non-diagonal finite points. The function
\(X\) has a simple pole at the two distinct geometric points at
infinity. Its projection ramifies at \(3X^2+4e=0\).
These two values of \(X\) give precisely the critical values of
the cubic: if \(3r^2+e=0\), then
\((-2r)^3+e(-2r)=r^3+er\). For a noncritical target value,
\(D-sF(X)\) consequently has a simple zero on the conic.
For a critical target its zero orders are two: the double
cubic root \(r\) is unramified for the conic projection,
and the simple root \(-2r\) is ramified. The poles at infinity
still have order three. In every case the divisor orders have
gcd one, so the rational function cannot be a power of the order
of a nonprincipal \(\psi\), including at the critical values.
A smooth conic over the finite field has a rational
parametrization (it has \(q+1\) projective points);
apply the complete rational-function multiplicative Weil bound
there, in the trivial-additive case of
[Mérai–Shparlinski–Winterhof, Lemma 3.1](https://arxiv.org/abs/2211.08452).
Removing the diagonal, infinity or at most the excluded poles
changes only boundedly many terms. This bounds all nonprincipal
multipliers by \(O(\sqrt q)\). The zero row/column again cost
\(O(\sqrt q)\). Now the same squared sieve proves (2).

## 3. Absolute marked cuts and cuts inside actual dominant prime cells

First choose the class, separable twists, or allowed image polynomial
at each exact \(d\ne0\), independently of the opposite samples.
Apply (2) to \(m_d(r),b_d(H)\) and sum in \(d\).
The unrestricted exact totals of the two profiles agree and
their squared sum is \(\le T\ll M^\eta n^6\).
Cauchy and (1) give
\[
 \#\{\text{true marked eighth collisions}\}
                 \ll_{P,\eta}M^\eta\sqrt{T n^4}\ll M^\eta n^5.
 \tag{3}
\]
A list of \(J_0\) selectors costs \(J_0\). The same argument
tests \(D-UV\) on either the two raw resultant profiles (using
the fixed exact \((d,R)\) estimate) or the two normalized
profiles off resonance. The difference \(U-V\) is allowed
by using the additive operator instead. Its zero branch
is the known exact diagonal, handled separately.

Next retain a genuine dominant prime \(p\sim P_0\)
with \(p\mid\Theta\), \(p\nmid drH\). Set \(a=r\bmod p\);
the matched outer cell is uniquely \(H\equiv d/a\bmod p\).
Optionally retain also the fixed independent common \(q\)-bank
from §3 of [the previous note](normalized-resultant-profile-and-signed-mean.md),
with residue index \(j\). Let \(J\) be the true paired mass
after any common banking and before imposing the \(p\) condition.
For every cell \((p,d,a,j)\) allow \(J_0\) tests on
\[
                             (d-rH)/p\ne0
\]
from (2) and §2. Tests can depend on all these indices.
For class tests retain the separate actual sample twists too.
Apply (2) with \(s=p\), excluding \(p\) among the auxiliary
primes; use \(r,H\) directly as true integer coordinates.

The two exact squared budgets summed over these cells are
\(O(M^\eta P_0 n^4)\) by nonnegative splitting and (1).
The squared **cell masses** are
\(O(M^\eta(P_0 n^4+J))\) on either side. Indeed equal exact
labels cost \(P_0 n^4\); unequal exact labels at the same
\((d,j)\) collide only for the \(O(1)\) prime divisors of
their difference in this polynomial-scale \(p\)-interval.
The outer unit coordinate \(d/a\) is a bijective reindexing.
The same-bank squared weight before imposing the \(p\) mark
is precisely \(J\) on both sides, because the common bank is
identically populated. Therefore Cauchy gives the upper
\[
             O\!\left(M^\eta J_0\sqrt{(P_0 n^4+J)P_0 n^4}\right)
 \tag{4}
\]
on the doubly marked actual count. Any further genuine
restriction may be imposed after this upper, without claiming
it preserves two-factor independence.

At \(M\asymp n^2,\ T\ge n^{5+\delta},\ P_0=n^{1+\kappa}\),
(4) is \(o(T/\log n)\) without the extra bank if
\(J_0\le n^\lambda,\ 2\lambda+\kappa<\delta\). Thus the
dominant lower \(\gg T/\log n\) mostly lies outside even these
adaptive quotient lists. With the independent \(q\sim n^\beta\)
bank, \(J\gg T/q\), and the analogous comparison to \(J/\log n\)
holds if \(2\lambda+\kappa+\beta<\delta\).
This does not assert that the true quotient has a bounded list
or that the unrestricted moment follows.
