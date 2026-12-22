# Uniform normalization and an ordinary cube receiver at the frozen smooth cutoff

22 December 2026 UTC. **Two finite comparisons for S01, not the main proof.**

The first comparison keeps the original integrated denominator. It relates deterministic positive receiver families to their literal Bernoulli means and gives a simultaneous absolute energy gate in the same common-clock coupling. A reverse inequality specifies how small a deterministic full-stock upper bound would have to be before this mean gate can lose a fixed power. These statements do not determine the mean at the critical clock.

The second comparison starts instead from high *unweighted* energy in the complete stock. It obtains true eight-root cubes and counts the subfamily with an independent short vector in the full private lattice. The complementary high-second-minimum cubes are not counted here. Neither comparison changes the explicit analytical hypothesis in Lean.

## Fixed-family normalization and uniform fixed-height energy gates

This note concerns deterministic positive families of actual records in the frozen squarefree model, and absolute exceptional-set control for adaptive positive subfamilies. It does not prove a new bound for the mean energy or the S01 counting conjecture. In particular it does not replace the finer, genuinely shape-dependent receiver in the feedback note, §13.

Put \(L=\log V\), freeze \(y\le C L^{3/2}\), and give each prime up to \(y\) an independent uniform variable on \([0,1]\). At clock \(t\), retain precisely the primes with variable at most \(t\), yielding \(B_t\). For \(1\le H\le V\), let \(A_B(H)\) be the actual squarefree \(B\)-friable integers through \(H\). Write \(N_B(H)=|A_B(H)|\), and let \(E_B(H)\) be its ordered additive energy, with \(Q_B(H)=E_B(H)-2N_B(H)^2+N_B(H)\) the ordinary nondegenerate ordered count. Let \(d\nu(H)=H^{-\lambda}dH/H\), with the original \(\lambda=.748\), and retain the original denominator
\[
 X_B=D_*+\int_1^V Q_B(H)\,d\nu(H).
\]
Here \(D_*\) is the deterministic positive floor of the original normalization, \(D_*\ge1\), and the original diagonal bound gives \(\int_1^V(2N_B(H)^2-N_B(H))\,d\nu(H)\ll D_*\), uniformly in the palette. No replacement denominator is used below.

### Inserting literal supports

Let \(F_B(H,\theta)=\sum_{n\in A_B(H)}e(n\theta)\), with the sum zero at \(H<1\), and \(e(u)=e^{2\pi i u}\). If \(p\notin B\), squarefreeness gives the exact identity
\[
 F_{B\cup\{p\}}(H,\theta)=F_B(H,\theta)+F_B(H/p,p\theta).
\]
The map \(\theta\mapsto p\theta\) preserves Haar probability on the circle. Changing the height variable gives \(\|F_B(H/p,p\theta)\|_{L^4(d\nu\,d\theta)}\le p^{-\lambda/4}\|F_B\|_4\), since the interval below 1 contributes zero and the upper endpoint only decreases. Put \(Z_B=D_*+\int E_B\,d\nu\), so \(X_B\le Z_B\ll X_B\). The triangle inequality on the \(L^4\) direct sum with the scalar \(D_*^{1/4}\) gives
\[
 Z_{B\cup\{p\}}^{1/4}\le (1+p^{-\lambda/4})Z_B^{1/4}.
\]
For the literal support \(S\) of any fixed, bounded-size original record of polynomial height, \(\prod_{p\in S}p\le V^{O(1)}\). Consequently
\[
 X_B\le X_{B\cup S}\le K_X X_B,
 \qquad \log K_X=O(L^{1-\lambda/4}/\log L).
\]
Indeed the primes at most \(L\) are estimated by the prime-counting bound, and there are \(O(L/\log L)\) primes of \(S\) above \(L\). The comparison \(Z_B\ll X_B\) is used once, not once per prime.

At a deterministic height use \(J_B(H)=D_H+Q_B(H)\), where \(D_H=2N_{[2,y]}(H)^2\) is deterministic and uses the full squarefree stock. Then \(J_B(H)\le D_H+E_B(H)\le2J_B(H)\). The same argument at fixed height replaces \(p^{-\lambda/4}\) by 1. Thus \(J_B(H)\le J_{B\cup S}(H)\le K_J J_B(H)\), with \(\log K_J=O(L/\log L)\), uniformly in the actual height. Neither \(J_B(H)\) nor \(Z_B\) is used in place of \(X_B\) in a normalized count.

### Two-sided Palm comparison

A deterministic positive family has \(Y_B=\sum_i w_i1_{S_i\subseteq B}\), with \(w_i\ge0\) fixed independently of the realized palette; the weights can depend on deterministic \(t,H\) and on the exact physical record. In particular \(EY_B=\sum_i w_i t^{|S_i|}\), with the full union of prime supports, not a product of independently priced roots. Conditioning on \(S_i\subseteq B_t\) is exactly the law of \(B_t\cup S_i\); terms of zero probability can be omitted. Positivity and the insertion comparison give
\[
 K_X^{-1}EY_B\,E X_B^{-1}\le E(Y_B/X_B)\le EY_B\,E X_B^{-1}.
\]
The same argument applies to the positive expansion of \(X_B\) itself, including its deterministic floor (the empty support) and its original height integration. Hence \(1\le (EX_B)(E X_B^{-1})\le K_X\), the lower inequality being Jensen's. In particular
\[
 K_X^{-1}\frac{EY_B}{EX_B}\le E(Y_B/X_B)\le K_X\frac{EY_B}{EX_B}.
\]
The ratio of expectations is a consequence up to the displayed error, not a replacement of the original reciprocal normalization. These factors are subpower; they do not preserve a finer stretched-exponential saving below their size. No analogous relative claim is made for an arbitrary palette-dependent selection of records.

### Concentration and the common-clock exceptional set

The following moment argument applies to either \(W=X_B\) or \(W=J_B(H)\), with the corresponding support insertion constant \(K\). Expand one factor of \(W\) into its deterministic positive support records and condition on that support. For integers \(m\ge1\), iteration yields
\[
 E(W/EW)^m\le K^{m(m-1)/2},\qquad
 E(W/EW)^{-m}\le K^{m(m+1)/2}.
\]
For the first bound use \(EW^m\le K^{m-1}(EW)EW^{m-1}\). For the second use \(EW^{-(m-1)}\ge K^{-m}(EW)EW^{-m}\). In particular \(EX_B^{-2}\le K_X^3/(EX_B)^2\). Taking \(m\) on the order of \(s/\log K_J\), at \(s=\epsilon L\) with fixed \(\epsilon>0\), gives
\[
 \Pr(|\log J_B(H)-\log EJ_B(H)|>s)
 \le 2\exp(-c_\epsilon L\log L)
\]
uniformly at deterministic \(t,H\). The floors ensure that all logarithms exist, including the empty palette.

For completeness the fixed-family relative estimate also holds inside a fixed-height bad gate with the original denominator. Under insertion of one source support \(S_i\), a bad \(J_{B\cup S_i}(H)\) gate at tolerance \(s\) implies a bad \(J_B(H)\) gate at tolerance \(s-\log K_J\); the denominator only increases. First-moment Markov bounds for \(J_B\) and \(J_B^{-1}\) give a probability bound of \(2K_J e^{-s}\) for this union (use monotonicity directly for the lower gate). By Cauchy–Schwarz and the inverse second moment, followed by the lower Palm comparison,
\[
 E[1_{\mathrm{bad}}Y_B/X_B]
 \le \sqrt2 K_X^{5/2}K_J^{1/2}e^{-s/2} E[Y_B/X_B].
\]

There is also a simultaneous **absolute** statement under the common-uniform coupling. It suffices to check integer heights, since both \(J_B(H)\) and its mean are step functions of \(H\). Use a deterministic grid from \(t_0=e^{-L^2}\) to 1 with successive ratios at most \(e^{1/L}\), including the endpoints. Its size is \(O(1+L^3)\). The mean of the positive support expansion satisfies \(EJ(t')\le(t'/t)^D EJ(t)\) for \(0<t\le t'\le1\), with \(D=O(L/\log L)\) the maximal literal union size (and degree 0 for the floor). Monotonicity then interpolates between grid points, at an extra log loss \(D/L=o(1)\). Below \(t_0\), with probability at least \(1-\pi(y)t_0\) all palettes are empty; the deterministic mean differs from the floor by at most \(t_0 V^4\) up to an absolute constant. A union bound over the grid and all integer heights therefore gives, for each fixed \(\epsilon>0\), a single exceptional event of probability \(\exp(-\Omega_\epsilon(L\log L))\) outside which
\[
 e^{-\epsilon L}EJ_{B_t}(H)\le J_{B_t}(H)\le e^{\epsilon L}EJ_{B_t}(H)
 \quad(0\le t\le1,\ 1\le H\le V).
\]
Use tolerance \(\epsilon L/2\) at the grid before interpolation. A genuine expected power gap for \(Q_B(H)\) transfers to an actual high or low gate only where the deterministic floor is negligible at the comparison scale; this result does not establish such a gap.

For any adaptive positive subfamily bounded pointwise by the original \(Q_B(H)\) (up to a fixed orientation constant), the common exceptional event is harmless in **absolute** normalized mass: pathwise \(\int Q_B(H)d\nu(H)/X_B\le1\) at each actual clock. For a deterministic clock window of finite total measure, the absolute expectation on the exceptional event is at most that measure times the displayed probability (up to the orientation constant). This does not bound its mass relative to an arbitrary adaptive family. The fixed-family relative statement above and this absolute exceptional-set statement have different hypotheses.

### A fixed-height check in the reverse direction

At a deterministic macro height \(V^a\le H\le V\), with \(a>0\) fixed, consider any deterministic family of \(Q\) true squarefree additive words fixed before sampling \(B\), and put
\[
 M_v=\sum_w L^{-v|\operatorname{supp}(w)|}.
\]
For \(v=b\ge0\), \(M_b\) is the literal unnormalized Bernoulli mean at \(t=L^{-b}\). Uniformly for fixed bounded \(b\ge0\) there is the reverse bound
\[
 M_b\ge Q^{1+4b/3}H^{-4b-o(1)}.
\]
Indeed, select the three slots with largest \(\omega(n)\), breaking ties by position. The size of the prime union of all four slots is at most \(4/3\) times the sum of \(\omega\) in these three slots, and the fourth value is forced by the actual signed additive equation. Consequently
\[
 M_{-3/4}
 \le 4\left(\sum_{n\le H,\; n\ {\rm SF},\;P^+(n)\le y}L^{\omega(n)}\right)^3
 \le H^{3+o(1)} .
\]
Here \({\rm SF}\) means squarefree. For the last step take Rankin exponent \(\sigma=1+(\log L)^{-1/2}\). The terms \(p\le L^{.9}\) in \(\sum_{p\le y}\log(1+Lp^{-\sigma})\) total \(O(L^{.9}\log L)\); the others total \(O(L e^{-.9\sqrt{\log L}}\log L)=o(L)\), even using the harmonic sum over all integers. Also \(H^\sigma=H^{1+o(1)}\) in the frozen macro range. Hölder between the indices \(b\) and \(-3/4\) gives the displayed reverse inequality. At \(b=.0669\), for example, an estimate \(M_b\le H^{.81865-\eta}\) would require
\[
 Q\le H^{.997291590157\ldots-\eta/1.0892+o(1)}
 \quad(\eta>0).
\]
This calculation concerns the same deterministic positive source \(Q\) and its mean; it is not an estimate of \(M_b\), a new denominator, or a classification of either side of the gate.

## The full squarefree box and the second short direction of the private lattice

**A conditional consequence of large ordinary energy, with a power-saving bound for one genuine eight-root branch. This is not a bound for the complementary branch or a proof of S01.**

### 1. Frozen stock and statement

Fix constants \(c>0\) and \(C_y>0\), let \(V^c\le H\le V\), and freeze the prime cutoff
\[
y\le C_y(\log V)^{3/2}.
\]
Let \(A\subset[1,H]\cap\mathbb Z\) be a stock of positive squarefree \(y\)-smooth integers. In particular, \(A\) may be the complete squarefree stock at height \(H\). Set \(N=|A|\) and let
\[
E=E^+(A)=\#\{(a,b,c,d)\in A^4:a+b=c+d\}
\]
be its ordinary, unweighted, ordered additive energy, including the diagonals. All occurrences of \(H^{o(1)}\) below are uniform with the cutoff frozen and \(c,C_y\) fixed.

We prove the following conditional alternative. Suppose that
\[
 E\ge H^{.99705}.
\]
Then there are at least \(H^{1.309733333\ldots-o(1)}\) genuine ordered eight-root cubes of the form
\[
 X=(x,h,k,d),\qquad
 n_\epsilon=L_\epsilon(X)=x+\epsilon_1h+\epsilon_2k+\epsilon_3d\in A
 \quad(\epsilon\in\{0,1\}^3),
\]
with eight distinct positive roots, satisfying all of the following properties after discarding a fixed-power-small portion of the supplied cubes:

* For **every** affinely independent set \(B\) of four cube vertices, the union radical of the roots at those vertices satisfies
  \[
  R_B=\operatorname{rad}\!\left(\prod_{\epsilon\in B} n_\epsilon\right)>H^{3.929}.
  \]
* If \(q_\epsilon\) is the full private radical of \(n_\epsilon\), meaning the product of the primes occurring in that root and in no other one of the eight roots, then
  \[
  D_{\rm priv}:=\prod_\epsilon q_\epsilon>H^{7.313666\ldots}.
  \]
* For any fixed \(C_Y>0\), their full private lattice
  \[
  \Lambda_{\rm priv}(X)
    =\{Z\in\mathbb Z^4:q_\epsilon\mid L_\epsilon(Z)
                         \text{ for every }\epsilon\}
  \]
  contains **no** vector \(Y\) linearly independent of \(X\) with
  \[
  \|Y\|_\infty\le C_Y H^{1+.002}.
  \]

The last property is a consequence of a genuine upper count for the opposite branch. More precisely, among cubes satisfying the first property, the number admitting such an independent vector is bounded, for any fixed \(\zeta\ge0\) and with \(H^{1+\zeta}\) in place of \(H^{1+.002}\), by
\[
 H^{o(1)}\left(
 H^{.800722222\ldots+8\zeta}
 +H^{1.295805555\ldots+6\zeta}\right).
 \tag{1}
\]
At \(\zeta=.002\), both powers are strictly below the box-supplied exponent. No claim is made that the remaining branch is empty or has small mass.

The directions \(h,k,d\) are signed integers. They are recovered from actual roots, not from modular completions. No cross-coprimality gates, lower macro-height bounds on individual roots, or weights are part of this statement.

Two elementary arithmetic estimates used throughout are as follows. For squarefree smooth integers of height at most \(Z\),
\[
 \#\{n\le Z:n\text{ squarefree and }y\text{-smooth}\}
 \le Z^{1/3}\prod_{p\le y}(1+p^{-1/3})
 = Z^{1/3}H^{o(1)}.
 \tag{2}
\]
Indeed, partial summation of the Chebyshev prime bound gives
\(\sum_{p\le y}p^{-1/3}=O(y^{2/3}/\log(2y))=o(\log H)\)
at the frozen cutoff (bounded \(y\) is immediate). Also, for an integer of polynomial height in \(H\), its number of distinct prime divisors is \(O(\log H/\log\log H)\). Thus a fixed finite number of choices per prime, and the usual integer-divisor menus, cost \(H^{o(1)}\). These estimates apply, in particular, to all the products of up to eight roots used below.

### 2. The ordinary box supplies fourteen actual roots

On \(A^3\) put
\[
 f(a,b,c)=1_A(a+b-c).
\]
Then \(\sum_{a,b,c\in A}f(a,b,c)=E\). Applying Cauchy--Schwarz successively in the three coordinates, using the uniform probability measure on \(A\), gives
\[
 \mathcal B:=
 \sum_{a_0,a_1,b_0,b_1,c_0,c_1\in A}
       \prod_{i,j,\ell\in\{0,1\}} f(a_i,b_j,c_\ell)
 \ \ge\ \frac{E^8}{N^{18}}.
 \tag{3}
\]
For clarity, the first application bounds \((\mathbb E f)^2\) by
\(\mathbb E_{a_0,a_1,b,c}\prod_i f(a_i,b,c)\). Squaring this expression and applying Cauchy--Schwarz in \(b\), and then squaring and applying it in \(c\), gives the normalized eight-fold product. Removing the normalization yields (3).

Under the assumed energy lower bound, (2) and (3) give
\[
 \mathcal B\ge H^{8(.99705)-6-o(1)}
             =H^{1.9764-o(1)}.
\]
Each counted object consists of six actual smooth anchors
\[
 a_0,a_1,b_0,b_1,c_0,c_1
\]
and eight further actual smooth roots \(a_i+b_j-c_\ell\). These fourteen linear forms in the six anchor variables are pairwise different as forms. Equality of any two imposes a nonzero integer linear equation. Fixing five of the six actual anchors determines the sixth whenever the equation holds, after choosing a coordinate with nonzero coefficient. Consequently at most \(\binom{14}{2}N^5=H^{5/3+o(1)}\) objects fail fourteen-root distinctness. This is a fixed-power-small loss in (3).

For a surviving object define
\[
 x=a_0+b_0-c_0,\qquad
 h=a_1-a_0,\quad k=b_1-b_0,\quad d=c_0-c_1.
\]
The eight supplied roots are exactly \(L_\epsilon(X)\). For a fixed ordered cube \(X\), choosing \(a_0,b_0\in A\) determines \(c_0=a_0+b_0-x\) and then the other three anchors. Thus at most \(N^2\) surviving objects give that same ordered cube. The number of supplied distinct-root cubes is at least
\[
 H^{1.9764-2/3-o(1)}
 =H^{1.309733333\ldots-o(1)}.
 \tag{4}
\]
Integer linear independence of three directions in \(\mathbb Q\) is not assumed or needed; the distinctness assertion concerns the fourteen actual values.

### 3. Every four-vertex basis must have a large union radical

Call a four-element set of cube vertices a basis if the four row vectors \((1,\epsilon_1,\epsilon_2,\epsilon_3)\) are linearly independent. For a fixed basis, its four root values determine \(X\) uniquely over \(\mathbb Q\), and hence determine the actual ordered integer cube whenever it exists.

Consider cubes with
\[
 R_B=\operatorname{rad}\!\left(\prod_{\epsilon\in B}n_\epsilon\right)
 \le H^{3.929}
\]
for a fixed basis \(B\). Since every root is squarefree, choosing the genuine squarefree smooth integer \(R_B\) and, for each of its primes, the nonempty subset of the four slots that it divides recovers all four basis roots. The slot assignments cost at most \(15^{\omega(R_B)}=H^{o(1)}\). Thus (2) bounds this portion by
\[
 H^{3.929/3+o(1)}
 =H^{1.309666666\ldots+o(1)}.
 \tag{5}
\]
There are only finitely many bases, so (5) is still fixed-power-small relative to (4) after taking their union. We retain only cubes with \(R_B>H^{3.929}\) for every basis.

Here is the finite basis computation needed for the ensuing average. There are 58 bases of the three-dimensional Boolean cube. By symmetry, each vertex occurs in 29 of them. A pair of vertices of Hamming distance \(1,2,3\) belongs, respectively, to \(12,13,12\) bases. These figures may be reproduced using exact integer arithmetic:

```python
from itertools import combinations, product

vertices = list(product((0, 1), repeat=3))

def det3(rows):
    a, b, c = rows
    return (a[0] * (b[1]*c[2] - b[2]*c[1])
          - a[1] * (b[0]*c[2] - b[2]*c[0])
          + a[2] * (b[0]*c[1] - b[1]*c[0]))

def independent(B):
    base = B[0]
    rows = [[v[i] - base[i] for i in range(3)] for v in B[1:]]
    return det3(rows) != 0

bases = [B for B in combinations(vertices, 4) if independent(B)]
assert len(bases) == 58
assert all(sum(v in B for B in bases) == 29 for v in vertices)
for dist, expected in [(1, 12), (2, 13), (3, 12)]:
    for u, v in combinations(vertices, 2):
        if sum(a != b for a, b in zip(u, v)) == dist:
            assert sum(u in B and v in B for B in bases) == expected
```

In particular the minimum pair-inclusion probability for a uniformly random basis is \(12/58=6/29\).

Let
\[
 \Delta=\sum_{\epsilon}(1-\log_H n_\epsilon)\ge0.
\]
For \(2\le j\le 8\), let \(\Omega_j\) be the product of primes occurring in exactly \(j\) of the eight roots, and put \(a_j=\log_H\Omega_j\). Empty products are \(1\). Define the repeated mass
\[
 O=\sum_{j=2}^8(j-1)a_j.
\]
For a prime occurring in \(m\ge2\) slots and a random basis, write \(J\) for the number of its slots in that basis. The loss in passing from the product of the roots in the basis to its radical is \((J-1)_+\log_H p\). Since \(0\le J\le m\),
\[
 (J-1)_+\ge \frac{2}{m}\binom J2.
\]
Each of the \(\binom m2\) pairs has inclusion probability at least \(6/29\). Taking expectations therefore gives
\[
 \mathbb E (J-1)_+\ge\frac{6}{29}(m-1).
\]
The expected physical height deficit of the basis roots is \(\Delta/2\), because each root is included with probability \(1/2\). Averaging the strict union-radical condition over all bases now gives the exact necessary inequality
\[
 \boxed{\ \frac{\Delta}{2}+\frac{6}{29}O<.071.\ }
 \tag{6}
\]
This estimate uses only actual squarefree roots and their exact prime incidences.

The full repeated part of the roots is conveniently written \(n_\epsilon=q_\epsilon m_\epsilon\), where \(q_\epsilon\) contains precisely the primes occurring in that slot and no other slot, and \(m_\epsilon\) contains all of its repeated primes. Thus
\[
 M_{\rm rep}:=\sum_\epsilon\log_H m_\epsilon
       =\sum_{j=2}^8 j a_j\le 2O,\qquad
 \log_H D_{\rm priv}=8-\Delta-M_{\rm rep}.
\]
From (6),
\[
 \Delta+2O
 \le\max\left(2,\frac{2}{6/29}\right)
       \left(\frac{\Delta}{2}+\frac6{29}O\right)
 <\frac{29}{3}\cdot .071,
\]
and consequently \(D_{\rm priv}>H^{7.313666\ldots}\), as asserted.

### 4. Count the genuine cubes with a second short direction

We now prove (1) on the retained region (6). This is a count of cubes, not a count of possible auxiliary lattice vectors.

Fix any \(\zeta\ge0\) and \(C_Y>0\). For each cube being counted choose one actual integer vector \(Y\in\Lambda_{\rm priv}(X)\), independent of \(X\), with \(\|Y\|_\infty\le C_Y H^{1+\zeta}\). No positivity or smoothness of \(Y\) is assumed. The deterministic selection of one such witness per cube only avoids an unnecessary multiplicity; its method is irrelevant.

First record the dyadic heights \(N_s\le n_s<2N_s\) of the eight roots and dyadic heights for the seven \(\Omega_j\), \(j=2,\ldots,8\). Here and below label a vertex by \(s\in\{-1,1\}^3\), obtained from \(\epsilon\) by \(s_i=2\epsilon_i-1\). There are only polylogarithmically many dyadic choices. Record the actual repeated products \(\Omega_j\) and the exact set of slots occupied by each of their primes. This fixes every \(m_s\), and also fixes the whole-cube gcd
\[
 g=\Omega_8=\gcd(n_s:s\in\{-1,1\}^3)=\gcd(x,h,k,d).
 \tag{7}
\]
Squarefreeness is essential for the first equality. The last equality follows since the vertex roots include \(x,x+h,x+k,x+d\) and every other vertex is an integer linear combination of these values.

By (2), choosing the \(\Omega_j\) has exponent \(\sum_{j=2}^8 a_j/3\le O/3\), up to \(o(1)\). Assigning one exact occurrence pattern per repeated prime costs at most \(256^{\omega(\prod_j\Omega_j)}=H^{o(1)}\). Within a fixed tuple of dyads all logarithmic exponents vary by \(O(1/\log H)\), which is absorbed in the stated uniform \(o(1)\).

For every slot the auxiliary divisibility is exact. Put
\[
 \eta_s=L_s(Y)/q_s\in\mathbb Z,\qquad
 r_s=\eta_s/m_s=L_s(Y)/n_s.
\]
Using \(q_s=n_s/m_s\), set the menu bound
\[
 U_s=\max(1,4C_Y)\,H^\zeta m_s\,\frac H{N_s}\ge1.
\]
Then \(|\eta_s|\le U_s\) and
\[
 \log_H\prod_s U_s
       =\Delta+M_{\rm rep}+8\zeta+o(1).
 \tag{8}
\]
There are \(O(U_s)\) integer choices in a recorded slot, including zero and both signs. This dyadic normalization is what allows smaller physical roots; a common lower bound \(cH\) is not required.

#### 4.1. The exact Walsh matrix

Use centered coefficient coordinates
\[
 \widetilde X=(2x+h+k+d,h,k,d)^T,\quad
 v_s=(1,s_1,s_2,s_3)^T,\quad
 \chi(s)=s_1s_2s_3.
\]
Thus \(v_s^T\widetilde X=2n_s>0\); the same coordinate change can be applied to \(Y\). Define the real symmetric matrix
\[
 G(r)=\frac18\sum_{s\in\{-1,1\}^3}
            \chi(s)\,r_s\,v_s v_s^T,\qquad W=\ker G(r).
 \tag{9}
\]
In the real vector space of functions on the eight vertices, the affine functions have the orthogonal Walsh basis \(1,s_1,s_2,s_3\). Their orthogonal complement is the product of that space with \(\chi\). Consequently \(u\in W\) if and only if \(s\mapsto r_s v_s^T u\) is affine. In particular \(\widetilde X\in W\), because
\[
 r_s v_s^T\widetilde X=2L_s(Y)
\]
is affine. We make no assertion that the centered coefficient vector of \(Y\) is itself in \(W\).

The seven distinct entries of \(G(r)\) are exactly the seven nonconstant Walsh coefficients of \(r\): the common diagonal is the coefficient of \(\chi\), the three entries with one index \(0\) have degree-two Walsh characters, and the other three off-diagonal entries have degree-one Walsh characters. Rank zero would therefore make \(r\) constant. This would give \(L_s(Y)=r L_s(X)\) at every vertex, forcing \(Y=rX\), contrary to independence.

A nonzero symmetric matrix of rank one is a nonzero scalar times \(v v^T\). Since all four diagonal entries of \(G(r)\) coincide, in rank one the common diagonal is nonzero and all four coordinates of \(v\) have the same absolute value. Rescaling and changing its sign makes \(v=v_s\) for one of the eight signs \(s\). But \(G(r)\widetilde X=0\) would then force that actual root to be zero. This contradicts positivity. Rank four is impossible because \(\widetilde X\ne0\) lies in the kernel. Only ranks two and three remain.

These ranks concern the matrix (9), not the rank of a short-vector span of the private lattice.

#### 4.2. Rank three: record all eight actual ratios

In rank three record all eight integers \(\eta_s\). At fixed \(r\), the kernel \(W\) is a line. Its inverse image under the centered coordinate change is a rational line in the original coordinates whenever it contains an actual integer vector \(X\). The primitive integer vector on that line is unique up to sign. Its positive orientation and the exact gcd \(g\) already known from (7) determine \(X\) uniquely. In particular no primitive-book condition is needed.

The exponent for the repeated-prime and ratio menus is bounded by
\[
 \frac O3+\Delta+M_{\rm rep}+8\zeta
 \le \Delta+\frac73 O+8\zeta.
\]
Under (6), the nonconstant part is at most
\[
 \max\left(2,\frac{7/3}{6/29}\right)\cdot .071
       =\frac{203}{18}\cdot .071
       =.800722222\ldots.
\]
This proves the first summand in (1).

#### 4.3. Rank two: record only six ratios

Suppose \(G(r)\) has rank two. Every vertex functional restricts nontrivially to the two-dimensional \(W\), since its value on the genuine \(\widetilde X\) is nonzero. Partition the eight restricted functionals into proportionality classes. Each class has size at most four: a nonzero vector in the common kernel of a class is a nonzero affine function on the Boolean cube vanishing at all of its vertices in that class. Any such affine function has at most four zero vertices, by pairing signs along a nonzero slope, or has no zero vertices if constant.

List the classes contiguously and pair positions \(j\) and \(j+4\), \(1\le j\le4\). No pair is contained within one class. The product of the four pair products of the positive menu bounds \(U_s\) is \(\prod_s U_s\). There is therefore a pair \(i,j\) of independent restricted functionals with
\[
 U_iU_j\ge \left(\prod_s U_s\right)^{1/4}.
 \tag{10}
\]
Record the two indices and only the six integers \(\eta_s\) in the other slots.

There is at most one rank-two completion for data certified by such a pair. To see this, fix a rank-two completion \(G=G(r)\) certified by independent restrictions at \(i,j\). Its range is \(W^\perp\). Write \(G=B C B^T\), where \(B\) has two independent columns and the symmetric \(2\)-by-\(2\) matrix \(C\) is invertible. Independence of the restricted functionals says precisely that \(v_i,v_j\) are independent modulo the range of \(G\). Changing one or both omitted entries adds a nonzero scalar multiple of \(v_i v_i^T\) or \(v_j v_j^T\), respectively. Appending the changed vectors to \(B\) gives a full-column-rank matrix; the middle block-diagonal matrix with the changed scalars appended to \(C\) is invertible, regardless of their signs. The rank of the resulting matrix therefore increases by exactly the number of changes. It cannot remain two. This proves uniqueness; the other completion need not itself have been certified by independent restrictions.

For fixed repeated data and the chosen pair, the six recorded integers have at most \(H^{o(1)}(\prod_s U_s)^{3/4}\) possibilities by (10). At fixed completed \(r\), two independent vertex evaluations determine the centered coefficient vector in \(W\). They can be taken to be the same two certified vertex evaluations. Their two actual positive root values lie in the original smooth stock, so they cost at most \(H^{2/3+o(1)}\) by (2). There is no auxiliary smooth-root choice.

Combining the menus, (8) and \(M_{\rm rep}\le2O\) gives the exponent
\[
 \frac23+\frac O3+\frac34(\Delta+M_{\rm rep})+6\zeta
 \le\frac23+\frac34\Delta+\frac{11}{6}O+6\zeta.
\]
Using (6),
\[
 \begin{aligned}
 \frac23+\frac34\Delta+\frac{11}{6}O
 &\le \frac23+\max\left(\frac32,\frac{11/6}{6/29}\right)\cdot .071\\
 &=\frac23+\frac{319}{36}\cdot .071
 =1.295805555\ldots .
 \end{aligned}
\]
This proves the second summand in (1).

### 5. Comparison and remaining obstruction

At \(\zeta=.002\), the two exponents in (1) are respectively
\[
 .816722222\ldots,\qquad 1.307805555\ldots.
\]
The latter is smaller than the ordinary box lower exponent \(1.309733333\ldots\) by \(0.001927777\ldots\). The basis-radical loss in (5) is also fixed-power-small, with margin \(0.000066666\ldots\). All the \(o(1)\) losses can be absorbed by these fixed margins for sufficiently large \(H\).

Hence, at a height satisfying the hypothesized ordinary energy lower bound, the supplied true cubes cannot all have an independent second private-lattice vector as short as \(C_Y H^{1.002}\). After the two positive upper counts, the complementary family still has at least \(H^{1.309733333\ldots-o(1)}\) ordered cubes.

The short-direction calculation uses the exact full-private-label Walsh-matrix argument of [the weighted two-axis collision note, §9](polylog-friable-energy-physical-two-axis-trace.md#9-full-private-labels-counting-a-second-short-direction). The present receiver is different: every root is an ordinary unweighted squarefree stock value; no two original cross-coprime word gates are imposed. The new ordinary box count and every-basis radical charge supply (6). Physical dyads replace the earlier common macro lower bound in the ratio menus; exact repeated-slot multiplicities through \(j=8\), and in particular the known \(\Omega_8\), replace the earlier primitive-book hypothesis in the rank-three recovery. The rank argument itself does not require those older restrictions.

Neither this comparison nor the large product \(D_{\rm priv}\) supplies an independent short direction for the **full** private lattice. A short-span rank restriction obtained for a collection of private prefixes, even if available, does not imply that such a direction survives all the full private divisibilities. The remaining actual cubes with no independent direction in the stated short range have not been bounded here. In particular, the hypothesized \(E\ge H^{.99705}\) has not been contradicted, and S01 remains open.

### 6. Stronger ordinary cube supply and four-ratio completion

With the same frozen squarefree stock as above, suppose at the actual height \(H\) that \(E(\mathcal A_H)\ge H^{.99705}\). Then there are at least \(H^{1.321533333\ldots-o(1)}\) true ordered eight-vertex cubes for which every affine basis radical exceeds \(H^{3.9645}\) and **no** \(Y\in\Lambda_{\rm priv}(X)\) independent of \(X\) has \(\|Y\|_\infty\le C_Y H^{1.108}\), for any fixed \(C_Y>0\). This strengthens the exclusion of the short-direction branch; it does not bound the complementary high-second-direction branch or establish the hypothesized energy upper bound.

**Cube lower bound and basis charge.** Let \(C_8\) count all ordered actual cubes, allowing repetitions initially, and let \(N=|\mathcal A_H|\). Use counting Haar measure on \(\mathbb Z\). The three Gowers seminorm values for \(1_{\mathcal A_H}\) are \(N,E(\mathcal A_H)^{1/4}\) and \(C_8^{1/8}\). [Bennett–Tao, Corollary 2.4 and (2.8)](https://arxiv.org/abs/2306.16558v2), recording an inequality previously obtained by Shkredov and Manners, give
\[
 C_8\ge E(\mathcal A_H)^4/N^8\ge H^{4(.99705)-8/3-o(1)}=H^{1.321533333\ldots-o(1)}.
\]
As in (5), the cubes with any basis radical at most \(H^{3.9645}\) number at most \(H^{1.3215+o(1)}\). This removes all vertex coincidences: every pair of distinct vertex positions extends to an affine basis.

For the remaining cubes use a different probability distribution on bases: weight \(6/7\) on the uniform cube-symmetry orbit of \(\{000,001,010,101\}\) (three distance-one, two distance-two, and one distance-three pairs), and \(1/7\) on the orbit of \(\{000,011,101,110\}\) (six distance-two pairs). The cube has \(12,12,4\) pairs at the three distances. The respective mixture probabilities are all \(3/14\); each vertex has probability \(1/2\). Use the same prime-incidence inequality \((J-1)_+\ge(2/m)\binom J2\) as in §3 to get
\[
 \Delta/2+(3/14)O<.0355,\qquad
 D_{\rm priv}=H^{8-\Delta-M_{\rm rep}}>H^{7.668666666\ldots}.
\]
Moreover every actual root exceeds \(H^{.9645}\), and the gcd of any two distinct slots is less than \(H^{.0355}\), by taking a basis containing the slot or pair.

**Proportionality classes on the true rank-two kernel.** Keep \(q_s,m_s,r_s,\eta_s,U_s,G(r),W\) and the physical dyads exactly as in §4. If \(\operatorname{rank}G=2\), all vertex functionals restrict nontrivially to \(W\). Let \(C\) be a proportionality class. A nonzero \(Z\in W\) in the common kernel vanishes precisely on \(C\); as an affine function it has at most four zero vertices. If \(|C|\ge3\), those three distinct Boolean vertices are affinely independent, and the affine functions vanishing on them form a line. The affine function \(s\mapsto r_s L_s(Z)\) is therefore proportional to \(L_s(Z)\), so \(r_s=\lambda\) on the complement of \(C\). Consequently \(Y-\lambda X\) is a nonzero affine direction vanishing on that complement. If \(|C|=3\), five zero vertices are impossible.

If \(|C|=4\), write \(\lambda=A_0/B_0\) in lowest terms, \(B_0>0\), allowing \(A_0=0\). On the complement \(\lambda m_s=\eta_s\) is integral, hence \(B_0\le H^{.0355}\) by the two-slot gcd bound. Also \(|\lambda|\ll H^{\zeta+.0355}\) from the actual nonzero root heights if \(\|Y\|_\infty\le C_Y H^{1+\zeta}\). The true integer direction \(B_0Y-A_0X\) is nonzero, lies in the full private lattice, and has norm \(O(H^{1+\zeta+.071})\). Vanishing on the four complementary vertices puts it on a rational line spanned by a bounded primitive integer direction \(w\): any three of those vertices already impose independent equations, and the possibilities for the vertex positions are finite. Write \(B_0Y-A_0X=\tau w\) with \(\tau\) a nonzero integer. All \(L_s(w)\) are nonzero for \(s\in C\); otherwise there would be five zero vertices. Since the \(q_s\) are pairwise coprime,
\[
 \prod_{s\in C}q_s\ \mid\ \tau\prod_{s\in C} L_s(w),
 \qquad
 \prod_{s\in C}q_s\ge D_{\rm priv}/H^4>H^{3.668666666\ldots}.
\]
This contradicts \(|\tau|\ll H^{1+\zeta+.071}\) for \(0\le\zeta\le.108\). Thus every class has size at most two throughout the asserted range.

**Four omitted slots, divisor-many completions.** Extend the two-element classes to a perfect pairing of all eight positions. Each such pairing has two complementary transversals that are both affine bases. Here is an exact finite check using the integer determinant test \(\texttt{independent}\) in §3:

```python
from collections import Counter
from itertools import product

def pairings(vertices_left):
    if not vertices_left:
        yield ()
        return
    a = vertices_left[0]
    for i in range(1, len(vertices_left)):
        for tail in pairings(vertices_left[1:i] + vertices_left[i+1:]):
            yield ((a, vertices_left[i]),) + tail

hist = Counter()
for P in pairings(vertices):
    good = 0
    for bits in product((0, 1), repeat=4):
        A = tuple(P[i][bits[i]] for i in range(4))
        B = tuple(P[i][1-bits[i]] for i in range(4))
        good += independent(A) and independent(B)
    hist[good] += 1
assert hist == {8: 3, 10: 4, 12: 30, 14: 60, 16: 8}
```

Each transversal has four distinct restriction classes. Omit the basis with larger product of \(U_s\), at least \((\prod_s U_s)^{1/2}\), and record the other four \(\eta_s\). Let \(V_0\) have the four omitted \(v_s\) as columns. The symmetric matrix \(K=V_0^{-1}G(r)V_0^{-T}\) has fixed off-diagonals once the other four ratios have been recorded; only its four diagonal entries change with the omitted ratios, each injectively. Multiply by a common positive denominator fixed by \(V_0\) and the already recorded \(m_s\) (for example \(8(\det V_0)^2\prod_s m_s\)). All entries are now integers of height \(H^{O(1)}\).

At a certified completion the transformed kernel \(V_0^TW\) projects isomorphically onto every coordinate pair. Its orthogonal complement, the range of \(K\), likewise projects isomorphically onto every coordinate pair: a failure on a pair would give a nonzero kernel vector supported on that pair, vanishing on the complementary one. Thus in \(K=B C_0 B^T\), with \(B\) a range basis and \(C_0\) symmetric invertible, every two-row restriction of \(B\) is invertible. In particular all \(2\)-by-\(2\) minors of \(K\) with distinct rows and columns are nonzero.

Choose a nonzero off-diagonal entry and permute it to position \(34\); an entirely diagonal rank-two matrix would contradict those minors. Write the diagonal as \(x_0,y_0,z_0,w_0\) and the six off-diagonals \(12,13,14,23,24,34\) as \(b,c,d,e,f,g_0\), respectively. Since the leading \(2\)-by-\(2\) block is invertible, the rank-two Schur complement gives
\[
 g_0(x_0y_0-b^2)=cd\,y_0+ef\,x_0-b(cf+ed).
\]
Equivalently
\[
 (g_0x_0-cd)(g_0y_0-ef)=(cf-bg_0)(ed-bg_0)\ne0.
\]
The two factors on the right are cross minors, up to sign, and are already fixed. An integer of polynomial height has \(H^{o(1)}\) signed divisors, giving at most \(H^{o(1)}\) choices of \(x_0,y_0\), then unique \(z_0,w_0\) by the same Schur complement. We count only certified rank-two completions, not formal completions with singular minors. After a completion, two actual root values with independent restrictions recover \(X\) as in §4.3.

**Total budgets.** The rank-two exponent is at most
\[
 \tfrac23+\tfrac O3+\tfrac12(\Delta+M_{\rm rep})+4\zeta
 \le \tfrac23+\tfrac{56}{9}\cdot .0355+4\zeta
 =.887555555\ldots+4\zeta.
\]
For rank three use §4.2 unchanged, including the exact scale \(\Omega_8\), with the improved basis charge. Its exponent is at most
\[
 \Delta+\tfrac73O+8\zeta\le\tfrac{98}{9}\cdot .0355+8\zeta
 =.386555555\ldots+8\zeta.
\]
At \(\zeta=.108\) these are \(1.319555555\ldots\) and \(1.250555555\ldots\), both strictly below the new cube supply exponent. The dyadic and fixed divisor losses remain subpower. No height averaging, prime thinning, or cross-coprime assumption enters this deterministic ordinary-cube implication. It gives no upper bound for the remaining family, where every independent direction is longer.

### 7. A simultaneous full-rank theorem for genuine partial private labels

Retain the complete frozen squarefree stock and suppose at the actual height \(H\) that \(E(\mathcal A_H)\ge H^{.99705}\). Except for at most \(H^{1.30+o(1)}\) actual cubes, the following holds **for every** qualifying choice of tags. Choose odd divisors \(\ell_s\mid q_s\) of the eight full private labels, with
\[
 \max_s\ell_s\le H^{.49},\qquad
 \#\{s:\ell_s\ge H^{.10}\}\ge5,\qquad
 D=\prod_s\ell_s\le y^8 H^{2.10}.
 \tag{12}
\]
Here the choices can depend on the entire real cube; an unused label may equal \(1\). Let \(\Lambda\) require \(\ell_s\mid L_s(Z)\) for each actual vertex form \(L_s(Z)=z_0+s_1z_1+s_2z_2+s_3z_3\), using uncentered \(s\in\{0,1\}^3\) and \(Z\in\mathbb Z^4\). Then \(\Lambda\cap \{\|Z\|_2\le3H\}\) spans all of \(\mathbb Q^4\). The excluded count is for the existence of even one exceptional choice, not an estimate for each chosen tuple separately.

In particular, after also discarding the \(H^{1.3215+o(1)}\) small-basis-radical portion in §6, at least \(H^{1.321533333\ldots-o(1)}\) real cubes have the asserted simultaneous property. For these cubes the full private product exceeds \(H^{7.668666\ldots}\), so each label exceeds \(H^{.668666\ldots}\). Removing the factor \(2\) if necessary, each has a true divisor in \([H^{.2625},yH^{.2625}]\) by prime-factor crossing. Those choices satisfy (12) for large \(H\); thus the quantifier includes a genuinely available range of labels. The claim is about **partial** lattices only, not the existence of a second short direction after all remaining prime divisibilities are reimposed.

**Ranks at most two.** The true cube vector \(X\) has norm at most \(2H\), so belongs to the span \(P\) of the short body in the statement. The exact label tuple determines \(P\). Its product \(D\) is squarefree and frozen smooth, and knowing \(D\) and the one owner of each prime recovers the tuple: the total menu is \(H^{.70+o(1)}\) by (2) and \(8^{\omega(D)}=H^{o(1)}\). The five or more forms with labels at least \(H^{.10}\) span the full original dual, since a nonzero affine function on the Boolean cube has at most four zeros. Their restrictions therefore span \(P^*\). If \(r=\dim P\le2\), take \(r\) independent actual evaluations among them. They are smooth multiples of the already named labels and each has a genuinely smooth quotient at height at most \(H^{.90}\). They determine \(X\) in \(P\). The count is at most \(H^{.70+.30r+o(1)}\le H^{1.30+o(1)}\).

**Exact normal projection in rank three.** Let \(\nu\in\mathbb Z^4\) be a primitive normal to \(P\), let \(w_s=(1,s_1,s_2,s_3)\) be the original form row, and define
\[
 g_s=\gcd\bigl((w_s\wedge\nu)_{ij}:i<j\bigr),\qquad
 t=\prod_s \gcd(\ell_s,g_s).
\]
No \(g_s\) vanishes because \(w_s(X)>0\). Reduction of \(P\cap\mathbb Z^4\) at any prime \(p\) is exactly \(\ker(\nu\bmod p)\), by primitivity. For \(p\mid\ell_s\) the restriction on this saturated lattice is automatic exactly when \(p\mid g_s\); otherwise it costs index \(p\). The labels are squarefree and pairwise coprime, so CRT gives index \(D/t\) on the saturated lattice, whose Euclidean covolume is \(\|\nu\|_2\). The full lattice has index \(D\). Taking the quotient of the two covolumes, its projection onto the line normal to \(P\) has spacing exactly \(t/\|\nu\|_2\).

Let \(\lambda_i\) be its successive minima for the Euclidean unit ball. Any nonzero actual lattice vector has some nonzero evaluation among the five heavy slots, so \(\lambda_1,\lambda_2\gg H^{.10}\). Rank three means \(\lambda_4>3H\). Minkowski's second theorem now gives \(\lambda_3\ll D/(H^{1+.20})\le H^{.90+o(1)}\). A lattice vector with the first nonzero normal projection can be reduced tangentially by rounding its coefficients in three independent vectors of length \(O(\lambda_3)\) in \(P\); these need not generate the entire tangent lattice. Its resulting tangential component is \(o(H)\), while the vector cannot have length at most \(3H\) outside \(P\). Consequently
\[
 t\gg H\|\nu\|_2,\qquad \|\nu\|_2\ll D/H .
 \tag{13}
\]

**The small three-integer menu for the normal.** Set \(u=(\nu_0,2\nu_1-\nu_0,2\nu_2-\nu_0,2\nu_3-\nu_0)\), a fixed invertible change applied to the *normal*, not to \(X\). Each prime \(p\mid t\) has one true owner \(s\) and \(\nu\bmod p\) is a nonzero scalar multiple of \(w_s\). Thus \(u_0\) is a unit modulo \(p\), and \(u_i/u_0\equiv 2s_i-1\bmod p\) for \(1\le i\le3\). In particular \(t\mid u_i^2-u_0^2\). Not all three differences can vanish: that would make \(\nu\) proportional to a vertex row and that vertex evaluation on \(X\) zero. Hence \(t\ll\|\nu\|_2^2\), and (13) gives \(t\gg H^2\).

If any two of the four squares \(u_i^2\) are equal, the corresponding exact sign agreement or disagreement forces every prime of \(t\) to be owned by one of the same four slots, since \(t\) is odd and all these residues are units. But then \(t\le H^{4(.49)}=H^{1.96}\), impossible. Thus the three signed integers
\[
 a_i=(u_i^2-u_0^2)/t,\qquad i=1,2,3,
\]
are all nonzero and pairwise distinct, and \(|a_i|\ll \|\nu\|_2/H\ll D/H^2\le H^{.10+o(1)}\). Also \(u_0\ne0\) by its unit property and \(t>1\).

For a fixed triple put \(A=a_1a_2a_3\). The rational coordinates
\[
 \xi=A t/u_0^2,\qquad \eta=A u_1u_2u_3/u_0^3
\]
lie on the nonsingular curve
\[
 \eta^2=(\xi+A/a_1)(\xi+A/a_2)(\xi+A/a_3).
\]
This follows by substituting \(\xi+A/a_i=(A/a_i)(u_i/u_0)^2\). The three roots are distinct and rational. Both the described Weierstrass coefficients and the rational \(x\)-coordinate have polynomial height in \(H\), uniformly. [Naccarato, Theorem 1.1](https://arxiv.org/abs/2105.04032) bounds the number of rational points with \(x\)-height at most \(B\) by \(B^{C/\log\log B}\) once \(B\ge\max(e^e,(eH(E))^{c_0})\), with absolute constants. A fixed sufficiently large power of \(H\) works for \(B\) for all these curves, giving \(H^{o(1)}\) points for a fixed triple. Such a point recovers \((u_i/u_0)^2=1+a_i\xi/A\), so there are only finitely many projective sign possibilities; primitive \(\nu\) is then fixed up to sign. The entire normal menu is therefore \(H^{.30+o(1)}\), with no separate label or \(t\) menu. For each normal, three independent original smooth vertex evaluations determine \(X\) at cost \(H^{1+o(1)}\). This proves the claimed uniform exceptional count in rank three.

The automatic-divisor observation alone is already used in the [long weighted prefix reduction, §8](polylog-friable-energy-physical-two-axis-trace.md#8-forced-rank-at-long-private-prefixes). There it bounds the possible rank at total label exponent \(6.72\), without counting the rank-three normal menu at these shorter labels. Here the exact normal projection and three simultaneous square differences give an actual upper count at the scale (12), for the unweighted ordinary cubes of §6. This does not transfer the four directions across any union of label sets, control the full-private second minimum, or prove a new energy upper bound.
