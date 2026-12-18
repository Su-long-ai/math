# True prime-bank weak inputs at ordinary rough centers

18 December 2026 UTC. **A signed spectral sector is paid with a fixed
power. The S01 fourth-energy target remains open.** This follows the
[fully local deletion](polylog-friable-energy-local-input-masks.md).

## 1. Exceptional characters of a true prime bank

Let \(L=\log T\), \(Q=T^{\nu+o(1)}\), and retain the rough squarefree
parts \(m\) of the original ordinary denominators \(q=wm\asymp Q\)
with their actual small core \(w=T^{o(1)}\). Let \(\mathcal P\) be a
genuine prime bank through \(y\), of size \(M=L^{d+o(1)}\), \(d>1\),
and set \(\mu_m(\chi)=M^{-1}\sum_{p\in\mathcal P}\chi(p)\).
A fixed positive-density bank in \((y/2,y]\) has \(d=3/2\); all
its primes are units at every retained rough modulus.

Choose \(k=\lceil\log Q/((d-1)\log L)\rceil\). The actual ordered
\(k\)-fold product masses \(v(n)\) have total one, support through
\(y^k=T^{O(1)}\), and \(v(n)\le k!/M^k=Q^{-1+o(1)}\).
Character orthogonality gives
\[
 \varphi(m)^{-1}\sum_{\chi\bmod m}|\mu_m(\chi)|^{2k}
   =\sum_{n\equiv n'\pmod m}v(n)v(n').
\]
The literal equality costs \(Q^{-1+o(1)}\). Each literal nonzero
\(n-n'\) has only \(T^{o(1)}\) divisors across the entire
\(m\asymp Q/w\) dyad. Summing and using \(\varphi(m)\ll Q/w\) yields
\[
 \sum_{\substack{m\asymp Q/w\\m\ {\rm rough,\ squarefree}}}
        \#\{\chi:|\mu_m(\chi)|\ge L^{-a}\}
   \ll (Q/w)T^{2a\nu/(d-1)+o(1)}.                         \tag{1}
\]
No individual no-wrap or uniform character assumption is used.

For any fixed small \(\epsilon>0\), exclude
\(O(QT^{-\epsilon+o(1)})\) original denominators to ensure
\[
 |\mathcal I_m|\le T^{2a\nu/(d-1)+\epsilon},\qquad
 \mathcal I_m=\{\chi:|\mu_m(\chi)|\ge L^{-a}\}.             \tag{2}
\]
Markov at a fixed \(w\) costs \((Q/w)T^{-\epsilon+o(1)}\);
summing the subpower-sized actual core menu preserves the power.
The same argument allows a subpower number of prescribed banks
or blocks with fixed uniform margins. Exceptional denominators
are **paid**, by the positive center alias bound
\[
 (B/T)\bigl(QT^{-\epsilon+o(1)}E+T^{o(1)}N^4\bigr),
\]
where \(BQ/T\ll1\), \(E\) is the true block energy, and \(N\)
its actual mass. The retained boxes have \(4/3-\nu<\beta<3/4\)
with fixed slack for \(E\ge T^\beta\). This strict inequality,
not the limiting endpoint \(\nu=7/12\), pays the alias term.

## 2. Strong inputs cost a fixed power, even inside the signed mask

Use the actual smooth block coefficients \(0\le c_n\le T^{o(1)}\)
and \(N=\sum_n c_n\le T^{1/3+o(1)}\), with \(n\le T^{1+o(1)}\).
Condition on the true core additive coordinate, so the rough
unit function is \(K(a_m)=\sum_n b_n e_m(z a_m n)\), with
\(|b_n|\le c_n\) and \(z\) a known unit. For
\(F(\chi)=\sum_n b_n\chi(n)\), another
\(O(QT^{-\epsilon+o(1)})\) exceptional set yields
\[
 \sum_{\chi\bmod m}|F(\chi)|^4
   \le T^{\epsilon+o(1)}(mN^2+N^4).                        \tag{3}
\]
Indeed positive absolute coefficients majorize the product
congruence count after orthogonality. Actual \(nn'=uu'\)
contributes \(T^{o(1)}N^2\) before multiplying by \(\varphi(m)\),
using the coefficient and divisor caps. For nonzero
\(nn'-uu'\), sum over its \(T^{o(1)}\) actual \(m\)-divisors,
and use Markov at \(T^\epsilon N^4/(Q/w)\) before restoring
\(\varphi(m)\). This is uniform over the genuine core phases,
even when they depend on both \(w\) and \(m\).

Start with \(K^\sharp\) on primitive rough input characters. Its
multiplicative Fourier coefficient is \(F(\chi)\) times a Gauss
factor of modulus \(\sqrt m/\varphi(m)\), up to a choice of
conjugation and a unit phase. The list is conjugation invariant.
Let \(K_{\rm str}\) be its projection onto \(\mathcal I_m\).
Hausdorff–Young on the normalized unit group gives
\[
 \|K_{\rm str}\|_4^4 \ll m^{-2}
        \left(\sum_{\chi\in\mathcal I_m}|F(\chi)|^{4/3}\right)^3
 \le |\mathcal I_m|^2m^{-2}\sum_{\chi}|F(\chi)|^4 ,
\]
using bounded \(m/\varphi(m)\) for rough moduli. The resulting
exponent is at most
\[
 \frac{4a\nu}{d-1}+\max(2/3-\nu,\ 4/3-2\nu)+3\epsilon+o(1).
                                                                    \tag{4}
\]
At the limiting critical \(\nu=7/12\), it is strictly below
\(3/4\) if \(a<(d-1)/4\), in particular \(a<1/8\) on a top
bank. Take the box and \(\epsilon\) with fixed margin, and
\(\beta\) close enough to \(3/4\) that (4) is below \(\beta\).
Integration costs \(O(BQ/T)\), so this part is polynomially
smaller than \(E\).

The same statement holds *inside the signed local-comparison
remainder*. Expand its change when \(K^\sharp\) is replaced
by \(K^\sharp-K_{\rm str}\); each resulting quartic term has a
strong input. Expand the local inclusion-exclusion as in the
previous note. A fixed comparison pattern is exactly an average
of the two products with coordinate-wise unit multiplier shifts.
Its output orthogonal projection is an \(L^2\) contraction.
Cauchy–Schwarz in these product norms and Hölder bound the result
by the product of the four individual \(L^4\) norms: the shifts
are \(L^4\) isometries. Full simultaneous parity, when included,
is handled by the output projection on the full group. The
at most \(4^{\omega(m)}=T^{o(1)}\) patterns are affordable only
because (4) has a fixed-power margin. Weighted Hölder across
the actual centers pairs the small integrated strong norm with
the \(O(E^{1/4})\) norms from the preceding input replacement.
Thus the remaining whole signed term may insist on **all four
inputs weak**, without taking entrywise absolute values of its
Gauss phases or of an unestimated exterior modulus.

## 3. Real marking transmits a power, but the exponent does not close

It is not legitimate to assume every relevant root has many
divisors in a fixed bounded-ratio top band: deleting the top
half leaves the counting exponent \(1/3\) unchanged. Instead
choose \(1<b_0<4/3\) and small \(\rho>0\) with
\[
 1-1/b_0+\rho\bigl(1/3-(1-1/b_0)\bigr)<\beta/3 .
\]
The roots whose actual part from primes \(>L^{b_0}\) is
\(\le T^\rho\) have at most
\(T^{1-1/b_0+\rho(1/3-(1-1/b_0))+o(1)}\) members, by
splitting the real low and high parts and using Rankin. Their
cubic energy cost is below the threshold. After the existing
[square-factor envelope deletion](polylog-friable-energy-primitive-envelope.md),
the other roots have \(\gg L/\log L\) distinct prime divisors
above \(L^{b_0}\). Assign them to finitely many exponent
bands \([L^b,L^{b+\Delta}]\), truncated at the actual cutoff;
in its chosen band each root has \(R\gg L/\log L\)
genuine distinct prime factors.

Take \(j=\lfloor\kappa L/\log L\rfloor\le R/2\). The positive
whole-circle envelope includes ordered \(j\)-tuples of bank
primes and the actual residual stock through \(H=T/L^{bj}\).
Divide its coefficients by \((R)_j=R(R-1)\cdots(R-j+1)\).
There are at least this many ordered distinct-factor witnesses
per true root in the class. Repeated selections in the larger
stock are allowed, are still true smooth products, and the
normalized coefficient is at most
\(O(L/\log L)^j/(R)_j=T^{o(1)}\), by the distinct prime count
bound per integer of polynomial height. The enlarged support
reaches \(T^{1+\kappa\Delta+o(1)}\); the height slack is real
and there is no pointwise domination on an original arc.
The completed bank's multiplier is precisely
\(\mu_m(\chi)^j\), times the front mass
\(M^j/(R)_j=T^{\kappa(d-1)+o(1)}\).

One may alternatively retain distinct choices throughout:
the normalized completed multiplier is
\(j![z^j]\prod_{p\in\mathcal P}(1+z\chi(p))/M^j\).
For \(|\mu_m(\chi)|<L^{-a}\), Cauchy's circle
\(|z|=jL^a/M\) and
\(\log|1+z\chi(p)|\le\Re(z\chi(p))+O(|z|^2)\)
bound this by \(L^{-aj}\exp(O(j))\) whenever \(2a<d-1\).
This is not an identification of height-truncated symmetric
coefficients with an independent power.

Even an **ideal** \(L^4\)-operator gain \(L^{-aj}\), ignoring
any projection, exterior, or height-slack loss, changes the
fourth-power energy exponent relative to the true shorter-height
envelope by only
\[
       \kappa\{4(d-1)-\beta b-4a\}.
\]
At \(b,d\to3/2,\ \beta\to3/4,\ a\to1/8\) this is
\(3\kappa/8>0\), in the wrong direction. The actual spectral
bound is on \(L^2\), not that ideal \(L^4\) norm. A genuine
joint signed estimate exploiting the weak multipliers, true
smooth residual factor and Gauss phases is still missing.

## 4. Independent positive S-unit calibration

Divide a nontrivial true equality \(n_1+n_2=n_3+n_4\) by
its literal common gcd and let the primitive height be
\(T^{u+o(1)}\). For its actual prime union \(S\), the three
ratios to the fourth term solve \(z_1+z_2-z_3=1\) in a
product \(S\)-unit group of rank \(3|S|\). The primitive
positive integer representative is unique. Proper vanishing
subsums would be one of the trivial swapped equalities in
the original quadruple. [Amoroso–Viada, Theorem 6.2](https://iris.unito.it/retrieve/handle/2318/1944876/1212223/Duke5.pdf)
therefore bounds the number per prime union by
\(\exp(O(|S|+1))=T^{o(1)}\), since the radical divides an
integer of polynomial height.

If \(|S|\le cL/\log L\), the menu of such unions has size
\(T^{c/2+o(1)}\) by the binomial bound. If instead the actual
radical is \(\le T^v\), its whole menu has size
\(T^{v/3+o(1)}\) by the genuine Rankin count. Restoring the
common gcd costs \(T^{(1-u)/3+o(1)}\) either way. Thus the two
positive side sectors have exponents \(c/2+(1-u)/3\) and
\((v+1-u)/3\), respectively, and are paid when these are
strictly below \(3/4\). Neither criterion controls the general
low-overlap primitive quadruple. Fixing the entire allowed
prime bank in the S-unit theorem instead gives a
superpolynomial upper bound. The [direct smooth-energy result
of Majeed and Shparlinski](https://arxiv.org/html/2506.22192v1)
does not give the required exponent in the \(K=3/2\) regime.
