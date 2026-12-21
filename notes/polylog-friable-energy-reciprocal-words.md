# Exact reciprocal addresses and two true reciprocal windows

18 December 2026 UTC. **Positive subregions of S01, not a bound
for the general fourth energy.** Every window below is prescribed
before choosing the remaining roots; none is asserted to contain
the general surviving contribution.

Freeze \(y\le C(\log V)^{3/2}\) and use a fixed polynomial-scale
height \(H\le V\) as in the [cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
Use the notation
\[
 h=x-z=x'-z'\ne0,\qquad k=x-x'=z-z'\ne0,\qquad
 s=x+z'=x'+z,\qquad P=xz,\quad P'=x'z'.
\]
For the exact numerator result the actual shores \((x,x')\) and
\((z,z')\) are cross-coprime: \(\gcd(xx',zz')=1\).
The two window estimates do not need this gcd restriction.
The literal reciprocal projection is
\[
 R=\frac hP-\frac h{P'}
   =\Bigl(\frac1{x'}+\frac1z\Bigr)
      -\Bigl(\frac1x+\frac1{z'}\Bigr)
   =-\frac{hks}{PP'} .                                      \tag{1}
\]

## 1. The reduced numerator alone is an address

Write \(R=r/v\) in lowest terms, with \(v>0\). Every one of
the four roots is coprime to both \(h\) and \(s\): use the
genuine cross-shore differences for \(h\), and the two
genuine cross-shore sums for \(s\). Put
\[
 g_R=\gcd(x,x'),\qquad g_B=\gcd(z,z'),\qquad
 g=g_Rg_B=\gcd(P,P').
\]
The two factors of \(g\) are coprime and divide \(k\).
The exact cancellation in (1) is
\[
        C_0=\gcd(k,PP')=g\,\gcd(g,k/g),\qquad
        r=-hs\,k/C_0,\quad v=PP'/C_0 .                      \tag{2}
\]
Indeed, consider a prime on either one of the two disjoint
shores. If the two valuations on that shore are unequal,
the valuation of the difference \(k\) is their minimum.
If they agree and equal \(e\), their total valuation
in \(PP'\) is \(2e\); truncating the valuation of \(k\)
at \(2e\) gives exactly the right side of (2).
This also holds at \(2\), without any unit-sign argument.

**For fixed nonzero \(r\), the number of these words is
\(H^{o(1)}\), even if the denominator is unspecified.**
First choose signed \(h\) and positive \(s\) from the
divisors of \(r\), since \(hs\mid r\). Independently,
\(g_R\mid s+h=x+x'\) and \(g_B\mid s-h=z+z'\), both positive
integers of magnitude at most \(2H\). After those choices
\(C_0/g\) is a divisor of \(g\). Recover \(k=-r C_0/(hs)\)
and then recover the four roots as
\[
   (x,x')=(s+h\pm k)/2,\qquad (z,z')=(s-h\pm k)/2.
\]
Choose only integral, positive and admissible data. All
divisor menus have polynomial height because \(|r|\le2H^3\).
No menu for \(v\) was used. This is a different projection from
the normalized product difference \(\Delta/s^2\) of the
[square lock](polylog-friable-energy-normalized-product-square-lock.md);
nor is this merely an inverse after fixing an entire projective
fraction. At long \(h,k,s\) and subpower \(g\), (2) allows
numerators near \(H^3\) and denominators near \(H^4\).

One genuine compact menu is arithmetical rather than a short
determinant range. Take a frozen \(y_0\le C_1(\log H)^\kappa\)
with \(1<\kappa<4/3\), allowing any fixed \(C_1>0\). Suppose the
entire part of \(|r|\) supported on primes \(>y_0\) is at most
\(H^\gamma\). At \(\sigma=1-1/\kappa\), the Rankin Euler
factor at \(y_0\) is \(H^{o(1)}\). The unsigned numerator
menu, then also the signed menu up to a factor two, costs
\[
 \sum_{m\le H^\gamma}\Psi(2H^3/m,y_0)
       \ll H^{3(1-1/\kappa)+\gamma/\kappa+o(1)}.             \tag{3}
\]
Together with (2) this pays \(\gamma<3-9\kappa/4\), with
fixed strict slack. It allows the full numerator height.
There is no claim that actual numerators satisfy this
additional low-bank condition.

## 2. The normalized real window

Place all four actual roots in \([H/2,H]\).
For each fixed first root \(x\), prescribe a real center
\(\lambda_0(x)\) for \(R/h=1/P-1/P'\). Require
\[
        |R/h-\lambda_0(x)|\le L,\qquad U=L H^3 .
\]
On polynomial scales with \(U\) near \(H^{1/4}\) there is
a fixed \(\rho>0\) such that the count is
\[
       H^{2/3+o(1)}U^{1/3}(H/U)^{-\rho/3}.                  \tag{4}
\]
To see this, fix \(x\) and let \(z\) vary. The exact graph
\(z'=F(z)\) fixing the prescribed center is given by
\[
 F(z)(F(z)+x-z)=\frac{xz}{1-\lambda_0(x)xz}.
\]
For an approximate hit, the denominator is bounded above
and away from zero because both actual products are
comparable to \(H^2\) and \(L=o(H^{-2})\).
The exact positive root \(F(z)\) lies within \(O(U)\) of
the actual \(z'\): the derivative of the reciprocal product
in \(z'\) has magnitude comparable to \(H^{-3}\) on the
slightly enlarged physical dyads. Extending to those dyads
also handles approximate hits on the original boundaries.
On that graph
\[
 F'(z)=\frac{F(z)+x/(1-\lambda_0(x)xz)^2}{2F(z)+x-z}
                  \asymp 1 .
\]
The relevant graph is a bounded number of branches; after
clearing the nonzero denominators the enlarged dyad conditions
have bounded-degree endpoints. On each branch the two true
\(z,z'\) stocks, binned at real length \(U\) and integer
modulus \(1\), have a bounded-degree relation.
[Mixed-cell Theorem 1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
therefore gives \(H^{1/3+o(1)}U^{1/3}(H/U)^{-\rho/3}\)
pairs for this \(x\). The true \(x'\) is forced by the
original equality. Sum the \(H^{1/3+o(1)}\) choices of \(x\)
to prove (4). In particular \(U=H^{1/4+\epsilon}\) is
permitted for a sufficiently small fixed \(\epsilon>0\).

## 3. The literal real window at macroscopic span

Again use one physical dyad, now on an oriented branch with
\(h\ge cH\) for a fixed \(c>0\), \(k\ge0\), and \(x\)
the outer maximal root. For the window counting only,
one may interchange the two middle roots if needed to
place the larger nonnegative gap in \(h\): (1) is symmetric
in the two middle roots, and no gcd claim is transferred
through an interchange of shores. Prescribe \(R_0(x)\)
depending at most on the first true outer root \(x\), and
impose
\[
             |R-R_0(x)|\le L,\qquad U=L H^2 .
\]
For some fixed \(\epsilon,\delta>0\), one may take
\(U=H^{1/4+\epsilon}\) and the count is
\(O(H^{3/4-\delta})\) on this macroscopic branch.

Let \(\omega=x'-z=h-k\). There is an exact real identity
\[
 R=R_*(x,z')+\frac{4\omega^2}{s(s^2-\omega^2)},\qquad
 R_*(x,z')=\frac4{x+z'}-\frac1x-\frac1{z'} .                \tag{5}
\]
The gap \(x-z'=h+k\) is macroscopic, so
\[
 \partial_{z'} R_*(x,z')=
 \frac{(x-z')(x+3z')}{(z')^2(x+z')^2}\asymp H^{-2}.
\]
This derivative need not hold near coincident outer roots.

For the combined range \(|\omega|\le (UH)^{1/2}\),
(5) puts \(z'\) in a real window of width \(O(U)\) once
\(x\) is fixed. With \(x,z'\) fixed, the true middle root
\(z\) is in a real interval of width \(O((UH)^{1/2})\)
around \(s/2\), and \(x'=s-z\) is forced. This gives
\(H^{1/2+o(1)}U^{1/2}\) words.
For the remaining dyads \(|\omega|\asymp S\),
\((UH)^{1/2}<S\le H^{1-2\epsilon}\), the outer window
has width \(O(U+S^2/H)\). At fixed outer roots, the
derivative of (5) in \(\omega\) has magnitude
\(\asymp S/H^3\) on each sign branch. Thus the middle
window has width \(O(\min(S,UH/S))\).
The product of the two widths is \(O(US)\).
Choosing the first root and using the true
[progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
on the other two windows costs \(H^{1/3+o(1)}(US)^{1/3}\).
Both bounds are strictly below \(H^{3/4}\) for the
indicated \(U\) and fixed small \(\epsilon\).

Finally suppose \(S>H^{1-2\epsilon}\). After fixing \(x\),
use the actual implicit curve \(z'=F(z)\) of **exact**
reciprocal value \(R_0(x)\). The derivative in the solved
coordinate is \(1/(z')^2-1/(x')^2\asymp H^{-2}\) since
\(x'-z'=h\ge cH\). An approximate point is within \(O(U)\)
of this graph in that coordinate, allowing the exact
graph to extend in slightly enlarged dyads. Its exact
implicit derivative is
\[
 F'(z)=\frac{F(z)^2}{z^2}\,
       \frac{(F(z)+h)+z}{(F(z)+h)+F(z)}\,
       \frac{(F(z)+h)-z}{h},\qquad h=x-z .
\]
The last numerator differs from the physical \(\omega\)
by \(O(U)\ll S\), so \(|F'|\asymp S/H\) with fixed sign
on each branch. These ranges form \(O(1)\) graph
components: the exact equation gives \(F(F+h)\) as
a rational function of \(z\) of fixed degree, and at
any endpoint \(h,F,F+h\), or \((F+h)-z\) is at a
fixed boundary value. After clearing denominators
these endpoint equations have bounded degree. A
boundary equation that is identically zero cannot
increase the component count.

Use true physical bins of length comparable to \(UH/S\)
for \(z\) and \(U\) for \(z'\). The actual graph plus
the \(O(U)\) error gives bounded degrees in both
directions, including on decreasing branches. The
two real mixed-cell resolutions are \(S/U,H/U\),
both within fixed polynomial margins at height \(H\)
(for instance exponents in \([.70,.80]\) for small enough
\(\epsilon\)). Again \(x'\) is forced. Theorem 1 gives
the aggregate bound
\[
 H^{2/3+o(1)} U^{1/3}(H/S)^{1/6}
                            (HS/U^2)^{-\rho/6}.
\]
Its exponent is at most
\(3/4+2\epsilon/3-\rho(1.5-4\epsilon)/6+o(1)\).
Taking \(0<\epsilon\le\min(.01,\rho/8)\) leaves a
strict margin; the logarithmic \(S\)-dyads are harmless.
This proves the literal window bound. Its width \(L\)
is not the normalized window width in (4).

## 4. Two exact integer checks

* For the literal geometry take \(H=8192\), frozen \(y=41\),
  and \((x,x',z,z')=(7752,6750,6293,5291)\).
  The roots are \(2^3\cdot3\cdot17\cdot19\),
  \(2\cdot3^3\cdot5^3\), \(7\cdot29\cdot31\), and
  \(11\cdot13\cdot37\), with disjoint cross shores.
  Here \(h=1459,k=1002,s=13043,\omega=457\).
  For the fixed center \(R_0=-1/(12H)\) the exact
  value satisfies \(51<H^2|R-R_0|<52\) and the
  word lies in the quadratic range of (5) at \(U=52\).
  Both physical gaps are long and the outer span
  is not near the full dyad width.
* For the numerator take \(H=65536\), frozen \(y=53\),
  and \((x,x',z,z')=(48013,38663,44944,35594)\).
  Their factorizations are \(7\cdot19^3\), \(23\cdot41^2\),
  \(2^4\cdot53^2\), and \(2\cdot13\cdot37^2\).
  The actual \(h=3069,k=9350,s=83607\) give
  \(g=C_0=2\), and
  \[
    |r|=1199557703025
       =3^3\cdot5^2\cdot11^2\cdot17\cdot29\cdot31^3 .
  \]
  This is a genuine low-bank numerator with frozen \(y_0=31\)
  (a fixed constant multiple of the indicated polylogarithmic
  scale), not a short-deficit or coincident-root example.

The examples illustrate that the addressed regions can contain
actual friable words with long physical gaps. They do not
establish coverage. In particular neither the ordinary
fourth moment nor the remaining long-ratio tensor interaction
is estimated by these window or menu bounds.

## 5. Short centered reciprocals at either actual modulus

Use the original positive strict word \((a,a+h,c,c+h)\), where
\(0<a<c\), \(k=c-a>0\), and
\(\gcd(ac,(a+h)(c+h))=1\). The four endpoints remain in the
complete stock with frozen cutoff. Let \(S=a+c+h\) and take
\(M=h\ge2\) or \(M=S\). Both \(a,c\) are units modulo \(h\) by
the two true differences, and modulo \(S\) by the two true
cross-shore sums. Let \(j\) be the centered integer residue of
\(a^{-1}-c^{-1}\pmod M\), using \((-M/2,M/2]\) at a tie.
For this section the new gate is \(0<|j|\le H^\gamma\).

In either case \(M\mid jac-k\). The integer on the right is not
zero: \(0<k<ac\), so \(j\le0\) makes it negative and \(j\ge1\)
makes it positive. After fixing the two genuine observed roots
\(a,c\) and the signed \(j\), its polynomial-height divisor menu
has size \(H^{o(1)}\). A positive divisor recovers the actual
\(h=M\) or \(h=M-a-c\), hence both other roots in the original
orientation. Keep only the positive, fully friable, strict
cross-coprime completions meeting the stated gate. The constant
union over the two true moduli therefore costs
\[
                     H^{2/3+\gamma+o(1)}
\]
in the unweighted complete stock. In particular \(\gamma<1/12\)
gives a strict saving below \(3/4\). The excluded \(h=1\) or
\(j=0\) on the difference axis is the elementary \(h\mid k\)
case (fix \(a,c\), then choose a divisor of \(k\)); \(j=0\)
cannot occur for \(S>k\). Nonunit residues are not present
under the original gate. No axis swap is used.

**Absolute payment at the sample sparse time.** Keep the original
squarefree palette \(B(L^{-b})\), \(L=\log V\),
\(b\in[.0669,.0671]\), \(\alpha=1/3-s\), \(s=2b/3\),
and the [same finite \(X_B,d\nu\)](polylog-friable-energy-strict-singleton-band-feedback.md)
with \(\lambda=.748\). Fix a macro height range \(V^{a_0}\le H\le V\),
\(a_0>0\). For the upper-shore gcd \(g_+=\gcd(a+h,c+h)\),
the component \(g_+>H^\zeta\), \(\zeta>0\) fixed, is already paid
by the [original power moment (Z*)](polylog-friable-energy-sparse-fixed-shape-stars.md#a-quantitative-power-moment-for-the-original-gcd-tail)
in this same normalization. Do not add that saving to the
remaining component.

On \(g_+\le H^\zeta\) use actual dyads \(H^u,H^v,H^w,H^z\)
for \(a,c,a+h,c+h\), respectively. Their exponents lie in
\([0,1]+o(1)\); positivity gives \(w\ge u,\ z\ge v\) up to
dyadic errors. Since the two actual shores have disjoint prime
supports, the literal Bernoulli weight splits across the shores.
The upper-shore weight is at most \(H^{-s(w+z-\zeta)+o(1)}\),
by squarefreeness and the true radical \((a+h)(c+h)/g_+\).
For the visible shore, write \(a=gx,c=gy\) with its actual gcd
\(g\). The three supports of \(g,x,y\) are disjoint on the actual
squarefree records. Summing the two positive cofactor weights
by frozen Rankin and then summing \(g\) gives at most
\[
 H^{\alpha(u+v)+o(1)}
 \sum_{\substack{g\le H\\g\ {\rm friable}}}g^{-2\alpha-s}
 \ll H^{\alpha(u+v)+o(1)} ,
\]
since \(2\alpha+s>1/3\). The divisor recovery uses both true
roots before any positive enlargement. The first-shore bound
and the upper-shore weight are thus on the same actual words.
Summing the dyads and the short signed menu gives expected
unscaled count
\[
                  H^{\,2/3-4s+\gamma+s\zeta+o(1)} .
\]
For \(\gamma=.259,\ \zeta=.00003\) the worst exponent is
\(.747268005\ldots<.748\). Use \(X_B\ge1\) on this absolute
branch before taking the expectation in the real finite height
integral. The already paid large-gcd branch uses (Z*) instead.
Together they give fixed-power small original normalized mass
of this sector. There is no \(Q_B\) gate or extra lower-root
cut.

These are short **modular** reciprocals at the original difference
or true sum, not the fixed real windows or reduced numerator in
the earlier sections. For finite checks take \(H=2^{20}\), \(V=H^3\)
and \(y=\lfloor(\log V)^{3/2}\rfloor=268\). The strict squarefree
word \((337485,551827,717547,931889)\) has centered residues
\(20,396092\) at \(h=214342,S=1269374\), respectively; the word
\((295507,475553,687489,867535)\) has residues \(-36690,20\)
at \(h=180046,S=1163042\). The six pair gcds in each are \(1\).
Thus each small-residue predicate can occur without the other
in the genuine frozen stock. These checks do not establish
asymptotic mass or force the reciprocal gate on any general thick
row. S01 remains open.

