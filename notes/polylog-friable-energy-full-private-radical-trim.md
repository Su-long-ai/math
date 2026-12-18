# A full private radical in every slot at one fixed height

18 December 2026 UTC. **A structural trimming of the full strict
four-root count, not an energy upper bound.** It uses actual
smooth roots and a fixed-degree curve bound, without a frozen
extremal energy comparison at shorter heights.

Fix \(y\le C(\log H)^{3/2}\) and the actual smooth stock
\(A=A_B(H)\) on an arbitrary genuine subpalette \(B\).
For a strict ordered word
\[
              n_1+n_2=n_3+n_4,\qquad n_i\in A ,
\]
use “strict” to exclude the literal paired diagonal, that is,
\(\{n_1,n_2\}=\{n_3,n_4\}\) as multisets. For a specified
slot \(x\) write
\[
  R_{\rm priv}(x)=
     \prod_{\substack{p\mid x\\p\text{ divides none of the other three roots}}}p .
\]
There are fixed \(\delta>1/4\), \(\beta<3/4\), with
\(\beta\) arbitrarily close to \(3/4\) from below, such that
among a stock with \(E(H)\ge H^\beta\) one may retain all but
a fixed power-small fraction of the original words and have
\(R_{\rm priv}(x)>H^\delta\) in **all four slots**.
Here and below all power margins precede the uniform subpower
factors.

## 1. The third root's overlap is already visible at two anchors

Fix any two of the other true roots \(y_1,z\), and write the
original equation as
\[
                       x\ \pm w=S,\qquad S=\pm y_1\pm z,
\]
where \(w\) is the remaining true root, and the signs are those
of the original word. Changing all signs first, if needed,
makes the coefficient of \(x\) one. If the anchors entered
with the same sign, \(S=0\) is impossible by positivity.
If they entered with opposite signs, \(S=0\) gives \(y_1=z\);
the two other roots have opposite signs too, and \(x=w\).
These are exactly the excluded paired-diagonal words in this
case. Hence \(S\ne0\).

For any \(p\mid x\), one has \(p\mid w\) **if and only if**
\(p\mid S\). Thus \(R_{\rm priv}(x)\) is exactly the
radical of the part of \(x\) supported outside the fixed
integer \(y_1 z S\). This reads the full private radical with
just two anchors. There is no enumeration of a variable
unknown common support of \(x,w\).

The full part of \(x\) supported on \(y_1zS\) has a uniform
\(H^{o(1)}\) menu once these anchors are fixed. In fact for
any fixed nonzero integer of polynomial height, primes
at most \((\log H)^{1/2}\) have \(H^{o(1)}\) exponent
choices directly. Above that threshold both the number of
available prime indices and the sum of exponents of any
actual \(x\le H\) are \(O(\log H/\log\log H)\);
stars and bars is subpower again. The same bound applies to
all exponent assignments on a fixed outside radical.
No hypothesis of squarefree physical roots is needed.

## 2. A genuine short exponent-class gives the missing saving

Suppose the outside radical is at most \(H^\delta\), with
\(\delta\) in a fixed neighbourhood of \(1/4\).
If it is at most \(H^{1/8}\), enumerate it by the real
smooth count and then use the subpower exponent menu;
\(w\) is determined. This costs \(H^{1/24+o(1)}\) per
fixed pair of anchors.

Otherwise partition the actual outside primes of \(x\) by
their exponents. Those with exponent at least \(33\)
contribute at most \((\log H)/33\) to the radical's
logarithm, since \(x\le H\). Thus for an exponent
\(1\le e\le32\) the actual product \(U\) of outside primes
of that exponent is at least \(H^{.002}\):
\((1/8-1/33)/32>.002\). Use its actual dyad
\(U\asymp H^u\). The remainder of the outside radical
has size at most \(H^{\delta-u+o(1)}\); enumerate its
genuine smooth values and actual exponents, and the true
inside part, before solving for \(U\). There are at most
\(H^{(\delta-u)/3+o(1)}\) choices.

With those parts fixed the original equation is precisely
\[
                         C_0 U^e\ \pm w=S
\]
with \(C_0\) a positive integer of polynomial height, and
\(w\) an actual smooth root at its real height. Its
polynomial is irreducible because it is linear in \(w\),
has both degrees positive (including \(e=1\)), and has
nonzero constant term \(-S\). Apply the
[fixed-degree two-coordinate short-root bound](polylog-friable-energy-smooth-gap-pairs.md#fixed-degree-two-coordinate-readings).
Its nonzero constant term version needs no gcd hypothesis.
All degrees are bounded by \(32\), coefficient heights are
uniformly polynomial, and the real short-coordinate scale
is at least \(H^{.002}\). Consequently it gives
\(H^{u(1/3-\epsilon_*)+o(1)}\) for a fixed
\(\epsilon_*>0\) independent of the chosen anchors,
exponent class and its actual dyad. This is the arithmetic
saving over just enumerating the outside radical.

The anchors cost \(H^{2/3+o(1)}\); combine the two cases and
sum the finitely many exponent classes and logarithmically
many honest dyads. Uniformly, for some fixed \(\sigma>0\)
chosen smaller than the resulting savings, the number of
strict words bad in the specified slot is
\[
                           H^{2/3+\delta/3-\sigma+o(1)} .
\]
For example choose \(\sigma\le .001\) and smaller than
\(.001\epsilon_*\), then take
\(\delta=1/4+\sigma/2\), \(\beta=3/4-\sigma/8\).
The exponent of the bad count is then
\(3/4-5\sigma/6\), a strict fixed saving below the
chosen \(\beta\). The union of the four bad slots and
the genuine diagonals is paid. This proof invokes no
bound \(E(H/q)\le E(H)q^{-\beta}\).

## 3. Exact unit marker interface, before any angular mask

Any smaller fixed \(a<\delta\) admits genuine greedy
squarefree marks of size \([H^a,yH^a]\) from the private
support of each chosen root. For two opposite marked
roots \(x,z\) call the labels \(q,p\) respectively.
They are coprime. Every one of the three other original
roots is a true unit at each marking prime of the
marked root; in particular \(x-z=x'-z'\) is a unit
at all primes of \(m=pq\). The sign convention here is
the same as in the original two-bank marked receiver.

An exact way to keep this restriction uses the genuine
stocks
\[
 L_q=P_q F_{(n,p)=1},\qquad L_p=P_p F_{(n,q)=1},\qquad
 R=F_{(n,pq)=1},\qquad
 \Pi_m^\times=\prod_{\ell\mid m}(I-P_\ell),
\]
where \(P_d\) is the full \(d\)-rotation average and the
product defining \(\Pi_m^\times\) is over distinct primes.
The true marked count, enlarged only within these unit
conditions, is
\(\int L_q\overline{L_p}|R|^2
=\int L_q\overline{L_p}\,\Pi_m^\times |R|^2\).
The equality holds because the physical frequencies of
\(L_q\overline{L_p}\) are units modulo \(m\); it is made
before any angular mask. The possible common zero
coordinate of the two left projections is also absent.
There is no pointwise positivity claim for the
projected right polynomial.

On a \(q\)-unit frequency the subaverage over actual
rotations of reduced denominator \(\le D\) has multiplier
\(q^{-1}\sum_{d\mid q,\ d\le D}\mu(d)\), since the true
Ramanujan sum there is \(\mu(d)\). The full average is
zero. This scalar applies on the right unit-projected
frequency stock, or on the opposite \(q\)-unit input.
It is not a bound for the original same-side high
rotation after its angular masks. In particular the
proved structural trim and these exact identities
do not supply a fixed-power bound on the remaining
signed receiver or prove S01.

One may alternatively choose four private marks at the same
fixed exponent \(a\) with \(1/4<a<\delta\). Their product
exceeds \(H\). With the **two actual integer differences**
held fixed, CRT then determines the common real anchor up
to at most one integer in \([1,H]\). This does not pay
the actual four-mark menus or the two differences, and is
not a full-count reduction with a saving.
