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
