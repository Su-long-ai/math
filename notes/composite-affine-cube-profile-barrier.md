# Composite low-to-high trees: true large-footprint affine-cube profiles

Let \(D=\prod_{p\mid D}p^{e_p}\ge2\), \(D=M^{o(1)}\). Assume that every occupied node of the **actual** score residue tree modulo \(D^j\) has at most \(D^\gamma\) occupied children. No implication from Fourier excess to this tree is asserted.

## Profiles and exact pure-cube prefix increments

For any fixed \(\xi>0\), the number of positive integers \(G\le M^C\) supported on the prime divisors of \(D\) is at most
\[
 M^{C\xi}\prod_{p\mid D}(1-p^{-\xi})^{-1}
 \le M^{C\xi}\exp(O_\xi(\omega(D)))=M^{C\xi+o(1)}.
\]
Thus the profile count is \(M^{o(1)}\). Zeros of a nonzero fixed polynomial are removed separately.

For the cube and fixed \(g=\prod_{p\mid D}p^{v_p(x)}\), write \(x=gy\), where \(y\) is a unit at all \(p\mid D\). Refine by \(y\bmod p\) at these primes, at cost \(\operatorname{rad}(D)=M^{o(1)}\). For \(y,y'\) in one packet,
\[
 v_p(y^3-y'^3)=v_p(y-y')+\kappa_p,\quad
 \kappa_p=\boldsymbol1_{p=3}.
\]
Indeed \(y^2+yy'+y'^2\equiv3y^2\pmod p\), and at \(p=3\) its valuation is exactly one by writing \(y'=y+3u\). Level-\(j\) score equivalence is therefore ordinary congruence modulo
\[
 Q_j=\prod_{p\mid D}p^{(je_p-3v_p(g)-\kappa_p)_+}.
\]
For \(J\) with \(Q_J>M/g\), the packet cardinality is at most
\[
 \prod_{j=0}^{J-1}\min(D^\gamma,Q_{j+1}/Q_j).\tag{1}
\]
The analogous formula with bounded shifts at finitely many primes applies to any fixed cubic with repeated derivative root: put \(z=3ax+b\), so \(27a^2P(x)=z^3+c_0\) for a fixed integer \(c_0\), then write \(z=gy\) (allowing signed \(y\) in an interval of length \(O_P(M/g)\)). Indeed score congruence at \(p^{je_p}\) is equivalent to the cube numerator congruence at \(p^{je_p+v_p(27a^2)}\); the score identity also bounds the swallowed number of initial digits by a fixed \(P\)-dependent factor. The ordinary footprint bound gives for each packet of size \(m\)
\[
 T_8\ll_{P,\epsilon}M^\epsilon m^4(1+M/g),\qquad
 m\le \min(n,M^{o(1)}(Mg^2)^\gamma).\tag{2}
\]
At \(M\asymp n^2,\gamma=1/3\), (2) gives the requested fifth scale for \(g\le n^{1/5}\) and \(g\ge n\), up to subpower errors. The worst exponent is \(11/2\) near \(g=n^{1/2}\).

A sharper special case of (1) reaches fifth scale if the only ramified prime has logarithmic base weight \(w=\log(p^{e_p})/\log D\ge3/4\). For \(g=n^\rho\), \(0\le\rho\le1\), the staircase \(j\log D/\log n=t\) starts with rate \(1-w\) and switches to rate 1 at \(t_0=3\rho/w\). Exit is at \(2+2\rho+o(1)\) and is no earlier than \(t_0-o(1)\). The normalized log-size bound becomes
\[
 \frac{2+2\rho}{3}-\frac{3\rho}{w}\bigl(\tfrac13-(1-w)\bigr)
 =\frac23+\rho\bigl(\tfrac2w-\tfrac73\bigr)\le\frac23+\frac\rho3 .
\]
Thus \(2-\rho+4\log_n m\le14/3+\rho/3+o(1)\le5+o(1)\). Transition steps cost at most \(D^{O(1)}=M^{o(1)}\); for \(\rho\ge1\) use (2).

## Genuine critical example with both large cardinality and full ordinary footprint

Take a fixed power \(q=2^b\) and fixed prime \(p\equiv2\bmod3\) with \(q^2<p<q^3\); e.g. \(q=4,p=17\). Let \(D=pq\), and for arbitrarily large \(r\) let
\[
 s=\operatorname{nint}(r(3\log q-\log p)/(\log p-\log q)),\quad
 Q_0=q^{3r},\quad Q=q^{3r+s},\quad L=p^s,\quad X=LQ.
\]
For every odd \(v_0\bmod Q_0\) choose one unit \(a(v_0)\bmod L\). Let \(Y\subset[1,X]\) consist of the unique CRT representative of each odd \(v\bmod Q\) with
\[
 y\equiv v\bmod Q,\qquad y\equiv a(v\bmod Q_0)\bmod L.\tag{3}
\]
Set \(A=p^rY, M=p^rX\). Then \(n=|A|=Q/2\), \(M\asymp n^2\), and every root has \(v_p(x)=r,v_2(x)=0\). In terms of \(\theta=\log p/\log q\), \(\log_n(p^r)=(\theta-1)/2+o(1)\), about \(0.522\) for \(p=17,q=4\).

Through depth \(3r\) the \(p\)-part of \(x^3\) is zero and there are at most \(q\) children. At steps \(3r<j\le3r+s\), the previous score prefix determines \(y\bmod Q_0\): \(p^{3r}\) is invertible there and the cube map on odd residues mod \(Q_0\) is bijective since the unit group has 2-power order. The new \(p\)-score digit is already determined by (3), so there are at most \(q\) children. At depth \(3r+s\) the 2-part separates all actual roots, and later nodes are singletons. Thus this is a genuine score tree with branching at most \(q<D^{1/3}\).

There are choices with \(|Y+Y|\ge X/2\) and \(|Y-Y|\gg X\) simultaneously. Choose the \(a(v_0)\) independently uniformly from the units. Fix even \(v\bmod Q\) and \(t\bmod L\). For sums, the involution \(v_0\mapsto v-v_0\bmod Q_0\) on the odd residues has at most two fixed points and thus \(\gg Q_0\) disjoint two-element pairs; for each pair some odd lifts sum to \(v\bmod Q\). Their \(p\)-coordinates sum to \(t\) with probability \(\gg1/L\), since at least \(L(1-2/p)\) possible first residues are units and make the second a unit. These events are independent over the disjoint pairs. A union bound has failure probability \(O(Xe^{-cQ_0/L})=o(1)\): for \(2<\theta<3\) one has \(\theta(3-\theta)/(\theta-1)<3\), so \(Q_0/L\) grows as a power. For differences take a matching of non-loop edges of the permutation \(v_0\mapsto v_0-v\bmod Q_0\), excluding \(v\equiv0\bmod Q_0\). This supplies \((Q/2-Q/Q_0)L\) residues. These are also lower bounds for integer, not just residue, sumsets. The same argument works for any prescribed finite list of two nonzero slopes coprime to \(2p\): the coarse affine permutation has \(O(1)\) fixed points unless the slopes are opposites, whose exceptional target classes have just been removed.

This example only blocks deriving fifth scale from independent profile cardinality and ordinary footprint; it is **not** an eighth-moment counterexample and does not produce a bounded-fold core.

## Separable derivative packet audit, including fixed bad primes

Let \(P'\) have nonzero discriminant, omit its at most two actual zeros and put \(G=\prod_{p\mid D}p^{g_p}\), \(g_p=v_p(P'(x))\). Then \(G\ll_P M^2\). At good primes with \(g_p>0\), each root lies in one of at most two local derivative-root classes modulo \(p^{g_p}\), by Hensel. At bad primes use an integral resultant identity \(U P'+V P''=R\ne0\). If \(g_p>2v_p(R)\), Hensel–Newton gives an actual \(p\)-adic derivative root \(\alpha\) with \(v_p(x-\alpha)=g_p-v_p(P''(x))\ge g_p-v_p(R)\). For \(g_p\le2v_p(R)\) ignore the original class at bounded cost. At every \(p\mid D\) refine to fixed \(x\bmod p^{g_p+1}\), using at most \(2p\) choices per good prime and \(O_P(1)\) per bad prime. All refinements, including the valuation profiles, cost \(M^{o(1)}\).

Taylor expansion inside one refined packet gives
\[
 v_p(P(x)-P(y))=v_p(x-y)+g_p\quad(x\ne y).
\]
The extra digit is necessary in this proof: without it, two roots at equal distance from a simple derivative root can cancel. The packet has ordinary period at least \(G\), and \(D^J>MG\) implies a score collision in a packet gives \(D^J/G\mid x-y\) in the requisite rational-divisor sense: its actual integer pitch is \(D^J/\gcd(D^J,G)\ge D^J/G>M\). Therefore \(m\le\min(n,(DMG)^\gamma)\). For \(M\asymp n^2,G=n^\rho,\gamma=1/3\), multiply \(m^4\) by the ordinary multiplier \(1+M/G\). The resulting exponent is at most \(14/3+\rho/3\) up to \(\rho=1\), and \(6-\rho\) after for \(G\le M\). Packets with \(G>M\) are singletons. The \(M^{o(1)}\) packets preserve the bound by Minkowski after decreasing the losses.
