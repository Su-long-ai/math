# Quadratic radius and the true fourth-power common content

18 December 2026 UTC. **Positive sector bounds for actual four
smooth roots, not a bound for the whole additive energy.**
The joint arithmetic sector below does not require a prescribed
thin menu of quadratic radii.

Freeze \(y\le C_1(\log V)^{3/2}\) and let \(H\) be at a fixed
polynomial scale in \(V\). Work in the [cross-coprime receiver](polylog-friable-energy-cross-coprime-reduction.md):
\[
 x-x'=z-z'=k\ne0,\qquad \gcd(xx',zz')=1,\qquad
 h=x-z=x'-z'\ne0,\qquad s=x+z'=x'+z.
\]
All four roots are in the real smooth stock up to \(H\).
Write
\[
 N=x^2+x'^2+z^2+z'^2=s^2+h^2+k^2,\qquad
 T_3=Cr=-hks ,
\]
where \(r\) is the [reduced reciprocal numerator](polylog-friable-energy-reciprocal-words.md)
and \(C=\gcd(k,xx'zz')>0\). The four roots are
\((s+h+k)/2,(s+h-k)/2,(s-h+k)/2,(s-h-k)/2\); the identities
below do not use half-integral values as actual roots.

## 1. Real gap and radius jointly address the words

For fixed actual \(h,N\),
\[
          (2x-h)^2+(2x'-h)^2=2(N-h^2)>0.
\]
The Gaussian norm has \(H^{o(1)}\) representations,
uniformly by the divisor bound. Recover \(z=x-h,\ z'=x'-h\);
parity, positive height and smoothness only restrict the
solutions. At each \(h\) let \(R(h)\) count all actual
first books \((x,z)\) on that signed difference.
If a set of at most \(U\ge1\) allowable values of \(N\)
is specified for each \(h\) **before selecting its hidden
books**, the restricted energy is bounded by
\[
  \sum_h \min(R(h)^2,H^{o(1)}U)
       \ll H^{o(1)}\sqrt U\sum_h R(h)
       \ll H^{2/3+o(1)}\sqrt U .
\]
Thus a genuine menu \(U<H^{1/6-\epsilon}\) per gap pays
with fixed slack. The multiplicity \(R(h)\) is not
the number of all possible integer gaps in \([-H,H]\).

One can make this a joint quadratic and reciprocal
reading. For each \(h\), prescribe polynomial-height
integers \(B>0,A\), and take
\[
 W=B(N-h^2)+A T_3/h=B(s^2+k^2)-Ask,\qquad
 \Delta_0=A^2-4B^2\ne0 .
\]
For each nonzero prescribed \(W=w\) use
\[
             (2Bs-Ak)^2-\Delta_0 k^2=4Bw .
\]
When \(\Delta_0>0\) is square, factor the nonzero right
side. Otherwise remove the square part of \(\Delta_0\)
and use the appropriate real or imaginary quadratic
integer ring. The nonzero norm has divisor-many ideal
factors, uniformly in the field. Both embeddings have
polynomial height. Real unit absolute values above one
are bounded away from one by the integral norm and
trace, leaving \(O(\log H)\) associates per principal
ideal. In the imaginary case the unit group has size at
most six. Hence there are \(H^{o(1)}\) pairs \((s,k)\)
per true \(h,w\). For \(w=0\) each of at most two real
lines gives at most one second book for a fixed first
book: \(s+k=2x-h>0\) is then fixed. This adds \(O(R(h))\)
and does not change the menu conclusion. The excluded
\(A/B=\pm2\) cases instead fix just one book and do not
have the claimed per-value fiber bound. The coefficients
and menu may depend on \(h\), but not on that word's
hidden books.

Neither quadratic fiber bound forces a small menu in
the general energy. The next section uses a different,
literal common divisor of the two projections.

## 2. The common odd factor of \(N\) and \(r\)

Put \(G=\operatorname{oddpart}\gcd(N,r)\).
For any odd prime power \(p^e\mid\gcd(N,T_3)\), some
one of \(h,k,s\) is zero modulo \(p\). If two were zero,
\(N\equiv0\bmod p\) would force all three zero and so
all four roots divisible by \(p\), impossible. The
unique divisible coordinate therefore absorbs the
whole \(p^e\) in \(T_3\). The other two are units with
ratio \(i\) satisfying \(i^2=-1\bmod p^e\).
This requires \(p\equiv1\bmod4\), and Hensel gives
exactly two such ratios. For example \(h=0,\ k=is\)
makes \(x=z=(1+i)s/2\) and
\(x'=z'=(1-i)s/2\equiv-i x\) modulo \(p^e\).
For \(k=0\) the same description pairs \(x=x'\);
for \(s=0\) the opposite pairs are \(x=-z'\),
\(x'=-z\). In every case each root is a unit multiple
of the first, all fourth powers are equal, and both
signs of one unit square occur. Thus \(p\nmid C\), and
\[
       G=\operatorname{oddpart}\gcd(N,T_3).
\]
The local zero coordinate can differ between distinct
primes of one true modulus. At 2 the sum \(s+h+k\) is
even. If any coordinate is odd exactly two are, so
\(v_2(N)=1\). If all are even the roots all have the
same parity and must all be odd; their square sum has
\(v_2(N)=2\). No odd-modulus conclusion uses 2.

## 3. Exact compatibility with the older square content

Let \(D_2\) denote the [old common odd squared content](polylog-friable-energy-distributed-square-content.md),
the odd part of the gcd of \(x^2-x'^2,x^2-z^2,x^2-z'^2\).
Then \((D_2,G)=1\): at an odd common prime for the
squared content all square residues would be the
same unit square, giving \(N\not\equiv0\).
If
\[
       F_4=\operatorname{oddpart}\gcd
              (x^4-x'^4,x^4-z^4,x^4-z'^4),
\]
then in fact
\[
                    F_4/(D_2G)\ \in\{1,5\}.              \tag{1}
\]
Divisibility \(D_2G\mid F_4\) was just proved. For the
reverse, fix \(p^e\mid F_4\). All roots are units,
since otherwise all vanish modulo \(p\). Normalize by
\(x\). At \(p\equiv3\bmod4\) the ratios are only
\(\pm1\) and \(p^e\mid D_2\). At \(p\equiv1\bmod4\)
they are in \(\{1,-1,i,-i\}\) modulo \(p^e\).
Lift them to the four Gaussian units, respecting the
choice of modular \(i\). The real equation
\(x+z'=x'+z\) makes the difference of the two Gaussian
unit-pair sums zero modulo \(p^e\). If that difference
is nonzero, its norm (computed from
\(0,\pm2,\pm2i,\pm1\pm i\) as the possible sums)
is in \(\{2,4,8,10,16\}\). Hence the only odd
prime-power exception is \(p^e=5\).
In exact Gaussian equality the unordered summands
agree unless the sum is zero. It follows that one
of \(h,k,s\) is zero modulo \(p^e\), and that the
two resulting squared values are either equal
(\(p^e\mid D_2\)) or opposite (\(p^e\mid G\)).
The conclusion uses the full local exponent.
Thus the product \(D_2G\) can be large even when each
individual content is below the old threshold.

## 4. Positive counting with the real fourth content

For **any** odd \(q\mid F_4\), all root residues are
units, and, fixing one, there are at most
\(4^{\omega(q)}\) possibilities for each other root
residue. This holds at odd prime powers as well.
Fix actual \(x,z\) first. Then \(q\) is recovered
among the divisor-many choices from the literal
nonzero \(x^4-z^4\), since \(h\ne0\). The third
root \(x'\) is in at most \(H^{o(1)}\) true APs
modulo \(q\) and \(z'\) is forced by the original
integer equation. Thus the count of words admitting
such a \(q\ge Q\) is
\[
           \ll H^{2/3+o(1)}(1+H/Q)^{1/3}.                 \tag{2}
\]
The flooring term also covers \(q>H\). This pays
\(Q>H^{3/4+\epsilon}\) with no smoothness assumption
on that actual divisor.

For a **true smooth** selector \(q\in[Q,yQ]\) on a
fixed strict polynomial subrange of \((1,H)\), the
three-coordinate hypergraph on \(x,x',z\) is a union
of \(H^{o(1)}\) unit-residue permutations in each
axis. Equivalently, each axis has degree at most
\(4^{2\omega(q)}\) after CRT. Hölder over the actual
residue edges and the [proved third occupancy bound](polylog-friable-energy-cubic-residue-fibres.md#1-fixed-higher-moments-of-real-residue-occupancy)
therefore give \(H^{1+o(1)}q^{-2(1+\rho)/3}\)
per real \(q\), where \(\rho>0\) is the *third*
moment saving. The actual smooth menu costs
\(H^{o(1)}Q^{1/3}\), by frozen Rankin with the
single-prime overshoot \(y\). The total marked count
is
\[
                      H^{1+o(1)}Q^{-(1+2\rho)/3}.        \tag{3}
\]
Nonunique real choices only overcount a positive
sector. Hence when the actual smooth part of \(F_4\)
has a prefix on this scale \(Q=H^\alpha\), the
threshold is \(\alpha(1+2\rho)>3/4\), not assumed
for arbitrary words. The same statements apply to
a selector from \(D_2G\) or from \(G\) alone.

## 5. Finite checks on actual words

At \(H=16384,\ y=47\) the top-dyad word
\((x,x',z,z')=(14283,10773,12500,8990)\)
has disjoint true across-shore prime supports,
\(h=1783,k=3510,s=23273,N=557131718,C=270\),
and \(r=-539444867\). Thus \(G=8177=13\cdot17\cdot37
>H^{3/4}\) and \(D_2=1\). The 13 branch uses \(k\),
while 17 and 37 use \(s\).

There is also a mixed example at \(H=8192,\ y=53\):
\((4617,6993,5332,7708)\) in the same coordinate order,
with factorizations \(3^5\cdot19,\ 3^3\cdot7\cdot37,\
2^2\cdot31\cdot43,\ 2^2\cdot41\cdot47\).
Here \(h=-715,k=-2376,s=12325,N=158062226,C=216\),
and \(r=-96936125\). The separate contents are
\(D_2=55\) and \(G=17\), both below \(H^{3/4}\), but
\(F_4=935>H^{3/4}\). The possible extra factor 5 in (1) also occurs at
this same height and cutoff: \((4293,4257,4292,4256)\)
has \(D_2=G=1\) and \(F_4=5\).
These finite checks only show the distinct arithmetic sectors
are nonempty. Neither
a large joint content nor a thin prescribed menu
has been forced on the unrestricted receiver.
