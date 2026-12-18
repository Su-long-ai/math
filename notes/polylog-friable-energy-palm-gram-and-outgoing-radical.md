# Actual Palm collision and the old radical in the marked thick receiver

18 December 2026 UTC. **A typical-bank diagnostic and a conditional
outgoing structure, not an upper bound for the general thick receiver
or a proof of S01.** This uses the exact weighted copy in the
[preceding note](polylog-friable-energy-weighted-copy-thick-receiver.md).
Neither the prime factors of different roots nor the two true gap
directions are replaced by independent samples.

## 1. Frozen marked norm and randomly selected short bank

Let the actual squarefree old palette be \({\cal B}\), with primes
\(\le y\ll L^{3/2}\), and use a common ceiling \(X\) with
\(\log X\asymp L\). Fix the actual missing \(q\)-menu before
choosing any bank, and keep it unchanged with the real height.
In the singleton application its elements are products of \(j\)
distinct missing primes. Write \(w(h)=\sum_q 1_{q\mid h}\),
including \(w(0)=\#\{q\}\) for the **positive norm**.
Use \(H^{-\lambda}dH/H\) on \([1,X]\), angle Haar measure,
and counting measure for these \(q\). Let \(F_B\) be the actual
angular sum at height \(H\), \(P_q\) the average of the \(q\)
literal rotations, and \(\mathcal X=P_q|F_B|^2\).
Then
\[
 {\cal E}^+=\|\mathcal X\|_2^2
   =\int_1^X\sum_h w(h)r_B(h;H)^2 H^{-\lambda}\frac{dH}{H}.
\]
The marked zero difference is \(w(0){\cal D}_{\cal B}\), where
\({\cal D}_{\cal B}=\int_1^X N_B(H)^2H^{-\lambda}dH/H\).
In the statements below it must be negligible on the displayed
stretched scale, for example if the original deterministic
diagonal regularizer is dominated by the actual marked norm,
\(\log w(0)=o(L^{\kappa_d})\), and \(\log A=o(L^{\kappa_d})\).
The earlier Rankin estimate has strict exponent below
\(\kappa_d\); otherwise keep this zero term explicitly.

Choose a Bernoulli bank \({\cal U}\) using probability
\(\gamma\asymp Z/L\), and let \({\cal V}={\cal B}\setminus{\cal U}\).
Here \(Z=o(L)\), \(\log Z\asymp\log L\), and actual label bins
satisfy \(A/2<a\le A\) and \(\log A\asymp Z\).
In the application \(j=\lfloor L^{.515}\rfloor\) and
\(Z=.001j\log L\). Each \({\cal U}\)-part is complete.
For that bin let
\(\mathcal X_a=P_q|F_{aA_{\cal V}(H/a)}|^2\), and set
\(G_U(A)=\|\sum_a\mathcal X_a\|_2^2\).
All \(a\) are units at every \(q\). In particular the rotation
average commutes with dilation by \(a\), up to permutation of
its rotations, and the true Mellin height change costs \(a^{-\lambda}\).

For a true nonzero \(h\), put
\(D_U(h)=\#\{a\in(A/2,A]:a\mid h,\ \operatorname{supp}(a)
 \subset{\cal U}\}\), with squarefree \(a\).
Divisor Cauchy in the Fourier coefficients of \(\sum_a\mathcal X_a\)
gives
\[
 G_U(A)\le w(0){\cal D}_{\cal B}
  +\sum_{a}\int_1^X\sum_{d\ne0}
       D_U(ad)\,w(d)\,r_{\cal V}(d;H/a)^2
                             H^{-\lambda}\frac{dH}{H}.       \tag{1}
\]
The first term follows from the injective complete factor split
at each actual \(H\). In the second term \(w(ad)=w(d)\) exactly.
After conditioning on \(a\subset{\cal U}\), the extra divisor
expectation is
\[
 {\bf E}[D_U(ad)\mid a\subset{\cal U}]
 \le 2^{\omega(a)}(1+\gamma)^{\omega(|ad|)}
 =\exp(o(Z))
\]
uniformly on the genuine support \(|ad|\le X\).
Here \(\omega(a)\ll Z/\log Z\) and
\(\omega(|ad|)\ll L/\log L\), including the case \(|ad|=1\).
Enlarge \(r_{\cal V}\) to \(r_B\) only in this positive upper
bound. The real change \(H/a\), with its shortened upper endpoint,
then bounds (1) in expectation by
\[
          w(0){\cal D}_{\cal B}
          + A^{1/3-\lambda+o(1)}{\cal E}^+.                 \tag{2}
\]
Indeed \(\sum_{a\sim A}\gamma^{\omega(a)}a^{-\lambda}\) is at most
\(A^{1/3-\lambda}\exp(o(Z))\) by Rankin at \(1/3\), since
\(\gamma\sum_{p\le y}p^{-1/3}=O(Z/\log L)\).
The same argument without \(a^{-\lambda}\) bounds the expected
actual label menu \(N_a\) by \(A^{1/3+o(1)}\), where \(N_a\)
denotes the number of labels in the bin (not a new inventory).

## 2. The conditional Palm collision threshold

Use the genuine source and anchor variables of the copy:
\(g=(q,k_0,\rho,y)\) at actual height \(H\),
\(i=(k_0,\rho)\), \(m_i\) the actual number of row witnesses,
\(d_{g,a}\) the actual selected source count with first label \(a\),
and \(d_g=\sum_a d_{g,a}\).
Let \(M\) be the integrated selected source mass.
In all integrals below the same height weight is used.
Define the conditional collision rate \(C_1/C_0\) by
\[
 C_0=\int\sum_g d_g^2/m_i,\qquad
 C_1=\int\sum_g\sum_a d_{g,a}^2/m_i .
\]
This is the collision probability averaged under the true
copy weights \(d_g^2/m_i\), not the law of independent roots.
Cauchy gives \(C_0\ge M^2/{\cal E}^+\): the denominator before
enlargement is the integral of the actual \(\sum_i m_i^2\)
over the used \(q\), including its genuine diagonal.
For each nonnegative cell,
\(\sum_y d_{g,a}^2/m_i\le m_{i,a}^2\), since there are at most
\(m_i\) actual anchors and each count is at most \(m_{i,a}\).
The exact transpose, now also allowing the positive diagonals
and unrestricted source cells, gives
\[
 C_1\le\left\langle\mathcal X,\sum_a\mathcal X_a\right\rangle.
\]
Consequently
\[
 \frac{C_1}{C_0}\le
 \left(\frac{{\cal E}^+}{M}\right)^2
                         \left(\frac{G_U(A)}{{\cal E}^+}\right)^{1/2}.
 \tag{3}
\]
It also bounds the global first-label collision probability:
Cauchy separately for each label gives
\(\sum_a M_a^2\le {\cal E}^+C_1\).
It is an entropy **lower** bound, not an entropy upper bound.

To make the same-bank selection precise, suppose a genuine
positive source before the split has mass
\({\cal E}^+\exp(-o(Z))\), and its marked first root can be
placed in a dyad with logarithmic height \(\asymp L\) at
polynomial cost. Take \(\gamma=Z/\log(\text{dyad top})\).
For every such actual squarefree root the complete
\({\cal U}\)-part has mean logarithm \(Z(1+o(1))\) and
variance \(O(Z\log L)\). Thus the broad log window
\([Z/2,2Z]\) keeps positive weighted mass in expectation.
Markov with, for example, inflation
\(\exp(Z/\sqrt{\log L})\) gives (2) and the label-menu
bound **simultaneously** in every dyadic bin in the broad
window, outside an event of probability \(o(1)\).
If needed the previous late good band also keeps its long-bank
prime count by Chernoff, with much smaller failure probability.
A bad bank can lose no more than the pre-color source mass.
Intersect the good bank events with source retention and only
then select the actual bin at polynomial cost. Nothing here
assumes an arbitrary preassigned bin must retain that mass.

For such a typical bank with a retained heavy source, (3)
says its inverse conditional collision number is at least
\(A^{(\lambda-1/3)/2-o(1)}\).
At \(\lambda=.748\) the coefficient is \(.207333\ldots\),
exactly the scale of the existing one-common-factor upper
payment. This does not exclude an optimized atypical bank,
a different source normalization, or a stronger weight.
For comparison, a single tagged slot from the projected
four-linear Hölder inequality costs only \(a^{-\lambda/4}\)
at the same true height. A putative label share \(A^{-.208}\)
would not be near saturation of that bound, so its equality
cases do not produce a stability conclusion.

## 3. A direct restriction on the old radical of the same outgoing gap

For any true \(h\ne0\), let
\(R_{\cal B}(h)=\prod_{p\in{\cal B},\ p\mid h}p\).
Fix \(\nu<1\) and call the outgoing gaps with
\(\log R_{\cal B}(h)\le L^\nu\) old-light.
For each such actual \(h\) there are \(O(L^\nu)\) eligible
old prime divisors, and every \(a\) in the bin must use
at least \(k_0\ge (Z(1+o(1)))/\log y\) of them
(here take \(Z=\log A\) in the estimate).
Its selection probability is exactly \(\gamma^{\omega(a)}\).
Thus a literal binomial upper bound, including all choices
with more than \(k_0\) primes, gives
\[
 {\bf E}D_U(h)
 \ \le\ \sum_{k\ge k_0}\binom{O(L^\nu)}k\gamma^k
 \ \le\ A^{-\,2(1-\nu)/3+o(1)}.                              \tag{4}
\]
If there are fewer than \(k_0\) primes it is zero.
Otherwise the ratio \(O(L^\nu)\gamma/k_0\) is
\(L^{\nu-1+o(1)}\), so the tail is bounded by its first
upper-bound term times a bounded factor.
This is uniform in the actual integer \(h\); \(h\) and
the actual norm on \({\cal B}\) were fixed before the split.

For the old-light outgoing count, set \(h=ad\) on the
first pair sharing \(a\). Cauchy in the true \((a,q,H,d)\)
support bounds that count by
\[
 \left(\sum_a\int\sum_{d\ne0} w(d)r_{\cal V}(d;H/a)^2\right)^{1/2}
 \left(\int\sum_{\substack{h\ne0\\ h\ {\rm old\!-\!light}}}
                     w(h)r_B(h;H)^2 D_U(h)\right)^{1/2}.      \tag{5}
\]
There is no extra \(q\)-menu: \(q\mid ad\) is equivalent to
\(q\mid d\). The first mean is \(\le A^{1/3-\lambda+o(1)}
{\cal E}^+\) by the true height shift; the second is at most
\(A^{-2(1-\nu)/3+o(1)}{\cal E}^+\) by (4).
Include these two positive quantities in the **same** simultaneous
Markov selection as in §2. Hence the old-light count is at most
\[
          A^{-(\lambda-1/3)/2-(1-\nu)/3+o(1)}{\cal E}^+.
\]
The genuine weighted-copy lower bound for a heavy source is
\({\cal E}^+/(N_a A^{o(1)})\), with \(N_a\le A^{1/3+o(1)}\)
and the actual copied diagonals separately negligible.
Thus the old-light output is negligible whenever
\[
                  \nu<(3\lambda-1)/2=.622
\]
at the numerical choice of the preceding note.

One can keep this restriction **together** with that note's
high missing count and thick outgoing row if the macro heavy
source is retained on the actual eligible heights there.
Choose the max-root dyad for that integrated source, but do
not replace the outer variable \(H\) by its dyad endpoint.
Its true pointwise hypothesis (4) in that note bounds
\(\int(Q_H+N_H^2)\) over the eligible heights by the marked
source norm divided by the genuine source factorial.
The same-height injective factor product charges the thin
receiver there, and the literal low-label estimate charges the
low-label output; their margins are unchanged.
The upper bounds (2) and (5) on the full common ceiling merely
enlarge positive quantities. Thus all three exclusions can
be applied to the same copies: high missing count, true thick
row, and old radical \(>\exp(L^\nu)\), as well as the actual
complete common part. This is conditional on macroscopic
source heaviness and the stated real normalizations. It proves
neither that a general failure localizes in such a source nor
an upper bound for the joint old-large output.


## 4. Both actual factor legs can use the same long palette

There is a compatible extra choice for the same macro heavy source.
On the marked positive four-linear norm, fixing an actual common
old divisor \(g\) in two specified slots costs at most
\(g^{-\lambda/2}{\cal E}^+\).
For completeness the positive four-linear expression at each
\(q,H\) is the angle integral of
\(P_q(F_1\overline{F_2})\overline{P_q(F_3\overline{F_4})}\).
Orbit Cauchy and four-factor Hölder in the true joint measure
give the product of the four marked norm fourth roots.
Each slot constrained to be a multiple of \(g\) is positively
enlarged to \(gA_{\cal B}(H/g)\); \(g\) is a unit modulo the
actual \(q\), and the genuine height change contributes
\(g^{-\lambda}\) to its fourth-power norm.
The marked norm here contains the same positive zero
term as in §1.

Since \(\lambda/2>1/3\), for any fixed small \(\epsilon>0\)
the union bound on true smooth \(g\ge X^\epsilon\) is
\(\exp(-c_\epsilon L){\cal E}^+\):
use Rankin at a fixed \(\sigma\in(1/3,\lambda/2)\) and the
Euler cost \(\exp(O(L^{\frac32(1-\sigma)}))=\exp(o(L))\).
This pays the restriction \(\gcd(x,u)\ge X^\epsilon\) within
the selected \(\exp(-o(Z)){\cal E}^+\) source.

After its removal, condition each true source word on
**all** primes of \(u\) being in the long palette \({\cal V}\).
This has probability at least \(\exp(-O(Z/\log L))\), uniformly,
since \(u\le X\), \(\omega(u)\ll L/\log L\), and the bank is rare.
Given this event the other prime inclusions are still independent.
The genuine macro root \(x\) has private log mass
\(\log x-\log\gcd(x,u)\ge \log x-\epsilon\log X\).
Thus for small enough fixed \(\epsilon\) its complete short part
again falls in the broad log window with conditional probability
\(1-o(1)\), by the same log variance bound. The retained source
expectation is now at least \(\exp(-O(Z/\log L))\) of the
pre-color mass. The Markov bad-bank probability in §2 is
smaller than this fraction, even after the dyadic union;
compare failure loss to that same pre-color source.
Hence one still chooses a single bank and bin satisfying
the Gram and old-light payments and the required actual source
retention (all the additional costs are \(\exp(o(Z))\)).

The two copied words have \(u,u'\) in this one actual long
palette, as well as \(b=x/a,b'=x'/a\) in it. In the outgoing
relation
\[
                 u-u'=a(b-b'),\qquad q\mid b-b'\ne0
\]
the modulus \(aq\) is genuinely absent from \({\cal V}\) and
both unshortened roots are units at it. This strengthens the
arithmetic statement of the receiving two-branch moment.
It does not pay its conditional second moment or close S01.

## 5. A direct primitive-side payment within the same receiver

The additional conclusions above allow a further **positive subregion
payment**, not a general large-old-radical estimate for the strict
second moment. Stay on the same macro-heavy source and actual \(H\)
integration of §§3–4, with the same \(q\)-menu, the same chosen
bank, and the same short-part bin. Use \(\nu=.621\) in §3.
Then one can require \(\log R_{\cal V}(h)\gg L^{.620}\)
on the actual outgoing gap. Here \(R_{\cal V}(h)\) denotes the
radical from the long palette alone, not the whole old palette.

To justify the deletion of the alternative, put a true dividing
\(a\) in the short bank and fix the actual integer \(h\).
Because \(\log a=O(L^{.515}\log L)\), conditional on \(a\subset
{\cal U}\) the event \(\log R_{\cal U}(h)\ge L^{.621}/4\)
requires \(\gg L^{.621}/\log L\) additional distinct actual
primes of \(h\) to enter \({\cal U}\). The expected number
of such independently selected primes is at most
\(O(\gamma L/\log L)=O(L^{.515})\). The genuine binomial
upper tail is \(\exp(-cL^{.621})\).
Sum over the actual dividing \(a\)'s with their inclusion
probabilities; their expectation is at most
\((1+\gamma)^{\omega(|h|)}=\exp(o(Z))\).
This pays that alternative in the second factor of (5) by
the same simultaneous Markov argument, in the same bank
and positive outgoing receiver. There is no conditioning
on a random or independently chosen \(h\).

We use the following first-pair estimate **in the actual**
\({\cal V}\). It applies also after deleting the primes of
a true divisor of size \(\le \exp(L^{.55})\), since the
retained top old band still has \(\gg L^{1.19}\) primes.
For a primitive squarefree pair \(x,y\) with difference
\(k\ne0\) and \(\log R_{\cal V}(k)\gg L^{.620}\),
some actual dyadic prime band contains
\(D\ge L^{.620-o(1)}\) primes of this radical:
there are \(O(\log L)\) bands and each prime logarithm is
\(O(\log L)\). Write \(P_i=L^{b_i}\) for the lower
endpoint and \(M_i\) for the actual number of long-bank
primes in the selected band. Mark \(j_2=\lfloor L^{.58}\rfloor\)
distinct true divisors from that band, with product \(q_{\rm old}\).
Both primitive roots are units at it, because each of
its primes divides their difference. **Remove exactly those
primes from the actual long palette**, count the same
unit witnesses, and apply the relative squarefree AP bound
there. Its real height is the original height of this pair
or, after the gcd division below, that actual shortened height.
If \(q_{\rm old}\) is larger than the height, the nonzero
difference contribution is zero.

For \(M_i\ge L^{1.01}\), both the \(j_2\) real deletions
and all further deletions in the relative AP induction are
negligible compared with \(M_i\); the latter remove at most
\(L/\log P_i\) true band primes by their product constraint.
Use the remaining same-band primes and
\(k_i=\lfloor\log q_{\rm old}/\log(2P_i)\rfloor
=j_2-O(j_2/\log L)-O(1)\) in the binomial lower bound.
Then the full actual menu \(\binom{M_i}{j_2}\) divided by
this lower bound costs \(\exp(o(j_2\log L))\).
All relevant bands have \(P_i\ge L^{.620-o(1)}\).

For \(M_i<L^{1.01}\), use the genuinely retained top band
\(P_*=L^{b_*}\), with \(b_*\le1.5+o(1)\). Its actual
\(\gg L^{1.19}\) retained primes survive the same deletion
charges, and the usable subset size is
\(k_*=(b_i/b_*)j_2+O(j_2/\log L)-O(1)\).
Since \(M_i\le\min(2P_i,L^{1.01})\), the logarithmic
menu-to-denominator exponent in units of \(j_2\log L\)
is at most
\[
 \min(b_i,1.01)-.58-\frac{.61}{1.5}b_i+o(1)
 \ \le\ .019267+o(1).
\]
Dividing by the actual source factorial \(\binom{D}{j_2}\)
gives an exponent \(-.040+o(1)\) in either case before
the menu ratio. The one actual \(q_{\rm old}\) menu is now
entirely accounted for. The AP prefactor and the number of
bands are polynomial in \(L\). In particular a conservative
uniform bound for the primitive pair marginal is
\[
 N_{\cal V}(W)^2\exp(-.015 L^{.58}\log L)
\]
at any actual pair height \(W\le X\), using the appropriately
depleted actual palette in the proof and the original larger
long palette only on the final positive upper bound.

For the unshortened receiving pair \((u,u')\), if
\(s=\gcd(u,u')\le e^{L^{.55}}\), divide both actual roots
by this \(s\) and remove its primes from their palette
(squarefreeness). The reduced pair is primitive and has height
\(H/s\). Every prime dividing \(h=u-u'\) but not \(s\)
still divides \(h/s\), so its surviving old radical loses
at most \(\log s\). Thus it still exceeds a fixed multiple
of \(L^{.620}\), and the same true dyad argument applies.
Counting even all integer choices of \(s\) costs at most
\(\exp(L^{.55})\).

If also
\[
 r_B(h;H)\ \le\
 \left(1+\frac{Q_H}{N_B(H)^2}\right)\exp(.004L^{.58}\log L),
\]
the entire corresponding outgoing subregion is paid.
For each actual unshortened pair there are at most
\(r_B(h;H)\) first-pair choices: if a first pair comes from
\(x=ab,x'=ab'\) at the **true** height \(H/a\), it is an
actual pair in \(A_{\cal B}(H)\), and its complete
\({\cal U}\)-part \(a\) is unique. Thus there is no new
\(a\)-menu, no extra charge for \(aq\), and the original
missing \(q\)-weight costs at most \(\exp(O(L^{.515}\log L))\)
once on \(h\). This is separate from the internal
\(q_{\rm old}\) first-pair estimate. The remaining bound
is at most
\((Q_H+N_B(H)^2)\exp(-.009 L^{.58}\log L)\) for large \(L\).
It pays this subregion in the same integrated lower ledger,
with ample room over the short-part and source-selection costs.

The surviving receiving branch therefore has **either**
the more extreme true row multiplicity above **or**
a genuine second-pair common factor \(s>e^{L^{.55}}\).
This is in addition to the same high missing count and
same-\({\cal V}\) structure of the two legs.
No upper bound for these remaining branches follows.

## 6. A conditional dense-top first-pair bound for the large gcd

This pays a **late dense-top moderate-row subregion** of the
large-\(s\) alternative, not that whole alternative. Suppose the
same actual long palette \({\cal V}\) contains \(M_*\ge L^{1.48}\)
primes in an actual band \([P_*,2P_*]\), \(P_*\asymp L^{3/2}\).
In the full top-band arrival model this holds for
\(t\ge L^{-.019}\) with high probability, and persists when
the selected long palette retains a fixed fraction of the
old primes in that band: their expected old count is
\(\gg L^{1.481}/\log L\).
This condition is not asserted at the earlier or sparser
stages of the feedback.

Fix the true \(a,q\) and \(r=aq\), so every prime of \(r\)
is actually absent from \({\cal V}\).
Suppose \(u,u'\in A_{\cal V}(H)\) have a nonzero difference
divisible by \(r\) and true gcd \(s\ge \exp(L^{.55})\).
After genuine division write the ordered primitive pair
\(u_0,u'_0\) at height \(H/s\) in its same squarefree palette;
its roots are units and are congruent modulo \(r\).
Let \(k=\lfloor\log s/\log(2P_*)\rfloor\).
For this pair remove from the candidate top band all primes
of the actual \(s,u_0,u'_0\). At most \(O(L/\log L)\)
primes are removed; the primes of \(r\) were missing already.
There remain at least \(M_*/2\) actual eligible primes.

Choose two squarefree products \(b_1,b_2\), each from a
\(k\)-element subset of that same eligible bank. They are
\(\le s\) and are units modulo \(r\). Among the ordered
choices at least
\[
                  \frac{\binom{\lfloor M_*/2\rfloor}{k}^{\,2}}{r}
\]
have \(b_1\equiv b_2\bmod r\), by Cauchy on the actual unit
residue classes (at most \(r\)). Their outputs
\(b_1u_0,b_2u'_0\) are distinct genuine squarefree old values
at height at most \(H\) with difference divisible by \(r\).
Indeed both products avoid the support of both original
roots; equality would force the two primitive roots to
coincide. To reverse an assignment at fixed \(s\), select
a \(k\)-subset from the actual top-band prime support of
each output root and divide. With
\(K=\lfloor L/\log P_*\rfloor\), this gives multiplicity
at most \(\binom Kk^2\). The output gcd need not be either
multiplier and is not used in recovery.

The number of the input ordered pairs at this fixed \(s\)
is therefore at most
\[
 r\,N_{\cal V}(H)^2
       \frac{\binom Kk^2}{\binom{\lfloor M_*/2\rfloor}k^2}
 \ \le\ r\,N_{\cal V}(H)^2 s^{-.639}.
\]
For the last inequality the squared binomial ratio is
\(\exp(-(.96+o(1))k\log L)\), and the floor loses only
\(O(\log L)=o(\log s)\). Rankin over the genuine smooth
\(s\)-menu at \(\sigma=.636\) charges its tail by
\(\exp(-.003 L^{.55}+O(L^{.546}))\le\exp(-.002 L^{.55})\).
The factor \(r\) and the actual \(a,q\) menus have logarithm
\(O(L^{.515}\log L)\), strictly below this stretch.
Consequently the same true receiving height bound
\[
 r_B(h;H)\le (1+Q_H/N_B(H)^2)\exp(.0005 L^{.55})
\]
pays the large-\(s\) branch under the stated dense-top condition,
even after multiplying by the number of actual matching first
pairs and integrating against the same Mellin weight.
This row cutoff is weaker than the one in §5 but stronger
than the original thin-row cutoff.

This is a first-pair estimate: the physical output difference
normally changes. In fact for the original primitive difference
\(d_0=u_0-u'_0\), divisibility of \(b_1u_0-b_2u'_0\) by \(d_0\)
requires \(d_0\mid(b_1-b_2)\), as \(\gcd(u'_0,d_0)=1\).
When \(|d_0|>s\) this forces the two multipliers to be equal,
so the squared first-pair gain cannot be attached to the
original strict same-difference energy. More extreme rows
and the earlier/sparser top-bank stages are not paid here.

## 7. Direct two-leg payment with a small actual divisor menu

This is a strict-word estimate, even on arbitrarily thick rows
in its stated sector. It does not replace the true physical
gap by a multiplier's new gap as in §6.

Let \(h=u-u'\) be the literal **unshortened** long-palette
second-pair difference, also the difference of the two
actual full old roots \(x=ab,x'=ab'\).
For a true gcd \(s\) of \(u,u'\), let \(r_s(H,h)\) count this
unshortened pair with that gcd. It is zero unless \(s\mid h\);
after division it counts a primitive pair of difference
\(h/s\) at the true height \(H/s\) in
\({\cal V}\setminus\operatorname{supp}(s)\). In particular the
\(H/(as)\) scale of a *different* shortened pair is not used here.

Take a true gcd dyad \(S\le s<2S\), starting with
\(S\ge\exp(L^{.55})\). On any chosen sector of genuine \(h\)'s
suppose the number \(D_S(h)\) of eligible true \(s\) divisors
in the dyad is \(\le S^{\delta+o(1)}\), uniformly.
Charge this actual divisor count **before** squaring the
unshortened pair sum. Since each \(s\) is old and hence a
unit at every original missing \(q\), \(w(sh_0)=w(h_0)\)
exactly. The positive Mellin bound is
\[
 \int\sum_{h\ne0} w(h)
       \left(\sum_{s\ {\rm eligible}}r_s(H,h)\right)^2
             H^{-\lambda}\frac{dH}{H}
 \le S^{\delta+o(1)}{\cal E}^+\sum_{s\sim S}s^{-\lambda}.
 \tag{6}
\]
Indeed apply Cauchy on the real divisors of each \(h\), then
use the derived true \(h/s,H/s\) coordinates separately for
each \(s\). Positively enlarge the depleted palette to the
same frozen \({\cal B}\); the upper endpoint is \(X/s\).
No second missing-modulus menu is introduced.
The actual other pair, summed over the complete \({\cal U}\)-part
if necessary, is at most \(r_B(h;H)\):
each actual first pair has a unique such part.
Cauchy against the very same marked positive norm
\({\cal E}^+\) therefore bounds the outgoing sector by
\({\cal E}^+(S^{\delta+o(1)}\sum_{s\sim S}s^{-\lambda})^{1/2}\).
Unlike a first-pair bound, this takes no maximum row multiplicity.

Here are two sufficient actual divisor-menu restrictions at
\(\lambda=.748\).

* If \(\log R_{\cal V}(h)\le L^{.6211}\), use
  \(\delta=.11450\). Squarefreeness of the actual \(s\) gives
  \[
       D_S(h)\le (2S)^\delta\prod_{p\mid R_{\cal V}(h)}(1+p^{-\delta}).
  \]
  Split the primes at \(Y=L^{.6211}\).
  The small-prime sum is \(O(Y^{1-\delta}/\log L)\);
  there are at most \(Y/\log Y\) larger prime divisors,
  each contributing at most \(Y^{-\delta}\).
  Thus the Euler logarithm has exponent
  \(.6211(1-.11450)=.54998405<.55\), uniformly.
* A separate rough-divisor sector allows
  \(\log R_{\cal V}(h)\le L^{.69}\) with
  \(\log\prod_{p\mid s,\ p<L^{1.30}}p\le L^{.53}\).
  First choose the **actual** low part of \(s\); even all
  integers of its permitted size cost \(\exp(L^{.53})\).
  Then apply the divisor Rankin bound to its high part with
  \(\delta=.108\) and cutoff \(p\ge L^{1.30}\).
  The high-prime Euler logarithm is
  \(O(L^{.69-1.30\cdot.108}/\log L)=O(L^{.5496}/\log L)\).
  The stated condition on the low part is required; it is not
  a condition on all \(s\) in the receiving palette.

For both restrictions Rankin on the actual \(s\)-menu at
\(\sigma=.63345\) gives
\[
 \sum_{s\sim S}s^{-\lambda}
    \ll S^{-(\lambda-\sigma)}\exp(O(L^{.549825})),
 \qquad 1.5(1-\sigma)=.549825 .
\]
In the first case the net dyad exponent
\(\lambda-\sigma-\delta=.00005\) is strictly positive;
in the second it is \(.00655\).
The true Euler and low-part costs are \(o(\log S)\), even
at the lowest allowed \(S\). Taking the square root and
summing the \(O(L)\) actual dyads thus gives
\({\cal E}^+\exp(-cL^{.55})\) for some fixed \(c>0\).
This beats the \(\exp(O(L^{.515}\log L))\)
short-part/source costs in the same macro-heavy copy ledger.
No unqualified \(H^{o(1)}\) is used at this scale.

These restrictions do not pay small-\(s\) extreme rows, nor
extreme rows with a larger genuinely eligible divisor menu.
They preserve the exact original \(h\), so they constitute
a separate two-leg subregion beyond the prime-multiplier
first-moment bound.

