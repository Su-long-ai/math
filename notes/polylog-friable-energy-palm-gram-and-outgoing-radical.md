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
