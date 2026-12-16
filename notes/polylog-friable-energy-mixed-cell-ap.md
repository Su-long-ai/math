# A direct mixed-cell estimate and a single unit AP past square root

2026-12-16 UTC. **Uniform local theorem.** The second step below
crosses the square-root resolution in the [layered Mellin AP
bound](polylog-friable-energy-layered-mellin-short-ap.md). It uses
the same actual nonzero-gap input, with no new character-sum
hypothesis. It does **not** give a fourth energy below \(X^{3/4}\).

Throughout, freeze \(y\le C_0(\log X)^{3/2}\). Write \(\mathcal S\)
for the positive \(y\)-smooth integers and \(V\) for any height in
\([X^c,X^C]\), with \(c,C>0\) fixed. Constants in the estimates may
depend on fixed power margins; \(X^{o(1)}\) is uniform over the
indicated choices. The only non-elementary input needed here is the
already established [nonzero smooth-gap bound, §4](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts):
for some \(\theta=1/3-\epsilon_0\) with \(0<\epsilon_0<1/3\),
\[
 \#\{u,u'\in\mathcal S\cap[1,Z]:u-u'=h\}
       \ll X^{o(1)} Z^\theta \qquad(h\ne0).                 \tag{1}
\]
Use this on fixed polynomial subranges of the heights below with
the cutoff frozen; if necessary take the smaller of their fixed
savings. More precisely, one may first choose (1) on all
\(V^{1/4}\le Z\le V^2\) to define the exponent in Theorem 2.
Only Theorem 1 may use other lower power thresholds, and its
saving can be independently smaller. Also use the elementary
bounds \(\#(\mathcal S\cap[1,Z])\ll X^{o(1)}Z^{1/3}\) and
\(O(X^{o(1)}J^{1/3})\) smooth values on any genuine progression
of \(J\ge1\) consecutive indices, with any positive integer step.

## 1. Ordinary mixed cells on both shores, up to linear resolution

Let \(m\) be any positive integer, \(W\ge1\) real, \(R=mW\).
For \(n\in\mathcal S\cap[V,2V]\) use the actual cell
\[
        \mathcal C(n)=\left(n\bmod m,\ \lfloor Wn/V\rfloor\right).
\]
Write \(N_b\) for the number of roots in cell \(b\).

**Theorem 1.** If \(V^\kappa\le R\le V^{1-\eta}\) with fixed
\(\kappa,\eta>0\), then for some \(\rho>0\),
\[
                  \sum_b N_b^2
             \ll X^{o(1)} V^{2/3}R^{-(1+\rho)/3}.             \tag{2}
\]
In particular, two comparable-scale systems of cells, with possibly
different \(V_i,m_i,W_i\) satisfying these hypotheses, can be
linked by *any* bipartite relation of maximum degrees \(K_1,K_2\).
The number of pairs of smooth roots lying on its edges is then at most
\[
 X^{o(1)}(K_1K_2)^{1/2}(V_1V_2)^{1/3}
                        (R_1R_2)^{-(1+\rho)/6}.              \tag{3}
\]
This follows from Cauchy on the actual edge set, with the smaller
saving on the two sides. The degrees refer to cells, not roots.
Taking both \(W_i=1\), every permutation of residue classes works,
including \(x\equiv a z+b\bmod m\) for \((a,m)=1\), with
arbitrary translation. With \(W_i=W\) one may impose also
\(|x/V_1-\lambda z/V_2-\mu|\ll 1/W\) for
\(|\lambda|\asymp1\); the two cell degrees are bounded.

**Proof.** Start with roots coprime to \(m\). Put \(H=R^{1+\rho}\),
choosing \(\rho>0\) so small that
\((1-\eta)(1+\rho)<1\) and
\(\rho<(1+\rho)\epsilon_1\), where \(\epsilon_1>0\) is the
saving in (1) on the short product range used here. Each root
has a real factorization \(n=d u\) with
\(H\le u\le yH\), \(d\le2V/H\), by greedy accumulation.
Both factors are units modulo \(m\).
For fixed \(d,d'\) the equal-cell condition implies
\[
              du\equiv d'u'\pmod m,\qquad |du-d'u'|\le V/W.
\]
On \(u,u'\) use the cells with residue modulo \(m\) and real
bin width \(H/W\). Each cell on either shore can meet at most
\(O(1+y)\) cells on the other: its residue determines the other
residue, and \(V/(yH)\le d,d'\le2V/H\) bounds the width after
solving the real inequality. The short self-square is at most
\[
 X^{o(1)}\{H^{1/3}+(H/R)H^{1/3-\epsilon_1}\}
         \ll X^{o(1)}H^{1/3}.                                \tag{4}
\]
Here the first term is the genuine diagonal. Every other difference
is a **nonzero** multiple of \(m\) of size \(\le H/W\), so
(1) applies to each of the \(O(H/R)\) possibilities.
Cauchy over the linked short cells therefore costs at most
\(X^{o(1)}H^{1/3}\) for each fixed \(d,d'\).
There are \(\ll X^{o(1)}(V/H)^{2/3}\) ordered long cofactor pairs.
This proves (2) for units.

For nonunits, an equal-cell pair has a common \(g=(n,m)=(n',m)\).
There are divisor-many possible \(g\), and nonempty pairs require
\(g\) smooth. Replace \(V,m,R\) by \(V/g,m/g,R/g\); the real
bin coordinate is unchanged and the reduced roots are units.
If \(g\le\sqrt R\) the new resolution is still polynomial,
at least \(V^{\kappa/2}\), and at most
\((V/g)^{1-\eta}\). The preceding proof works with the
corresponding fixed margins. Relative to the right side of (2)
this introduces \(g^{-(1-\rho)/3}\). For \(g>\sqrt R\), the
elementary progression cap in each cell and the number of reduced
roots give \(X^{o(1)}V^{2/3}R^{-1/3}g^{-1/3}\).
Shrink \(\rho\) to be at most \(1/2\) if necessary.
This proves the assertion without a hidden unit restriction.

## 2. A single prescribed address beyond the square-root barrier

**Theorem 2.** Let \(I\subseteq[V,2V]\) be an interval of length
at most \(V/W\), let \(a\) be any unit modulo \(m\), and fix
\[
    0<\omega_-\le \log_V R\le\omega_+
                <\frac1{1+3\theta}=\frac1{2-3\epsilon_0}.
\]
Then for some fixed \(c_2>0\),
\[
 M=\#\{n\in I\cap\mathcal S:\ n\equiv a\bmod m\}
       \ll X^{o(1)}(V/R)^{1/3}V^{-c_2}.                       \tag{5}
\]
In particular this includes \(R=\sqrt V\) and a fixed-power
neighborhood above it, not just a fixed margin below it.
It includes ordinary real intervals by setting \(m=1\).
Reducing a nonunit address by its true gcd is allowed when the
reduced parameters still have a positive lower power margin; the
unreduced uniform saving would be false for general zero addresses.

**Upper range, including the crossover.** Write
\(\omega=\log_V R\), \(J=V/R\).
Choose a fixed \(t>0\) small enough that
\[
 t<1-\omega_+,\qquad
 (2/3+\theta)t < \tfrac13-(\theta+\tfrac13)\omega_+,
 \qquad t<1/8.
\]
Suppose \(\omega\ge (1-t)/2\). Mark each actual root with just one
greedy divisor \(l\in[L,yL]\), \(L=J V^{-t}\).
Write \(n=l v\), and let \(M_l\) denote the number of marked
roots with this \(l\). We have \(L\le R\).
There are \(\ll X^{o(1)}L^{1/3}\) possible smooth marks.

A pair of **distinct** roots with the same mark has
\[
 0<|v-v'|\le V/(WL)=m V^t,\qquad v-v'\equiv0\bmod m,
             \qquad v,v'\le 2V/L=2R V^t.
\]
For a given \(v,v'\), recover \(l\) from \(lv\equiv a\bmod m\)
and \(lv\in I\). The congruence fixes one class because \(v\)
is a unit. The interval for \(l\) has length
\(\le V/(Wv)\le yL/W\), so its multiplicity is at most
\(1+yL/R\le1+y\). **There is no extra sum over all marks here.**
Apply (1) to the \(O(V^t)\) nonzero differences. The height
\(2R V^t\) is in the polynomial range used to define \(\theta\).
This proves
\[
               \sum_l M_l(M_l-1)
           \ll X^{o(1)} V^t(R V^t)^\theta.                   \tag{6}
\]
By Cauchy, \(M^2\ll X^{o(1)}L^{1/3}
(M+V^t(R V^t)^\theta)\). Absorbing the linear term gives
\[
 M\ll X^{o(1)}\{L^{1/3}
       +L^{1/6}V^{t/2}(R V^t)^{\theta/2}\}.
\]
The first term saves \(V^{t/3}\) over \(J^{1/3}\); the square of
the second divided by \(J^{2/3}\) equals
\[
        V^{(\theta+1/3)\omega-1/3+(2/3+\theta)t},
\]
a fixed power smaller than one by choice of \(t\).
This proves the upper range, with the actual diagonal retained
separately in \(M\), not estimated by a nonzero-gap bound.

**Lower range.** If \(\omega<(1-t)/2\), split each true root as
\(n=u v\), \(\sqrt V\le u\le y\sqrt V\), and split the two
actual factor sizes into dyads \(U,Z\). Both are \(V^{1/2+o(1)}\),
with \(UZ\asymp V\). On the cells of the two factors with the
same \(m,W\), each residue of \(u\) determines that of \(v\)
and conversely. A real bin of width \(U/W\) restricts \(v\) to
\(O(1)\) bins of width \(Z/W\) by \(uv\in I\), and the reverse
also holds. Equation (3) now applies since \(R\le V^{(1-t)/2}\)
is below each factor height by a fixed margin. It gives
\(X^{o(1)} V^{1/3} R^{-(1+\rho)/3}\), which saves a fixed
power on the stated range. This also gives an elementary
replacement for the positive local bound below square root
once (1) is known. Any coefficients of absolute value at most one
can be inserted by positivity.

## 3. Scope

The identity behind (6) is for one prescribed simultaneous real
window and unit residue; an uncontrolled menu of such windows or
residues must still be charged. When \(R\) approaches \(V\)
the cofactor gap exponent in (6) exceeds the available index
budget. Nor can (2) discard the actual short diagonal.
Neither estimate supplies the missing arithmetic gain on every
four-root word.

[Exact finite checks](../experiments/polylog_friable_mixed_cells.py)
test the recovery map, nonzero multiples, Cauchy ledger, and the
parameter inequalities. They do not certify the asymptotic input (1).
