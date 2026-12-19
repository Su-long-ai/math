# True divisor-multiplicity gain for relatively close smooth pairs

2026-12-19 UTC. **A relative first-moment bound and a local four-root
payment.** This uses true multiple factorizations of each actual root.
It does not establish a four-root bound for unrestricted thick rows or
pay the full radius-mesh cost in the ordered-shore reduction.

## 1. Actual stock and actual divisor menu

Freeze \(V,L=\log V,y\le C L^{3/2}\) and a real prime palette \(B\).
As usual \(A_B(H)\) is the positive \(B\)-smooth stock at the actual
height \(H\le V\), with \(N_B(H)=|A_B(H)|\). One may throughout take
the squarefree substock instead. The following counting uses no
randomness assumption about such a stock.

Suppose \(B\) contains a bank \(\mathcal P\) of \(L^{3/2-o(1)}\) true
primes, each at least \(L^{b_0}\) for fixed \(b_0>0\). For
\(\log U\asymp L^\rho\), \(0<\rho<1\) fixed, one has
\[
           N_B(H/U)\le U^{-1/3+o(1)}N_B(H).                 \tag{1}
\]
Indeed, for every actual short root \(u\), multiply by any product of
\(k=\lfloor\log U/\log y\rfloor\) distinct primes from \(\mathcal P\)
not already dividing \(u\). The resulting root is in the same stock
at height \(H\), also in the squarefree version. Every \(u\) excludes
at most \(L/(b_0\log L)\) elements of \(\mathcal P\). From a fixed
output, the donor primes are a \(k\)-subset of its at most
\(L/(b_0\log L)\) bank factors, and division by their true product
recovers \(u\). The ratio of the two binomial bounds is at least
\(\exp((1/2-o(1))k\log L)=U^{1/3-o(1)}\).
Here the size assumption on the actual menu forces
\(\log y=(3/2+o(1))\log L\); no donor is taken from a missing prime
or from a different palette. This argument proves (1) uniformly
over the real shortened heights, and also when \(H/U<1\) by
emptiness.

Fix \(0<b_1\le b_2\le3/2\), \(c_0,s>0\), and \(\eta>2b_2s\),
all independent of \(V\). Count actual primitive pairs
\[
 c,d\in A_B(H)\cap[H/2,H],\quad (c,d)=1,\quad
       0<d-c\le H\exp(-\eta L^\rho).                         \tag{2}
\]
Require each root in a counted pair to have at least
\(c_0L/\log L\) distinct prime factors in the real band
\([L^{b_1},L^{b_2}]\). This is a condition on the counted roots,
not a claimed consequence of high energy. Write \(P_{\rm near}(H)\)
for the count. Then
\[
 P_{\rm near}(H)\le N_B(H)^2
  \exp\!\left(-[\,2b_1s/3+2(1-\rho)s-o(1)\,]\,L^\rho\right).
                                                               \tag{3}
\]

## 2. Count every genuine marking, with unique recovery

Put \(t=\lfloor s L^\rho/\log L\rfloor\). Choose any \(t\) distinct
eligible primes in \(c\) and in \(d\), with true products \(f,g\),
and write \(c=fu,\ d=gv\). Each root has at least
\(\exp(((1-\rho)s-o(1))L^\rho)\) different such divisors by the
binomial lower bound, and
\[
             L^{b_1t}\le f,g\le L^{b_2t}.
\]
For fixed actual \((u,v)\), (2) forces \(f/g=(v/u)(c/d)\) into
a relative interval of width \(O(\exp(-\eta L^\rho))\) about
\(v/u\). Two different such fractions would have relative
separation at least \(L^{-2b_2t}\), by cross multiplication of
their actual integers. The strict margin on \(\eta\) forbids
this. Moreover \((f,g)=1\) by (2), so the fraction recovers
both physical factors, not just a common-scale class. Thus
\((c,d,f,g)\mapsto(u,v)\) is injective on the whole marked set.
Both outputs are at most \(H/L^{b_1t}\). Applying (1) and dividing
by the two actual binomial multiplicities proves (3).

The argument still works when the actual pair gcd is at most
\(\exp(o(L^\rho))\), provided the latter is a uniform bound on the
considered family. Divide by each actual gcd before marking;
(2) has exactly the same relative width at height \(H/g_0\).
The division deletes at most \(o(L/\log L)\) primes of the
marking band from either root, and the true matching counts on
shorter heights are bounded by the same \(N_B(H)\).
The entire actual gcd menu is \(\exp(o(L^\rho))\). Both primitive
recovery and the distinct-label count are made after division.
For strictly nonzero gaps there is no diagonal count here.

## 3. A weighted true difference layer

For the sorted strict four-root word \(a<b<c<d\) with
\(a+d=b+c\), let \(r(h)\) count the retained genuine lower
pairs \((a,b)\) at \(h=b-a\). Bound the pairs on the upper
shore by (3), with the same literal \(h=d-c\).
If on the tested word set
\[
 r(h)\le \frac{E_B(H)}{N_B(H)^2}\exp(\gamma L^\rho)
\]
for a fixed \(\gamma<2b_1s/3+2(1-\rho)s\), then its total count
is at most
\[
 E_B(H)\exp\!\left(-[\,2b_1s/3+2(1-\rho)s-\gamma-o(1)\,]
                           L^\rho\right).                  \tag{4}
\]
Indeed, multiply the actual first moment in (3) by the
indicated row cap; the other smooth shore has not been
replaced by an independent marginal or by arbitrary integers.
The true same-shore GCD restriction from the low tail in the
[prime-balanced comparison](polylog-friable-energy-prime-balanced-coprime-envelope.md)
fits the preceding \(g_0\) extension if its exponent is
strictly below \(\rho\); a retained \(\exp(o(L^\rho))\)
color weight has no effect on (4).

For example take \(\rho=.72,\ b_1=1.31,\ b_2=1.5,\ s=1,\ \eta=3.01\),
and \(\gamma=1.2\) for a stock with the indicated actual banks and
root eligibility. The exponent before subtracting \(\gamma\) in
(4) is \(1.4333\ldots\); the gain is \(0.2333\ldots L^{.72}\).
The exponent supplied by a plain interval bound at dimension \(1/3\)
would instead be \(\eta/3=1.0033\ldots\) before subtraction.
As \(b_1,b_2\to3/2\) and \(\eta\downarrow 3s\), the gain in the
first moment per unit \(\eta\) tends to \(1-2\rho/3\).

This is specific to an actual gap near zero **relative to the root
height**. It does not give unique recovery in an arbitrary translated
gap window. Neither the stock hypotheses nor the row cap are inferred
from a high energy assumption. In particular the gain per unit \(\eta\)
is less than one: using the
[ordered-shore radius mesh](polylog-friable-energy-ordered-shore-radius-reduction.md)
to impose the gap restriction costs about \(\exp(\eta L^\rho)\),
which this first moment cannot absorb. The general thick-row second
moment and S01 remain open.
