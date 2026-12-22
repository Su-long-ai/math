# Smooth content on the opposite diagonals of an actual four-root word

**An unconditional bound for a specified strict cross-coprime sector,
not an S01 bound.** The condition is large actual divisor content, not a
prescribed window on a fitted parameter. It is not forced in the
remaining four-root count.

Let \(1\le H\le V\) be a fixed polynomial scale, freeze the prime
bank \(B\subseteq[2,y]\), \(y\ll(\log V)^{3/2}\), and take \(A\subseteq[1,H]\)
from the corresponding complete friable stock (or squarefree stock).
Assume that the complete quotient stock for the **same bank** has
Rankin bound \(\Psi_B(U)\ll H^{o(1)}(1+U)^\alpha\), for \(0<\alpha<1\)
fixed and \(U\le Hy\). Here “quotient stock” means all genuine
\(B\)-friable integers, or all genuine squarefree \(B\)-friable
integers in the squarefree case, not the subset \(A\).
This assumption follows respectively from a subpower
\(\prod_{p\in B}(1-p^{-\alpha})^{-1}\) or
\(\prod_{p\in B}(1+p^{-\alpha})\).
In the full bank, \(\sum_{p\le y} p^{-1/3}\ll y^{2/3}/\log y\)
gives the subpower Euler bound at \(\alpha=1/3\). For the good sparse
squarefree clock bank use its own \(\alpha_b=(1-2b)/3\) and the
[actual-bank Rankin bound](polylog-friable-energy-smooth-gap-pairs.md).

For the true positive word write
\[
 (x,y_1,u,v)=(a,a+k,a+h,a+h+k),\qquad
 h,k>0,\qquad \gcd(xy_1,uv)=1,\qquad S=x+v=y_1+u.
\]
In particular \(h\ne k\): otherwise \(y_1=u\ge2\) contradicts
cross-coprimality. No exchange of \(h,k\) or of the two coprimality
orientations is made. Put
\[
 D_-=\gcd(xv,|u-y_1|),\quad D_+=\gcd(y_1u,v-x),\quad
 G=\gcd(xy_1uv,|h^2-k^2|).
\]

## Exact divisor recovery and the count

One has \(G=D_-D_+\). A prime dividing \(u-y_1\) cannot divide
\(y_1u\), since \(\gcd(y_1,u)=1\); a prime dividing \(v-x\)
cannot divide \(xv\), since \(\gcd(x,v)=1\). If a prime contributes
to either gcd then it contributes to only that one and the full
valuation in \(G\) is the corresponding minimum. In particular
\(D_-,D_+\) are coprime. They are also odd. If any root is even,
the equal-sum relation gives an even number of even roots and
cross-coprimality places them on just one physical shore. Thus
both diagonals have odd difference. If no root is even, the
root products are odd.

Choose the actual \(y_1,u\) first. The divisor menus
\(D_-\mid |u-y_1|\) and \(D_+\mid y_1u\) are now fixed, of
total size \(H^{o(1)}\); both right-hand sides are nonzero.
Since \(x,v\) are coprime, write \(D_-=d_xd_v\) with
\(d_x\mid x,d_v\mid v\), at an additional divisor-many cost.
Then the actual \(x\) must satisfy
\[
 x\equiv0\pmod{d_x},\qquad
 x\equiv S\pmod{d_v},\qquad 2x\equiv S\pmod{D_+}.
\]
These combine into one class of modulus exactly \(G\).
The class need not be a unit; the condition \(0<k\le W\)
places \(x\) in the fixed interval \([y_1-W,y_1)\), and
\(v=S-x\) is forced.

For the nonunit case let \(g\) be the gcd of the residue and
modulus. When the class contains an actual root, \(g\mid x\),
so \(x/g\) is in the genuine quotient stock of the **same** bank.
The new modulus is \(G/g\), the class is a unit, and interval
length and modulus both divide by \(g\). For an interval-to-modulus
ratio \(J=W/G\ge1\), either \(x/g<J\) (ordinary Rankin), or take
an actual divisor of \(x/g\) between \(J\) and \(yJ\) by multiplying
its prime factors up to the first crossing. This divisor is a unit
at the reduced modulus; each fixed divisor permits \(O(1)\)
actual integers in the interval. Rankin counts that menu by
\(H^{o(1)}(1+J)^\alpha\). When \(J<1\) the original class itself
has \(O(1)\) integers. The bound is uniform in the translated
interval and in every actual anchor.

Consequently, for fixed \(W\le H\) and \(R\ge1\),
\[
 \#\{(x,y_1,u,v):0<k\le W,\ G\ge R\}
 \ll H^{2\alpha+o(1)}(1+W/R)^\alpha.                 \tag{1}
\]
In particular there is **no additional divisor-bank factor**
for the possible actual values of \(G\).

* At \(b=.067,\ \alpha=.288666\ldots,\ W=H^{.85},\ R=H^{.80}\),
  (1) is \(H^{.591766\ldots+o(1)}\), strictly below the local
  \(H^{.598}\) budget at \(\lambda=.748\) and \(W/H=H^{-.15}\).
  It does not control the short-horizontal count for smaller \(G\).
* With the full bank, \(W=H,\ \alpha=1/3,\ R=H^{3/4+\epsilon}\),
  (1) gives exponent \(3/4-\min(\epsilon/3,1/12)+o(1)\),
  with saturation at \(2/3\) if \(R\ge H\). The large-\(G\)
  condition remains necessary for this application.

The condition does not require a large gcd of any pair of roots.
Also \(G\) is coprime to the odd common-square content in the
[distributed square-content count](polylog-friable-energy-distributed-square-content.md):
a prime dividing all three differences of squares and any root
would divide all four roots. In fact any prime of \(G\) is a unit
on the true \(h,k,S\) addresses: it is odd, divides exactly one
diagonal's difference and the opposite diagonal's product, and
\(\gcd(xy_1,uv)=1\). The old fixed-modulus square lanes and the
[six-pair gcd trim](polylog-friable-energy-marked-six-pair-gcds.md)
therefore do not supply this modulus. These comparisons distinguish
the inputs, not the total regions of all existing payments.

For a finite nonemptiness check take \(H=2^{18}\) and \(y=93\).
The squarefree roots \((40843,45843,91031,96031)\) factor as
\(11\cdot47\cdot79,\ 3\cdot7\cdot37\cdot59,\ 29\cdot43\cdot73,\
13\cdot83\cdot89\). All six pair gcds are one,
\(h=50188,\ k=5000\), and
\((D_-,D_+)=(11297,1533)\), so \(G=17318301\).
The two components have individual exponents about \(.7480,.5879\)
relative to \(H\), below the sample's single-modulus local threshold
\(.7784\); their true combined modulus passes it. This is a finite
check of the joint predicate, not evidence of asymptotic coverage.

## A new, disjoint modulus from two products of pair sums

**This section pays large joint content, not the unrestricted S01
receiver. It does not use a near-critical hypothesis on the actual
energy.** Keep the roots and orientation of (1), and write
\[
 b=u=x+h,\quad c=y_1=x+k,\quad d=b-c=h-k,\quad S=b+c=x+v .
\]
Thus \(d\ne0\), \(|d|<S\), and we use the same two actual middle
roots \(b,c\) throughout. Define
\[
 T=\big(\gcd(S^2-h^2,S^2-k^2)\big)_{(6)},\qquad
 D_2=\operatorname{oddpart}\big(\gcd(h,k)\gcd(h,S)\gcd(k,S)\big),
 \quad R=\operatorname{oddpart}\gcd(S^2+h^2+k^2,hkS).
\]
Here the subscript \((6)\) removes all powers of 2 and 3. \(D_2\)
and \(R\) are the old [square content](polylog-friable-energy-distributed-square-content.md)
and [quadratic radius content](polylog-friable-energy-radius-fourth-content.md),
respectively. Retain the \(G=D_-D_+\) of (1). Put
\[
                       M=T D_2 R G .
\]
For an original window \(0<k\le W\le H\) and every real \(Z\ge1\),
the genuine words with \(M\ge Z\) satisfy
\[
  \#\{0<k\le W,\ M\ge Z\}
           \ll H^{2\alpha+o(1)}(1+W/Z)^\alpha.              \tag{2}
\]
The hypotheses on the frozen bank and quotient stock are those of
(1). The new modulus \(T\) may be entirely rough. No modulus menu
is presumed preselected.

### Recovery of the new factor

At any \(p^e\mid T\) with \(p>3\), if \(p\mid S\) then \(p\mid
h,k\) and \(2x=S-h-k\) gives \(p\) in all four roots, which is
forbidden. Hence \(S,h,k\) are units and \(h,k\) are each either
\(+S\) or \(-S\) modulo the full \(p^e\), by factoring the
difference of two squares. In particular every root is a unit
at \(p\): twice each root is one of \(\pm S,\pm3S\) modulo \(p\).
This also shows that \(T\) is precisely the part of
\(\gcd(h(S^2-k^2), k(S^2-h^2))\) having no prime factor in
\(6hk\). These are two genuine cubic readings of the same word.

The difference of the two signs gives
\[
                    T\mid |d(d-2S)(d+2S)| .               \tag{3}
\]
All three factors are nonzero. The full prime power lies in
exactly one factor of (3), because \(S\) is a unit at \(p>3\).
After fixing \(b,c\), enumerate \(T\) only as an actual divisor
of (3), an \(H^{o(1)}\) menu. At each prime power
\(h=b-x=\pm S\) allows at most two residues for \(x\);
the constraint on \(k\) can only remove choices. CRT therefore
gives at most \(2^{\omega(T)}=H^{o(1)}\) classes modulo the
whole \(T\), regardless of how it splits across the three lanes.

### Use all four contents with the same two anchors

At each odd prime of \(D_2\) exactly two of \(h,k,S\) vanish
modulo that prime. At each odd prime of \(R\) exactly one
vanishes, and the remaining two are units with ratio squaring
to \(-1\). The latter assertion follows from the displayed
definition of \(R\): two zero coordinates force all three zero
and contradict cross-coprimality. At a full prime power of
either content the same lanes apply. All roots are units for
\(D_2\), since their squares agree and they cannot all vanish.
They are units for \(R\) as well, since a sum or difference of the
remaining two units cannot vanish when their ratio squares to
\(-1\) at an odd prime. Thus \(D_2,R\) are coprime to \(G\)
(which divides the root product) and to each other. The new
factor \(T\) is coprime to \(D_2,R\) by its unit addresses
\(h,k,S\), and to \(G\) by its unit roots. In particular the
product in \(M\) does not charge the same prime twice.

With \(b,c\) still fixed, \(D_2\) lies on the divisor list of
\(dS\): the \((h,k)\) lane divides \(d\), and the other two
lanes divide \(S\). For each full prime power, assign its one
lane and solve for \(x\) by \(h=b-x=0\) or \(k=c-x=0\)
modulo that power. For \(R\), a prime power in either the
\(h=0\) or the \(k=0\) lane divides \(S^2+d^2\), while the
\(S=0\) lane divides \(S\). Hence enumerate \(R\) from the
nonzero \(S(S^2+d^2)\). The first two lanes again specify a
linear residue for \(x\). In the \(S=0\) lane use
\(h^2+(h-d)^2=0\) modulo the prime power. Its roots are simple
modulo the odd prime: \(h,k=h-d\) are units and \(h+k\ne0\)
there. This leaves at most two residues on that lane. The
recovery and residue class for \(G\) are exactly those before
(1) and use the same middle roots. Each number being factored
has polynomial height, and all lane and residue menus therefore
cost \(H^{o(1)}\) in total.

These residue conditions give \(H^{o(1)}\) classes modulo
\(M\) with \(b,c\) fixed. Choose the true \(x\) in
\([c-W,c)\), then force \(v=S-x\). The class may be nonunit
because of \(G\); if it contains an actual smooth root, divide
by the gcd of its residue and \(M\), which is a true divisor
of that root. The interval length and its modulus divide by
the same factor, preserving \(W/M\). Apply the same uniform
progression bound as in (1), including \(O(1)\) when \(M>W\).
There are \(H^{2\alpha+o(1)}\) genuine anchor pairs. This
proves (2); no original coprimality orientation was exchanged.

### Fixed-power ranges and checks

For the full bank, \(\alpha=1/3\) and \(W=H\); a fixed slack
\(Z=H^{3/4+\epsilon}\) gives exponent
\(3/4-\min(\epsilon/3,1/12)+o(1)\). This requires large
**joint** content, not any one of the four parts by itself.
For an actual sparse bank satisfying the same quotient-stock
hypothesis with \(\alpha=(1-2b_{\rm time})/3\), at clock exponent \(b_{\rm time}=.067\) and \(W=H\)
the exponent at \(Z=H^{.42}\) is \(.74476+o(1)\), below
\(.748\) without presuming an energy envelope. The exact
strict boundary at this \(\alpha\) and target is
\( \log_H Z > 3-.748/\alpha=.40877598\ldots\), with fixed slack
to absorb the subpower factors. This is a pointwise stock
bound, not a claim about which bank or word occurs in the
original random-clock receiver.

Two finite checks use \(H=16384,\ y=75\) (a fixed cutoff
multiple), with all four roots squarefree and pairwise
coprime. In the order \((x,b,c,v)\):
- \((4757,8323,8385,11951)\) has \(T=31\cdot109\).
  The two factors lie in different lanes of (3);
  \(D_2=R=1,\ G=3\).
- \((4453,7337,11005,13889)\) has \(T=131\),
  \(D_2=63,\ R=G=1\). Neither \(T\) nor the old joint
  content reaches \(H^{3/4}\), whereas \(M=8253\) does.

The checks show actual nonemptiness, not asymptotic prevalence.
The subregion is different from a small prescribed reduced
ratio of the two readings: (3) recovers their common factor
without requiring their cofactor ratio to have small height.
No argument forces a general strictly coprime word, or a
positive fraction of the unresolved mass, to have large \(M\).

## Add the two actual same-shore gcds to the same progression

This enlarges the paid **absolute** subregion, not the unrestricted
S01 bound. Keep the true positive addresses \(h,k\), the *same*
middle anchors \(b=x+h,\ c=x+k\), and \(d=S-x=x+h+k\) as above.
Write
\[
 A=(x,c),\qquad B=(b,d),\qquad M_*=MAB,\qquad M=T D_2 R G .
\]
The fixed palette, input height and original orientation are
unchanged. Both extra labels are recovered from the already fixed
anchors: \(A\mid c,\ B\mid b\). Since \(A\mid k,\ B\mid k\)
and the original two shores are coprime, \((A,B)=1\) and
\(AB\mid k\). No prime of \(T,D_2,R\) divides a root.
The primes of \(G\) are units on \(k\), so \((AB,M)=1\).
The full additional residue conditions are
\[
 x\equiv0\pmod A,\qquad x\equiv S\pmod B .
\]
Thus each old class modulo \(M\) lifts to one class modulo
\(M_*\). The actual \(A,B\) menu costs only \(\tau(b)\tau(c)\),
and each of the old menus uses the same two anchors. This is one
CRT count, not a product of upper bounds for two sets of words.

In the original window \(0<k\le W\), \(x\) still belongs to
\([c-W,c)\), and choosing it forces \(d=S-x\). The previously
established nonunit AP normalization applies to the *whole* modulus:
if a class is \(r\) modulo \(M_*\), put \(q=(r,M_*)\), divide an
actual smooth root by \(q\), and divide both length and modulus by
\(q\). The progression scale remains \(W/M_*\). Consequently
\[
 \#\{0<k\le W,\ M_*\ge Z\}
       \ll H^{2\alpha+o(1)}(1+W/Z)^\alpha .                    \tag{4}
\]
The uniform quotient-stock hypotheses for \(\alpha\) are those in
(1). In particular the full frozen bank gives a fixed-power
payment for \(W=H,\ Z\ge H^{3/4+\eta}\), \(\eta>0\) fixed. On
a qualifying actual sparse bank with \(\alpha=.288666\ldots\),
the boundary for exponent \(.748\) is
\(\log_H Z>3-.748/\alpha=.40877598\ldots\), with fixed slack.
A finite full-bank illustration at \(H=2^{20},y=61\) is
\((x,b,c,d)=(675697,760461,749791,834555)\): all four roots are
squarefree, the cross-shore gcd is one, \(h=84764,\ k=74094\),
\(M=385,\ (A,B)=(53,3)\), and \(M_*=61215\).
The individual exponents of \(M\) and \(AB\) are about
\(.4294,.3656\), whereas their joint exponent is \(.7951\).
This illustrates the two conditions separately falling below their
respective large-content scales; it does not show asymptotic coverage
or independence from every other local bound.

**Literal squarefree weight on a prescribed true height.** This is
a separate absolute estimate, not thinning the bank in (4) a second
time. Put \(L=\log V,\ t=L^{-b_0},\ s=2b_0/3\), and
\(\alpha=1/3-s\), with \(b_0\) in a fixed compact neighborhood
of \(.067\). On the full allowed squarefree stock let
\(f(n)=t^{\omega(n)}\), zero off that stock. For each original strict
word, the four supports of \(b,c,x/A,d/B\) are disjoint by
squarefreeness, the exact gcds and the original cross-shore gate.
Its literal union weight is therefore exactly
\(f(b)f(c)f(x/A)f(d/B)\).
The first two sums cost \(H^{2\alpha+o(1)}\) by weighted Rankin
at the same frozen \(y\). Also, \(f(n)\le n^{-s+o(1)}\) because
every prime of \(n\) is at most \(y\). On an actual dyad with
\(A=H^{g_1+o(1)},B=H^{g_2+o(1)},M=H^{m+o(1)},W=H^w\),
and all four roots at least \(H^{1-\varepsilon}\), the macro
suffix weights and the **unweighted** full-stock AP cap after CRT
give the exponent
\[
 2\alpha-s\big[(1-\varepsilon-g_1)_+
                 +(1-\varepsilon-g_2)_+\big]
          +\tfrac13(w-m-g_1-g_2)_+ .                          \tag{5}
\]
Here \(u_+=\max(u,0)\); retain it when the progression has width
less than one. The admissible positive mask may restrict the anchors
or words further. At \(b_0=.067,\ w=1,\ g_1+g_2=.10,\ m=.14\),
the exponent is \(.7458+2s\varepsilon\), below \(.748\) already
at \(\varepsilon=.01\), with slack for the \(o(1)\). In this
absolute budget neither content term alone gives that payment.
For an arithmetic illustration, \(H=2^{20},y=61\) also allows
\((569687,798551,747881,976745)\), squarefree and strictly
cross-coprime. It has \(M=15,\ AB=17\) and all four roots
above \(H^{.95}\). This is just a finite instance of the combined
predicate, not an asymptotic weighted lower bound.

This proof does not infer a large \(M_*\) in the main receiver.
In particular it does not improve the fixed-power boundary merely
by appending \(AB\) on the [relative clock
receiver](polylog-friable-energy-strict-singleton-band-feedback.md#12-a-filtered-cross-coprime-receiver-on-the-same-middle-clock)
after that receiver has already trimmed \(AB\) to \(H^{o(1)}\).

## Two anchored contents on the true difference and sum

This is another absolute subregion, using a whole physical shore as
the anchor instead of the two middle roots. Write the original strict
word as \((a,a+h,c,c+h)\), \(c=a+k\), \(h,k>0\), and put \(S=a+c+h\).
Keep \(\gcd(ac,(a+h)(c+h))=1\). Fix two integer polynomials \(P_h,P_S\)
**before** counting any words. Their values at the counted \((a,c)\)
must be nonzero and of polynomial height in \(H\). In particular, one
cannot choose a new polynomial from the current word at no cost.
Define the actual modulus
\[
 d_h=(h,|P_h(a,c)|),\qquad d_S=(S,|P_S(a,c)|),\qquad
 M_{\rm a}=\operatorname{lcm}(d_h,d_S).
\]
Neither content is required to be smooth. They need not be coprime.

Fix the actual lower shore \(a,c\). Each content is recovered from the
divisor menu of its nonzero anchor value, so the joint menu costs
\(H^{o(1)}\). The two conditions
\[
 h\equiv0\pmod {d_h},\qquad h\equiv-a-c\pmod {d_S}
\]
give one class modulo \(M_{\rm a}\) when compatible. Compatibility is
automatic for a counted word, because the same physical \(h\) satisfies
both. Modulo every prime of \(d_h\), each hidden root is congruent to
its opposite-shore partner. Modulo every prime of \(d_S\), it is
congruent to the negative of the other lower root. The original strict
gate therefore makes **both** hidden roots units modulo \(M_{\rm a}\).
Choosing \(a+h\) in that class recovers \(h\) and \(c+h\) without
exchanging the axes. In the unweighted full frozen stock, the unit AP
count gives, for \(M_{\rm a}\ge H^\gamma\),
\[
 \#\{\text{indicated strict words}\}
 \ll H^{\,2/3+(1-\gamma)_+/3+o(1)}.                         \tag{6}
\]
In particular any fixed \(\gamma>3/4\) gives a fixed power below the
target in this subregion.

For the literal squarefree weight use the same frozen
\(y=L^{3/2}\), \(L=\log V\), macro heights \(V^{a_0}\le H\le V\),
and write \(t=L^{-b_0}\), \(s=2b_0/3\), \(\alpha=1/3-s\).
As above \(f(n)=t^{\omega(n)}\) on the full allowed squarefree stock,
and zero off it. Summing the literal lower-shore weight first costs
\(H^{2\alpha+o(1)}\): with \(g=(a,c)\), the weight is exactly
\(f(g)f(a/g)f(c/g)\); dropping extra restrictions after this identity
gives \(H^{2\alpha+o(1)}\sum_{g\ \mathrm{allowed}}g^{-(2\alpha+s)}
=H^{2\alpha+o(1)}\) by the squarefree Euler bound. Here we used
\(f(g)\le g^{-s}\) and the weighted Rankin bound at \(\alpha\).

For the hidden shore retain its **entire** true gcd
\(d=(a+h,c+h)\mid k\), an \(H^{o(1)}\) menu since \(k\ne0\).
The unit observation gives \((d,M_{\rm a})=1\).
Thus \(u=(a+h)/d\) is still in one unit class modulo \(M_{\rm a}\),
and the other reduced root is the actual \(u+k/d\). The hidden
literal weight is exactly \(f(d)f(u)f(u+k/d)\); the two shore weights
multiply exactly by strict cross-coprimality. In a dyad
\(U\le u<2U\), both reduced-root weights together are at most
\(U^{-2s}\). Use the **unweighted** full-stock unit AP bound for
the first reduced root and retain the true second-root condition
until taking this positive upper bound. Summing the dyads up to
\(H/d\) costs at most
\[
 H^{o(1)} f(d)
 \bigl[1+M_{\rm a}^{-1/3}(H/d)^{1/3-2s}\bigr].
\]
The \(1\) also covers genuine intervals shorter than the modulus.
In the time band below \(1/3-2s>0\), so \(H/d\le H\).
Combining the two shore bounds and the actual divisor menus gives
\[
 \mathbb E Y_{\rm a}(B,H)
 \ll H^{\,2\alpha+\max\{0,(1-\gamma)/3-2s\}+o(1)}
 \quad\text{on the source }M_{\rm a}\ge H^\gamma,             \tag{7}
\]
where \(Y_{\rm a}(B,H)\) is the indicated original strict count in
the actual Bernoulli bank. There is no small-gcd, individual macro-root,
or \(Q_B\) gate. At \(\gamma=.222\) and \(b_0\in[.0669,.0671]\) the worst
exponent is \(.7476\). Thus (7) pays this macro-height subregion in the
original \(H^{-.748}dH/H\) integral with the **same** \(X_B\ge1\);
it is an absolute expected-count bound before division, not a comparison
to a new denominator. The fixed margin \(.0004\) absorbs the subpower
terms.

For finite checks take \(H=2^{18}\), \(y=105\). The strict squarefree
word \((28101,116449,138355,226703)\), in the order \((a,a+h,c,c+h)\),
has pairwise coprime roots. With \(P_h=a+2c,\ P_S=2a+c\), the actual
contents are \(13,11<H^{.222}\), but \(M_{\rm a}=143>H^{.222}\).
The previously combined content \(T D_2 R G\) is only \(3\).
For (6), the strict squarefree word
\((18753,54002,133589,168838)\) with \(P_h=P_S=a+2c\) gives contents
\(101,149\), individually below \(H^{3/4}\), and joint modulus
\(15049>H^{3/4}\). Its \(h,k,S\) are pairwise coprime and the old
modulus \(M_*\), even with the two same-shore gcds, is only \(7410\).
These finite comparisons distinguish the arithmetic entry conditions;
they do not assert typical libraries, asymptotic coverage, or exclusion
by every other local estimate. The general S01 source is not known
to have large \(M_{\rm a}\).

## Mixed short-order power content

This is a local absolute subregion of the same original strict source.
Keep \((a,b,c,d)=(a,a+h,a+k,a+h+k)\) with \(h,k>0\) and
\(\gcd(ac,bd)=1\). For \(J=\max(3,\lfloor(\log\log(3H))^{1/3}\rfloor)\)
write
\[
 G_j=\gcd(b^j-a^j,c^j-a^j,d^j-a^j),\qquad
 Q_{\mathrm{tor}}=\operatorname{lcm}_{2\le j\le J}G_j.
\]
The count on \(Q_{\mathrm{tor}}\ge H^\gamma\), for fixed \(\gamma>0\),
in the full frozen inventory is
\[
 \ll H^{2/3+(1-\gamma)_+/3+o(1)}.
\]

Fix the same two actual anchors \(a,c\). Their difference is positive,
so \(P=\prod_{j=2}^J(c^j-a^j)\) is nonzero and \(Q_{\mathrm{tor}}\mid P\).
Although \(P\) need not have polynomial height with a fixed exponent,
\(\log P\ll J^2\log H\). The standard maximal-order divisor bound
\(\log\tau(P)\ll \log(3P)/\log\log(3P)\), and the elementary bound of
the same order for \(\omega(P)\), give
\(\tau(P)(2J^2)^{\omega(P)}=H^{o(1)}\). Indeed
\(J^2\log(2J)=o(\log\log H)\); these bounds hold uniformly also for
smaller \(P\). Thus \(Q_{\mathrm{tor}}\) is enumerated by its *actual*
anchor divisor menu, not by a list of all moduli up to its maximum.

For each \(p^e\parallel Q_{\mathrm{tor}}\), some actual \(j\le J\)
attains \(p^e\mid G_j\). All four roots are units at \(p\): if \(p\)
divided one root, the equal powers would force it into all four,
contrary to strict cross-coprimality. Enumerate one such \(j\) per prime
and the resulting unit classes \(b/a\bmod p^e\) satisfying \(z^j=1\).
There are at most \(j\) such classes for odd \(p\) and at most \(2j\)
for \(p=2\), by the unit groups modulo prime powers, including powers
dividing \(j\). The total enumeration is bounded by the preceding
subpower menu, without assuming the same \(j\) works at every prime.
CRT gives the corresponding classes for \(b\) modulo the actual
\(Q_{\mathrm{tor}}\). Choosing \(b\) fixes \(h\) and \(d=b+c-a\).
For \(Q_{\mathrm{tor}}\le H\) apply the usual full frozen-stock unit AP
bound; for \(Q_{\mathrm{tor}}>H\) each class has literally at most one
point. This also avoids any extension of a uniform AP statement
beyond its polynomial-modulus range.

For the literal Bernoulli squarefree weight, use the same macro height
and parameters as in (7):
\(L=\log V,\ y=L^{3/2},\ t=L^{-b_0},\ s=2b_0/3,\ \alpha=1/3-s\).
The weighted anchor sum costs \(H^{2\alpha+o(1)}\): split off the
actual \((a,c)\), and sum the resulting factor
\(g^{-(2\alpha+s)}\) over the allowed squarefree \(g\), as in (7).
Fix the actual hidden gcd \(g'=(b,d)\), a divisor of \(c-a\), hence
a subpower menu, coprime to \(Q_{\mathrm{tor}}\). Then \(u=b/g'\)
lies in one unit class modulo that modulus and the actual other
reduced root is \(u+(c-a)/g'>u\). Strictness makes the two shore
weights multiply exactly. In a dyad \(U\le u<2U\), the hidden
weight is at most \(f(g')U^{-2s}\). Use the unweighted AP cap
\(H^{o(1)}(1+U/Q_{\mathrm{tor}})^{1/3}\) (or the literal
one-point bound when the step exceeds the dyad span), then sum the
positive dyads through \(H/g'\). In the clock band below
\(1/3-2s>0\); using \(f(g')\le1\) gives
\[
 \mathbb E Y_{\mathrm{tor}}(B,H)
 \ll H^{\,2\alpha+\max\{0,(1-\gamma)/3-2s\}+o(1)}.
\]
At \(\gamma=.222,\ b_0\in[.0669,.0671]\) the worst exponent is
\(.7476\). Thus this indicated positive source is paid absolutely
in the original \(H^{-.748}dH/H\) integral, using the same
\(X_B\ge1\), without any energy gate, individual macro-root
condition, or new denominator.

For a finite check take \(H=32768,\ V=\lceil e^{15}\rceil\) and the
strict squarefree word \((174,1219,546,1591)\). All roots are
\(y\)-smooth for this frozen \(y\); \(G_2=5,\ G_3=589\), and
\(Q_{\mathrm{tor}}=2945\). In particular the two actual orders
give different contributions, and their combination crosses
\(H^{3/4}\). The comparison is only about this recovery mechanism:
it does not rule out other local payments, establish asymptotic
prevalence, or force the general S01 source into the new subregion.
