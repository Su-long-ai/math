# Single-prime exact angular lifts need not give any bounded-degree numerator chart

**A noncubic barrier, not a counterexample to the cubic statement.** At a single prime there are true primitive angular numerators with nearly the correct extremal cardinality, exact integer lifts of all bounded-order bottom-digit relations, and a common true low-fold frequency alphabet with near-unit Fourier values at *all* the supplied angles. Nonetheless no bounded-degree algebraic curve in the first two numerator digits contains a power-large subfamily. Thus a one-prime angular lift alone does not supply the [polynomial numerator graphs](original-high-native-keys-veto-on-polynomial-numerator-graphs.md) or a local polynomial digit chart.

Fix \(0<\epsilon<1\) and let \(p\to\infty\) through primes. There are:
* \(K\subset[0,p^3)\cap\mathbb Z\), all primitive mod \(p\) and with distinct bottom digits, \(|K|=p^{1-\epsilon+o(1)}\);
* \(Y\subset[0,p^3)\cap\mathbb Z\), \(|Y|=p^{2+\epsilon+o(1)}\), each fixed integer folded set \(|jY-\ell Y|=O(p^{2+\epsilon+o(1)})\);
* for any fixed \(j\), two \(j\)-term true sums from \(K\) that coincide mod \(p\) already coincide as **ordinary integers**; and \(\operatorname{Re}|Y|^{-1}\sum_{y\in Y}e(a y/p^3)\ge0.99\) for every \(a\in K\);
* writing \(b(a)=[a]_p\) and \(v(a)=[\lfloor a/p\rfloor]_p\), any nonzero \(Q\in\mathbb F_p[x,y]\) of fixed total degree has at most \(p^{o(1)}\) points \((b(a),v(a))\) on \(Q=0\).

All these properties hold simultaneously; the statements allow each curve to depend on the whole alphabet.

## 1. The real digit embedding and its second digit

Put \(L=\lfloor e^{\sqrt{\log p}}\rfloor\), \(r=\lfloor(1-\epsilon)\log p/\log L\rfloor\), and \(\mathcal D=[0,L)^r\cap\mathbb Z^r\). Choose independent uniform \(w_i\bmod p\), using representatives in \([0,p)\). For every nonzero integral vector \(c\in[-2L\log p,2L\log p]^r\), the probability that \(\sum c_i w_i=0\bmod p\) is \(1/p\); these coefficient bounds are \(o(p)\), so a nonzero vector is primitive as an \(\mathbb F_p\)-linear functional. Their total count is \(p^{1-\epsilon+o(1)}\). Hence we can ensure all those nonzero sums avoid zero. In particular bottom digits distinguish all \(\mathcal D\), and the only all-zero bottom is the all-zero digit vector.

Now choose independently uniform \(z_i\in[0,p)\cap\mathbb Z\), and write \(u_i=w_i+p z_i\). Let
\[
 a(c)=\sum_i c_i u_i,\qquad K=\{a(c):c\in\mathcal D,\ c\ne0\}.
\]
These are already canonical numerators, because \(a(c)<rL p^2<p^3\). The no-relation condition on the \(w_i\)'s proves every fixed-order exact lifting assertion. The first and second digits are
\[
 b(c)=[\textstyle\sum_i c_iw_i]_p,\qquad
 v(c)=\sum_i c_i z_i+
                  \left\lfloor\textstyle\sum_i c_iw_i/p\right\rfloor\bmod p .
\]
The carry in \(v(c)\) is real and is independent of the still-random \(z_i\)'s.

Fix degree \(D\). For one fixed tuple \(c^0,\ldots,c^t\) of affinely independent digit vectors over \(\mathbb F_p\), the vector \((v(c^j)-v(c^0))_{1\le j\le t}\) is uniform in \(\mathbb F_p^t\). On a nonzero curve of degree \(D\), at most \(D\) distinct first digits can give identically zero vertical fibres: use any one nonzero coefficient polynomial in the second variable. All other first digits have at most \(D\) second coordinates. Consequently for one prescribed curve the probability this entire tuple lies on it is at most \(p^{D-t}\max(1,D)^{t+1}\), even after dropping knowledge of the absolute initial second coordinate. There are at most \(p^{(D+1)(D+2)/2}\) curves and at most \((L^r)^{t+1}\) tuples. For a fixed sufficiently large \(t=t(D,\epsilon)\), their union bound tends to zero. Therefore every such curve's digit preimage has affine dimension at most \(t-1\); choose \(t-1\) determining coordinate projections on its affine span to bound its box occupancy by \(L^{t-1}=p^{o(1)}\). A slow diagonal choice of the degree bound proves the assertion for every fixed degree along the same family.

## 2. One real integer polar alphabet

Take \(\eta=1/100\) and take \(Y\) to be the canonical integer representatives of
\[
    Y_0=\{y\bmod p^3:\|u_i y/p^3\|\le\eta/(rL)\ \forall i\}.
\]
Pigeonhole all \(p^3\) points into the joint character bins of width \(\eta/(rL)\). The differences from one point in a largest bin are distinct members of \(Y_0\), giving \(|Y_0|\ge p^{2+\epsilon-o(1)}\). For every \(c\in\mathcal D\), \(y\in Y_0\), the phase \(a(c)y/p^3\) is within \(\eta\) of an integer by the triangle inequality, so the displayed real Fourier lower follows. Since the \(a(c)\) are distinct, finite-group Parseval bounds \(|Y_0|\le O(p^3/|K|)=p^{2+\epsilon+o(1)}\).

For a fixed fold \(jY_0-\ell Y_0\), the character radius grows by at most \(j+\ell\). Redo the same Parseval upper with digits from the smaller box \([0,\lfloor L/(j+\ell)\rfloor)^r\). Its cardinality is still \(p^{1-\epsilon+o(1)}\); thus the modular fold has size at most \(p^{2+\epsilon+o(1)}\). The original integer fold has at most \(O(j+\ell)\) representatives above each true residue, since the integer \(Y\) used canonical representatives. This gives low growth in the actual integers, not just in the quotient.

The joint construction deliberately uses no cubic raw alphabet and no same-\(Y\) requirement across different primes. It shows why the exact angular lift, power-scale cardinality, low actual Fourier support growth, and strong real Fourier values can coexist at one prime while all fixed-degree phase-coordinate graphs miss essentially the entire bank. A successful cross-prime or primal–dual step must use additional information beyond these properties.
