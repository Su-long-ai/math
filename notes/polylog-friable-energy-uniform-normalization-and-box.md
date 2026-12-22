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

### 8. Low and high prefix ranks, and the length of a common rank-three span

Consider the same actual ordinary cubes after removing the small-basis-radical portion of §6. In particular every root exceeds \(H^{.9645}\) and every pair of slots has gcd below \(H^{.0355}\). Keep the short radius \(3H\) and the original integer coordinates of §7. For a tuple of genuine odd private tags write \(D=\prod_s\ell_s\). The following hold simultaneously outside at most \(H^{1.316666666\ldots+o(1)}\) actual cubes:

* If all \(\ell_s\le H^{.49}\) and \(D\le y^8H^{2.19}\), the short span has rank four. No lower bound on the number or size of the labels is needed.
* If \(D\ge H^{5.68}\), the short span has rank at most two. If \(D\ge H^{7.09}\), it has rank one.
* Suppose two actual nested choices have short rank three, products \(D_-\) and \(D_+\), and \(\ell_{s,+}\le y D_+^{1/8}\) in every slot. They cannot have both \(D_+\ge H^{4.01}\) and \(D_+/D_-\ge H^{1.82}\).

Under the high-energy assumption of §6 the positive cube supply still exceeds this exceptional count by a fixed power. These are constraints on ranks along the same real cube and its legitimate partial labels. They do not rule out narrow rank transitions, a skipped rank at the given radius, or the high second minimum in the full private lattice.

**Short projection and actual plane content.** In rank \(r\le3\), put \(\Gamma=P\cap\mathbb Z^4\), \(B=\operatorname{covol}(\Gamma)\). Call a prime of a tag automatic if the corresponding original vertex form vanishes on \(\Gamma\bmod p\); \(t\) is the product of those primes. The same restriction CRT as in §7 gives
\[
 \operatorname{covol}(\Lambda\cap P)=BD/t,\qquad
 \operatorname{covol}(\operatorname{proj}_{P^\perp}\Lambda)=t/B .
 \tag{14}
\]
In any rank \(r\le3\) the projected lattice has shortest nonzero length \(\gg H\). Indeed choose \(r\) independent lattice vectors of norm at most \(3H\) spanning \(P\). Starting at the last Gram–Schmidt direction, round the coefficients of the projection of a representative onto \(P\), subtracting integer multiples of those actual vectors. The residual tangential norm is at most \(\sqrt r\,3H/2\). A transverse distance at most \(3H\sqrt{1-r/4}\) would give a short vector outside \(P\). Thus \(t/B\gg H^{4-r}\) by Minkowski's first theorem, and the short vectors also give \(BD/t\ll H^r\).

In rank three \(B=\|\nu\|_2\) for a primitive original normal. For a fixed such plane, let \(c_s>0\) be the gcd of the values of \(L_s\) on \(\Gamma\). This is a genuine squarefree smooth divisor of the actual root \(L_s(X)\); the product of the eight \(c_s\) is at least \(t\). The matroid of eight restrictions on \(P\) has \(r(S)\ge 3|S|/8\): the original vertex rows have every three independent and every five spanning four dimensions, restriction loses at most one rank, and no row vanishes on \(P\). Greedy selection with the weights \(\log c_s\) therefore finds three independent rows with product of their \(c_s\) at least \(t^{3/8}\) (sum the rank bound over the successive differences of sorted weights). Their actual quotients have the same frozen cutoff and determine \(X\). By (2) the count at this fixed plane is at most
\[
 H^{1+o(1)}t^{-1/8}.                                                   \tag{15}
\]
When using a dyadic \(t\) range with a fixed normal, (15) only needs the existence of such a tag tuple, since the \(c_s\) depend on the normal alone.

**Rank-three gates and plateaux.** Keep the notation \(u,a_i\) from §7. In rank three (14) gives \(t\gg HB\) and \(t\gg DB/H^3\). As \(t\ll B^2\) by the nonzero square difference, \(t\gg H^2\) and \(t\gg D^2/H^6\). When \(D\le y^8H^{2.19}\) and each label is at most \(H^{.49}\), equal squares would force \(t\le H^{1.96}\) by the same four-owner argument as in §7. At fixed \(t=H^{\tau+o(1)}\), the small integers \(a_i\) have height \(O(t/H^2)\); the same rational elliptic curve count gives a plane menu of exponent \(3(\tau-2)\), up to \(o(1)\). With (15) and the dyadic sum, the exception is \(H^{(23/8)(2.19)-5+o(1)}=H^{1.29625+o(1)}\).

At \(D\ge H^{5.68}\) we have \(t\gg H^{5.36}\); equal squares would give \(t\le H^4\), even without a per-slot cap. As \(B\ll H^3\), now \(|a_i|\ll BH^3/D\ll H^{.32}\); (15) again gives at most \(H^{3(.32)+1-5.36/8+o(1)}=H^{1.29+o(1)}\) true cubes. Rank four is impossible there by the index \(D\) and the determinant of four short independent vectors.

For the nested choices in the third claim, their rank-three spans are equal, since the spaces are nested and have equal rank. Automatic prime products are nondecreasing along this nested pair for the **same** normal. The low and high versions of (14) give
\[
 B\ll D_-/H,\qquad
 |a_{i,+}|\ll BH^3/D_+\ll H^2D_-/D_+\ll H^{.18}.
\]
A repeated square at the high endpoint would give \(t_+\le y^4D_+^{1/2}\), contradictory to \(t_+\gg D_+^2/H^6\) when \(D_+\ge H^{4.01}\). Also \(t_+\ge t_-\gg H^2\). The same three-integer menu and (15) give \(H^{3(.18)+1-2/8+o(1)}=H^{1.29+o(1)}\). Only the common normal was transported, not individual short directions from different spans.

**Low ranks and the large-product rank-two reduction.** For rank one all tag primes are automatic (the primitive cube ray is obtained by dividing \(X\) by its gcd, coprime to all private labels). Equation (14) implies \(D\gg H^3\), excluding rank one at the low gate. For rank two use the primitive saturated wedge in centered coordinates from [the weighted trace, §8](polylog-friable-energy-physical-two-axis-trace.md#8-forced-rank-at-long-private-prefixes): \(a=(w_{01},w_{02},w_{03})\), \(b=(w_{23},w_{31},w_{12})\), with \(a\cdot b=0\), and height comparable to \(B\). This fixed coordinate change has determinant \(2\), so the odd automatic primes are unchanged. At such a prime in slot \(s\in\{-1,1\}^3\), \(a=s\times b\bmod p\). Thus \(t\) divides
\[
 K=a_1a_2a_3+\sum_{\rm cyc}a_i b_j b_k,\qquad
 Q_i=(a_i^2-(b_j+b_k)^2)(a_i^2-(b_j-b_k)^2).
 \tag{16}
\]
The cubic identity follows by putting \(c_i=s_i b_i\): the components after their sign changes are the three cyclic differences of the \(c_i\), up to a common sign. At least one \(Q_i\) is nonzero. Indeed, if \(b=0\) this is immediate. Otherwise the line of solutions of \(a=s\times b\) would, when all \(Q_i\) vanish, meet each pair of constraints \(|s_j|,|s_k|\le1\), hence all three by the interval intersection criterion on that line. If only one component of \(b\) is nonzero, the other two coordinates of \(s\) are fixed and the two corresponding \(Q_i=0\) put them at signs, with the live coordinate free. But an \(s\) in the closed sign cube is impossible: a true positive centered cube \(X=(x_0,\mathbf x)\in P\) has \(x_0>\sum|x_i|\), whereas \(x_0 b=\mathbf x\times a\), \(\mathbf x\cdot b=0\) would give \(x_0=-s\cdot\mathbf x\). Therefore \(t\ll B^4\). With \(t/B\gg H^2\) this implies \(D\ge t\gg H^{8/3}\), excluding rank two at the low gate.

For \(D\ge H^{7.09}\), we have \(B\ll H^2\) and \(t\gg DB/H^2\), so \(K=0\) as an integer and \(t\gg B^2,H^4\). No \(b_i\) vanishes: for example \(b_1=0\) forces the **unsquared** quadratic differences \(a_2^2-b_3^2,a_3^2-b_2^2\) to be divisible by \(t\) and hence zero. Orthogonality gives a consistent sign for the first owner coordinate wherever \(b_2\) or \(b_3\) is a unit. At least one is a unit at every automatic prime (otherwise \(a=s\times b\) would also vanish there, contrary to primitivity). A fixed sign confines all automatic primes to four slots, so \(t\le H^4\), a contradiction. If \(a_1=0\), the equations \(a\cdot b=K=0\) give \(b_2=\sigma b_3,\ a_2=-\sigma a_3\) for \(\sigma=\pm1\), since \(a=0\) is impossible by \(x_0b=\mathbf x\times a\). The owner satisfies \(s_2=\sigma s_3\), directly from \(a_1=0\) if \(b_3\) is a unit, and from \(a_2=-\sigma a_3\) using the unit \(b_1\) otherwise. Again only four slots are possible. Cyclically, all \(a_i,b_i\) are nonzero.

Write \(r_i=a_i/b_i\). The three \(Q_i/t\) are nonzero integers of one signed squareclass, with \(Q_i/Q_j=(r_i/r_j)^2\). Here is the algebra: normalize \(b=(1,v,z)\), \(a=(uz-wv,w,-u)\). Then \(K=0\) gives
\[
 k=(u^2+v^2-1)/(uv)=(w^2+z^2-1)/(wz).
\]
The vectors \((u,v),(w,z)\) both have value \(1\) under \(U^2+V^2-kUV\). The binary Gram determinant gives \(Q_1=(k^2-4)(vz(uz-wv))^2\); directly \(Q_2=(k^2-4)(wz)^2\), \(Q_3=(k^2-4)(uv)^2\). For the first equality, with \(J\) the bilinear pairing of the two vectors, \((uz-wv)^2-v^2-z^2=-2vzJ\) and \(1-J^2=(1-k^2/4)(uz-wv)^2\). The normalization scales all three quartics by the same fourth power. The case \(k^2=4\) would make all quartics zero, already excluded.

Consequently \(r_i=\lambda c_i\) with a primitive signed integer triple of height
\[
 R\ll (B^4/t)^{1/2}\ll H^{.455}.
\]
Set \(c_4=-c_1-c_2-c_3\); \(K=0\) gives \(\lambda^2=c_4/(c_1c_2c_3)\), so the integer \(c_1c_2c_3c_4\) is a nonzero square and each triple determines only finitely many \(r\). An opposite pair cannot sum to zero: up to permuting the first three coordinates that would give \(r_1=\pm1,\ r_2=\mp1,\ r_3=m/n\) with \(|m|,n\ll R\). For an actual \(X\), the identity \(x_0 b=\mathbf x\times a\) gives
\[
 x_0^2+r_2r_3 x_1^2+r_1r_3 x_2^2+r_1r_2 x_3^2=0                        \tag{17}
\]
by the determinant of \(x_0 I-[\mathbf x]_\times\operatorname{diag}(r)\), after cancelling \(x_0\ne0\). In the opposite-pair case, put \(A_0=x_0+x_3,\ B_0=x_0-x_3,\ C_0=x_1+x_2,\ D_0'=x_1-x_2\). Then \(A_0B_0=(\pm m/n)C_0D_0'\). The true slot pairs \(A_0\pm C_0,A_0\pm D_0'\) give \(\gcd(A_0,C_0),\gcd(A_0,D_0')\ll H^{.0355}\). Divide \(A_0,C_0\) by their gcd to get coprime \(a_0,c_0\). With \(g=\gcd(na_0,mc_0)\), \(D_0'\) is a multiple of \(na_0/g\), so \(\gcd(A_0,D_0')\ge a_0/\gcd(a_0,g)\ge a_0/|m|\). This gives \(A_0\ll H^{.071}R\), contrary to \(A_0\gg H^{.9645}\). Thus all opposite sums are nonzero.

**The coefficient menu.** Primitive signed four-tuples \((c_i)\) just described, of height \(O(R)\), have at most \(R^{10/7+o(1)}\) possibilities. Write
\[
 c_i=\sigma_i x_i^2\prod_{j\ne i} d_{ij}
\]
with positive \(x_i\), signs \(\sigma_i\), and pairwise coprime squarefree \(d_{ij}=d_{ji}\) for \(i<j\). By primitivity and the square product, every prime with odd exponent somewhere has odd exponent in exactly two slots. Put \(D_0=\prod_{i<j}d_{ij},\ T=\prod_i x_i\); then \(TD_0\ll R^2\). Fix all sizes dyadically. One bound records all the \(d_{ij}\), and the two \(x_i\)'s with largest incident products, whose product is at least \(D_0\). Their menu is \(O(RD_0^{-1/2})\), leaving a binary quadratic norm with nonzero right side (the corresponding opposite sum is nonzero). A signed divisor count for square discriminant, or the count of principal ideals dividing the norm with a unit interval of logarithmic length \(O(\log R)\) in a quadratic field, is \(R^{o(1)}\) uniformly. Indeed all coefficients and both conjugate sizes are bounded polynomially in \(R\), the norm is a nonzero integer, and distinct real units with absolute value above \(1\) are uniformly separated multiplicatively (imaginary quadratic units are bounded in number). This first bound is \(R D_0^{1/2+o(1)}\).

For the other bound take a smallest opposite product \(P_0=d_{12}d_{34}\le D_0^{1/3}\), and name the four other divisors \(a',b',c',d'=d_{13},d_{14},d_{23},d_{24}\). At fixed \(x_i,d_{12},d_{34}\) set the signed numbers \(A'=\sigma_1 d_{12}x_1^2,\ B'=\sigma_2 d_{12}x_2^2,\ C'=\sigma_3 d_{34}x_3^2,\ F'=\sigma_4 d_{34}x_4^2\). The zero sum reads \(A'a'b'+B'c'd'+C'a'c'+F'b'd'=0\). Then
\[
 U=(c_1+c_3)/(a'd'),\qquad V=(c_1+c_4)/(b'c')
\]
are nonzero integers by the coprime opposite pairs, and \(UV=C'F'-A'B'\). For example \(Ud'=A'b'+C'c'\), \(Ua'=-F'b'-B'c'\), and \(Vc'=A'a'+F'd'\), \(Vb'=-C'a'-B'd'\). The gcd of the four signed coefficients is \(1\) by primitivity of \((c_i)\). These two systems have Smith indices \(|U|\) on the pair \((b',c')\) and \(|V|\) on \((a',d')\), since each matrix has entry gcd \(1\) and determinant of absolute value \(|UV|\). Each pair determines the other. In either box the primitive integer pair count is \(O(1+\mathrm{area}/\mathrm{index})\): points of one lattice direction contribute only primitive signs, and otherwise the two successive minima give the area bound. Taking the smaller **area divided by its own index** gives at most \(O(1+\sqrt{D_0/(P_0|UV|)})\). There are only divisor-many \(U,V\) at fixed \(A',B',C',F'\), and \(|UV|\ge\sqrt{P_0T}\), as it is a nonzero signed sum or difference of the squares of \(d_{12}x_1x_2,d_{34}x_3x_4\). Including the fixed menu \(O(TP_0)\) gives
\[
 R^{o(1)}\left(R^2D_0^{-2/3}+R^{3/2}D_0^{-1/6}\right).
\]
Use the first bound when \(D_0\le R^{6/7}\), and this one otherwise. This proves the stated coefficient count.

Finally (17) has a divisor-size completion once two neighboring true vertices are fixed. Write \(\alpha=r_2r_3,\ \beta=r_1r_3,\ \gamma=r_1r_2\). Fix the actual doubled roots \(\ell_\pm=x_0+x_1+x_2\pm x_3\), and put \(z=(\ell_++\ell_-)/2\). Substitute \(x_0=z-x_1-x_2\). Completing the square for \((x_1,x_2)\) gives a binary form with matrix
\[
 N_0=\begin{pmatrix}1+\alpha&1\\1&1+\beta\end{pmatrix},\qquad
 \det N_0=-r_3^2,
\]
and right side \(\gamma\ell_+\ell_-\ne0\), since \(1+1/\alpha+1/\beta+1/\gamma=0\). The binary form splits into two independent rational linear factors. All coefficients and the shifts after completing the square have polynomial height in \(H\); clearing fixed denominators makes the two factors integers of a fixed nonzero polynomial-height product for actual integer \(X\). Thus at most \(H^{o(1)}\) completions remain per true pair. The total is
\[
 H^{2/3+o(1)} R^{10/7}\le H^{1.316666666\ldots+o(1)}.
\]
Neither a tuple-of-labels menu nor a general plane menu is used on this branch. This proves the large-product rank-two exclusion and completes the stated profile.


## 9. A sharper coefficient count and three actual plane ranges

Retain the ordinary squarefree cube source, original coordinates, and good-basis restriction of §§6–8. In particular the supply in §6 under its energy assumption is \(H^{1.321533333\ldots-o(1)}\), every actual root exceeds \(H^{.9645}\), and the product of the full odd private tags is \(\gg H^{7.668666666\ldots}\) (removing 2 loses at most a constant). The coefficient menu in §8 can be replaced by
\[
 \#\{(c_i)\text{ as in §8}: \max |c_i|\le R\}\ll R^{6/5+o(1)} .       \tag{18}
\]
In particular this is a count for nonzero primitive signed coefficients with zero sum, square product, and no cancelling pair, not for general coefficient tuples on a quadric.

**Proof of (18).** Use the notation \(c_i=A_i x_i^2\), \(A_i=\sigma_i d_i\), \(d_i=\prod_{j\ne i}d_{ij}\), \(D_0=\prod_{i<j}d_{ij}\) of §8. Fix all sizes dyadically, with \(X_i\) a size for \(x_i\) and \(T=\prod X_i\); thus \(TD_0\ll R^2\). Products and fixed bounds in this proof can be replaced by their dyadic sizes within constants. There are \(R^{o(1)}\) such choices, and \(O(D_0)\) choices of the six labels in each. For each odd \(p\mid d_{ij}\), reduction of the equation modulo \(p\) gives at most two linear unit slopes between \(x_k,x_l\), where \(\{k,l\}\) is the complementary pair. Indeed their coefficients are units, and if either variable were zero modulo \(p\) then both would be, contradicting primitivity of \(c\). For a fixed label tuple, the CRT therefore gives \(R^{o(1)}\) lattices, each of index the odd part of \(D_0\). We never require an independent choice at different primes after fixing a CRT lattice.

For the small end, choose a largest opposite product \(P=d_{ij}d_{kl}\ge D_0^{1/3}\), and orient it so \(d_{ij}\ge d_{kl}\). Fix \(x_i,x_j\) first. The unit slopes modulo the odd part of \(d_{kl}\), charging the shorter progression boundary, give
\[
 R^{o(1)}(X_iX_j/d_{kl}+\min(X_i,X_j))
 \ll R^{o(1)}(R D_0^{-2/3}+R^{1/2}D_0^{-1/4}).
\]
Here \(d_i d_j=D_0d_{ij}/d_{kl}\). Complete the other two variables by the binary nonzero norm bound of §8: the right side \(c_i+c_j\) is nonzero by hypothesis. With the label menu, this gives \(R^{o(1)}(R D_0^{1/3}+R^{1/2}D_0^{3/4})\), enough when \(D_0\le R^{3/5}\).

For the large end, start with the two Smith indices and the completion \(O(1+\sqrt{D_0/(P_0|UV|)})\) of §8, taking a smallest opposite product \(P_0=d_{12}d_{34}\le D_0^{1/3}\). Put \(L=d_{12}x_1x_2\) and \(M=d_{34}x_3x_4\); their sizes multiply to \(\asymp P_0T\), and there are \(R^{o(1)}\) preimages for fixed \(L,M\). In each pair of dyads the sum of \(|L^2\pm M^2|^{-1/2}\), omitting zeros, is \(O\) of the smaller size. For separated sizes or the plus sign this follows from the larger size in the denominator. For comparable sizes \(J\) and a difference of squares, each \(L\) contributes at most \(O(J^{-1/2}\sum_{1\le h\ll J}h^{-1/2})=O(1)\). Thus the large-end count, including the fixed data and divisor costs, is
\[
 R^{o(1)}(P_0T+\sqrt{D_0/P_0}\sqrt{P_0T})
 \ll R^{o(1)}(R^2D_0^{-2/3}+R).
\]
It is enough for \(D_0\ge R^{6/5}\). A zero \(UV\) is excluded by the same noncancellation hypothesis used in §8.

For the middle, scale the box by \(1/X_i\) in coordinate \(i\), and take the span of the points of each chosen CRT lattice in the scaled box. On such a span the lattice has rank \(r\le4\). In fixed dimension one can choose a lattice basis with lengths \(\ll\) the respective successive minima \(\lambda_i\); Minkowski's second theorem and the dual-basis formula then bound the coordinates of every point in the scaled box by \(\ll1/\lambda_i\), with their product \(\ll1/\operatorname{covol}\). Enlarge these upper bounds to at least 1, which changes only constants since a spanning set lies in the box. Primitive \(x\) (implied by primitive \(c\)) has primitive coordinates in every such basis. In rank four the coordinate volume is \(O(T/D_0)\). Omit the coordinate of largest size and solve the quadratic in it: the non-identically-zero polynomials contribute \(O((T/D_0)^{3/4})\) points per lattice. If the polynomial is identically zero, its direction is isotropic and the point lies on the quadric in the tangent hyperplane of that direction. In rank three with degenerate restriction we have the same kind of zero set: because the ambient form is nonsingular, the restriction has rank two, so it gives at most two rational totally isotropic planes or only its radical line. The tangent case is also a rank-two restriction on a hyperplane. In rank at most two a nonzero restriction has only finitely many primitive rays, and an identically zero plane is again totally isotropic. Thus outside the nonsingular rank-three case the rank-four contribution after the label menu is \(R^{o(1)}R^{3/2}D_0^{-1/2}\), plus the following plane count and \(O(R^{o(1)}D_0)\) for rays.

**Isotropic planes in the coefficient count.** For each relevant rational plane take the primitive integer wedge \(w\) of its saturated plane lattice. With \(A=\operatorname{diag}(A_i)\) one has \(A P=P^\perp\) in the Euclidean pairing. The complementary wedge identity and \(\prod A_i=D_0^2\) give \(A_iA_jw_{ij}=\pm D_0 w_{kl}\). Equivalently, for the three opposite pairs \(w_{ij}=d_{kl}z_a,\ w_{kl}=\pm d_{ij}z_a\), after choosing signs. A zero opposite pair of minors would force both projections onto the corresponding two blocks to have rank one, hence the plane to split as the sum of those coordinate lines. Its isotropy then gives a cancelling pair for every point, which is excluded. Thus all \(z_a\ne0\); moreover \(\gcd(z_1,z_2,z_3)=1\) by primitivity of \(w\) and the coprimality of each pair of labels.

Let \(P_a=d_{ij}d_{kl}\) for each opposite pair, and \(\Delta\) be the covolume of the saturated plane lattice after box scaling. The scaled complementary minors show \(|z_a|\ll \Delta\sqrt{T/P_a}\). With \(Z\) the product of dyadic sizes of the \(z_a\), \(Z\ll\Delta^3 T^{3/2}/\sqrt{D_0}\). The Plücker identity reads \(\sum_a\pm P_a z_a^2=0\). At fixed \(z\) this is a plane with primitive normal \((\pm z_a^2)_a\); its covolume after scaling the three \(P_a\) boxes is \(\gg\max_a(P_a z_a^2)/D_0\). The \(P_a\) are pairwise coprime, hence primitive, and a primitive plane-point count gives \(O(1+D_0^{2/3}/Z^{2/3})\) possible triples. That count follows from the two successive minima when there are two independent box points, and otherwise from at most two primitive points on a line. Factoring \(P_a\) costs only \(R^{o(1)}\) and the wedge determines the plane. The number of relevant planes in the common dyads, counted with their label tuple, is therefore
\[
 R^{o(1)}\min\{D_0,\ \Delta^3 T^{3/2}/\sqrt{D_0}+\Delta\sqrt{D_0T}\}.
\]
The first bound uses at most two planes per chosen CRT lattice (and one chosen basis in rank four); no independent plane menu is added there. A coordinate bound for a nonzero \(z_a\) less than 1 gives an empty dyad. The primitive box count on each plane is \(O(1+1/\Delta)\). Split at \(\Delta=\sqrt{D_0/T}\), using the second bound for the reciprocal term below this value and the first above it. Summation gives \(R^{o(1)}(D_0+\sqrt{D_0T})\ll R^{o(1)}(D_0+R)\).

**Nonsingular rank-three coefficient sections.** Write \(\nu\) for the primitive normal of the short span, \(m\) for its number of nonzero components, \(K_0=\max_i|\nu_i|X_i\), and \(t_0\) for the product of those odd CRT primes whose slope is automatic on the saturated hyperplane. Its scaled CRT covolume is \(\asymp D_0 K_0/(t_0T)\). Here the unsieved plane covolume is exactly \(\|(\nu_i X_i)_i\|_2/T\); each nonautomatic prime costs its own index \(p\). An automatic prime has the same support as its complementary unit slope in \(\nu\bmod p\); thus it divides every nonzero integer component except the two in that pair. In particular
\(K_0\ge t_0^{(m-2)/m}(\prod_{\nu_i\ne0}X_i)^{1/m}\).
Use the uniform nonsingular ternary box bound \(O(1+(L_1L_2L_3)^{1/3})\) for primitive solutions, [Browning and Heath-Brown, Lemma 2.5](https://discreteanalysisjournal.com/article/4375.pdf#page=8). The three sizes in the basis have product \(O(1/\operatorname{covol})\), as above. For \(m=4\), using \(t_0\le D_0\), the total including the label menu is \(R^{o(1)}(D_0+R^{1/2}D_0^{7/12})\). For \(m=3\), the automatic edges contain the missing slot \(i_0\), so \(t_0\mid d_{i_0}\le R\), \(X_{i_0}\ll\sqrt{R/t_0}\), and \(K_0\gg t_0^{1/2} T^{1/3}R^{-1/6}\). The resulting count is \(R^{o(1)}(D_0+R^{2/3}D_0^{4/9})\). For \(m=1\) no point with all \(x_i>0\) lies on the span.

For \(m=2\), put the nonzero components \(a,b\) in slots \(i,j\) and let \(k,l\) be the two zero slots. All automatic primes belong to \(d_{kl}\) and divide \(C=A_i b^2+A_j a^2\), since the slope is the actual ratio of the two nonzero normal components. The integer \(C\ne0\) by nonsingularity of the restricted ternary form, and it is independent of \(d_{kl}\). At fixed other five labels and \(a,b\), enumerate \(t_0\) by divisors of \(C\), and \(d_{kl}/t_0\) from its actual size. The normal is polynomially bounded, as it comes from three independent integer points in the box before scaling. In fixed \(K_0,t_0\) dyads this gives a menu of size at most
\[
 R^{o(1)}\min\{D_0,(D_0/t_0)K_0^2/(X_i X_j)\}
 \ll R^{o(1)}D_0\min\{1,K_0^2 R/(Tt_0^2)\}.
\]
The first \(D_0\) uses the one actual span per CRT choice. The last step uses \(X_k X_l\ll R/t_0\). The nonconstant conic cost is \((Tt_0/(D_0K_0))^{1/3}\). Its product with the menu is bounded by taking \(K_0=t_0\sqrt{T/R}\), since the two pieces are respectively increasing and decreasing up to and after that point. Including the constant term gives \(R^{o(1)}(D_0+D_0^{2/3}(TR)^{1/6})\ll R^{o(1)}(D_0+R^{1/2}D_0^{1/2})\). On \(R^{3/5}\le D_0\le R^{6/5}\) every middle count is \(O(R^{6/5+o(1)})\). This finishes (18).

**Applications on the same ordinary cubes.** For an actual rational plane \(P\) containing the original cube vector \(X\), let \(B\) refer again to the primitive four-dimensional ambient plane area of §8, and let \(D,t\) be actual labels and their automatic part. Whenever \(t\gg B^2\) with a fixed exponent gap, \(t\) exceeds the product of the four largest labels, and \(t\) exceeds any possible cubic \(|K|\ll B^3\), all the zero exclusions and split quadric reduction (16)–(17) of §8 apply. More explicitly, when \(b_1=0\) the two unsquared identities fix the sign of the first owner coordinate from \(b_2\) or \(b_3\) as a unit; if both are nonzero, orthogonality ensures that the signs agree. Every automatic prime has one of \(b_2,b_3\) as a unit by primitivity of the wedge. When \(a_1=0\), the same fixed relation between two owner signs as in §8 applies, again with no exceptional primes. Hence those degeneracies allow only four slots. The other exclusion, of an opposing coefficient sum, holds whenever \(R\ll H^{.8935-\varepsilon}\) for fixed positive \(\varepsilon\), by the two true gcd bounds of §8. The two actual adjoining roots still give the same divisor-size completion. With (18) the resulting count is \(H^{2/3+o(1)}(B^4/t)^{3/5}\), using any common upper bound on \(B^4/t\) for the family. This is a coefficient and root menu, not a count of possible physical labels.

* For any actual short rank-two span with \(B\le H^{.999}\) and product of the four largest tags at most \(H^{2.66}\), (14) gives \(t\gg H^2 B\), while the nonzero quartic gives \(t\ll B^4\); hence \(t\gg H^{8/3}\). Thus the cubic and zero exclusions above are valid, and \(B^4/t\ll H^{.997}\). The count is \(H^{1.264866666\ldots+o(1)}\), simultaneously for all such choices. In particular for balanced choices \(\ell_s\le yD^{1/8}\), \(D\le H^{2.998}\) implies these conditions for any proposed rank-two span, since \(B\ll D/H^2\). Rank one there is already impossible by (14). For balanced \(D\le H^{5.31}\) the conclusion is only that any remaining rank-two plane must have \(B>H^{.999}\).
* For actual \(D\ge H^{6.92}\), high rank three and four are already paid or impossible by §8. In short rank two \(B\ll H^2\), \(t\gg DB/H^2\), so \(B^4/t\ll H^{1.08}\), with the cubic and zero exclusions valid (the product of any four tags is at most \(H^4\)). The count is \(H^{1.314666666\ldots+o(1)}\). Thus the high rank-one gate improves from \(7.09\) to \(6.92\) on the same ordinary cube source.
* Use all the actual odd private tags, and suppose there is an independent \(Y\) in this full lattice of length at most \(H^\alpha\). Use the true plane \(P=\operatorname{span}(X,Y)\); it need not be the full short span. Its lattice has covolume \(BD/t\ll H^{1+\alpha}\), since the two actual vectors generate a subgroup of that plane lattice. For \(B\ll H^\beta\) and \(s=7.668666666\ldots\), it follows that \(B^4/t\ll H^{3\beta+1+\alpha-s}\). For example it suffices that \(s-1-\alpha-2\beta>0\) and \(s-1-\alpha>4\) for the cubic and zero exclusions. The new exponent is
\[
 2/3+(3/5)(3\beta+1+\alpha-s).
\]
The automatic choice \(\beta=1+\alpha\) gives a uniform exclusion up to \(\alpha=1.189\), of exponent \(1.319066666\ldots\), improving the radius \(H^{1.108}\) of §6. The joint length and area formulation also pays the genuinely longer direction \(\alpha=1.57,\ \beta=2.06\), with exponent \(1.315466666\ldots\). In these applications the bound for excluding opposing sums is satisfied with room to spare.

All losses are at fixed exponent gaps before the asymptotic. Combining finitely many exceptional sets keeps them below the supply from §6. These bounds constrain actual ordinary cubes and actual odd private choices. They neither force a remaining cube to have a short independent direction nor supply an upper bound for the original strict cross-coprime four-root source.


## 10. The balanced low-area rank-two range, without a short wedge rank premise

Retain the ordinary squarefree good-basis cube source of §§6–9. If the actual odd private labels are balanced, \(\ell_s\le y D^{1/8}\), with \(D\le H^{3.10}\), the entire actual short rank-two branch with primitive area \(B\le H^{1.02}\) contains at most \(H^{1.320+o(1)}\) cubes, simultaneously for all such choices. In particular if \(D\le H^{3.019}\), (14) gives \(B\ll D/H^2\) for any proposed rank-two plane, so it lies in the excluded range. Rank one is also impossible there: (14) gives \(D\gg H^3\|X_0\|\) for the true primitive cube vector \(X_0=X/g\). The original root height and two-slot gcd bounds give \(\|X_0\|\gg H^{.929}\). Thus after removing the exception the short rank in this smaller balanced range is at least three. This crosses \(D=H^3\) without excluding rank three in that range.

Discard \(B\le H^{.999}\) by §9. Fix a dyad \(B=H^{\beta+o(1)}\), and put \(\delta=1.825,\ \epsilon=.045\). Let \(P,w_P,t\) be the original rank-two plane, its primitive wedge, and the product of its actual automatic label primes. In the original coordinates \(\|w_P\|=B\) and \(t\gg H^2B\). The largest four labels have product at most \(H^{1.55+o(1)}\); every owner group is of size at most \(H^{.3875+o(1)}\).

**The fixed-plane receiver.** On a fixed plane of area \(B\) containing the actual cube, use the cube's full odd private tags. The product of the automatic ones is \(O(B^4)\) by a nonzero quartic of (16), so the nonautomatic product is \(\gg H^{7.668666666\ldots}/B^4\). Write \(X=gX_0\) with \(X_0\) primitive; \(g\) is frozen smooth and coprime to all private primes. From the real nonautomatic primes select \(q\) with product between \(H^2/(g^2 B)\) and \(yH^2/(g^2B)\) by greedy selection; the target is larger than 1 and the available product is larger than the target by fixed powers. Giving \(q\) and its owners imposes index exactly \(q\) in the saturated physical plane lattice. Its primitive points \(X_0\) in a ball of radius \(O(H/g)\) number \(O(1)\): in short rank one there are at most two primitive signs, and in rank two this follows from covolume \(\gg H^2/g^2\) and the two successive minima. The frozen menu for \(q\) and its owner assignment is \(H^{o(1)}(H^2/(g^2B))^{1/3}\). Since the Euler product for \(\sum_{g\ {\rm smooth}}g^{-2/3}\) has log \(O(y^{1/3})\), the count on a fixed plane is
\[
 H^{2/3+o(1)} B^{-1/3}.                                               \tag{19}
\]
The normalization accounts for nonprimitive actual \(X\); no independence of \(g,q\), or of these and the original labels, is assumed.

**Real automatic subchoices.** Set \(L=\log(BH^\delta)\) using the same fixed dyad scale for all subchoices of a cube. For an actual subset \(S\) of the primes of \(t\), retain its original owners and write \(t_0=\prod_{p\in S}p\). Use legal subsets with \(\log t_0\in[L,L+3\log y]\), and call the subinterval \([L+\log y,L+2\log y]\) centered. Such choices exist since \(t\gg BH^2\) and each prime step is at most \(\log y\). In the integer wedge lattice impose \(w\bmod p\in\bigwedge^2\ker L_s\bmod p\) at each listed prime with its actual owner \(s\). Its short span uses a fixed constant times the dyad scale \(B\) and contains the actual primitive wedge \(w_P\). Two short wedges pair to a multiple of \(t_0\) of size \(O(B^2)\), hence pair to zero. The short span is totally isotropic for the split wedge form and has rank at most three. The menu for \(t_0\) and its owners is \(H^{(\beta+\delta)/3+o(1)}\). If there is a legal choice of short wedge rank one, its primitive ray gives \(P\), and (19) yields exponent \((2+\delta)/3=1.275\).

For short wedge rank three, its maximal isotropic space is either \(v\wedge\mathbb Q^4\) for a common primitive line \(v\), or \(\bigwedge^2\nu^\perp\) for a common primitive hyperplane normal \(\nu\). To see this, two physical planes from independent decomposable wedges meet in a line and span a hyperplane, and any third plane meeting both contains that line or lies in that hyperplane. A plane of either type strictly outside the other rules out mixing with an incompatible plane. The corresponding saturated wedge covolumes are \(\|v\|^2\) and \(\|\nu\|^2\), respectively. The former follows by orthogonal projection of \(\mathbb Z^4\) along \(v\) and then taking wedge with \(v\); the latter follows by taking the exterior square of a basis of the saturated hyperplane lattice.

In the shared-line case, \(w_P\bmod p\ne0\) forces \(v\bmod p\) into every owner kernel, so the three wedges reduce to rank at most two at each \(p\in S\). Thus \(t_0\) divides the index of the three short wedges, which is \(O(B^3/\|v\|^2)\). It follows that \(\|v\|\ll BH^{-\delta/2}\). At most four of the eight true evaluations \(L_s(v)\) can vanish. Every selected prime in any other slot divides the corresponding nonzero evaluation, giving \(t_0\ll H^{1.55+o(1)}(C\|v\|)^8\), contrary to \(t_0\gg BH^\delta\).

In the shared-hyperplane case the product of primes where the three wedges reduce to rank at most one has square dividing their index, \(O(B^3/\|\nu\|^2)\). At every remaining prime two independent reduced wedges correspond to two planes spanning the reduced \(\nu^\perp\) inside the actual owner kernel. The resulting automatic product \(t'\) on this true hyperplane satisfies \(t'\gg H^\delta\|\nu\|/\sqrt B\). The actual \(X\) lies in the hyperplane since \(w_P\) does, and no other plane is required to contain a smooth cube. The nonzero square difference of §§7–8 gives \(t'\ll\|\nu\|^2\), so \(t'\gg H^{2\delta}/B\); a repeated square would confine \(t'\) to four original slots and is impossible. As \(\|\nu\|\ll B^{3/2}\), the integers \(a_i=(u_i^2-u_0^2)/t'\) have height \(O(B^2/H^\delta)\). The same elliptic normal count and the genuine three-root recovery (15) give exponent \((49/8)\beta+1-(13/4)\delta\le1.31625\). No independent subset menu is added to the normal count.

**The short wedge rank-two plateau.** We may assume every legal subset has short wedge rank two. All centered subsets have the same short wedge span \(W\). To connect two centered subsets, add a missing target prime whenever the current log product is below that of the target and delete an extra prime when above; at equality take either needed step. The symmetric difference shrinks, and each step is at most \(\log y\), so the path stays legal. Along the path adjacent short spans are nested and have equal rank, hence agree.

The pencil \(W\) consists of physical planes through a primitive common line \(v\) in a primitive hyperplane \(\nu^\perp\); its saturated wedge lattice has covolume \(\|v\|\|\nu\|\) by projection inside the saturated hyperplane and wedge with \(v\). Among all the primes of the original \(t\), let \(F\) be those that are nonautomatic on \(\nu^\perp\), multiplied together. Each such prime imposes exactly index \(p\) in \(W\): \(w_P\bmod p\ne0\), whereas two independent reductions in the owner kernel would force automatic alignment of the reduced hyperplane. The other primes impose no index there. If \(F\ge BH^\delta y\), a centered subset can be built from those primes alone, giving a wedge-lattice index greater than \(B^2\) by a fixed power, contrary to two independent short wedges in \(W\). Otherwise include all of \(F\) and fill with genuine remaining primes to a centered subset. Thus a centered subset can be chosen whose lattice inside \(W\) equals the full-\(t\) lattice there, of area
\[
 \Delta=F\|v\|\|\nu\|.
\]
There is no enumeration charge for giving the full \(t\) in this step.

If \(\Delta\ge B^2H^{-\epsilon}\), there are \(O(H^\epsilon)\) primitive short wedges for each resulting centered \(t_0\), by the two-dimensional primitive point bound. Applying (19) to each actual plane gives exponent \((2+\delta)/3+\epsilon=1.320\).

If \(\Delta<B^2H^{-\epsilon}\), the actual product \(t'=t/F=t\|v\|\|\nu\|/\Delta\) is automatic on the original hyperplane containing \(X\). Since \(t'\ll\|\nu\|^2\) and \(\|\nu\|\le\Delta/\|v\|\),
\[
 t'\gg t^2\|v\|^2/\Delta^2,\qquad |a_i|\ll\Delta^2/(t\|v\|^2).
\]
At least three zero evaluations \(L_s(v)\) would restrict primitive \(v\) to finitely many bounded lines, because any three Boolean vertex rows are independent. Then \(t\ll H^{1.55+o(1)}\), impossible. Thus there are at most two zero evaluations. Since \(v\) is in the original \(P\), all actual owner primes divide the evaluations on \(v\); writing \(\|v\|=H^{\gamma+o(1)}\), this gives \(\gamma\ge(\beta+1.225)/6-o(1)\) (use \(t\ll H^{.3875z+o(1)}(C\|v\|)^{8-z}\) with the actual \(z\le2\); if \(\gamma\ge.3875\) the lower bound is already true). In particular \(t'\gg H^{2.798-o(1)}\) and excludes repeats. Using the three-integer normal menu and (15) gives exponent at most
\[
 \frac{197}{24}\beta-6.776041666\ldots-\frac{25}{4}\epsilon
 \le1.315208333\ldots .
\]
Indeed with \(d_\Delta=\log_H\Delta,\ \tau=\log_H t\), the two exponents are \(3(2d_\Delta-\tau-2\gamma)\) and \(1-(2\tau+2\gamma-2d_\Delta)/8\). This completes all cases for the stated balanced low-area range. The complementary middle area, the high-second-minimum remainder and the original strict four-root bound remain open.


## 11. The larger balanced low-area range from the actual shared line

In the same ordinary squarefree good-basis source, keep the actual labels balanced with \(D\le H^{3.10}\). The entire short rank-two range \(B\le H^{1.08}\) has at most \(H^{1.315855+o(1)}\) cubes. In particular balanced \(D\le H^{3.079}\) has short rank at least three outside the exception, by (14) and the same rank-one exclusion as in §10. This strengthens the area range by counting actual shared-line values, not by assuming that the shared line is smooth.

Reuse the construction of §10 with \(\delta=1.94\), after dropping the already-paid smallest \(B\). The fixed-plane receiver (19) still holds: the product of full private primes nonautomatic on the fixed plane exceeds its required size by a fixed power. The short wedge rank-one exponent is \(1.313333333\ldots\), and the short wedge rank-three exponent is at most
\[
 (49/8)\cdot1.08+1-(13/4)\cdot1.94=1.310.
\]
The shared-line rank-three contradiction remains valid since its common line has size \(O(BH^{-\delta/2})\), while the actual owner product used in that wedge lattice is \(\gg BH^\delta\).

It remains to count the actual rank-two wedge plateau. As in §10, all centered legal subsets give the same wedge pencil \(W\) through a primitive line \(v\) and inside a primitive hyperplane \(\nu^\perp\). Use a centered subset containing all of the true primes \(F\) that are nonautomatic on \(\nu^\perp\), so its wedge lattice inside \(W\) has the same area \(\Delta=F\|v\|\|\nu\|\) as for the full actual \(t\). Write
\[
 B=H^{\beta+o(1)},\quad \|v\|=H^{\gamma+o(1)},\quad
 t=H^{\tau+o(1)},\quad k=2\beta-\log_H\Delta .
\]
Here \(k\ge-o(1)\), since this rank-two lattice has two independent wedges of size \(O(B)\), and \(\tau\ge\beta+2-o(1)\) is from the original short rank-two span. All sizes below can be taken dyadically.

**Count the line and its true owner groups.** Let \(z\) be the number of actual zero evaluations \(L_s(v)\); let \(t_s\) be the actual part of \(t\) in slot \(s\), and \(\tau_z=\sum_{s:L_s(v)=0}\log_H t_s\). We have \(z\le2\), as in §10: any three zero rows force a bounded primitive line, which cannot carry the actual owner product. Also \(\tau_z\le .3875z+o(1)\). For a nonzero slot, at fixed sizes the possible values \(L_s(v)=t_s m_s\) have menu
\[
 H^{\gamma-(2/3)\log_H t_s+o(1)},
\]
by (2) for the true smooth divisor and a size interval for the signed, unrestricted integer quotient. If such a divisor exceeds the possible nonzero value there is no point. A zero slot gives a single value. The uniform orbit of any four-slot affine basis under symmetries of the Boolean cube contains each vertex with probability \(1/2\); therefore some independent basis has at most half the sum of these logarithmic menu costs. Its four evaluations determine the integer \(v\). Once \(v\) is fixed, the \(t_s\) in all nonzero slots are now actual divisors of fixed nonzero integers, so only divisor-many choices remain there. The zero slots cost at most \(H^{\tau_z/3+o(1)}\), for their frozen smooth tags. Thus the joint menu for \((v,t,\text{owners})\) is
\[
 H^{(4-z/2)\gamma-\tau/3+(2/3)\tau_z+o(1)} .
\]
There is no independent menu for the chosen centered subset of \(t\); it is a genuine divisor of that same integer with inherited owners. For fixed centered subset and \(B\) dyad, the short wedge span is determined, and its primitive wedges at radius \(O(B)\) number \(H^{k+o(1)}\). Use (19) on each resulting real plane. The exponent of this receiver is therefore at most
\[
 (4-z/2)\gamma-\frac23\beta+\frac{31}{120}z+k .                       \tag{20}
\]

**Pair with the true hyperplane count.** Alternatively count the true \(\nu^\perp\) containing \(X\). Its automatic product \(t'=t/F\) and small square differences give the same estimates of §10:
\[
 t'\gg t^2\|v\|^2/\Delta^2,\qquad
 |a_i|\ll\Delta^2/(t\|v\|^2).
\]
The bound \(\gamma\ge(\beta+1.225)/6-o(1)\) of §10 shows that \(t'\) exceeds the product of the largest four actual tags, so repeats are excluded. The elliptic normal menu and true three-root bound (15) give exponent at most
\[
 (37/4)\beta-\frac{11}{2}-\frac{25}{4}(\gamma+k).                     \tag{21}
\]
For \(z=0,1\), put \(u=\gamma+k\). Since \(k\ge-o(1)\), (20) is at most \((4-z/2)u-(2/3)\beta+(31/120)z+o(1)\). At a common real dyad we may take the smaller bound (20) and (21). The intersection of the increasing and decreasing lines bounds their lower envelope; its value increases with \(\beta\), and at \(\beta=1.08\) is \(1.313170731\ldots\) for \(z=0\) and \(1.315854700\ldots\) for \(z=1\).

If \(z=2\), there are at most four distinct nonzero absolute evaluations of \(v\). By flipping the cube put one zero at the origin. The second is at Hamming distance one, two, or three: in the first case one coordinate direction vanishes, giving at most three absolute values; in the second two directions are opposite, giving values among \(|a|,|b|,|a+b|,|a-b|\); in the third the three directions sum to zero, again giving at most three. Real owner tags in slots sharing an absolute value are pairwise coprime, so their product divides that value. Consequently \(t\ll H^{.775+o(1)}(C\|v\|)^4\), which gives \(\gamma\ge(\beta+1.225)/4-o(1)\). Now (21) alone is bounded above by \(.8884375+o(1)\). The counts cover both receivers on the same original \(t\) and pencil, without multiplying unrelated bounds or requiring any auxiliary plane to contain a smooth cube.

Thus all short wedge cases in this balanced physical area range are paid. The larger-area middle, the general high-second-minimum branch, and the original strict cross-coprime four-root S01 hypothesis remain open.


## 12. Two actual owner windows and the common hyperplane

Retain the same ordinary squarefree good-basis source and the same actual short rank-two plane \(P\). Write \(d=\log_H D\) for a dyadic label-product exponent and \(\beta=\log_H B\) for the area exponent. For balanced actual odd labels, the following two whole short rank-two ranges can be removed:
\[
\begin{array}{ll}
D\le H^{5.31},\quad B\le H^{1.118}: & H^{1.318667+o(1)},\\[2pt]
4.05\le d\le5.31,\quad
\beta\le\min\{1.115+.455(d-4.05),\, .738+.15d\}: & H^{1.320+o(1)} .
\end{array}                                                        \tag{22}
\]
The counts are simultaneous for all actual balanced label choices. In particular balanced \(D\le H^{3.117}\) leaves short rank at least three outside the first exception, by \(B\ll D/H^2\) and the macro rank-one exclusion of §10. The second range uses the true automatic-product gain for larger \(D\); the conclusion there is the specified area exclusion, not a statement that all short rank-two planes are absent.

We give both calculations together. Discard \(B\le H^{.999}\) using §9. Let \(\sigma\) bound the exponent of each genuine balanced tag and write \(t\gg BH^\xi\) for the actual automatic part on \(P\). In the first range use \(\sigma=.66375,\ \xi=2\); in the second use \(\sigma=d/8,\ \xi=d-2\) by (14). Work in fixed dyads throughout. Use centered subchoices of the same actual owner primes as in §10, with high center based at \(BH^{1.94}\) and low center at \(BH^{\delta_l}\), using \(\delta_l=1.65\) in the first range and \(1.90\) in the second. The legal interval at each center has log width \(3\log y\), and the centered interval is the middle \(\log y\) of that width. Use the same radius \(O(B)\), fixed once in the area dyad, at both centers. The actual \(w_P\) is present, and in each window the short wedge span is totally isotropic since the true subset product exceeds \(B^2\) by a fixed power.

**A common hyperplane across ranks two and three.** If a legal choice in the high window has wedge rank one, (19) and the high real label menu give exponent \((2+1.94)/3=1.313333333\ldots\). The rank-three shared-line type is impossible in either window. As in §10, the primitive shared line \(v\) would have \(\|v\|\ll BH^{-\delta/2}\) for the corresponding \(\delta\), by the local rank loss at each selected prime and the covolume \(\|v\|^2\). Crucially \(v\) lies in the original actual \(P\), since \(w_P\) is in the wedge span. Thus it is the full \(t\), not just the subset product, whose owner primes divide the respective actual evaluations on \(v\). Three zero evaluations would give a bounded primitive direction and contradict \(t\gg BH^\xi\). With at most two zeros and \(\beta-\delta/2<\sigma\), one has \(t\ll H^{2\sigma+o(1)}(C\|v\|)^6\). This contradicts \(t\gg BH^\xi\) since \(3\delta>5\beta+2\sigma-\xi\) in both windows of the stated ranges.

Hence high legal ranks are two or three, each with a uniquely determined physical hyperplane \(\nu^\perp\): the sum of the two planes in a rank-two pencil, or the hyperplane whose exterior square is the rank-three space. When short spans of either rank are nested their hyperplanes agree (for \(2\subset3\) use the uniqueness of the physical sum). The centered high choices are connected by the genuine one-prime add/delete paths of §10. Thus they all have the same hyperplane, even when their ranks differ. Write \(F\) for the product of primes of the full original \(t\) nonautomatic on that hyperplane.

For a prime in an actual choice, automaticity on \(\nu^\perp\) gives no index in its saturated wedge span. At a nonautomatic prime the index is \(p\) in rank two, because \(w_P\bmod p\ne0\), and it is \(p^2\) in rank three. In the latter case the exterior squares of two distinct reduced hyperplanes in four-space intersect in the exterior square of their intersection, which has dimension one. This is a lattice index statement: both the primitive hyperplane and the saturated wedge spans have the cited reductions at every prime. It follows from the short vectors that the subset product of nonautomatic primes is \(O(B^2)\) in either high rank. If \(F\) reached the lower edge of the centered high window, selecting only its real primes greedily would contradict that bound. Hence choose a high centered subset containing all \(F\); in particular \(F\ll B^2\). Inside this chosen high subset choose a centered low subset still containing all \(F\), possible since \(BH^{\delta_l}\gg B^2\) and the two windows have a fixed exponent gap.

The low short wedge span contains the high short wedge span. If either has rank three, it has the same physical hyperplane (the shared-line type was excluded). In that rank-three choice the exact index is \(F^2\), so \(F\|\nu\|\ll B^{3/2}\). The product \(t'=t/F\) on the real hyperplane containing the cube now uses the full original automatic \(t\), giving
\[
 t'\gg H^\xi\|\nu\|/\sqrt B,\quad
 t'\gg H^{2\xi}/B,\quad
 |a_i|\ll \|\nu\|\sqrt B/H^\xi .
\]
As in §10, the first inequality and \(t'\ll\|\nu\|^2\) give the second, and the \(a_i\) are the same normal square differences as in §§7–8. Repeats are excluded since \(2\xi-\beta>4\sigma\) in each range. Using the same dyad \(\eta=\log_H\|\nu\|\) both in the elliptic three-integer menu and in the actual root count (15) gives total exponent
\[
 1+(23/8)\eta+(25/16)\beta-(25/8)\xi
 \le 1+(47/8)\beta-(25/8)\xi .
\]
In the first range this is at most \(1.31825\); in the second it is at most \(1.144375\), attained at the low end of the interval. If a nonzero integer required by the elliptic menu has an upper bound tending to zero the branch is empty.

**Both choices have rank two.** In this case they have the same pencil \(W\), the low choice already includes the full \(F\), and its wedge-lattice area is \(\Delta=F\|v\|\|\nu\|\) as in §10. Set \(k=2\beta-\log_H\Delta\), \(\gamma=\log_H\|v\|\), and \(u=\gamma+k\); \(k\ge-o(1)\). When \(k\le k_0\), count this smaller true subset using (19) and the primitive wedges of its actual \(W\). This gives \((2+\delta_l)/3+k_0\), with \(k_0=.102\) in the first range and \(k_0=.020\) in the second.

For \(k>k_0\) refine the two menus of §11. In the line count let \(z\le2\) be the true zero slots, \(\tau=\log_H t\ge\beta+\xi-o(1)\), and \(\tau_z\) the total exponent of the groups at zero slots. The labels at nonzero actual line values are recovered by divisors after the line is specified; a chosen low subset is then a divisor of the same full \(t\) with inherited owners. For \(z=0\) use the same four-slot basis as §11. For \(z=1\), include the true zero slot in the basis. Among the other seven rows, modulo the zero row, any two have rank two and any four have rank three (any five original cube rows span four). Thus their rank function is everywhere at least \(3/7\) times size. The minimum-cost greedy basis has cost at most \(3/7\) of the sum of the seven costs, by summing the rank bounds over sorted cost prefixes. With the same signed integer quotient count of §11 this gives joint line-and-true-label exponent \(3\gamma-(2/7)\tau+(13/21)\tau_z\).

For \(z=2\), use the actual absolute-value grouping of §11. If there are four distinct nonzero absolute classes, the two zero rows leave a two-variable space in which the four distinct forms are, up to signs, \(a,b,a+b,a-b\); any two are independent. Their group labels are products of the genuinely disjoint owner tags, so each group product divides its actual value. Choose two classes with at most half the total cost. Their signed values determine \(v\); later allocation of a recovered group product has only a divisor cost. This gives \(2\gamma-\tau/3+(2/3)\tau_z\). If instead there are at most three classes, use directly \(\gamma\ge(\beta+\xi-2\sigma)/3-o(1)\) from their actual absolute values.

For the first three cases (respectively \(z=0,1\) and four classes at \(z=2\)), including the actual plane menu and (19), the exponent is \(s u+c-(s-1)k\), bounded as follows:
\[
 (s,c)=
 \left(4,\frac{2-2\beta-\xi}{3}\right),\quad
 \left(3,\frac23-\frac{13}{21}\beta-\frac27\xi+\frac{13}{21}\sigma\right),\quad
 \left(2,\frac{2-2\beta-\xi}{3}+\frac43\sigma\right).
\]
For \(u<.5\) these already pay (use the lower area cut \(\beta>.999-o(1)\)). For \(u\ge.5\), the hyperplane count is also available: \(t'=t/F\gg t^2\|v\|^2/\Delta^2\) exceeds the four-slot repeat threshold since \(2\xi-2\beta+2u>4\sigma\) in both ranges. The exponent of this receiver, with \(|a_i|\ll\Delta^2/(t\|v\|^2)\), is \(A-(25/4)u\), where \(A=1+(37/4)\beta-(13/4)\xi\). In the at-most-three-class case the stated lower bound on \(\gamma\), with \(k>k_0\), already pays by this hyperplane receiver.

In the other cases take the smaller of the line and hyperplane bounds on the same dyads. The intersection of their increasing and decreasing affine bounds has exponent
\[
 A-\frac{25}{4}\cdot\frac{A-c+(s-1)k}{s+25/4}.
\]
It decreases in \(k\) and increases in \(\beta\) for each of the three specified \(c\)'s. For the first range, evaluating at \(\beta=1.118,\ k=.102\) gives upper bounds \(1.248309,\ 1.306727,\ 1.202233\), respectively. For the second range, the intersection exponent is affine and decreasing along each piece of the upper area curve. At \(d=4.05,\ k=.020\) the three bounds are \(1.315122,\ 1.281559,\ 1.048031\), respectively. This proves (22), including all low and high ranks, not just cubes with a prescribed change in wedge rank.

The true balanced area range in (22) is an ordinary cube result. Neither appearance of a plane in these ranges, nor the general high-second-minimum alternative, nor the strict cross-coprime four-root S01 hypothesis has been proved.


## 13. A genuine four-root face shared by two ordinary cubes

Keep the ordinary squarefree frozen source and good-basis cubes of §6. The following reduces a positive supplied family to an actual rank-one face alternative; it does not complete the original S01 bound. Write \(E=H^{e}\ge H^{.99705}\) for the actual ordinary additive energy. Outside \(H^{1.320917+o(1)}\) good cubes and a further exception of size \(O(E H^{.3244+o(1)})\), the high face and moving tags constructed below have both of these properties:

* Their actual loaded four-dimensional lattice has short rank two, with plane spanned by the original cube and the genuine transverse direction of a second complete cube on the same physical face.
* In the three-dimensional lattice with just the original private flags of that face, its actual owner subchoices admit a short rank-one choice of product \(H^{3+o(1)}\). No rank-one choice with product \(H^{2.945+o(1)}\) is needed or possible on the remaining cubes, in the marked lower window specified below.

There are still at least \(H^{4e-8/3-o(1)}\) supplied cubes after these removals. The last face-rank-one alternative is not paid here.

**Force actual mates and restore genuine flags.** Orient each cube deterministically so a face whose original private product is at least \(D_{\rm priv}^{1/2}>H^{3.834333333\ldots}\) is the face at the fourth coordinate \(0\). Flips and permutations have only constant multiplicity and preserve the good-basis hypotheses. Record that genuine ordered additive face, and in each of the four remaining slots choose one genuine odd private factor of size in \([H^{.2433},yH^{.2433}]\). The full private supply in each slot is more than enough for this greedy choice by §6; removing 2 costs at most a constant in the full product bounds. The address menu costs \(E H^{.3244+o(1)}\): there are at most \(E\) genuine oriented additive faces, and the four factor sizes have total exponent \(.9732\). The supplied family from §6 has size at least \(H^{4e-8/3-o(1)}\), and \(3e-8/3-.3244\ge .000083333\ldots\). Thus the singleton addresses can be removed with a fixed relative exponent margin.

In any remaining address there is a distinct genuine cube on the very same face, with the same moving tags. Its coordinates differ from the original cube just in \(d\); the nonzero difference is a physical multiple of the fourth coordinate direction \(e_d\). Restore **all original odd private flags of the fixed face**, not the intersection of the two cubes' private supports. The auxiliary cube has these very same fixed roots, so the restored flags still divide them; they need not be private to the auxiliary cube. The moving flags divide the appropriate actual roots of both cubes by the address. The restored product is
\[
 D\gg H^{3.834333333\ldots+.9732}=H^{4.807533333\ldots}.
\]
Both the original \(X\) and the independent difference of the two actual cubes are short (use the same fixed \(O(H)\) radius and coordinates throughout). Thus its loaded lattice has short rank two or three, and contains the genuine direction \(e_d\) in its short span. Four independent short vectors would contradict the index \(D\).

**A face-normal count for these owner shapes.** We record the counting argument once for use in both rank cases. Let the primitive normal \(\nu\) of a rational face plane inside the three face coordinates \((x,h,k)\) have size \(B\ll H^2\); the plane contains the actual positive face. Let \(t'=H^{\tau+o(1)}\) be a product of its true odd automatic flags, in the four face owner slots, with
\[
 t'\gg B H^c,\qquad c\ge1.807533333\ldots .
\]
In particular each of its four pairwise coprime owner products is at most \(H\). Put \(\eta=\log_H B\) and \(a=2\eta-\tau\). In centered normal coordinates \(u_0=\nu_0,\ u_i=2\nu_i-\nu_0\) for \(i=1,2\), every automatic prime has \(u_0\) a unit and owner signs \(u_i/u_0=\pm1\bmod p\). Not all three integer squares can agree: the primitive normal would then be proportional to one actual face form and could not annihilate a positive actual face. Therefore \(t'\ll B^2\), so \(\tau\ge2c-o(1)\). A repeated pair of squares would confine the automatic primes to at most two owner slots (one fixed sign or one fixed relation between signs), contradicting \(t'\gg H^{2c}\). All four signed differences below are therefore nonzero.

Let \(A,B',C,D'\) be the four actual sign-lane products. In a suitable order the equations are
\[
 u_1-u_0=AB'm,\qquad u_1+u_0=CD'n,\qquad
 u_2-u_0=ACr,\qquad u_2+u_0=B'D's .
\]
They imply \(C n-B's=A k,\ B'm-C r=D'k\) for the same signed integer \(k\), since \(A,D'\) are coprime. Each owner product is \(\gg t'/H^3\); each short cofactor has size \(\ll BH^2/t'\ll H^{2-c}\). Thus \(k=0\) is impossible, for example it would force \(B'\mid n\) with \(0<|n|<B'\).

Count at fixed dyadic sizes. Record the smaller opposite product's two factors, say \(B',C\), costing \(H^{\tau/6+o(1)}\). A flip of one owner sign interchanges the two opposite pairs if necessary. The product of the four short cofactor sizes is \(O(B^4/(t')^2)=H^{2a+o(1)}\). Choose equation order so the largest short cofactor occurs in the second equation, and leave it until last. Fix the first equation's two cofactors: the signed divisors of its nonzero difference determine the omitted flag from that equation and \(k\) at subpower cost. In the second equation fix one cofactor and vary the largest one of size \(M\). The final omitted flag ranges in a single progression of at most \(O(M)\) terms, of step one of \(B'/\gcd(B',k)\) and \(C/\gcd(C,k)\). Its residue is a unit there by pairwise coprimality of the actual flags. Its size is larger than \(M\) by a fixed power, since the flag is \(\gg H^{\tau-3}\) and the cofactor is \(\ll H^{2-c}\). For an actual smooth flag in this progression choose a genuine smooth divisor of size between \(M\) and \(yM\). The divisor is coprime to the step, and its quotient lies in an interval of length \(O(1)\) times that step, with a fixed residue. Hence the progression costs \(H^{o(1)}M^{1/3}\) instead of \(M\); the largest cofactor accounts for at least a quarter of the log-size sum. This gives normal menu exponent
\[
 \tau/6+(5/3)(2\eta-\tau).
\]
The flag and cofactor data recover the signed \(u_i\), hence the primitive normal. This argument uses one actual arithmetic progression for the last variable, not a product of independent caps for the two equations.

For fixed \(\nu\), the content of each actual vertex form restricted to the face plane is a genuine smooth divisor of the corresponding positive root, and the product of those contents is at least \(t'\). Any three original face forms are independent, so on the plane no rank-one class has more than two slots. The weighted rank bound gives two independent forms with product of contents at least \((t')^{1/2}\) (equivalently the uniform weight \(1/2\) lies in this rank-two basis polytope). Their two true quotient menus determine the face point, at cost \(H^{2/3-\tau/6+o(1)}\). A single actual moving smooth root recovers the displacement, at cost \(H^{1/3+o(1)}\). The total exponent for faces and one original moving displacement is therefore
\[
 1+(5/3)(2\eta-\tau)\le 1+(5/3)(2-c).                                \tag{23}
\]

**Loaded rank three.** Its normal has zero moving component since the actual \(e_d\) direction is present. Projection of the real short span to the three face coordinates supplies two independent short vectors, and hence the primitive normal in those coordinates has size \(B\ll H^2\). No moving owner prime is automatic on the short span, since its form evaluates to \(1\) on \(e_d\). The tangent covolume from three actual short vectors therefore implies \(t'\gg BD/H^3\), where \(t'\) is supported on the true fixed-face owners. In (23) take \(c=1.807533333\ldots\), giving a count \(H^{1.320777777\ldots+o(1)}\). This pays the entire loaded rank-three branch, not just a selected shape of its automatic support.

**Loaded rank two: reduce to a true face-rank-one window.** Work now in the three face coordinates using the full true original odd private face flags, of product \(F_{\rm face}\gg H^{3.834333333\ldots}\). The short radius here is a single fixed constant times \(H\) containing the original face vector, kept the same as the flags vary. Take the legal true subchoices whose log-product is in \([L,L+3\log y]\), centered in the middle \(\log y\), with \(L=\log(H^3y^4)\). The determinant excludes rank three and the true face vector excludes rank zero. If all legal choices have rank two, the centered choices are connected by single true prime steps as in §10; their physical plane is the same. For this plane the exact index of a subset is the product of its nonautomatic flags. Such a product is \(O(H^2/B)\) at every centered short rank-two choice. A centered choice consisting only of nonautomatic flags would contradict this if their full product were as large as the bottom of the centered interval. Thus a centered choice can include all of them and be filled out with genuine remaining flags. It follows that the automatic product on the whole face satisfies \(t'\gg B F_{\rm face}/H^2\). In (23) this takes \(c=1.834333333\ldots\), for exponent \(1.276111111\ldots\). Otherwise there is an actual rank-one face choice of product \(H^{3+o(1)}\), as claimed.

For clarity, a genuine face-rank-one choice also at the marked lower product \(H^{2.945+o(1)}\) is already paid, with no claim of such a choice being forced. One such short rank-one ray determines the primitive face vector given the actual labels; their menu is \(H^{2.945/3+o(1)}\). The common face gcd is smooth and at most \(H^{.01775}\): three true roots on the face together with a fourth affinely independent original vertex have the good-basis radical bound, and the gcd occurs in all three face roots. Restoring this gcd and one actual moving root costs at most \(H^{.01775/3+1/3+o(1)}\), giving \(1.320916666\ldots\). Thus the two stated face windows bracket a genuine outstanding rank-one transition on the unweighted ordinary cube source. Treating the difference direction as an arbitrary new cube, or replacing this residual by a separate one-root AP estimate, does not close it. No bound for the original strict cross-coprime S01 hypothesis is concluded.


## 14. Three physical faces force genuine 27-root grids

Use exactly the ordinary squarefree frozen stock and the height range of §§2 and 6. Suppose \(E=H^e\), \(e\ge .99705\), and start with the actual good-basis cube supply \(H^{4e-8/3-o(1)}\) of §6. Then outside fixed-power-smaller exceptional sets and after a constant choice of orientation, there is still a source of that size with three simultaneous conclusions:

1. The three faces at one vertex all have intrinsic odd private product at least \(H^{3.917775-o(1)}\). Here “intrinsic” means a prime divides just one of the four roots on that face, regardless of whether it divides another root off the face.
2. Each of these three faces has the actual high rank-one window of §13, and the rank-one choice can contain all its fixed small tags specified below. The original lower rank-one window of §13 remains excluded.
3. There are at least
   \[
     H^{4e-8/3+.047583333\ldots-o(1)}
   \]
   genuine grids \(x+\{0,h_1,h_2\}+\{0,k_1,k_2\}+\{0,d_1,d_2\}\) with all 27 roots distinct and in the same stock. The eight cubes obtained by choosing one nonzero level on each axis all lie in the retained ordinary source, with the same complete ordered small-tag tuple. In particular at \(e=.99705\) the exponent of the grid lower bound is \(1.369116666\ldots\).

This is an ordinary-source lower bound, not an upper bound for the grids or for the strict cross-coprime source.

**Remove real cross-face content before choosing the high faces.** For an axis \(i\), let \(R_i\) be the product of odd primes that divide at least one root on each of its two opposite faces. Fix one actual ordered face and four private flags, each between \(H^{.24335}\) and \(yH^{.24335}\), in the four moving slots. They exist by the full globally-private supply of §6. Their product \(Q\ge H^{.9734}\) is coprime to \(R_i\). Record \(R_i\) and for each of its primes an actual moving slot that it divides; this costs only \(H^{o(1)}\) per fixed face, because \(R_i\) divides the product of its four roots and the number of assignments is at most \(4^{\omega(R_i)}\). Two actual cubes with this same address differ by a transverse translation divisible by both \(Q\) and \(R_i\). If \(R_i\ge H^{.0267}\), the product exceeds \(H\), so the translation must vanish. The entire exceptional count over the three axes is at most \(E H^{.9734/3+o(1)}\); the exponent margin relative to the supply is at least \(.000016666\ldots\). Thus retain \(R_i<H^{.0267}\) for every axis. These flags are used only for this deletion, not in the later grid addresses.

For axis \(z\), take the average intrinsic log-deficit of its two opposite faces, in units of \(\log H\). It is at most the average radical log-deficit of the eight genuine star bases (a vertex and its three edge neighbors), plus
\[
 \tfrac34(\log_H R_x+\log_H R_y)+\tfrac14\log_H R_z+o(1).
\]
Here is a slotwise proof. For any nonempty prime mask let \(m\) be its size, \(n\) the number of nonempty intersections with the eight stars, \(f_1\) the number of singleton intersections with the two \(z\)-faces, and \(c_i\) the indicator that the mask crosses axis \(i\). The repeated contribution to the opposite-face average is \(m/2-f_1/2\), while the star radical loss is \(m/2-n/8\). Thus the needed inequality is \(n\le4f_1+6(c_x+c_y)+2c_z\). It is immediate if \(c_x+c_y=2\), or if \(c_x+c_y=c_z=1\), because \(n\le8\). If \(c_x+c_y=1,c_z=0\), the mask is on an edge, with at most six star intersections. If \(c_x+c_y=0\), it is a singleton or a vertical edge; their \((n,f_1,c_z)\) are \((4,1,0)\) and \((6,0,1)\), respectively. Each vertex height deficit is counted with weight \(1/2\) in either average, and dropping 2 costs \(o(1)\). The good-basis upper \(.0355\) and the three content caps give \(.0355+\tfrac74\cdot .0267=.082225\). Consequently one can select one high face from each opposite pair; the three meet at a vertex. Choose a common orientation of these three faces on a fixed positive fraction of the source.

**One tuple and three genuine high rank-one faces.** For each cube choose once an ordered eight-slot tuple \(\boldsymbol q\) of true globally-private odd flags, each between \(H^{.2225}\) and \(yH^{.2225}\). Do not change the tuple after removing cubes. For each of the three faces, an address consists of the literal four-root face and the whole tuple. The four tags on that fixed face are actual divisors of its recorded roots. Thus the entire address menu has size \(E H^{.890/3+o(1)}\) per orientation. Iteratively delete all edges in any address class with fewer than \(D_0=H^{.02775}\) remaining cubes, charging each class at most once. The price is \(E H^{.890/3+.02775+o(1)}\), still smaller by at least \(.000066666\ldots\) in exponent than the supply. Mates for each of the three faces now lie in the very same retained source with the same whole tuple.

For each high face restore its original intrinsic private flags and keep the opposite four small tags. Restored flags divide the same fixed roots of an actual mate and are disjoint from the opposite small tags, which were private to the original cube. No additional agreement of the mate's full prime supports is required. The loaded product is at least \(H^{4.807775-o(1)}\); real transverse mates supply the second short direction. The rank-three count (23) applies with \(c=1.807775\), giving \(H^{1.320375+o(1)}\). The all-rank-two face-window count of §13 applies with \(c=1.917775\), giving \(H^{1.137041666\ldots+o(1)}\). For this last reasoning one can restrict all legal face choices to contain the four prescribed small tags. The centered connectivity proof then only adds and deletes other actual primes. If all choices have rank two, their plane is common; writing \(F\) for the total nonautomatic flags, the \(O(H^2/B)\) cap on each chosen nonautomatic product rules out filling a centered choice from the prescribed tags and \(F\) alone. Indeed at such a choice the nonautomatic product would be at least \(H^{3-.890-o(1)}\). So all of \(F\) can be retained in one centered choice and filled out from the other actual flags. This gives precisely the full automatic product used in §13. Therefore outside those exceptional sets there is a genuine rank-one face choice containing the four prescribed tags, at product \(H^{3+o(1)}\). The lower window \(H^{2.945+o(1)}\) is paid by the old primitive-ray count \(H^{1.320916666\ldots+o(1)}\). Apply the three degree deletions again after these removals using the original addresses and tuple assignments. All operations remove fewer cubes than the supplied family by a fixed power.

**Complete exchanges on the same physical grid.** Write the oriented remaining cubes as \(x+\{0,h\}+\{0,k\}+\{0,d\}\). For coordinate \(i\) let \(P_i\) be the product of the four actual tags at positions with \(i\)-bit \(1\). Partition by \(x,\boldsymbol q\) and the three integer residues \(h\bmod P_h,\ k\bmod P_k,\ d\bmod P_d\). The face at \(i\)-bit \(0\) fixes \(x\) and both other coordinates. Its whole address fixes the tuple, and any change in its one moving coordinate must be divisible by \(P_i\). Thus each surviving address line stays entirely in its one part and has at least \(D_0\) actual edges there.

View a part as a three-partite hypergraph of true \((h,k,d)\) triples, with \(M\) edges. Each side has size at most \(N_0=H^{.110/3+o(1)}\). For example, \(x+h\) is an actual stock root in one progression of step \(P_h\). Divide by its own flag \(q_{100}\); the class is now a unit modulo \(P_h/q_{100}\) by the literal privacy of the other three flags. The progression has \(O(H^{.110})\) positions. Choose a true smooth divisor of the quotient in \([H^{.110},yH^{.110}]\); its existence follows from the actual root height \(>H^{.9645}\) and the flag size. The divisor is a unit modulo the step, and its quotient has \(O(1)\) positions in one residue class. Thus the frozen short-stock bound gives \(N_0\). The identical argument applies to each other coordinate's own singleton-axis root. In particular \(D_0^2/N_0\gg\sqrt{N_0}\) by a fixed exponent.

For each unordered pair of distinct \(d\)-layers, take their genuine common bipartite graph on \(h,k\), and write \(a,b,e'\) for its two active vertex counts and edge count. Since each active \((h,k)\) pair has at least \(D_0\) true \(d\)-neighbors, the sum of \(e'\) is \(\gg MD_0\). The sum of \(a+b\) is \(\ll N_0 M/D_0\): within each individual layer every active \(h\) or \(k\) has degree at least \(D_0\), and each layer is paired with at most \(N_0\) others. Hence the common graphs with \(e'/(a+b)\gg D_0^2/N_0\) retain \(\gg MD_0\) common edges. In each such graph the sum of common-neighbor counts \(r(h_1,h_2)\) over distinct unordered \(h\)-pairs is \(\gg e'^2/b\).

To enforce that all 27 physical sums are distinct, first discard \(h\)-pairs that allow a collision whose \(k\) coordinate is unchanged and whose \(h\) coordinate changes. With \(d_1,d_2\) fixed, any such collision fixes one \(h\) at a constant or fixes \(h_1-h_2\) at one of finitely many constants. There are \(O(a)\) such pairs, losing \(O(aN_0)=o(e'^2/b)\) at the common-neighbor stage. If both \(h\) and \(k\) are unchanged, different \(d\) levels cannot collide since \(0,d_1,d_2\) are distinct. For a remaining \(h\)-pair with \(r\) true common \(k\)-neighbors, each other possible collision fixes one \(k\) or the difference of the two \(k\)'s. Thus only \(O(r)\) of their pairs are lost. Cauchy--Schwarz gives \(\gg e'^4/(a^2b^2)\) valid rectangles; the linear error is smaller, because \(e'^2/(a^2 b)\gg1\) by a fixed power. Since \(a^2 b^2\ll N_0(a+b)^3\), this is \(\gg e'D_0^6/N_0^4\). Summing gives \(\gg M D_0^7/N_0^4\) valid grids in the part. All eight edges truly belong to the common hypergraph; no putative substitution was used without a resulting actual cube. The fixed orientation and a given physical set of 27 roots allow only boundedly many choices of \(x\) and the six levels (choose them from the literal differences from \(x\)); the tuple is determined from a specified one of its eight original cubes. Summing over the parts therefore proves the asserted lower bound.

For comparison, choosing one true original basis and one more physical shift per axis, with the single-axis AP caps above, gives only \(H^{7/3-.890+o(1)}\) as an upper bound. Even formally raising the degree exponent to \(3e-8/3-.890/3\) matches this direct comparison at \(e=1\), not at the required threshold. A new joint upper bound for the actual grids, or a different estimate for the original S01 count, is still needed.


## 15. A relative co-degree bound on the ordinary closed grids

Use the actual retained source of §14, with its same frozen squarefree stock, three direction residues and whole ordered private tuple. Write \(M\) for the number of edges in any one retained part, \(D_0=H^{.02775}\) for the minimum true line size, and \(N_0=H^{.036666666\ldots+o(1)}\) for the side caps. We will remove a subfamily of the actual 27-root grids using only co-degrees relative to true reference lines in this same source.

Fix an original cube \(X=(x,h_1,k_1,d_1)\) of a grid, and take \(d\) as the reference axis. Write \(D_X\) for the literal line of \(d\)-values in the retained part at \((h_1,k_1)\); its size is at least \(D_0\). Define \(D_{h,k}\) in the same way at another pair of actual positions in this part. For each such rooted grid consider either of the following two conditions:
\[
\begin{array}{ll}
 |D_{h_2,k_1}\cap D_X|\ge .15|D_X|\ \text{and}\
 |D_{h_1,k_2}\cap D_X|\ge .15|D_X|, &\text{(two adjacent lines)};\\[2pt]
 |D_{h_2,k_2}\cap D_X|\ge .34|D_X|, &\text{(one opposite line)}.
\end{array}
\]
The first condition does not require the two intersections to be the same set or even to intersect each other. We will also prove its following sequential form (including the swap of \(h\) and \(k\)). First \(D_{h_2,k_1}\) captures at least \(.15\) of \(D_X\). Fix that first neighbor, and choose as reference either \(D_X\) or its literal intersection with \(D_{h_2,k_1}\). If either \(D_{h_1,k_2}\) or \(D_{h_2,k_2}\) captures at least \(.15\) of this reference, the sequential condition is met. The initial \(D_X\) is always fixed by the actual rooted source; in the sequential case the intersection is then fixed before testing the second neighbor.

If any of these conditions holds at any of the eight genuine cube corners and for any axis, the resulting subfamily in this part has at most \(M H^{.036666666\ldots+o(1)}\) grids. This is fixed-power smaller than the \(M H^{.047583333\ldots-o(1)}\) lower bound of §14. None of these conditions is claimed to be forced.

**Prime-residue bound for a partial graph.** Put \(L=\log H\). Let \(U,V\) be nonempty sets of distinct actual integers of respective diameters \(H^{a+o(1)}, H^{b+o(1)}\) or smaller, and suppose the positive edges satisfy a real equation of the form \(C+A u+B v\) with that value in the fully smooth squarefree frozen stock, or a literal squarefree quotient of a stock root. For the application every prime of this quotient is outside the chosen flags (the prime 2 may be omitted), and \(A,B\) are units at each such prime. Suppose each quotient has odd log radical at least \((s-o(1))L\). For an allowed prime \(p\) let \(\mu_{U,p}\) and \(\mu_{V,p}\) be the residue frequencies of the two actual sets. Reduction of \(C+A u+B v\equiv0\bmod p\) matches residue classes by an affine permutation \(\pi_p\). Positive edge contributions are bounded above by the matching count over the full \(U\times V\); there is no assertion about the factorization of nonedges. If edge density is \(\rho\), weighted Cauchy gives
\[
 (\rho s-o(1))L
 \le \sum_p\log p\,\langle\mu_{U,p},\pi_p\mu_{V,p}\rangle
 \le
 \sqrt{\left((a+o(1))L+\frac{O(y)}{|U|}\right)
       \left((b+o(1))L+\frac{O(y)}{|V|}\right)}.
\]
For instance, the first squared norm on the right is the average over ordered pairs \((u,u')\). If the integers differ, the product of colliding primes divides the true nonzero difference \(u-u'\). The diagonal weighs at most \(\vartheta(y)=O(y)\). This proves the two bounds without a model for the edge distribution. In particular if \(|V|\ge H^\epsilon\) for fixed positive \(\epsilon\) and \(\rho s>\sqrt{ab}\) by a fixed margin, there are only \(O(y/L)=O(\sqrt{\log V_{\rm fr}})\) actual candidates in \(U\), where \(V_{\rm fr}\) is the frozen parameter and \(H\) is in the same macro-height range as §14.

**Apply at a fixed original line.** In the adjacent case, for all candidates \(h_2\) take \(u=(h_2-h_1)/P_h\), and for the fixed \(D_X\) take \(v=(d-d_1)/P_d\). Both are actual integers in ranges \(O(H^{.110})\). The central root \(x+h_2+k_1+d\) on a true overlapping edge, after dividing its \(q_{111}\), is \(C+(P_h/q_{111})u+(P_d/q_{111})v\). Its normalized height is at least \(H^{.742-o(1)}\) since the original root exceeds \(H^{.9645}\). Squarefreeness and literal private tags on the contributing cubes ensure that all prime factors of the quotient avoid the entire chosen tuple, so both coefficients are units for the prime count above. With \(a=b=.110,\ s=.742\), the margin is \(.15\cdot.742=.1113>.110\). Hence there are only \(O(\sqrt{\log V_{\rm fr}})\) actual \(h_2\) candidates, even if their witnessing sets in \(D_X\) are different. Repeat for \(k_2\). In the sequential case, enumerate these same first candidates. With \(h_2\) fixed, either reference has size at least \(.15D_0\), and choosing either fixed \(h\)-rail only changes the constant term of the true affine equation for the varying \(k_2\) and \(d\). On each actual overlap edge the quotient is still fully smooth with the same height and unit gates. Thus the second enumeration again costs \(O(\sqrt{\log V_{\rm fr}})\), with no separately chosen reference set for the second candidate.

For the opposite case put \(u=(h_2-h_1)/P_h,\ v=(k_2-k_1)/P_k\) and use the single actual offset
\[
 w=\frac{P_hu+P_kv}{q_{110}q_{111}}.
\]
The two reduced coefficients are products of disjoint pairs of the true flags and are at least \(H^{.445}\). The offset has diameter \(H^{.555+o(1)}\) and is injective on the allowed pair \((u,v)\): if two offsets coincide, the difference of the \(u\)'s is divisible by the coprime \(v\)-coefficient, which exceeds its \(O(H^{.110})\) range, and then the \(v\)'s coincide. The opposite mixed normalized root on the real overlap is \(C+q_{110}w+(P_d/q_{111})t\) with \(t=(d-d_1)/P_d\). Use \(a=.555,\ b=.110,\ s=.742\); here \(.34\cdot.742=.25228>\sqrt{.555\cdot .110}\). There are only \(O(\sqrt{\log V_{\rm fr}})\) actual opposite pairs.

After any of these bounds there is just one further actual \(d_2\) to choose in \(D_X\), with at most \(N_0\) choices. Use the product of the two polylogarithmic candidate counts in the adjacent case. Sum over the \(M\) actual base cubes and the bounded orientation choices. These branches are thus paid on the same positive source. No change is made to the frozen height measure or to the original \(X_B\) normalization: all counts here are deterministic within the ordinary source of §14. The argument makes no claim for arbitrary artificial reference sets selected in response to each candidate.

**The long-layer lower bound survives this deletion.** In each single \(d\)-layer, apply the two-dimensional distinct-rectangle count of §14 to its actual \(h,k\) link graph, using its genuine minimum degrees \(D_0\). If it has side sizes \(a',b'\) and \(e'\) edges, this gives \(\gg e'^4/(a'^2 b'^2)\gg e'D_0^3/N_0\) true rectangles for which the nine base sums and their translates by this one \(d\) are distinct. For the second inequality use \(e'\ge D_0\max(a',b')\); the same fixed-collision pruning in §14 applies with just this \(d\)-level. The total rectangle–layer incidence \(I\) is therefore \(\gg M D_0^3/N_0\). The number \(J\) of possible rectangle addresses is at most \(\min((M/D_0)^2,N_0^4)\), using the two opposite edges among actual active \((h,k)\) pairs for the first bound. Thus \(I/J\gg D_0^4/N_0^3=H^{.001-o(1)}\). Discard rectangles with fewer than \(H^{.0009}\) genuine common layers, losing \(o(I)\). On each surviving layer set the finite list of forbidden differences between the nine base sums gives a bounded-degree conflict graph; one can retain a fixed fraction with no physical collisions. Cauchy gives \(\gg I^2/J\ge c M D_0^7/N_0^4\) true two-layer choices from these long rectangles, splitting at \(M=N_0^2D_0\) for the last inequality. Each retained rectangle genuinely admits a full long \(3\times3\) layer set, not a formal completion. Subtracting the high co-degree upper bound leaves the same lower exponent for grids from long rectangles avoiding all the stated high-capture conditions at every original corner and axis. The joint upper bound on this remaining ordinary source, and the analytic hypothesis of S01, remain open.


### Subpower capture already suffices in the same real references

In the setting of §15 put \(L=\log H\) and \(\rho_*=\exp(-.018L/\log L)\). Replace every \(.15\) or \(.34\) co-degree cutoff in that section by \(\rho_*\), including the two sequential tests in their prescribed order on their own real references. The adjacent and sequential subfamilies are bounded by \(M H^{.046666666\ldots+o(1)}\); the opposite subfamily is bounded by \(M H^{.045666666\ldots+o(1)}\). Both are fixed-power-smaller than the same \(M H^{.047583333\ldots-o(1)}\) true long-grid lower bound. The source, tuple, height and axis ranges in §15 are unchanged. This does not give a cutoff of \(H^{-\epsilon}\) for any fixed positive \(\epsilon\).

For the strengthened prime-residue comparison let \(U_u,V_v\) be the vectors indexed by allowed primes and residue classes, with entries \(\sqrt{\log p/L}\) at the literal residue of \(u\), and at the residue selected by the true affine unit permutation of \(v\), respectively, and zero otherwise. Write \(K_{uv}=\langle U_u,V_v\rangle\) and \(G_U,G_V\) for the two same-side Gram matrices. All entries are nonnegative. Cauchy--Schwarz applied to the averages of their \(r\)-fold tensors gives
\[
 \frac1{|U||V|}\sum_{u,v}K_{uv}^{\,r}
 \le \left(\frac1{|U|^2}\sum_{u,u'}G_U(u,u')^r
           \frac1{|V|^2}\sum_{v,v'}G_V(v,v')^r\right)^{1/2}.
\]
Every true compatible edge has \(K_{uv}\ge .742-O(\log L/L)\), by the physical stock height and the actual \(q_{111}\) overshoot. For true parameter diameters \(H^a\) and \(H^b\) up to polylogarithms, the same-side off-diagonals are at most \(a+O(\log L/L)\) and \(b+O(\log L/L)\) by actual integer differences, as in §15. The diagonal is \(O(y/L)=O(L^{1/2})\) with a fixed macro-height constant. Take \(r=\lfloor cL/\log L\rfloor\). If the two actual side sizes are at least \(H^\sigma\) and \(H^{\sigma'}\), the normalized diagonal terms in the \(r\)-moments are bounded by \(\exp((c/2-\sigma+o(1))L)\) and \(\exp((c/2-\sigma'+o(1))L)\). Thus for \(c<2\min(\sigma,\sigma')\) by fixed margin the diagonals are negligible even relative to the off-diagonal bounds at growing \(r\). On the edges under consideration the pointwise score gives the lower \(\rho(.742-O(\log L/L))^r\), where \(\rho\) is their actual bipartite density. Consequently
\[
 \rho\ \le\ \exp\!\left(-\bigl(c\log(.742/\sqrt{ab})+o(1)\bigr)L/\log L\right).
\]
All logarithms in this rate use the actual height \(H\), not a substitution of the frozen parameter at a different height.

For the adjacent or sequential test use \(a=b=.110,\ c=.0098\); if the actual candidate list has at least \(H^{.005}\) entries, the resulting exponent constant is \(.0187069\ldots>.018\). Each reference is still fixed before its test; any real sequential intersection has size at least \(\rho_*D_0=H^{.02775-o(1)}\), safely within the reference diagonal budget. The candidates thus cost at most \(H^{.005}\) for each of the two tests. For the opposite test use \(a=.555,\ b=.110,\ c=.017\) and suppose at least \(H^{.009}\) actual compressed offsets, which still distinguish their genuine pairs by §15. The exponent constant is \(.0186936\ldots>.018\). Thus there are fewer offsets, and hence fewer actual pairs, than this cutoff. The one additional \(d_2\) has the original \(N_0\) choices. These are the claimed relative upper bounds; deleting them leaves the positive long-grid lower supply on the subpower-low capture alternatives, without a generic bound for that remainder.


## 16. An opposite-root 18-point source with long common lines

This is a separate deterministic ordinary construction in the same complete frozen squarefree stock and macro-height range. It does not use the coordinate-axis rectangles of §14, its high-face rank-one conclusion, or a change to the finite \(X_B\) normalization. Under the same energy assumption \(E=H^e,\ e\ge .99705\), there are at least
\[
 H^{4e-8/3+.231016666\ldots-o(1)}
\]
configurations of 18 distinct actual roots with four genuine original cubes sharing the same two opposite roots \(x,z\). At \(e=.99705\) the exponent is \(1.55255\). This lower bound can be drawn from actual long common lines, and retains its exponent after removing any rooted shape with the high-capture condition below.

**The opposite-root part.** Start with the good-basis cubes of §6, choosing once an ordered tuple of eight genuine globally private odd flags, each in \([H^{.15},yH^{.15}]\). Freeze the true opposite roots \(x,z=x+h+k+d\) and the tuple. The flags at \(000\) and \(111\) are true divisors of the two recorded roots, so the whole fiber menu costs \(H^{2/3+.300+o(1)}\). Write \(S=z-x\), so \(d=S-h-k\). Each prospective \(h\) is seen through its two actual complementary roots \(x+h,z-h\), and thus has one residue modulo \(q_{100}q_{011}\). Its menu has size \(H^{.233333333\ldots+o(1)}\): one uses the actual \(x+h\), divides by its flag \(q_{100}\), and uses the unit progression with the other flag. Its number of positions is \(O(H^{.70})\), so the greedy short divisor argument of §14 applies at that scale. The same holds for \(k\) through \(x+k,z-k\).

The two actual flags at \(x+d,z-d\) put \(d\) in one residue modulo \(R=q_{001}q_{110}\). Partition by \(h\bmod R\); now \(k\bmod R\) is forced by that residue and \(S-d\). A genuine \(h\)-value belongs to only one part, and so does a genuine \(k\)-value. No extra \(R\)-menu is charged. Thus across fibers the total possible row and column addresses are \(H^{1.20+o(1)}\). In each part use an edge for an actual \((h,k)\) original cube, with \(d\) always reconstructed by its literal equality. Iteratively delete any vertex of current degree below \(D_1=H^{.12145}\). The loss is at most \(H^{1.32145+o(1)}\), strictly below the supplied cube count, and uses no ordinary full-row proxy. Within each resulting part either side has size at most \(N_1=H^{.133333333\ldots+o(1)}\), now using the actual four-flag unit progression of step \(q_{100}q_{011}R\) or \(q_{010}q_{101}R\), of size \(H^{.60+o(1)}\).

**True rectangles, including all 18 distinctness tests.** For a true rectangle with \(h_1,h_2\) and \(k_1,k_2\), its four original cubes have displacement \(d_{ij}=S-h_i-k_j\). They supply \(x,z\); the two \(h\)-books and two \(k\)-books and their complements; and the four \(d_{ij}\)-books and their complements. In other words the 18 physical values relative to \(x\) are
\[
 0,\ S,\ h_i,\ S-h_i,\ k_j,\ S-k_j,\ S-h_i-k_j,\ h_i+k_j
 \quad (i,j\in\{1,2\}),
\]
where \(0,S\) are included only once, and the single-index terms once per index. These are distinct affine forms in the four level variables, apart from the already removed repeated index choices; \(S\ne0\) by the original good-basis property. An equality of two different roles is a nontrivial linear constraint in those variables. For any such constraint choose one variable with nonzero coefficient and a rectangle edge that leaves it undetermined. Fix that actual edge, choose the other undetermined value with at most \(N_1\) possibilities, and solve for the chosen variable. Thus \(O(MN_1)\) rectangles per part can be lost to physical degeneracy, where \(M\) is the retained edge count of the part.

If the part has active side sizes \(a,b\), the sum of common-neighbor counts over distinct unordered \(h\)-pairs is \(I\gg M D_1\) and also \(I\gg M^2/b\). Indeed these are the true two-edge paths at a \(k\)-vertex, and each active \(k\) has degree at least \(D_1\). The number of possible \(h\)-pairs is at most \(J\le\min(N_1^2,(M/D_1)^2)\). Hence \(I/J\gg D_1^2/N_1=H^{.109566666\ldots-o(1)}\), splitting at \(M=N_1D_1\). Dropping pairs with fewer than \(H^{.109}\) true common \(k\)-neighbors loses \(o(I)\). By Cauchy their remaining genuine rectangles number \(\gg I^2/J\gg M D_1^3/N_1\), before the distinctness tests; the linear terms in the common-neighbor counts are smaller. The \(O(MN_1)\) physical losses are smaller by a fixed exponent. Every surviving pair of \(h\)-rows used in this count lies on a true long common \(k\)-line. For a pair admitting a valid rectangle the fixed \(h\)-only collisions are excluded; other coincidences among different \(k\)-levels give finitely many forbidden linear relations in two \(k\)'s (or finitely many exceptional individual \(k\)'s). Removing these vertices and a bounded-degree conflict graph retains a fixed fraction of the long line with all its physical roots distinct. This is an actual family of four complete original cubes per two selected \(k\)-levels, not independently completed books. Summing \(M D_1^3/N_1\) over the original parts proves the lower bound. Physical grids have only bounded many representations: \(x,z\) and the levels are among fixed finitely many choices from the 18 roots, and one specified original cube determines its chosen tuple.

**One high-capture neighboring line is small.** Let \(L=\log H\) and fix a literal rooted edge \((h_1,k_1)\) of one of these parts. Write \(K_{h_1}\) for the actual retained \(k\)-line before choosing \(h_2\). Require only
\[
 |K_{h_2}\cap K_{h_1}|\ \ge\ \exp(-.133 L/\log L)\,|K_{h_1}|.
\]
There is no condition on the capture in the other orientation. For each eligible actual \(h_2\), take its short index \(u\) in the four-flag step, and use the short indices \(v\) of the reference \(K_{h_1}\). Both index diameters are \(H^{.40+o(1)}\). On a genuine matching edge the root \(x+d_{ij}=z-h_2-k\), after division by \(q_{001}\), is a true integer affine mixed form in \((u,v)\). Its complete squarefree height is at least \(H^{.8145-o(1)}\); its entire prime support avoids the full chosen tuple and hence is unit to both affine coefficients. Use the positive tensor comparison of §15 with \(a=b=.40\), \(s=.8145\), and \(r=\lfloor.191 L/\log L\rfloor\). If the candidate set has size at least \(H^{.096}\), its diagonal exponent is \(.191/2-.096<0\) and that of the fixed reference is also strictly negative since \(|K_{h_1}|\ge D_1\). The actual density would then be at most
\[
 \exp\left(-\bigl(.191\log(.8145/.40)+o(1)\bigr)L/\log L\right),
 \qquad .191\log(.8145/.40)=.1358219\ldots>.133,
\]
a contradiction. Thus there are fewer than \(H^{.096}\) actual candidate first-row moves. The other level costs at most \(N_1\). The identical argument works starting from a \(k\)-line. Summing over the literal original rootings and the two orientations gives upper \(M H^{.229333333\ldots+o(1)}\) for this subfamily, strictly below the long-rectangle supply \(M H^{.231016666\ldots-o(1)}\). It may therefore be removed without reducing the lower exponent. The fixed reference lines are the retained original lines and are not reselected from the common neighbors of a proposed rectangle.

For comparison an original basis followed by two independent short AP caps gives only \(H^{4/3+2(.40/3)+o(1)}=H^{1.60+o(1)}\) for the whole opposite-root grid count. This section does not bound the general low-capture paired source or establish the analytic S01 hypothesis.


## 17. Opposite-root grids with three genuine diagonal rank-one windows

This is a second opposite-root construction in the original ordinary squarefree source. It uses different literal flags from §§14–16; neither the \(.60\) menu nor the \(.133\) capture constant of §16 is used. The gain here is a single retained positive source with all three actual diagonal rank-one windows and common full private anchor flags. Its general low-capture count remains open.

**A finite paired-face certificate.** Retain the actual cross-axis radical bounds \(R_i<H^{.0267}\) of §14, discarding the same fixed-power-small exception before making the new flag choices. For \(i=h,k,d\) let \(F_i=\{000,e_i,\mathbf1-e_i,111\}\), the physical diagonal face fixing the \(i\)-th step and the two real opposite roots \(x,z\). Let \(m_i=4-\log_H F_{i,\mathrm{priv}}\), where \(F_{i,\mathrm{priv}}\) is the actual odd intrinsic private product of its four roots. For every two of these faces,
\[
                  (m_i+m_j)/2\le .0736+o(1).                    \tag{24}
\]
To verify this, index the vertices by the three bits with \(h\) the least significant bit. Every pair of the three faces is obtained by a permutation from masks 153 and 165. Use the six genuine affine bases with masks \(29,53,172,184,149,169\); their determinants in this order are \(-1,1,-1,1,1,-1\). For an actual prime mask \(m\), let \(f_F(m)\) be its number of hits on face \(F\) if that number is at least two, and zero otherwise. Put \(s_B(m)=(|m\cap B|-1)_+\) and let \(c_i(m)\) indicate a hit on both opposite faces of the \(i\)-axis. The exact integer inequality is
\[
 7(f_{153}(m)+f_{165}(m))
 \le s_{29}(m)+s_{53}(m)+s_{172}(m)+s_{184}(m)
      +8s_{149}(m)+8s_{169}(m)+4\sum_i c_i(m).
\]
For completeness this is a finite direct check:
```python
bases = (29, 53, 172, 184, 149, 169)
weights = (1, 1, 1, 1, 8, 8)
sides = (0x55, 0x33, 0x0f)
def repeated(j):
    return j if j >= 2 else 0
for mask in range(256):
    hits = lambda group: (mask & group).bit_count()
    lhs = 7 * sum(repeated(hits(face)) for face in (153, 165))
    rhs = sum(w * max(0, hits(b) - 1) for b, w in zip(bases, weights))
    rhs += 4 * sum(bool(hits(s)) and bool(hits(255 ^ s)) for s in sides)
    assert lhs <= rhs
```
The height-deficit coefficients in vertex order on the two sides are \((14,0,7,7,7,7,0,14)\) and \((18,0,11,11,11,11,0,18)\). Thus (24) follows by summing the true prime log masses and height deficits: the right side is at most \(20(.0355)+12(.0267)+o(1)=1.0304+o(1)\) in units of \(\log H\). In particular the second smallest of the three deficits is at most \(.0736+o(1)\).

We also use a bound for a single diagonal face. A prime hitting two of its roots crosses the \(i\)-axis or crosses both remaining axes. If it hits at least three it hits all four, by the actual face relation, and crosses both types. Thus the total repeated-hit log mass is at most \(2\log_H R_i+2\min(\log_H R_j,\log_H R_\ell)\le .1068\). Averaging the four genuine bases formed by three face vertices and a fixed outside vertex gives \(\tfrac34\Delta_F+\tfrac14 M_F\le .0355\), where \(\Delta_F\) is the sum of root-height deficits and \(M_F\) the repeated-hit mass, in units of \(\log H\). Indeed each height occurs three times out of four; for a prime with at least two face hits the average repeat loss is at least one fourth of its hit count. It follows that \(m_i\le .118533333\ldots+o(1)\). Dropping 2 in the private products costs only \(o(1)\).

**One new tuple and three genuine swaps.** Bin upper values \(\widehat m_i\) of the deficits at fixed width \(.00005\), retaining a constant fraction in one bin and ordering the axes so that \(d\) has largest bin. Write \(\sigma_i=.8078+\widehat m_i\) and \(b_i=(\sigma_j+\sigma_\ell-\sigma_i)/2\). The two smallest \(\sigma_i\) are at most \(.8815\); the largest is at most \(.9264\). All \(b_i\) are positive and \(<1\). Choose a single literal tuple of private flags for each cube, with each of the two complementary slots \(e_i,\mathbf1-e_i\) having flag exponent \(b_i/2\). The two opposite anchors may have unit flags at this stage. All choices exist by the original private supply and do not change after deletion. The four moving tags at \(F_i\) have product \(H^{\sigma_i+o(1)}\). With \(\nu_i=(1-\sigma_i)/3\), insist on at least \(D_i=H^{\nu_i-.0119}\) real cube choices at the literal \(F_i\)-address and whole tuple. For each \(i\) this menu is \(E H^{\sigma_i/3+o(1)}\): each literal fixed face is a true additive parallelogram and its own tags are divisor-many. The total first-deletion cost per direction is \(E H^{.321433333\ldots+o(1)}\), smaller than the supply at \(e=.99705\). Peeling the three directions to stability therefore leaves a positive source of the same exponent. An actual \(i\)-mate changes the other two steps by opposite amounts, fixing \(F_i\) and the true tuple.

With \(i\) fixed, use the unimodular change of coordinates \((x,h_i,h_j+h_\ell,h_j)\). The four fixed forms are the ordinary four-corner face forms in the first three coordinates. The other four evaluate to \(+1\) or \(-1\) on the swap direction, so none of their labels is automatic on its span. Restore the full intrinsic tags of the fixed face of the original cube. They literally divide the same fixed roots of the mate and are disjoint from the moving labels. The loaded product is at least \(H^{4.8078-o(1)}\). The §13 rank-three argument applies in these coordinates (the change of short radius is a constant); its exponent is at most \(1+(5/3)(.1922)=1.320333333\ldots\). Thus outside this paid whole-source count the loaded rank is two. The mate in direction \(d\) is not required to stay in the \(h,k\)-residue part used below.

**The same full opposite-anchor flags are prescribed in all three rank-one windows.** Let the required flags for a face be the original small four face flags together with every original globally private odd prime of the two roots \(x,z\). This mandatory set has product \(H^{2+b_i+o(1)}\) or smaller, below the centered \(H^3y^4\) window of §13. The centered-choice connectivity argument is applied changing only flags outside this mandatory set.

To justify restoring the full face in that argument, suppose all legal choices have rank two, with common plane \(W\) and primitive normal of norm \(B\). In the fixed face coordinates \((x,z,h_i)\) let \(v=(0,0,1)\), which preserves \(x,z\). If \(v\in W\), only the two anchor forms can be automatic. Writing \(g=\gcd(x,z)\), the saturated projection of \(W\) has primitive ratio \((x/g,z/g)\), so \(B\asymp\max(x,z)/g\) and the automatic product is at most \(xz/g^2\). Then the tangent determinant for a legal choice of product \(D\) is \(\gg Dg/H\), inconsistent with two independent short vectors since \(D\ge H^3y^4\). If \(v\notin W\), the automatic primes in the two prescribed anchors divide the single nonzero integer \(\nu(v)\) for the primitive normal \(\nu\). Their product is \(O(B)\); the other mandatory flags contribute at most \(H^{b_i+o(1)}\). If the mandatory flags together with all nonautomatic face flags suffice to fill a centered choice, greedily do so using only these flags. Its automatic product then has that same \(O(B)H^{b_i+o(1)}\) upper bound, incompatible with the \(BD/H^2\) lower bound from the short tangent lattice. Otherwise a centered choice can retain all original face nonautomatic flags, filling with other genuine flags. This recovers the full-face automatic bound of §13 and its conic count, with \(c\ge1.8814-o(1)\), also below the supplied exponent. Thus in each of the three actual faces a rank-one choice exists in the high window and contains the required literal anchors. In particular these include the very same full global private flags of the two opposite roots in all three faces; no common four-dimensional plane is asserted. The old low \(H^{2.945}\) window is still paid by the primitive-ray count of §13. Remove the finite union of all paid exceptions and repeat the three actual degree peels with the same flags and addresses. The relative margins are fixed, so the supply survives.

**One true opposite-root graph remains.** Fix the actual \(x,z\) and whole tuple, and partition by \(h\bmod R\) with \(R\) the product of the two \(d\)-book flags, exactly as in §16. The actual \(h\)-side cap is \(N_h=H^{\nu_k+o(1)}\) and the \(k\)-side cap \(N_k=H^{\nu_h+o(1)}\). Every \(h\)-row keeps its \(D_h\) neighbors in its part because its \(k\)-mate automatically has the required \(k\) residue, and the same for the \(k\)-columns. Use no such claim for \(d\). The true two-path count at the \(k\)-vertices is \(\gg M D_k\) and \(\gg M^2/b\) for active side sizes \(a,b\). There are at most \(\min(N_h^2,(M/D_h)^2)\) potential \(h\)-pairs, so their average common-neighbor size is \(\gg D_hD_k/N_h=H^{\nu_h-.0238-o(1)}\) or larger. Keep pairs with at least \(H^{.0156}\) true common columns; this loses a vanishing fraction of the two-path count, since \(\nu_h\ge.0395\). The distinctness pruning at common-neighbor level is as in §16: bad \(h\)-pairs cost \(O(aN_k)\), negligible because \(M^2/b\ge aD_h^2/N_k\cdot a\) and \(a\ge D_k\), giving a fixed power over \(aN_k\) when both \(\nu_i\ge.0395\). The finite forbidden \(k\)-pair equations then cost only linearly per good \(h\)-pair. Cauchy on the retained \(h\)-pairs gives at least
\[
        M H^{\nu_h+\nu_k-.0357-o(1)}
\]
actual 18-root grids from long common lines in this part. One can see the budget by splitting \(M\) at \(N_hD_h\): the square of \(MD_k\) divided by the smaller \(h\)-pair menu is at least \(M D_k^2D_h/N_h\). Every one of the four actual cubes in each such grid has all three required face windows from the same stable source.

A single relatively high line capture is still removable. Against the literal fixed row or column, use the actual mixed \(d\)-root or its complement, divided by its own flag. Its macro score is at least \(.7441-o(1)\) because \(b_d/2\le\min(\sigma_h,\sigma_k)/4\le.220375\). The two real short index widths have exponents at most \(.1922\). In the §15 tensor comparison take \(c=.0067\) and candidate size threshold \(H^{.0034}\); the actual reference has size at least \(D_h\) or \(D_k\), and the candidate diagonal power is \(.0067/2-.0034<0\). Since \(.0067\log(.7441/.1922)>.0088\), capture at least \(\exp(-.0088L/\log L)\) against the fixed actual line leaves fewer than \(H^{.0034}\) candidates on that side. Choosing the other genuine axis costs at most \(H^{\max(\nu_h,\nu_k)+o(1)}\). Thus these grids can be removed from the positive lower source with margin at least \(\min(\nu_h,\nu_k)-.0391\ge.0004\). This is a same-source structural reduction to low capture with three actual rank-one diagonal windows, not a bound on the low-capture configurations or on the analytic S01 hypothesis.


## 18. Short rank one on the low-reuse opposite-root grids

Keep the \(.60\) tuple and the literal opposite-root source of §16, not the asymmetric tuple in §17. The whole \(H^{4e-8/3+.231016666\ldots-o(1)}\) lower bound can be extracted from true distinct-root grids with the following additional property: the short integer lattice defined by every actual odd prime dividing each of its 18 roots has rank one. The two four-coordinate projections described below also have rank one. The radius can be any fixed constant times \(H\) containing the original vector. This is a true structure at fixed physical roots, not a small menu for the configurations.

**Keep both common lines and restrict genuine prime reuse.** In one actual retained graph of §16, write \(T\) for its entire non-repeated four-cycle count before removing physical coincidences. For \(h\)-pairs let \(r\) be true common \(k\)-neighbors, \(I=\sum r\), and \(J\) be the number of pairs with positive \(r\). As in §16, \(I/J\gg D_1^2/N_1=H^{.109566666\ldots-o(1)}\), and \(T\gg I^2/J\). Pairs with \(r<H^{.1095}\) account for \(O(H^{.1095}I)=o(T)\). Do this in both orientations, measured against the same \(T\); physical coincidences and the previous high capture cost \(o(T)\) as well. Thus the true lower source retains large common lines on both axes.

Fix an actual \(h\)-pair and one of its actual old \(k\)-levels in such a line. There are twelve fixed anchor values: the six roots \(x,z,x+h_1,z-h_1,x+h_2,z-h_2\) and that old level's other six roots. For a new literal level register the odd primes outside the whole chosen tuple that occur both in these twelve anchors and in one or more of the six new roots. Their product \(G\) is a divisor of the product of the literal twelve anchors. Choosing it and one true new root role for each of its primes costs \(H^{o(1)}\) at these fixed anchors. Each new root varies with slope \(+1\) or \(-1\) in the integer \(k\). Consequently the recorded primes impose one actual residue modulo \(G\), and \(G\) is coprime to the existing \(.60\) step. If \(G\ge H^{.0716}\), the index interval has \(O(1+H^{.3284})\) positions. Removing the true residue gcd preserves this length, and a positive fully smooth moving root gives the usual AP cap \(H^{.109466666\ldots+o(1)}=o(H^{.1095})\); if its quotient is smaller than the divisor selection scale, count the whole short stock. Thus for each old level there are only \(o(r)\) new levels with this high overlap. Summing over actual old levels costs \(o(T)\); do both choices of old level in each orientation. The remaining \(T\)-scale source has reuse product \(<H^{.0716}\) in all four of these literal tests. In particular the two actual varying \(h\)-books share at most \(H^{.0716}\) outside the tuple, by the symmetric test with the \(k\)-pair fixed. This does not infer a high reuse fraction from a long line.

**The fixed-six lattice and its effective index.** In coordinates \((x,z,h_1,h_2)\) use the six linear forms
\[
 L_0=x,\quad L_1=z,\quad L_2=x+h_1,\quad L_3=z-h_1,\quad
 L_4=x+h_2,\quad L_5=z-h_2.
\]
For each actual odd prime of one of these roots require it to divide the corresponding trial linear form. Add the true constraint \(R=q_{001}q_{110}\mid L_2-L_4\); it follows by taking the same actual \(k\) for the two original cubes and subtracting their \(d\)-roots and their complements. In this lattice the literal \(q_{000},q_{111}\) each occur on one anchor, \(q_{100}\) on both heads \(L_2,L_4\), \(q_{011}\) on both tails \(L_3,L_5\), and \(q_{010},q_{101}\) are absent. Primes of \(R\) occur on none of the six fixed roots. These claims use original global ownership in actual cubes, not a support assumption about arbitrary trial vectors.

Define \(D_{\rm eff}\) as the product of the six odd root parts times \(R\), with the factor \(p^{m-1}\) removed for each odd prime **outside the tuple** appearing in \(m\ge2\) fixed roots. The three pairs are the anchor book and the two \(h\)-books. At an outside prime with counts \(u,v,w\) in these books, its repeated hit count is bounded by
\[
 (u+v+w-1)_+
 \le 2\{\ell(u+v)+\ell(u+w)\}+1_{u=0,\ v>0,\ w>0},
 \qquad
 (\ell(0),\ldots,\ell(4))=(0,0,\tfrac12,\tfrac54,2).
\]
This holds for \(u,v,w\in\{0,1,2\}\) directly. In either true diagonal face, average the four genuine affine bases consisting of three face roots and one fixed outside root of its original cube. The height loss is at least three quarters of the face height deficit, and \(\ell(j)\) is the averaged repeat loss of a prime with \(j\) face hits. Each average is bounded by \(.0355\). Twice the two face averages cover all six height deficits and the displayed repeat charges except its last indicator. That indicator costs at most \(.0716\) in log-height units by the real shared \(h\)-book restriction. Hence
\[
                 D_{\rm eff}\ge H^{6+.30-.142-.0716-o(1)}
                              =H^{6.0864-o(1)} .                \tag{25}
\]
Omitting 2 changes only a constant here.

Let \(W\) be the rational short span and \(B\) the covolume of its saturated Euclidean lattice. At a prime the tangent index is exactly \(p^{r_p}\), where \(r_p\) is the rank of the genuine imposed rows restricted to the saturated lattice modulo \(p\); the indices multiply by CRT. At an outside repeated prime the discount in \(D_{\rm eff}\) covers all index loss unless **all** its restricted rows vanish, in which case only one extra \(p\) is charged. This is because the discounted effective index of that prime is just \(p\), even if the ambient forms are dependent. At an outside singleton charge a factor only if its row vanishes. Write \(t_0\) for these extra factors and the actual remaining losses at tuple primes. Thus the tangent covolume is at least \(B D_{\rm eff}/t_0\), and for short rank \(r\) it is \(O(H^r)\). Rank four is immediately impossible by (25) and the elementary ambient ranks (any remaining ambient tuple rows are independent at their own primes).

**Exclude rank three.** Write the primitive normal \((a,b,c,d)\) of \(W\), of norm \(B=O(H^3)\). An outside gain can be assigned to a vanishing hit row, whose vector is proportional to the normal modulo its prime. If both \(a,b\ne0\), the \(x\)-type rows and the \(q_{100}\) gains divide \(b\); the \(z\)-type and \(q_{011}\) gains divide \(a\); a gain at \(R\) divides both. Thus \(t_0\ll B^2\). If \(a=0,\ b\ne0\), an \(x\)-type exterior row cannot vanish. All gains except the \(z\)-only row divide \(b+c+d\), using the same span condition for the two double rows and the difference row. For the \(z\)-only gains use a nonzero one of \(c,d\). When \(b+c+d=0\), \(c,d\ne0\) and their primitive ratio is determined by the two positive actual tails \(z-h_i\); hence \(B\ll H\). The \(z\)-only row cannot then vanish, the remaining outside gains divide \(cd\), and the tuple gains are at most \(H^{.60+o(1)}\). The case \(b=0\) is symmetric. If \(a=b=0\), there are only tuple gains dividing \(c+d\ne0\), by \(h_1\ne h_2\). In all cases \(t_0/B\ll H^{3+o(1)}\), below (25) divided by \(H^3\).

**Exclude rank two.** Use a saturated integer basis of \(W\). Write \(M_{ij}\) for the two-row determinants of the literal restrictions \(L_i,L_j\); their magnitudes are \(O(B)\), with \(B=O(H^2)\). If \(M_{01},M_{24},M_{35}\) are all nonzero, their product pays every vanishing-row charge. It also pays the \(q_{100},q_{011}\) rank losses even when both respective rows vanish modulo \(p\), since their determinant then has valuation at least two. A gain for \(R\) is paid by \(M_{24}\) since the two head rows coincide modulo that prime. Thus \(t_0/B\ll B^2\ll H^4\), below \(H^{4.0864-o(1)}\) required by (25).

Here are the exceptional proportional pairs; no nonvanishing of the other minors is assumed.

* If the anchors \(x,z\) are proportional on \(W\), let \(g=\gcd(x,z)\) in the actual grid. Choose a saturated basis whose first vector projects onto \(d_0(x/g,z/g)\), with \(d_0\mid g\), and whose primitive kernel vector is \((0,0,c_1,c_2)\). Set \(C=\max(|c_1|,|c_2|)\). Then \(B\gg (d_0/g)H^{.9645}C\). If both \(c_i\ne0\), the ordinary anchor gain product, including the two single anchor flags, is at most \(d_0xz/g^2\) (take the radical of the two projected entries), and other ordinary gains divide \(c_1c_2\). The remaining tuple loss is at most \(q_{100}^2 q_{011}^2 R=H^{.90+o(1)}\). Thus \(t_0/B\ll H^{1.9355+o(1)}C/g\ll H^{2.971+o(1)}\). If a kernel coordinate is zero, primitivity gives \(\pm1\) in the other one. Only four forms are constant on this kernel and can have ordinary gain. Their values at the first basis vector are \(d_0/g\) times their true physical values, at most \((d_0/g)H\) each. With the same \(.90\) tuple allowance, \(t_0/B\ll H^{3.9355+o(1)}\).
* If the heads \(A_i=x+h_i\) are proportional on \(W\), use unimodular coordinates \((A_1,A_2,x,z)\). With \(g'=\gcd(A_1,A_2)\), a saturated basis projects onto \(d_0(A_1/g',A_2/g')\), \(d_0\mid g'\), and the primitive kernel is \((0,0,c_x,c_z)\). Put \(w=c_x+c_z,\ C=\max(|c_x|,|c_z|)\). If one of \(c_x,c_z,w\) is zero, the nonzero kernel entries among all six root forms are \(\pm1\), and at most four forms are constant; the same \(H^{3.9355+o(1)}\) argument applies with \(g'\). Otherwise head charges divide the radical of the two projected head entries, at most \(d_0 A_1A_2/g'^2\); the others divide \(c_xc_z w\). At \(q_{100}\) the genuine heads are squarefree and both contain that prime, so \(A_i/g'\) are units there. The gain is at most \(q_{100}\gcd(q_{100},d_0)\). At \(q_{011}\) a second lost power needs \(p\mid w\); this factor is absorbed in \(|w|\) together with the outside-tuple charges (they are disjoint). Use at most \(R\) for the difference constraint. This gives \(t_0\ll H^{2.60+o(1)}d_0^2 C^3/g'^2\). Since \(B\gg (d_0/g')H^{.9645}C\) and \(B=O(H^2)\), it yields \(t_0/B\ll H^{3.7065+o(1)}g'/d_0\). Here \(g'\le H^{.15+.0716+o(1)}\): the only possible common tuple flag is \(q_{100}\), and the other shared primes were bounded by the genuine cross-layer test. Thus the exponent is at most \(3.9281+o(1)\).
* If the tails are proportional, exchange the anchor roles and reverse the \(h_i\) signs; the head argument applies with \(q_{011}\) in place of \(q_{100}\).

These exhaust the vanishing paired minors, and each bound is strictly below \(H^{4.0864-o(1)}\). The original fixed-six vector is short and nonzero, so its short span is exactly its real line. Apply the same proof to the fixed six on the \(k\)-projection. A trial vector satisfying all actual odd-prime conditions on the original 18 roots projects into both of these lattices, since the difference congruence follows by subtracting the appropriate two literal \(d\)-forms. The two projection scalars agree on the common nonzero actual anchors \(x,z\), so the full trial short span is also just the line of the original grid vector. The proof requires the full literal prime data; it supplies neither a cheap enumeration address for this line nor an upper bound for the remaining original configurations.


## 19. Forced low-reuse rectangles in the full local residue cell

Keep the literal §16 opposite-root parts and their same globally private squarefree tuple. Write \(S=x+z\), \(L=z-x\), and
\[
 Q_h=q_{100}q_{011},\qquad Q_k=q_{010}q_{101},\qquad Q_d=q_{001}q_{110},\qquad Q=Q_hQ_kQ_d=H^{.90+o(1)}.
\]
Each true edge is a triple \((h,k,d)\) with \(h+k+d=L\). In one original part, \(h\bmod Q_hQ_d\) and \(k\bmod Q_kQ_d\) are fixed. Split this actual part into blocks by \(h\bmod Q_k\) and \(k\bmod Q_h\). The residue of \(d\bmod Q\) identifies its block: modulo \(Q_h\) the original \(h\)-residue is fixed, and modulo \(Q_k\) the original \(k\)-residue is fixed. All three coordinates therefore have one residue modulo \(Q\) within a block. Each axis has at most \(H^{1/30+o(1)}\) actual values there, by the genuine short progression estimate on a literal positive smooth root. Across the old part the true \(d\)-menu is at most \(H^{7/30+o(1)}\), by the literal \(d\)-progression of step \(Q_d\). Let \(M\) be the number of edges before this subdivision, \(D_1=H^{.12145}\) the §16 minimum degree, and \(a,b\) the original active side sizes. Thus \(a,b\le M/D_1\) and \(M\ge D_1^2\).

**Actual conflicts and the three projections.** The book for an axis value \(u\) is \((x+u,z-u)\). Two distinct books in the same role and block conflict if their shared odd radical outside the whole tuple is at least \(H^{.09999}\). For a fixed book, the large radical has a divisor-many menu from its actual root product; one genuine hit role per prime imposes one residue on a new book. The extra modulus is coprime to \(Q\). The surviving progression has length \(O(1+H^{.10+o(1)}/G)\), and the same positive full-stock AP bound after taking the true residue gcd gives at most \(H^{.000003333\ldots+o(1)}\) conflicts per book. Put \(\lambda_0=.000004\) and bound this by \(O(H^{\lambda_0})\).

Consider any of the three bipartite projections in a single actual block. Use \(a_1,a_2\) for two fixed distinct nonconflicting values in one role, and \(b\) for an actual common neighbor in the other. The two last-role books correspond to \(c=L-a_1-b\) and \(c'=c-\Delta\), where \(\Delta=a_2-a_1\ne0\). If an outside prime divides both books it divides at least one of \(\Delta,S+\Delta,S-\Delta\): use a difference for equal root roles and a sum for opposite roles. All three integers are nonzero, since positivity of the actual \(a_i\)-books gives \(|\Delta|<S\). Hence the bad shared radical of the two last-role books divides the fixed polynomial-height integer \(\Delta(S^2-\Delta^2)\). The same divisor/role CRT estimate, now counting actual \(b\)'s, removes only \(O(H^{\lambda_0})\) neighbors for this reason.
Any two books coexisting in a good original cube already share an odd radical at most \(H^{.071}\): their four Boolean vertices form a diagonal plane, and averaging the four bases of three plane vertices plus one fixed outside root charges at least half of every shared prime's log to the repeat deficit. Thus for each candidate \(b\) only the last-role book against the other fixed \(a\)-book, in either orientation, needs a further fixed-book CRT test. Both remove \(O(H^{\lambda_0})\) choices. Fix one surviving \(b\), with six known books including the anchor book. For \(b'\), exclude high off-tuple sharing of each of its three new books against each of these six, again by a finite union of the same fixed-book AP tests; its own internal sharing was handled by coexistence or by the \(\Delta\) test. Exclude also the finitely many same-role physical equalities. Different roles cannot collide, as each literally contains its own nontrivial globally private label and avoids the other seven.

Thus a nonconflicting axis pair with more than \(O(H^{\lambda_0})\) common neighbors forces a local four-cycle with all 18 physical roots distinct: two books on each of the chosen axes and four on the remaining axis, plus the anchors. All 36 pairs of its nine books have off-tuple odd shared radical less than \(H^{.09999}\). Mark all original edges in a four-cycle of this kind, in any of the three literal projections. Deleting the marked edges gives, in every block and every projection, codegree \(O(H^{\lambda_0})\) on every nonconflicting pair; the conflict valence bound is still an upper bound there.

**One simultaneous peel and a finite increase in the local degree.** Suppose at most \(M/8\) original edges were marked, and delete them. Keep the ordinary \(h,k\) degree floor \(D_1/4\) and the true \(d\) degree floor \(T=H^s\), \(s=.0095\). In each block also delete edges for which both local endpoint degrees in the \(h,k\) graph are below \(H^t\), initially \(t=s\). If \(a_i,b_j\) are the initial group sizes and \(D_{ij}\) the initial true \(d\)-content of the block, the total both-low deletions charged to it are at most \(\min(H^t,D_{ij})\min(a_i,b_j)\): a given local row or column has fewer than \(H^t\) edges after first becoming low, and its initial edges have distinct \(d\)'s. The initial both-low cost is therefore at most
\[
 (H^s\textstyle\sum D_{ij})^{1/2}(ab)^{1/2}
 \le M H^{(s+7/30)/2-.12145+o(1)}=o(M).
\]
Here the \(D_{ij}\) are disjoint actual \(d\)-menus, and the second square-sum is over occupied blocks only. Throughout the process the global \(h,k\) deletions cost at most \(M/2\) in total, each initial vertex charged once. The \(d\) deletions cost at most \(H^{s+7/30+o(1)}=o(M)\), each distinct \(d\) charged once.

At any nonempty retained block with local threshold \(H^t\), at least half its edges have high local degree at a specified orientation, \(h\) or \(k\). Take all edges at these high vertices of that axis. In the chosen axis–\(d\) graph they start at degree at least \(H^t\). The actual \(d\) menu of the original block has size at most its surviving edge count divided by \(T\), since each real \(d\) belongs to one block. A further *auxiliary* constant-factor peel on the two sides leaves a nonempty graph with both minimum degrees \(\gg H^t\) and \(\gg H^s\), respectively: thresholds \(H^t/8,T/8\) charge at most one eighth and one quarter of the chosen edge count. Both sides then contain at least \(H^{t+s-\lambda_0-o(1)}\) vertices. Indeed count length-two paths from a fixed vertex, drop the original vertex and its \(O(H^{\lambda_0})\) conflicting endpoints, and use the proved nonconflicting codegree bound. This argument leaves the whole retained block unchanged; it only gives an inventory lower bound.

It follows that the number of still occupied blocks is at most \(H^{7/30-t-s+\lambda_0+o(1)}\). Now raise the local both-low threshold to \(H^{t'}\). In each block its total new both-low deletions are at most \(H^{t'}\min(a_i,b_j)\). Cauchy and the preceding block bound give \(o(M)\) whenever
\[
 t'<.12145-\tfrac12(7/30-t-s+\lambda_0).
\]
Keep the same global floors and remove no additional marked edges. Set \(t_* =2(.12145)-7/30+s-\lambda_0\), and use \(t_j=t_*-(t_*-s)(3/5)^j,\ 0\le j\le20\). Every update has strict fixed slack, these are a fixed finite number of updates taken before the asymptotic, and some positive fraction of the original graph survives all the peels.

Finally choose any surviving block and its same auxiliary orientation, say \(h,d\). It supplies at least \(H^{t_{20}+s-\lambda_0-o(1)}\) actual \(h\)'s of degree \(\gg H^{t_{20}}\) also in the actual projection to \(h,k\), since \(k=L-h-d\) is recovered on each individual edge. Per \(h\) there are \(\gg H^{2t_{20}}\) pairs of nonconflicting \(k\)-neighbors, as each \(k\) has only \(O(H^{\lambda_0})\) conflicts. Each such pair occurs at \(O(H^{\lambda_0})\) possible \(h\)'s. Consequently the \(k\) inventory in this one block is at least
\[
 H^{(3t_{20}+s-2\lambda_0)/2-o(1)},\qquad
 (3t_{20}+s-2\lambda_0)/2=.033339475560\ldots>1/30.
\]
This contradicts the actual \(Q\)-step AP cap. The other orientation is identical with the real axes exchanged, without exchanging any coprimality mask of the original S01 problem. Hence more than \(M/8\) original edges are marked in every nonempty part.

**Return to the actual source, and the local short lines.** Keeping only marked edges and repeating the ordinary constant-degree peel preserves a fixed fraction of \(M\). The §16–18 rectangle extraction can be rerun on this graph, using its own true co-degrees and low-reuse comparisons. It still gives the full \(H^{4e-8/3+.231016666\ldots-o(1)}\) supply; every retained corner now has a fully distinct local 18-root witness in its own actual original marked part. The witness may be selected in that fixed marked graph, not necessarily in the subsequent peeled graph, and need not be the original extracted rectangle. This is a statement on the whole positive auxiliary source, not an additional optional shape gate.

For each local witness, take any pair of its books in any one role, and keep the common \(x,z\). Add to the six literal root-divisibility constraints the difference congruence modulo one actual unused role product of size \(H^{.30+o(1)}\); this is a genuine congruence since the two positions share a \(Q\)-cell. The six-root proof of §18 applies. Its two actual good diagonal-face budgets are the same; the last reuse charge in (25) is now \(.09999\), giving \(D_{\rm eff}\ge H^{6.05801-o(1)}\). In the proportional head/tail case the actual gcd exponent is now at most \(.15+.09999\), so the worst nonzero-kernel estimate there becomes \(3.95649<4.05801\). All other rank obstructions are unchanged and strict. Thus all these fixed-six short spans are rank one. For the two defining axes choose the unused third role product: this congruence follows from the full local grid's literal third-book conditions at a fixed opposite coordinate. The two projection scalars agree on the actual nonzero common anchors, so the complete local short span is rank one as well. This still uses the complete literal support data, not a cheap label certificate or a counting upper bound. In particular neither the remaining ordinary auxiliary upper bound nor the strict cross-coprime S01 hypothesis is established.

## 20. Forced spacing of mixed complete-book products in the same local cell

Keep the literal opposite-root \(.60\) source of §§16–19, with its original frozen squarefree stock. We show that a power-smaller exceptional set of **original eight-root cubes** can be deleted before any of the peels. In the remaining actual \(Q\)-cells, mixed quadratic readings of the three complementary books have no short cyclic collisions. The conclusion therefore holds on the full re-extracted positive 18-root source, not just a cell chosen for having the property.

**A short affine congruence count.** Put \(L=z-x=h+k+d\). Fix bounds \(|u|\le C H^{\beta_u}, |v|\le C H^{\beta_v}, |w|\le C H^{\beta_w}, |t|\le C H^\omega\) with constant \(C\), nonnegative fixed exponents, and \((u,v,w)\ne(0,0,0)\). The number of original cubes admitting
\[
 ku+hv-w(x+z)\equiv t\pmod Q
\]
is at most \(H^{31/30+\beta_u+\beta_v+\beta_w+\omega+o(1)}\). A specified zero coefficient costs no menu. The same assertion holds with \(z-x\) in place of \(x+z\), and for either other genuine pair of axes.

Indeed, select the six actual moving flags, at total cost \(H^{.30+o(1)}\); the two anchor flags will be actual divisors of \(x,z\), with divisor-many choices. The moving flags are squarefree, odd and pairwise coprime, so each prime of \(Q\) contributes exactly one moving-owner equation. In coordinates \((x,z,h,k)\), its row is one of
\[
 (1,0,1,0),\ (0,1,-1,0),\ (1,0,0,1),\ (0,1,0,-1),\
 (0,1,-1,-1),\ (1,0,1,1).
\]
In particular exactly one anchor coordinate is nonzero. The extra row \((-w,-w,v,u)\), or \((w,-w,v,u)\) with the other center, is independent of that owner row unless it is zero modulo the prime. Write \(G=\gcd(Q,u,v,w)\). Thus the system has rank two at primes of \(Q/G\) and rank one at primes of \(G\) that are compatible with \(t\); incompatible systems have no candidates.

Now use the four literal positive smooth roots \((x,z,x+h,x+k)\), a unimodular change of variables. Reverse elimination in a single fixed coordinate order at each prime assigns one or two pivot variables whose classes are specified by previously counted variables. Multiplying the assigned prime moduli gives \(Q^2/G\); no two coordinate counts are treated as independent of the earlier values. The actual frozen progression bound applies to every resulting class, using its fixed residue gcd for nonunit classes. The four-root count is at most
\[
 H^{4/3+o(1)}(Q^2/G)^{-1/3}\le H^{11/15+o(1)}G^{1/3}.
\]
For a fixed \(G\mid Q\) and a fixed nonempty support of nonzero coefficients, each coefficient on that support is a nonzero multiple of \(G\) in its actual centered range. The count for support size \(j\) loses \(G^{-j}\), which pays \(G^{1/3}\). The remaining divisor menu is \(H^{o(1)}\), and the full signed \(t\) menu costs \(H^{\omega+o(1)}\). This proves the count with the six flags. It uses four original true roots, not independent projected inventories.

**Read two or three complete books at once.** In a true full \(Q\)-cell with its fixed anchors and tuple, let
\[
 P_i=(x+i)(z-i)=xz+Li-i^2\quad(i=h,k,d),\qquad
 J_e=e_hP_h+e_kP_k+e_dP_d .
\]
Take an integer coefficient triple \(e\) with at least two nonzero entries. All values of \(J_e\) in the cell have one residue \(c_e\bmod Q\); define the normalized reading \(\rho_e=(J_e-c_e)/Q\bmod Q\), using one common representative for \(c_e\). A real move \((h,k,d)\mapsto(h+Qu,k+Qv,d-Q(u+v))\) changes this reading by \(A L+B h+C k\bmod Q\), where
\[
 A=(e_h+e_d)u+(e_k+e_d)v,\quad
 B=-2((e_h+e_d)u+e_dv),\quad
 C=-2(e_du+(e_k+e_d)v).
\]
The coefficient map \((u,v)\mapsto(A,B,C)\) has rank two over \(\mathbb Q\). In fact \(A=B=C=0\) gives \(e_hu=e_kv=e_d(u+v)=0\); with at least two nonzero \(e_i\) this gives \(u=v=0\).

The same ordered-root count applies to the extra row \((-A,A,B,C)\) with right side \(t\). For each fixed \(e\), choose one nonzero integer two-row minor \(\Delta_e\) of the coefficient map. A prime at which all three coefficients vanish either divides \(\Delta_e\) or divides both \(u,v\). Thus the actual missing-rank modulus divides \(\operatorname{rad}(|\Delta_e|)\gcd(Q,u,v)\). The possible exceptional primes of the minor are charged **once** in the root count. For the remaining factor group the move parameters by the actual divisor \(\gcd(Q,u,v)\) and use the same nonzero-support sum as above. The three coefficients \(A,B,C\) are not separate menus.

For any preselected **fixed finite** family of \(e\), nonzero moves with \(|u|,|v|\le C H^{.10}\) and cyclic error \(|t|\le H^{.088}\) therefore cost at most \(H^{31/30+.20+.088+o(1)}=H^{1.321333333\ldots+o(1)}\). One may also require the assertion simultaneously for **all** \(|e_i|\le H^{.002}\) with at least two nonzero entries, at cyclic error \(H^{.08}\): the whole \(e\) menu costs \(H^{.006+o(1)}\), and \(|\Delta_e|\ll H^{.004}\) costs \(H^{.004/3+o(1)}\) via the missing-rank modulus. The resulting bad-source exponent is \(31/30+.20+.08+.006+.004/3=1.320666666\ldots\).

**Use the actual source after deletion.** Both exponents are strictly below the original ordered-cube supply \(H^{1.321533333\ldots-o(1)}\). The same is true of the first affine count for \(w=0,\ \beta_u=\beta_v=.10,\ \omega=.088\). Delete this finite union of exceptional original cubes before the first degree peel, preserving the original once-chosen flags. The §16 address budgets and the §§18–19 local tests are unchanged on subgraphs, so their peels, marking, and true rectangle extraction can all be rerun. The full \(H^{4e-8/3+.231016666\ldots-o(1)}\) positive 18-root supply is retained, with all four actual corners of each chosen local witness surviving the new gates.

The two true coordinate differences in a cell are multiples of the **full** \(Q\); since their corresponding roots are in \([1,H]\) and \(Q\ge H^{.90}\), their normalized widths are at most \(H^{.10}\). Thus distinct edges have cyclically separated \(\rho_e\) by more than \(H^{.088}\) for the fixed family, and more than \(H^{.08}\) for the polynomial coefficient menu. The affine case \(w=0\) gives the same \(H^{.088}\) separation for the normalized actual products \(hk,hd,kd\).

More generally, fix an order \(m\) before taking the height large, and use the constant \(C\) large enough for differences of sums of \(m\) genuine moves in a cell. In that cell the normalized readout is affine-linear **modulo \(Q\)** in the two actual step indices, with the same coefficients for all moves from an actual base edge. If two \(m\)-tuples of actual edges have sums of their readings within the appropriate cyclic error, their two actual integer coordinate sums are separately equal. Conversely equality of both coordinate sums implies equality of the readout sums modulo \(Q\), not necessarily as unnormalized integers. In particular, an interval of that cyclic length accepts at most one actual two-coordinate sum address, though it can accept many tuples at that address. No assertion is made for growing \(m\), for reading sums of different cells, or that these mixed products themselves are full smooth roots. This is a forced simultaneous constraint on the ordinary auxiliary source, not a total count for it or the strict cross-coprime S01 bound.

**An integer positive moment, not just a modular address.** For the same polynomial coefficient menu, suppose \(e_h,e_k,e_d\ge0\) and at least two are positive. Let \(R_e=(J_e-c_e)/Q\) now be the **integer** quotient, without reduction modulo \(Q\). In the actual two short coordinates \((u,v)\) from a fixed edge it is an affine function minus \(Q\mathcal N_e(u,v)\), where
\[
 \mathcal N_e(u,v)=e_hu^2+e_kv^2+e_d(u+v)^2
\]
is positive definite. Let \(G_0\) be any set of actual edges in the retained cell, and let \(r_m(s)\) be the sum of \(\prod_{i=1}^m w(g_i)\) over ordered \(m\)-tuples of edges with \(\sum_i R_e(g_i)=s\), for arbitrary nonnegative edge weights \(w\). For every fixed \(m\ge2\) the same generic cell satisfies
\[
 \sum_s r_m(s)^2\ \le\ H^{o(1)}|G_0|^{m-2}\Big(\sum_{g\in G_0}w(g)^2\Big)^m .
\]
The empty set case is understood separately. In particular the integer fourth moment is bounded by a subpower times the square of the weighted second mass.

For a nonempty integer sum fibre fix one of its tuples. Every other tuple first has the same two integer coordinate sums, by the modular result. The affine parts now cancel, so it also has the same sum of \(\mathcal N_e\). Fix its first \(m-2\) entries. The last two coordinates \(p,p'\) have a known sum \(s_0\) and a known norm sum \(W_0\), so \(\mathcal N_e(2p-s_0)=2W_0-\mathcal N_e(s_0)\). A zero norm allows only one candidate, and a negative norm none. For positive norm, write \(\mathcal N_e(x,y)=a x^2+bxy+c y^2\) and \(D=4ac-b^2>0\). The injective map \((x,y)\mapsto 2ax+by+y\sqrt{-D}\) gives an algebraic integer of norm \(M=4a\mathcal N_e(x,y)\ll_m H^{.204}\) in the imaginary quadratic field \(\mathbb Q(\sqrt{-D})\). Uniformly in the field the number of integral ideals of norm \(M\) is at most \(\tau(M)\): over each rational prime of exponent \(j\) there are at most \(j+1\) choices, from splitting, inertia, or ramification. Each principal ideal has at most six generators of that norm. Thus there are \(H^{o(1)}\) possibilities for the last pair, including any parity restrictions. The fibre has at most \(H^{o(1)}|G_0|^{m-2}\) tuples. Cauchy–Schwarz within each integer fibre and summing proves the claim for arbitrary weights. This upper bound is for the actual mixed book reading on each cell; there is no asserted lower bound of the required size for this reading, or transfer of the upper bound to the whole original S01 source.

The **three-component integer** reading improves the last bound by one factor of \(|G_0|\) for \(m\ge3\). Here each \(R_i=(P_i-c_i)/Q\) uses its own common residue \(c_i\) in the same cell. Let \(\mathbf r_m\) be the analogous weighted sum over tuples with specified sum of the vector \((R_h,R_k,R_d)\). Then
\[
 \sum_{\mathbf s}\mathbf r_m(\mathbf s)^2
 \ \le\ H^{o(1)}|G_0|^{m-3}\Big(\sum_{g\in G_0}w(g)^2\Big)^m .
\]
Indeed equality of vector sums implies equality of the scalar sum at \(e=(1,1,1)\), hence the true two coordinate sums. Subtracting the three affine parts fixes the sum of \(u^2,v^2,(u+v)^2\) separately, equivalently the full \(2\times2\) quadratic Gram sum. Fix a reference tuple and the first \(m-3\) entries of another tuple in its fibre. The final three points \(p_1,p_2,p_3\) have fixed sum \(s_0\) and Gram sum. Set \(x'=3p_1-s_0,\ y'=3p_2-s_0,\ z'=3p_3-s_0=-x'-y'\); their Gram sum is fixed as well. Its first diagonal entry specifies \(2(x'_1{}^2+x'_1y'_1+y'_1{}^2)\), with \(H^{o(1)}\) possible integer pairs by the same norm argument. If \((x'_1,y'_1)\ne(0,0)\), the off-diagonal entry is a nonzero linear equation in \((x'_2,y'_2)\) with coefficients \(2x'_1+y'_1,x'_1+2y'_1\). It meets the positive-definite second diagonal equation in at most two points. If \((x'_1,y'_1)=(0,0)\), the second diagonal alone again has \(H^{o(1)}\) possibilities. This bounds the last three points, and the same per-fibre Cauchy–Schwarz proves the vector estimate. Both integer moments preserve the whole re-extracted source as a domain of application, without giving its required total upper bound.

## 21. Integer book moments on entire \(.60\) parts

The integer vector moment can be taken across **the entire actual opposite-root part of §16**, not only within a full \(Q\)-cell. Except for a fixed-power-smaller set of original cubes, let \(G\) be any collection of true edges of one such part, \(M=|G|\), and \(N=H^{2/15+o(1)}\) the actual short progression cap for either axis. With \(P_i=(x+i)(z-i)\) for the three physical books, let \(\mathscr E_4(G)\) count ordered pairs of four-tuples of edges with equal **integer** sums of their three-component readings \((P_h,P_k,P_d)\). Then
\[
 \mathscr E_4(G)\ll H^{o(1)}\bigl(M^{28/9}N^2+M^2N^3\bigr).
\]
The part and all selected edges keep the original \(x,z\) and genuine flag tuple. The bound improves the \(M^5H^{o(1)}\) vector-fibre benchmark throughout the re-peeled original thick parts. It does not assert a high lower bound for \(\mathscr E_4\).

**Recover both integer sums across the part.** Write \(L=z-x\), \(M_h=Q_hQ_d\) and \(M_k=Q_kQ_d\), the two actual progressions from §16, each of modulus at least \(H^{.60}\). Delete original cubes with \(\gcd(L-2h,Q_d)>H^{.036}\) or \(\gcd(L-2k,Q_d)>H^{.036}\). For instance, the true divisor \(g=\gcd(L-2h,Q_d)\) has a divisor-many menu after selecting the six moving flags. At \(p\mid g\) the extra row \((-1,1,-2,0)\) is independent of the original one-anchor owner row, while primes of \(Q/g\) retain one owner condition. Reverse elimination in the four actual smooth-root coordinates as in §20 assigns pivot moduli of product \(Qg\). The smooth progression cap and the \(H^{.30+o(1)}\) flag menu bound the entire exceptional count by
\[
 H^{.30+4/3+o(1)}(Qg)^{-1/3}\le H^{1.321333333\ldots+o(1)} .
\]
The \(k\) case is identical. The condition is constant in each fixed original part since both axes have fixed residues modulo \(Q_d\). Its deletion costs less than the original \(H^{1.321533333\ldots-o(1)}\) supply, so the §16 peel, and subsequent §§18–20 peels as needed, may be rerun with the same once-assigned true flags.

Choose an actual base pair \(h_0,k_0\) in the part. Write \(h=h_0+M_h u\), \(k=k_0+M_k v\), and \(d=d_0-M_hu-M_kv\). The two true short coordinates have widths \(O(H^{.40})\). For \(p\mid Q_h\), exactly one of the two complementary \(h\)-roots is divisible by its private flag at \(p\); hence \(L-2h_0=(z-h_0)-(x+h_0)\) is a unit there. Thus \(\gcd(M_h,L-2h_0)\le H^{.036}\). Equality of integer sums of \(P_h\) at any fixed order gives
\[
 (L-2h_0)\,\Delta\!\sum u=M_h\,\Delta\!\sum u^2 .
\]
The remaining modulus for \(\Delta\sum u\) is at least \(H^{.564}\), while the actual sum difference is \(O(H^{.40})\). It is therefore zero exactly, and the square-sum difference is zero too. The same argument gives the two \(v\) equalities. Finally the integer \(P_d\) equality gives \(\Delta\sum uv=0\) since the remaining cross coefficient is \(-2M_hM_k\ne0\). Thus equality of the **raw integer** vector sums is precisely equality of the true coordinate sums and the two-dimensional quadratic Gram sum. This does not assert the same result for equality only modulo \(Q\).

**Noncollinear four-tuples and their square content.** Put \(p_i=(u_i,v_i)\) for the four true edges of a reference tuple. The three Hadamard contrasts
\[
 p_1+p_2-p_3-p_4,\qquad p_1-p_2+p_3-p_4,\qquad
 p_1-p_2-p_3+p_4
\]
have rows \(U,V\in\mathbb Z^3\). Their Gram data are fixed by the original sum and Gram sum, and are positive definite when the four points are not collinear. Let \(f^2\) be the largest square dividing all three coefficients \(U^2,2U\cdot V,V^2\). We use [Einsiedler–Lindenstrauss–Michel–Venkatesh, Proposition 3.4](https://ems.press/content/serial-article-files/44237#page=22) with ternary form \(x_1^2+x_2^2+x_3^2\); its integral special orthogonal group is finite. It bounds the number of matching integer contrasts by \(fH^{o(1)}\), with fixed centroid recovering the four points. More precisely, if the matching contrasts are all divisible by a given \(g'\mid f\), divide them out and apply the proposition with square-content root \(f/g'\).

The true triangle determinants of the reference tuple are multiples of \(F=f/\gcd(f,4)\). At an odd \(p^t\mid f\), divide both rows by their common minimum valuation \(j<t\), if there is one, and put \(r=t-j\). One rescaled row, say \(U\), has a unit \(U_1\). Since \(U^2=0\bmod p^{2r}\), another entry \(U_2\) is a unit after permutation. Subtract \(V_1U/U_1\) from \(V\) in the local ring to give \(W_1=0\), \(U\cdot W=W^2=0\bmod p^{2r}\). Eliminating \(W_2\) uses \(1+(U_3/U_2)^2=-(U_1/U_2)^2\bmod p^{2r}\), so \(W_2,W_3=0\bmod p^r\). This gives the required divisibility of the original minors; if both rows already vanish modulo \(p^t\), it is immediate. At \(2\) the norm of a primitive ternary integer row is nonzero modulo \(4\), so both rows are divisible by \(2^t\). Actual pair differences are half sums of contrasts, losing at most a factor \(4\) in minors. Consequently, after fixing any noncollinear first three points, \(f\) has only a divisor-many menu from the nonzero true triangle area.

**Use the square congruences on the remaining actual point.** Write \(g=\gcd(f,U_1,U_2,U_3,V_1,V_2,V_3)\). The positive count can be oriented with the smaller \(g\) on the reference side, at cost at most \(2\); permutations of a quartet only permute and sign the contrasts. Dividing the matching contrasts by their own \(g'\mid f\), with \(g'\ge g\), bounds completions by \(H^{o(1)}\min(M,f/g)\), using the §20 last-three argument for the bound \(M H^{o(1)}\) (it needs only the same integer sums and Gram). A repeated-point reference or match contributes at most \(M^4H^{o(1)}\) altogether. For four distinct noncollinear points, at least three choices of the last point leave a noncollinear trio.

At an odd \(p^t\mid f\) with \(j=v_p(g)<t\), at least two of \(U,V,U+V\) are primitive after the common division by \(p^j\). In each such row the four centered entries \(4x_i-\sum x_i\), similarly divided, are not all zero modulo \(p\); their sum and sum of squares vanish modulo \(p\). At least three entries are units, since one unit cannot sum to zero and two opposite units have nonzero sum of squares. Among the at least three eligible last points, two such rows give at least four unit hits in total (and at least six if all four points are eligible). Averaging with weights \((t-j)\log p\) chooses **one** eligible last point for all primes with extra modulus product at least \((f/g)^{4/3}\). At \(2\) the common valuation is at least \(t\).

In any chosen row \(x=u,v,u+v\), fix the actual first three values, and put \(S_0=x_1+x_2+x_3\), \(C_0=x_1^2+x_2^2+x_3^2\). The diagonal Gram condition implies
\[
 (3x_4-S_0)^2\equiv4S_0^2-12C_0\pmod{p^{2t}} .
\]
If the valuation of the root on the left, before squaring, is \(j_0<t\), the unit square-root count gives \(O(1)\) classes modulo \(p^{2t-j_0}\); if it is at least \(t\), there is one class modulo \(p^t\). Passing to \(x_4\) loses at most a single power of \(3\) at that prime. This applies to \(u+v\) using the Gram alone, not by assuming it is a smooth root. All valuation patterns cost \(H^{o(1)}\). Choose the two informative rows at each prime; any two of \(u,v,u+v\) are an integral unimodular pair. The resulting restrictions count the **actual** \(u_4,v_4\) sequentially: if the rows are \(v,u+v\), their shared smaller modulus fixes \(u\), and given \(u\) the larger fixes \(v\). The cases \(u,v\) and \(u,u+v\) give the same product directly. Thus the two final moduli are at least \(f/O(1)\) each, at most \(f^2\), with product at least \(f^2(f/g)^{4/3}/O(1)\).

**Finish the integer moment with the real saturation.** Enlarge the common short width \(W\asymp H^{.40+o(1)}\) by subpower factors so \(N=W^{1/3}\), \(M\le N^2\), and \(f\le W\). Put \(r_0=f/g\) and \(\beta=\min(1,\log(W/f)/\log f)\) for \(f>1\). Truncating each progression modulus at the real width \(W\) retains at least its \(f\) factor times its extra factor to the power \(\beta\), up to constants. Thus the actual two-root progression count for the last point is at most \(H^{o(1)}N^2 f^{-2/3}r_0^{-4\beta/9}\). Multiply by \(\min(M,r_0)\) for the matching fibre. If \(f\le M\), use \(\beta\ge1/2\) to bound the extra factor by \(f^{-2/3}r_0^{7/9}\le M^{1/9}\). If \(f=M^u\) with \(1\le u\le3/2\), maximize \(r_0^{-4\beta/9}\min(M,r_0)\) at \(r_0=M\); the resulting exponent is at most \(13/9-\frac23(u+1/u)\le1/9\). If \(f\ge M^{3/2}\), even \(M f^{-2/3}\le1\). The \(f=1\) case is immediate. The actual first three points cost \(M^3\), and the divisor and pattern menus are subpower. This proves the stated rank-two term.

For rank one, the common centroid and Gram fix the same genuine affine line on both sides. On a line with \(j\) actual edges, fixing the first matching point leaves three integer parameters with fixed sum and square sum; the binary norm argument from §20 gives at most \(H^{o(1)}\) completions, so the line contributes \(j^5H^{o(1)}\). Each line has at most \(N\) points by the genuine progression cap on one nonconstant axis, and distinct point pairs give \(\sum_{j\ge2}j(j-1)\le M(M-1)\) over the lines. The rank-one bound is \(M^2N^3 H^{o(1)}\); rank zero contributes only \(M\).

In the re-peeled true .60 parts, \(M\ge H^{.2429-o(1)}\), well above the \(N^{18/17}=H^{12/85+o(1)}\) threshold for the rank-two improvement over \(M^5\). There is still no terminal count: two true rectangles with the same signed missing-axis product defect do give a literal four-against-four integer collision, but they preserve each axis multiset and may reuse physical edges. All collisions of that type number at most \((4!)^2M^4\), by separately permuting the two coordinate lists of the first tuple. This is below even the improved bound, so it does not pay the original ordinary 18-root source or establish S01.

## 22. Genuine integer trades with changed and separated axes

Keep a real thick \(.60\) part after §21, with its same \(M\ge H^{.2429-o(1)}\) actual edges and \(N=H^{2/15+o(1)}\). Use the short coordinates \(u=(h-h_0)/M_h,\ v=(k-k_0)/M_k\), and the third **actual progression index** \(w_d=(d-d_0)/Q_d=-Q_hu-Q_kv\). Each prescribed value in any of these three projections occurs on at most \(N\) actual edges. A vector moment address at fixed order consists exactly of the two integer coordinate sums and the three integer Gram sums of \(u,v\), by §21. Its total menu is \(O_m(H^{3.2})\): two sums of width \(O_m(H^{.40})\) and three of width \(O_m(H^{.80})\). The larger possible width of \(w_d\) is not an extra coordinate in that address.

**A stronger fourth-order frontier.** The number of integer four-against-four coincidences of the three book readings sharing even **one** projected value, on any of the three genuine axes, is at most \(H^{o(1)}M^4\). If instead the two compared projected values are allowed to differ by at most \(R\ge1\) in that axis's own actual index, the bound is \(H^{o(1)}M^4(1+R)^{1/3}\).

Indeed, fix an ordered reference quadruple, the projection \(w\), and the target slot compared with one of its values. For \(w=u,v,w_d\), choose a complementary integer coordinate \(z_0\) from \(u,v\) so that the pair \((w,z_0)\) is injective on the actual edges. All first and quadratic sums in these coordinates are determined by the true address. Pinning a target \(w\) leaves three \(w\)-values with fixed sum and square sum, so their menu is \(H^{o(1)}\) by the binary norm argument in §20. In the near case the pinned value has at most \(H^{o(1)}(1+R)^{1/3}\) choices by the actual smooth AP bound on its own stride \(M_h,M_k\), or \(Q_d\), not a bound on arbitrary labels. This bound is uniform over intervals: peel the exact residue gcd, and above the index length choose a genuine smooth divisor at least that length and at most \(y\) times it, so a unit progression gives only a bounded number of points per divisor.

If the resulting target \(w\)-list is not constant, \(\sum z_0\) and \(\sum w z_0\) are independent linear equations. Solve two slots with unequal \(w\), then use \(\sum z_0^2\) on the two remaining slots. This is a positive definite binary quadratic equation after clearing the nonzero determinant. Completing the square gives an integral positive definite binary norm equation of polynomial height, and hence \(H^{o(1)}\) candidates by the same uniform imaginary-quadratic ideal count as in §20; a zero norm gives at most one. All integrality and actual-edge constraints can only prune these candidates. If \(w\) is constant, both quadruples lie on the same true line (their projection sum and variance agree). On a line of \(j\) actual edges the one-dimensional sum-and-square moment is at most \(j^5H^{o(1)}\), as in §21. The parallel lines partition the source, each has \(j\le N\), and the sum is at most \(MN^4H^{o(1)}\le M^4H^{o(1)}\). This proves the frontier without requiring a whole matching multiset. The near contribution is power-smaller than the rank-two §21 upper scale \(M^{28/9}N^2\) whenever \(R\) is a fixed power below the **actual** \(N^6/M^{8/3}\). This comparison scale varies with \(M\), and is at most \(H^{.152266666\ldots+o(1)}\) on the thick parts.

**A true fixed-order lower bound with all three multisets changed.** At order \(25\), restrict each ordered tuple to distinct actual edges. Cauchy–Schwarz on the integer addresses gives at least \(\gg M^{50}H^{-3.2}\) coincidences of the three raw book sums. For any one specified projection, the coincidences preserving its complete multiset number at most \(H^{o(1)} M^{25}N^{21}\): after the reference tuple and a permutation of its fixed projection, choose \(21\) complementary coordinates with at most \(N\) possibilities each. Leave four slots containing an unequal projected pair when the list is not constant; the same two linear equations and binary norm complete those four in \(H^{o(1)}\) ways. Constant lists contribute at most \(H^{o(1)}MN^{46}\), using the one-dimensional last-three count, and are absorbed. The lower-to-exception exponent is at least \(25(.2429)-3.2-21(2/15)=.0725\), so subtracting the three exceptional families leaves \(\gg M^{50}H^{-3.2}\) actual integer coincidences in which **each** of the three multisets changes. There is no assumption that different projections are independent.

**A separated trade on every actual thick part.** Greedily choose a set of \(K\) actual edges, with pairwise separation greater than \(R\) in all three own index scales. Each choice excludes at most \(H^{o(1)}N(1+R)^{1/3}\) edges: use the actual short-progression bound for the nearby projected values, and at most \(N\) edges per precise value. Thus \(K\ge H^{-o(1)}M/[N(1+R)^{1/3}]\). Use \(m=30\) for \(R=1\), when \(K^m\ge H^{3.287-o(1)}\), or \(m=55\) for \(R=H^{.153}\), when \(K^m\ge H^{3.221166666\ldots-o(1)}\). At the latter scale the physical separations are \(M_hR,M_kR,Q_dR\), respectively; they are not asserted to be equal.

There are \(\gg_m K^m\) different \(m\)-subsets of these real edges. The same integer-address count gives \(\gg_m K^{2m}H^{-3.2}\) ordered pairs of such subsets with identical true readings; the \(O_m(K^m)\) identical subsets are negligible. Cancel the actual common edges from the two subsets. If \(C_r\) counts the resulting ordered pairs of disjoint \(r\)-subsets, each admits at most \(K^{m-r}\) choices of its common padding. Sizes \(r=1,2\) are impossible because the first and second sums determine the multiset of one or two values in an injective projection. The \(r=3\) count is at most \(H^{o(1)}K^3\), by the three-point true Gram argument of §20 on the now-valid whole-part address. Its padded contribution is negligible as well. Therefore for some \(4\le r\le m\),
\[
 C_r\gg_m K^{m+r}H^{-3.2}.
\]
This exceeds \(K^r\) by a fixed power in both displayed choices. On the two sides of each trade the lists are disjoint and separated in **all three** real projections. Shared anchors \(x,z\) stay fixed; the moving books are genuine complete complementary roots, and distinct physical roles cannot alias because they carry the same fixed mutually private flags. These are forced integer trades on every thick part, but their order is not forced to equal four, and their number does not reach the moment upper bound needed to pay the original source. The strict cross-coprime S01 bound remains open.


## 23. Whole-part separated trades and the first nontrivial matching order

Keep one whole genuine thick \(.60\) part of §21–22. Let \(G\) be its actual edge set, \(M=|G|\ge H^{.2429-o(1)}\), and let \(N=H^{2/15+o(1)}\) be the actual projection bound for \(u,v\) and the multiplicity bound for each single physical axis value. Use the same genuine \(x,z,Q_h,Q_k,Q_d\), the two normalized width-\(W=H^{.40+o(1)}\) coordinates, the three physical books, and the §21 recovery of *integer* mixed moments. In particular, set \(\phi(u,v)=(u,v,u^2,uv,v^2)\). None of the following counts the original strict cross-shore energy.

**Delete actual short conflicts at a fixed order, without taking a matching.** Write \(F(\theta)=\sum_{a\in G}e(\phi(a)\cdot\theta)\) and \(I_r=\int_{\mathbb T^5}|F|^{2r}\) with probability Haar measure. The genuine five-sum address has at most \(H^{16/5+o(1)}\) values for fixed \(r\) (two widths \(O_r(W)\) and three \(O_r(W^2)\)). Thus \(I_r\gg_r M^{2r}H^{-16/5-o(1)}\). Fix any \(s\) specified positions on either side and their actual edges. The remaining coefficient is nonnegative and at most \(\int|F|^{2r-s}\le I_r^{1-s/(2r)}\), regardless of the signs of the pinned positions. In particular, if each choice of \(s-1\) actual edges has at most \(B\) bad completions, the fraction of collisions having that bad pattern is at most
\[
 O_r\!\left(\frac{B}{M}H^{8s/(5r)+o(1)}\right).
\]
This applies to the full positive coefficient; it does not assert independence of different indices.

For the three genuine projected indices \(u,v,w_d\) from §22, the near-pair bound is \(B\le H^{o(1)}N(1+R)^{1/3}\): in each axis the actual short-progression estimate bounds true projected values near the pinned value, and each has at most \(N\) edges. It includes repeat edges and pairs on the same side. At \((r,R)=(30,1)\) and \((55,H^{.153})\), the positive exponent margins are \(.0029\) and \(.000384848\ldots\), respectively. At \(r=55\) we can also remove all distinct collinear triples: after two distinct actual points are fixed, their line meets \(G\) in at most \(N\) points, because at least one of \(u,v\) is injective on that line. The three-position cost has margin \(.022293939\ldots\). Thus at least \((1-H^{-\epsilon})I_r\) ordered collisions, for a fixed \(\epsilon>0\), use \(2r\) distinct edges separated by more than \(R\) in **each** real projection; at \(r=55\) no three of the 110 points are collinear. These are trades of the indicated exact order in the whole part, not just some order after padding a smaller matching. The bound still holds for any subfamily of size at least \(M/2\), since the same address and pointwise progression caps remain valid. Greedy removal therefore gives at least \(\lfloor M/(4r)\rfloor\) edge-disjoint such trades in each part. It need not give disjoint projected values *between* different trades.

**Simultaneous genuine low reuse and nonsingular triangles at a higher fixed order.** Use \(r=340,\ R=H^{.153}\) in the same part and the same whole \(I_r\). Put \(Q=Q_hQ_kQ_d\) and let \(Q_*\) be the product of all eight fixed private labels, including the anchors' labels. Remove pairs whose two moving books, in any of the three roles on each of the two actual edges, have a shared radical outside \(Q_*\) exceeding \(H^{.09999}\). From a pinned true book there are \(H^{o(1)}\) choices for that squarefree divisor \(D\mid (x+i)(z-i)\) and for assigning every prime of \(D\) to a divisible root in the target book. For an \(h\)- or \(k\)-book this fixes one real class modulo \(D\) within the respective \(H^{.60+o(1)}\)-step progression; multiply by at most \(N\) choices of the other axis. For a \(d\)-book, first fix true \(h\) (at most \(N\) choices), then use \(d=L-h-k\) to get a class on the true \(k\)-progression. In all cases the additional modulus is coprime to the actual stride. The positive smooth AP estimate, with its true residue gcd and singleton saturation, gives \(B\le H^{2/15+(.40-.09999)/3+o(1)}\). Its two-position margin is \(.000151568\ldots\). This only excludes cross-edge reuse of *moving* books, not repetition of the common anchors or global multiple ownership of a prime.

Also remove pairs \(a,b\) with \(\gcd(Q,u_b-u_a,v_b-v_a)>H^{.050}\). For fixed \(a\) the true divisor \(D\mid Q\) is a subpower menu. Both real coordinates are prescribed modulo \(D\), giving \(B\le H^{(.80-2(.050))/3+o(1)}\) and margin \(.000154901\ldots\). For a remaining pair, fix \(a,b\), and remove triples with \(\gcd(Q,\det(b-a,c-a))>H^{.165}\), where the determinant is in the normalized true coordinates. The corresponding actual \(D\mid Q\) has \(d=\gcd(D,u_b-u_a,v_b-v_a)\le H^{.050}\). For each \(p\mid D/d\), assign the linear determinant congruence to the \(v\)-pivot if its \(v\)-coefficient is a unit. On the other primes the \(v\)-coefficient vanishes and the \(u\)-coefficient is a unit. First count the genuine \(u\) class, then the resulting genuine \(v\) class given \(u\). There is no coupled CRT choice. The modulus product is \(D/d>H^{.115}\); truncating each modulus at the real width \(W\) still retains a product at least \(H^{.115}\). Thus \(B\le H^{(.80-.115)/3+o(1)}\), leaving the three-position margin \(.000449019\ldots\). The bad-pair gate is removed first, and in the three-position union it is only the pinned pair that is required to be good. Squarefreeness of the actual \(Q\) is used here.

The positive collision count retaining *all* these gates is still \((1-H^{-\epsilon})I_{340}\) or larger. This is an exact original-part trade of order 340, with 680 genuinely separated points, the displayed pair and triangle divisor bounds, and real cross-edge low reuse. Each triangle is nonsingular on an individual divisor of \(Q\) of size at least \(H^{.735}\). The good prime sets for different triangles are not claimed to coincide. In particular, these large-order lower bounds already follow from a positive coefficient and actual width and conflict budgets; they are not upper bounds or a contradiction with §21.

**Exclude order four from one actual low-order matching construction.** In the \(R=1\) proof of §22, choose a separated set \(G_0\) of size \(K=H^{.109566666\ldots-o(1)}\) that also meets every physical line in \(H^{o(1)}\) points. To do so Bernoulli-sample the actual part at rate \(1/(100D_0)\), where \(D_0\le H^{o(1)}N\) is a common upper bound for the near-conflict degree and the line size. Take \(D_0\ge1\). The expected number of conflict pairs is at most one two-hundredth of the expected sample size. Chernoff and Markov give a sample of the required size after removing an endpoint of each conflict; Chernoff also bounds every actual line by \(O(\log H)\) samples simultaneously, since each has mean at most \(1/100\) and there are at most \(M^2\) lines with two or more points. Trim to the stated \(K\). This only asserts the existence of one such \(G_0\).

Use the square content \(f\), common contrast divisor \(g\), orientation, and genuine triangle-area divisor menu of §21, now in \(G_0\). For odd \(p^t\mid f\) with \(j=v_p(g)<t\), at least one of the two *actual* rows \(U,V\) is primitive after division by \(p^j\). Its four reduced centered entries have zero sum and zero square sum modulo \(p\); hence at least three are units. At least two are among the three or more choices of omitted point leaving a noncollinear trio. Average the weights \((t-j)\log p\) over the at most four eligible omitted points and the two actual axes: if there are three eligible points there are at least two hits, and if four there are at least three. One omitted point and one **global** \(u\)- or \(v\)-axis receive additional modulus at least \((f/g)^{1/3}\). The §21 square congruence on that axis supplies the baseline \(f\) and this extra factor together, up to the fixed \(3\)-loss and subpower valuation menus. At \(2\) there is only the baseline. The selected axis is injective on \(G_0\), so only the one-axis actual AP is needed to register the omitted point.

For \(f\le\sqrt W\), the available modulus is at most \(f^2\le W\); with \(x=f/g\), the last-point cap times the matching fibre is at most \(H^{o(1)}N f^{-1/3}x^{-1/9}\min(K,x)\le H^{o(1)}NK^{5/9}\). The last inequality follows by \(f\ge x\) when \(x\le K\) and by \(f\ge x>K\) otherwise. For \(f\ge\sqrt W\) the baseline alone, with the true singleton saturation, gives the same upper bound since \(K W^{-1/6}\le K^{5/9}\) and \(K\le W^{3/8}\); equivalently one may enlarge \(W\) by harmless factors to have \(f\le W\). The matching-fibre bound \(\min(K,x)H^{o(1)}\) uses §21's orientation and the same last-three Gram completion, in the selected set. Now the first three points cost \(K^3\), rank-one contributions cost at most \(K^2 H^{o(1)}\) by the true line cap, and repeated points at most \(K^4H^{o(1)}\). Consequently \(I_4(G_0)\ll H^{o(1)}(K^{32/9}N+K^4)\).

At \(K=H^{.109566666\ldots-o(1)}\), the first term has exponent at most \(.5229037037+o(1)\), below the \(.5252666666\ldots-o(1)\) required for \(r=4\) to carry the \(m=30\) padding lower bound \(K^{34}H^{-16/5}\) in §22. The \(K^4\) term is smaller as well. Thus the same padding argument on this actual matching forces some \(5\le r\le30\). It does not exclude the existence of order-four trades, and no estimate here pays the separated orders \(5\le r\le30\) all at once. Above all, neither the fixed-order lower bounds nor this auxiliary four-moment subtraction closes S01.
