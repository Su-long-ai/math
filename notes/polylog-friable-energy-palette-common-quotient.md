# Different physical gaps with one true palette-free quotient

18 December 2026 UTC. **A conditional reduction from a putative failure
of S01, not the missing upper bound.** A single genuine marked source
slot yields two **different** physical gaps with one common signed
integer quotient. All six endpoints, including a genuinely shorter
pair realizing the quotient, can be chosen distinct in one fixed
palette-unit smooth family. This is not the two-source-mark receiver
with a common physical gap.

Freeze \(y=(\log X)^{3/2}\) and use the squarefree extremal stock
\(A(H)\) of the
[centered palette note](polylog-friable-energy-centered-palette-receiver.md).
At \(T\in[X^c,X]\) write \(E=E^+(A(T))\ge T^\beta\) and
\(E(H)\le E(H/T)^\beta\) for \(H\le T\); \(\beta\) is sufficiently
close to \(3/4\) from below. Use \(\rho=1/20\), and absorb all dyadic
and uniform divisor losses into \(T^{o(1)}\). For a stock \(U\), write
\(r_U(h)=\#\{(x,x')\in U^2:x-x'=h\}\).

## 1. A common shorter stock with the same unit gate

Choose the actual private squarefree mark \(D\mid a\) in the original
word \(a+b=c+d\) before coloring, as in the centered receiver. Require
all prime factors of \(D\) to have the label color and all high primes
of **\(a/D,b,c,d\)** to have the ordinary color. The constraints are
consistent by squarefreeness and privacy, and there are only
\(O(\log T/\log\log T)\) of them in a word. Thus one fixed coloring
retains \(E T^{-o(1)}\) words. Write \(P\) for the entire label
palette and
\[
 B(H)=\{n\in A(H): (n,\textstyle\prod_{p\in P}p)=1\},\qquad B=B(T).
\]
For each mark let \(A_D\) be its marked source stock, with
\(A_D/D\subseteq B(T/D)\). In particular **both** endpoints of every
pair from \(A_D\), after division by \(D\), satisfy the same unit gate.

As before take one joint mark and actual source-mass bin \(\mathcal D\)
with \(D=T^{v+o(1)}\), \(T^{t+o(1)}\) labels and
\(M_D=E T^{-t+o(1)}\) words per label. The reciprocal factorial gives
\(t\le v-\rho+o(1)\), \(v\le 3\rho/2+o(1)\), hence \(t\le v/3+o(1)\). Since the marked primes exceed
\((\log T)^{13/10}\), also \(v\ge 13\rho/10-o(1)\).
Single Cauchy on the true source comparison \(a-c=d-b\), then
transpose its square, gives
\[
 M_D^2/E\le |A_D|\,|B|+\sum_{k\ne0}r_{A_D}(Dk)r_B(Dk).
\]
The real zero term is \(T^{2/3-v/3+o(1)}\); it is negligible because
\(2t-v/3\le\rho/2+o(1)<\beta-2/3\). On summing, the **nonzero**
mixed mass \(Y=\sum_{D,k\ne0}r_{A_D}(Dk)r_B(Dk)\) is
\(\ge E T^{-t-o(1)}\).

Set \(U=T/\min\mathcal D=T^{1-v+o(1)}\) and \(J(k)=r_{B(U)}(k)\).
We have \(r_{A_D}(Dk)\le J(k)\) by genuine division of both
endpoints. On the actual mixed mass one may require
\[
 J(k)\ge T^\alpha,\qquad r_B(Dk)\ge T^\gamma,\qquad
 \alpha<\beta-t-2/3,\quad
 \gamma<\beta-2t-2(1-v)/3.
\]
Indeed the low-\(J\) terms cost \(T^{\alpha+2/3+o(1)}\):
once the actual nonzero \(h=Dk\) is fixed there are divisor-many
\(D\), and \(\sum_h r_B(h)=|B|^2\). The low-long-row terms cost at
most \(T^{\gamma+t+2(1-v)/3+o(1)}\) by the true shorter pairs.
At \(v=.075,\ t=.025,\ \beta\to.75\), the respective thresholds are
\(7/120\) and \(1/12\).

## 2. Collapse only the true quotient

Let \(Z(k)=\sum_{D:(D,k)\ {\rm retained}}r_B(Dk)\), with \(k\ne0\).
Cauchy on the **same integer** \(k\), using
\(\sum J(k)^2\le E(U)\le E T^{-\beta v+o(1)}\), gives
\[
 \mathcal C=\sum_{k\ne0} Z(k)^2
 \ge E T^{\beta v-2t-o(1)}
 \ge E T^{(\beta-2/3)v-o(1)}.
\]
The diagonal \(D=D'\) in this expansion costs \(E T^{o(1)}\) by
the literal nonzero \(h=Dk\); the positive exponent in the last lower
bound pays it. With \(D\ne D'\) the two physical gaps \(Dk,D'k\) are
different, have the same sign, and have reduced ratio
\((D/(D,D')):(D'/(D,D'))\).

For fixed \(D\) the number of \(D'\) with \((D,D')\ge T^g\) is
\(\le T^{(v-g)/3+o(1)}\): choose the common divisor of the actual
\(D\) and count the complementary smooth factors. Symmetric
\(2xy\le x^2+y^2\), followed by the same nonzero-gap divisor charge,
bounds this entire sector by \(E T^{(v-g)/3+o(1)}\). It is negligible
for \(g>(3-3\beta)v\) with fixed slack, tending to \(3v/4\).

The two long pairs can also be required to have no endpoint in
common. For each first actual pair and each \(D'\), prescribing which
endpoint is shared determines the other endpoint at difference
\(D'k\). This costs at most \(T^{t+2/3+o(1)}\) by the same divisor
charge, below the lower exponent since
\(\beta-2/3+\beta v-3t>0\). Once these four endpoints are distinct, at
most eight ordered cofactor pairs at the same \(k\ne0\) meet them.
Taking \(\alpha>0\) leaves a genuine shorter pair avoiding all four.
This is an existence statement for the cofactor witness, not an
extra multiplicity in \(\mathcal C\). It does not impose a common sum
on the two outer pairs or retain two independent marked source words.

## 3. True height pruning and the missing estimate

In a box of the mixed mass \(Y\), let the two divided marked roots
have heights at most \(T^{u_i}\le T^{1-v+o(1)}\) and the two long
roots heights at most \(T^{w_i}\le T\). Put
\[
 S=\sum_{i=1}^2(1-v-u_i)+\sum_{i=1}^2(1-w_i).
\]
Cauchy over \(D,k\) bounds the short squared norm by \(T^{t+o(1)}\)
times \(\sqrt{E(T^{u_1})E(T^{u_2})}\), and the long squared norm by
\(T^{o(1)}\sqrt{E(T^{w_1})E(T^{w_2})}\) using the actual nonzero
\(h\). These mixed norms follow by transposing the two pairs and
using Cauchy on true self-differences. Hence the box costs
\[
 E T^{t/2-\beta v/2-\beta S/4+o(1)}.
\]
All boxes with \(S>2(3t-\beta v)/\beta\) with fixed slack are paid
(the limiting upper threshold is .05 at \(v=.075,t=.025\)).
For example when \(|Dk|\ge T-T^{1-\eta}\), one endpoint on each
physical shore is at most \(T^{1-\eta}\), so \(S\ge2\eta-o(1)\).
These are height-sector estimates, not an upper on the top boxes.

An independent \(E T^{o(1)}\) upper for the remaining low-overlap
different-label common-quotient covariance would suffice. The
ordinary label Cauchy bound is only \(E T^{t+o(1)}\). The receiver
has avoided the original \(\lambda^{\omega}\) weight. In particular,
at least one actual \(k\) has \(T^{(\beta-2/3)v-o(1)}\) rich labels:
the upper by its maximum label degree times the paid same-label
sum holds by rowwise Cauchy. The required covariance upper remains
open, as does S01.
