# Distributed square-residue content of actual four-root words

18 December 2026 UTC. **A positive subregion of S01, not a complete
energy bound.** The three prime-power lanes below can be large together
without a large common divisor of the two gaps alone.

Freeze \(y\le C(\log V)^{3/2}\) and work at a fixed polynomial-scale
height \(H\le V\), as in the [cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
All four roots belong to the same actual positive friable inventory
(or a subset), and all counts are upper bounds for the true ordered
words. We use \(H^{o(1)}\) uniformly on fixed polynomial height ranges.
Write
\[
 (x,x',z,z')=(x,x-k,x-h,x-k-h),\qquad
 s=x+z'=x'+z .
\]
Here \(k=x-x'=z-z'\ne0\), \(h=x-z=x'-z'\ne0\) and
\(\gcd(xx',zz')=1\). Indeed \(h=0\) would make \(x=z=1\) and
\(x'=z'=1\).

## 1. The exact three-address lift

For prescribed positive integers \(d\mid k,\ e\mid h,\ f\mid s\),
choose the actual \(x\) first. Next \(x'\) must satisfy
\(x'\equiv x\pmod d\) and \(x'\equiv-x\pmod{\gcd(e,f)}\):
the second constraint follows from \(z\equiv x\pmod e\) and
\(x'+z\equiv0\pmod f\). For fixed \(x,x'\), the actual \(z\)
lies in at most one class modulo \(\operatorname{lcm}(e,f)\),
and \(z'=x'+z-x\) is forced. Thus the two actual periods are
\[
 M_1=\operatorname{lcm}(d,\gcd(e,f)),\qquad
 M_2=\operatorname{lcm}(e,f),\qquad
 M_1M_2=\frac{def}{\gcd(d,e,f)} .
\]
The triple gcd divides \(2x\), while all four roots are congruent
to \(x\) at that gcd. Every prime dividing it is coprime to \(x\)
by cross-coprimality. Consequently \(\gcd(d,e,f)\) is 1 or 2,
and in the latter case all roots are odd. No independence of the
three moduli or an unproved equidistribution of the lifted stock
is required. The usual [true progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
gives
\[
 C_\perp(d\mid k,e\mid h,f\mid s)
 \ll H^{1/3+o(1)}(1+H/M_1)^{1/3}(1+H/M_2)^{1/3}.           \tag{1}
\]
The additive one in each capacity must be kept if that period
exceeds the height. An arbitrary menu of triples is not free.

## 2. Odd square content and its three disjoint lanes

Let \(D\) be the odd part of
\(\gcd(x^2-x'^2,x^2-z^2,x^2-z'^2)\), a positive integer since
\(x^2-x'^2\ne0\). Then
\[
 \boxed{\ D=
   \operatorname{oddpart}\big(\gcd(h,k)\gcd(h,s)\gcd(k,s)\big).\ } \tag{2}
\]
The gcds use absolute values. To prove this, let \(p^a\) be an odd
prime power at which all four squares agree. If \(p\mid x\),
all roots are divisible by \(p\), contrary to cross-coprimality.
Each of the three other roots is therefore \(+x\) or \(-x\)
modulo the **full** \(p^a\). The true identity \(x+z'=x'+z\)
leaves exactly these local sign possibilities:
\[
\begin{array}{c|c|c}
 (x',z,z')/x\pmod {p^a}&\text{two zero addresses}&
                              \text{remaining address is a unit}\\ \hline
 (+,+,+)&h,k&s\\
 (-,+,-)&h,s&k\\
 (+,-,-)&k,s&h .
\end{array}
\]
Indeed the difference of the two sign sums is 0, \(\pm2\) or
\(\pm4\); at an odd prime only zero can vanish. Conversely two
of the displayed address divisibilities imply the listed sign
pattern. At any odd prime at most two of \(h,k,s\) can be
divisible by that prime, by the triple gcd argument above.
This proves (2) prime power by prime power, without using a
corresponding formula or sign dichotomy at 2.

For each odd \(q\mid D\), assign every full \(p^a\Vert q\) to
one of the three lanes. If their pairwise coprime products are
\(q_{hk},q_{hs},q_{ks}\), take
\[
 d=q_{hk}q_{ks},\quad e=q_{hk}q_{hs},\quad f=q_{hs}q_{ks}.
\]
In (1) both periods are now the *same physical* \(q\), and
\(def=q^2\). There are only \(3^{\omega(q)}=H^{o(1)}\)
lane assignments (all \(q\) in question divide a nonzero
integer of magnitude at most \(H^2\)). CRT combines the local
signs into a unit multiplier for each root, not necessarily a
single global sign.

## 3. Counting thresholds, with and without a menu

* **Fixed \(q\).** Including every lane assignment, (1) gives
  \(H^{1/3+o(1)}(1+H/q)^{2/3}\).
  In particular a fixed modulus \(q\ge H^{3/8+\epsilon}\)
  gives a strict power below \(3/4\).
* **Arbitrary (even entirely rough) odd \(q\ge Q\).** Choose
  the actual \(x,x'\) first. The full \(q\) now lies on the
  divisor list of \(x^2-x'^2\ne0\), so there are only \(H^{o(1)}\)
  choices, including their sign patterns. Choose \(z\)
  from its actual class modulo \(q\), then force \(z'\).
  Thus the union costs
  \(H^{2/3+o(1)}(1+H/Q)^{1/3}\), giving a strict power for
  \(Q\ge H^{3/4+\epsilon}\). If a chosen anchor gap \(k\) or
  \(h\) also has \(y\)-smooth part \(\ge H^\eta\) for a fixed
  \(\eta>0\), the [smooth-gap pair theorem](polylog-friable-energy-smooth-gap-pairs.md)
  gives \(H^{2/3-\delta_\eta}\) actual anchor pairs for some
  \(\delta_\eta>0\). Recover \(q\) from the squares of that
  pair instead. This improves the corresponding threshold to
  \(Q\ge H^{3/4-3\delta_\eta+\epsilon}\) near the critical range.
* **A large \(y\)-smooth part of \(D\).** Suppose its height
  is at least \(Q=H^\nu\), with \(\nu\) in a fixed neighborhood
  of \(3/4\). By greedy factor-prefix truncation, one can
  take a true \(y\)-smooth \(q\mid D\) in \([Q,yQ]\). For a
  fixed \(q\) and lane assignment use
  [mixed-cell Theorem 1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
  with \(W=1\) and the real unit residue permutation
  \(x'\equiv\epsilon x\pmod q\). This counts the first pair by
  \(H^{2/3+o(1)}q^{-(1+\rho)/3}\) for some fixed \(\rho>0\);
  the last free root costs \(H^{o(1)}(H/q)^{1/3}\). In a
  macroscopic dyad this is the theorem directly. For
  inventory up to \(H\), let \(N_{U,r}\) be the actual
  per-residue occupancy in a height dyad at \(U\).
  For instance, for \(H^{2/3}\le q\le H^{5/6}\), the dyads
  \(U\ge H^{9/10}\) satisfy the theorem's fixed range
  margins. On smaller dyads the elementary
  \(\sum_rN_{U,r}^2\ll H^{o(1)}U^{1/3}(1+U/q)^{1/3}\)
  is already below the stated \(H\)-scale bound after
  shrinking \(\rho\le1/8\). Sum dyad vectors in \(\ell^2\)
  with only a logarithmic cost and apply Cauchy to the
  permutation. There are \(Q^{1/3}H^{o(1)}\) actual moduli
  in \([Q,yQ]\), counted once, and \(H^{o(1)}\) lane
  assignments per modulus. The result is
  \[
       H^{1+o(1)}Q^{-(1+\rho)/3},                        \tag{3}
  \]
  which pays \(\nu>3/[4(1+\rho)]\), including a nonempty
  fixed-power range below \(3/4\).

The two union arguments are independent; their savings are not
multiplied. There is no assumption here that the physical gaps
themselves are smooth.

## 4. Difference from one-gap and high-factor-content sectors

The two-gap common divisor uses only the \(hk\) lane. For
example, in a parameter diagram with all three lanes of
height \(H^{.26}\), each pairwise address gcd can have size
\(H^{.26}\) while \(q\) has size \(H^{.78}\). This is compatible
at the level of the address conditions with \(|h|,|k|\) around
\(H^{.70}\) and \(s\asymp H\); neither gap even has a divisor
above \(H^{.75}\). The address estimate does not impose either
of the auxiliary factor-matrix congruences of the
[high-factor-content bound](polylog-friable-energy-balanced-high-content.md).

A genuine finite example, with \(H=65536\) and frozen \(y=37\),
is \((x,x',z,z')=(45927,42237,42688,38998)\). The sorted
prime factors are respectively \(3^8\cdot 7\),
\(3^2\cdot13\cdot19^2\), \(2^6\cdot23\cdot29\), and
\(2\cdot17\cdot31\cdot37\). The shores have disjoint prime
supports. Here \(h=3239,\ k=3690,\ s=84925\), and the three
odd lanes are \(41,79,5\), giving \(D=16195\). Both gaps
are below \(H^{3/4}=4096\); the combined \(D\) is above it.
The actual gap product is \(11951910\), far below the maximum
\(H^2/16\) for this dyad. This example and the parameter
diagram illustrate the distributed condition only; neither
establishes asymptotic coverage or disjointness from every
previous subregion.

As an exact integer check, the address and odd-part identities,
including the \(2\)-case of (1), were checked on 70,485 strict
words (the complete interval up to 85, plus this example) and
6,286,828 true divisor triples. These checks are not evidence
for the missing bound on the general low-content words.
