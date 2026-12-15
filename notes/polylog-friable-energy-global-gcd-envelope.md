# Global fixed-cutoff envelope and genuine pair-gcd limitations

The target remains open. These are exact scale and signed refinements of
the [positive covariance receiver](polylog-friable-energy-positive-covariance.md),
not an estimate for its remaining weighted high-gap sector.

## 1. Global comparison at fixed smoothness

Fix the original \(y=(\log X)^{3/2}\), and let \(E(H;y)\) denote
the full smooth additive energy through height \(H\). For fixed \(y\)
the count of smooth integers is polynomial in \(\log H\), since
there are only finitely many allowed primes and each prime exponent
is \(O(\log H)\). Thus \(E(H;y)/H^\beta\), with fixed positive
\(\beta\), attains a global maximum. At a hypothetical target
violation with a fixed exponent gap, let \(H\) be such a maximizer.
The Rankin bound at \(1/3\) gives
\(\Psi(H,y)\le H^{1/3}\exp(o(\log X))\) uniformly, hence the
global maximum with polynomially large quotient must have
\(H\ge X^c\) for some fixed \(c>0\). At this selected height
one has the exact comparison
\[
             E(H';y)\le E(H;y)(H'/H)^\beta
                     \qquad\text{for every }H'>0 .
\]
This is stronger than comparison only to shorter heights.

For an actual pair gcd \(d\), define the true pair polynomial
\(G_d^\pm(\theta)=\sum_{x,y\in S(H,y),\,(x,y)=d}
e(\theta(x\pm y))\). Its squared norm consists of genuine
four-root records with overall gcd exactly \(d\).
After dividing by \(d\), multiply each primitive record by any
smooth integer \(g\le dT\). The resulting records all fit at
height \(TH\), and the new gcd \(g\) recovers the scale.
Thus, for either sign,
\[
       \|G_d^\pm\|_2^2\,\Psi(dT,y)\le E(TH;y)
                    \le T^\beta E(H;y).                 \tag{1}
\]
No coprimality has been inserted as a positive Fourier kernel.
The same scaling works after fixed actual marks \(p,q\) in the
two roots of a pair and retaining the pair mask
\((p u,q v)=1\). The scaled cofactor equation is then weighted by
\(p,q\), but its unrestricted count at height \(H'\) is at most
\(E(H';y)\) by Hölder and integer dilation invariance.

For \(L=\log X\), choose
\(0<\sigma<\tau<(3/2)(1-\beta)\) and \(T=\exp(L^\tau)\).
Products of \(\lfloor\log T/\log y\rfloor\) distinct top primes
give
\(\Psi(T,y)\ge T^{1-2\tau/3-o(1)}\).
Hence the original energy words in which an actual tested pair
has gcd \(\le D=\exp(L^\sigma)\) are \(o(E(H;y))\):
pair one side with the unsplit other side, sum the norms in
(1) over at most \(D\) possible gcds, and use
\(D T^{\beta/2}/\sqrt{\Psi(T,y)}=o(1)\).
The six pairings are available by rewriting the same real
additive equality as a sum equation or a difference equation.
This is a bound for the **literal** pair gcd. It may say
nothing about the corresponding pair after dividing out the
overall common gcd.

## 2. Why expansion does not pay the central common-gcd class

A literal primitive word \(w\), of maximum height \(M_w\), has
exact scale multiplicity \(\Psi(H/M_w,y)\) at height \(H\).
In normalized height coordinates its contribution is the
kernel \(e^{-\beta t}\Psi(e^t,y)\) at \(t=\log(H/M_w)\).
For \(t\) well below \(y^{1-\beta}\), expanding the maximum
height by a short factor gives genuine leverage because the
local smooth exponent is greater than \(\beta\).
Near the saddle \(t\asymp y^{1-\beta}\), the kernel is itself
near a maximum and the local exponent is \(\beta+o(1)\).
Expanding the height cannot uniformly give an extra logarithmic
gain in that central class.

Equivalently Tonelli gives the exact Mellin identity
\[
 \int_1^\infty E(H;y)H^{-\beta}\frac{dH}{H}
   =\frac{Z_y(\beta)}{\beta}
                   \sum_{\text{primitive }w}M_w^{-\beta},
 \qquad
 Z_y(\beta)=\prod_{p\le y}(1-p^{-\beta})^{-1}.
\]
In a primitive \(p\)-unit gap component, insisting that the
scaled word stays unit removes exactly the Euler factor for
\(p\); insisting on common \(p\)-divisibility costs the
corresponding \(p^{-\beta}\). Smooth scaling alone cannot
remove this central Euler mass. Also the mask
\(\mathbf1_{(d,e)=1}\) on two pair gcd labels is not positive
semidefinite (its submatrix on \(1,p\) is
\(\bigl(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\bigr)\)).
It cannot simply be inserted into the old positive Cauchy
while asserting that the Fourier energy still has the same
sign.

## 3. Exact high-order marking does not pay shared-prime pairs

For \(p\equiv3\bmod4\) and \(r=2^k\),
\(R_{p^r}(n^r)=\mathbf1_{p\mid n}\); here \(R\) is the
normalized primitive Ramanujan sum. For distinct positive
unit roots \(a,b\le H\), if \(p\mid a^r-b^r\), then
\(a=\pm b\bmod p\) because \((r,p-1)=2\).
LTE with \(p\nmid r\) gives
\(v_p(a^r-b^r)=v_p(a-b)\) or \(v_p(a+b)\) on the
respective branch. Taking \(r>1+\log_p(2H)\) therefore
kills the entire nontrivial unit-pair receiver exactly, including
the negative adjacent valuation layer, while a pair with both
roots divisible by \(p\) contributes \(+1\).

There is also a finite-stock algebraic version for any \(p\).
Choose a fixed even \(r_0\) so large that the largest magnitude
in any signed multiset of at most four distinct positive sizes
cannot be balanced by the remaining smaller sizes at power
\(r_0\) (choose \(2(H/(H-1))^{-r_0}<1\) for \(H>1\)).
Enlarge the exponent \(r\) in the residue class of \(r_0\)
modulo \(\varphi(p^j)\), choose \(r\ge j\), and let \(j\)
exceed the valuations by at least two of all nonzero signed
\(r_0\)-power sums of the unit roots of the finite stock.
Then a primitive additive \(p^j\)-orbit of \(e(n^r t)\)
exactly freezes the divisible substock and kills every
nonmatching signed multiset of unit roots. On real additive
equality the matching-unit case is just the original common
divisible substock or ordinary diagonal. This yields sharp
finite-algebra decoupling of the unit chirp; it cannot remove
the actual marked divisibility moments.

In particular for a literal retained stock with many marks in
each bank, keeping the actual per-mark polynomials
\(F_p(u)=\mathbf1_{pu\in A}/\omega_{\rm bank}(pu)\)
retains the **same** stock after summation over marks.
The mixed covariance then exactly counts true words with a
bank mark common to each of the two actual pairs. Its remaining
weight is realized by the actual product of the two pair-overlap
counts, rather than a guessed count of factors of a raw gap.
Low unit-chirp covariance therefore does not pay the genuinely
shared-prime inventory. Treating that weighted primitive overlap,
or using a genuinely signed receiver for it, is still required.
