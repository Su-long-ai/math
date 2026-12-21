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

## 4. Two paired determinants on one true primitive row

**A conditional true-row bound and a local payment, not a
forced factorization.** This is a different use of actual
factors from the preceding first-moment argument: keeping a
single physical difference or sum fixed permits recovery of
two long factors from one nonzero integer product.

Keep the frozen \(y\ll(\log V)^{3/2}\), \(V^{a_0}\le H\le V\),
and the same genuine stock and height norm. Fix a nonzero
true row \(d=y_1-\epsilon x_1\), where \(\epsilon=1\) is a
difference and \(\epsilon=-1\) is a positive sum. For
primitive \(x_1,y_1\) (with \(\gcd(x_1,y_1)=1\)) in this row,
require true factorizations
\[
 x_1=A_1 p_1p_2 p'_1p'_2,\qquad
 y_1=A_2 q_1q_2 q'_1q'_2,
\]
with \(p'_i,q'_i\ge H^{\nu_i}>1\), \(\nu_i>0\),
\(\Sigma=\nu_1+\nu_2\le1\), and with the two actual
determinants
\[
 e_i=p'_i q_i-p_i q'_i,\qquad |e_i|\le H^{\Delta_i}
 \quad (i=1,2),\qquad \Delta=\Delta_1+\Delta_2.
\]
All four auxiliary \(p_i,q_i\) can be \(1\).
The products \(p'_1p'_2\) and \(q'_1q'_2\), separately,
are at least \(H^\Sigma\); hence the combined cofactors
\(A_1 p_1p_2,A_2 q_1q_2\) are at most \(H^{1-\Sigma}\).

There are at most \(H^{2(1-\Sigma)/3+o(1)}\) choices of
these two actual smooth combined cofactors in the full
frozen stock. Their true divisor splits cost \(H^{o(1)}\).
For fixed such data, the two signed determinant menus
cost \(H^{\Delta+o(1)}\). Put \(P=p_1p_2\), \(Q_0=q_1q_2\),
\(r_i=q_i'\), and use \(p_i'q_i=p_i r_i+e_i\). Then the
original row, multiplied by \(Q_0\), gives
\[
 \begin{split}
 M r_1r_2-C_1r_1-C_2r_2&=dQ_0+C_0,\\
 M=A_2Q_0^2-\epsilon A_1P^2,\quad
 C_1=\epsilon A_1 p_1^2p_2 e_2,\quad
 C_2=\epsilon A_1 p_1p_2^2 e_1,\quad
 C_0&=\epsilon A_1P e_1e_2 .
 \end{split}
\]
If \(M\ne0\), the exact identity is
\[
 (Mr_1-C_2)(Mr_2-C_1)=M(dQ_0+C_0)+C_1C_2 .
\]
The left factors are nonzero on true solutions. For example
\(Mr_1=C_2\) implies
\(A_2q_1q_2^2r_1=\epsilon A_1 p_1p'_1p_2^2\); in the
positive-sum case the signs are opposite, and in the
difference case the two positive integers have disjoint
prime supports by original primitivity, while the first
is divisible by \(r_1>1\). The second factor is handled
symmetrically. Thus the right-hand side is a fixed
nonzero integer of polynomial height. Signed divisor
choices recover both \(r_i\), and then both \(p'_i\);
only integral admissible recoveries are counted.

If \(M=0\), necessarily \(\epsilon=1\), and primitivity
forces \(A_1=A_2=p_i=q_i=1\). This is possible, so must not
be put into the divisor argument. The true difference
is now
\(d=-e_2r_1-e_1r_2-e_1e_2\ne0\).
After the two determinant choices, one coefficient is
nonzero. Choose the other genuine smooth \(r_i\) and
recover the remaining variable; \(r_i\le H^{1-\nu_{\min}}\)
because the other factor in \(y_1=r_1r_2\) is at least
\(H^{\nu_{\min}}\). This pays the degenerate case by
\(H^{(1-\nu_{\min})/3+\Delta+o(1)}\). Consequently the
conditional row cap in either orientation is
\[
 H^{\omega+o(1)},\qquad
 \omega=\tfrac13\max\{2(1-\Sigma),1-\nu_{\min}\}+\Delta .
\]

**Use on a true thick row in the actual clock.** Suppose
the actual ordinary multiplicity on the selected axis
is \(\asymp H^u\), and at least one of its two genuine
books meets this condition. For a strict cross-coprime
word either real difference book is primitive; so is
either opposite-shore sum book if using the actual sum
axis instead. Count the other original book in the same
row, without changing its roles or transferring a
cross-coprime mask. The sum of the actual thick-row
multiplicities is \(O(H^{-u}Q_B(H))\) on the difference
axis, or \(O(H^{-u}(Q_B(H)+2N_B(H)^2))\) on the sum
axis. The resulting bound
\[
        H^{\omega-u+o(1)}(Q_B(H)+2N_B(H)^2)
\]
uses the original \(X_B\) and finite height measure.
In particular \(\omega<u\) pays a relative subregion
at macro heights; the \(N_B^2\) term costs nothing at
the required scale since \(\lambda>2/3\).

For one explicit comparison take \(b=.025\), \(t=L^{-b}\),
\(\lambda=.748\), the actual energy bin near \(e=.749\)
with upper \(Q_B(H)\le H^{.749}\), \(u_h=.2996\),
\(u_k=u_S=.116\), \(\nu_i=.285\), and \(\Delta_i=.005\).
Here \(\omega=.296666\ldots\) (the zero-coefficient
branch is \(.248333\ldots\)), giving exponent
\(.746066\ldots\) on the same actual upper gate. Fine
fixed bins do not spend the strict margin. For the
direct alternative of first choosing \(y_1\) and its
divisors and the complete \(x_1\)-cofactor, even giving
both remaining determinant windows away costs exponent
\(\alpha_b(2-\Sigma)+u_h=.752433\ldots\) on the actual
sparse-stock bound at the two heights. The ordinary
thin-axis threshold \(e-2\alpha_b=.115666\ldots\) does
not reach either \(.116\) axis. The best two-axis
whole-shore return of §20 of the
[sparse shape note](polylog-friable-energy-sparse-fixed-shape-stars.md)
has upper threshold \(.7484935\) at these inputs. The
best §19 single-anchor orientation still costs
\(e-2u_h-.116-2s_b=.0004666\ldots>0\) per leaf even
before witness return costs, with a positive opening
term; other axes do not help. The fixed \(b=.025\) is not
in the late-clock range \(t\ge\exp(- (\log L)^a)\) for
fixed \(a<1\). These comparisons concern
the stated numerical inputs, not a denial of every
possible stronger uniform row constant or of intersection
with other conditional paid sectors.

This payment uses both real determinant restrictions
on one primitive book, with its true row fixed before
recovery. It does not assert the two restrictions
for general words, or existence of macroscopic actual
stocks realizing the numerical example. S01 remains open.
