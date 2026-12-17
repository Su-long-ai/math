# Rich intercept cycles and an exact higher-shape transpose

17 December 2026 UTC. **Unconditional bounds on specified true
subsectors, and stronger necessary structure under a failure of S01.
Not a proof of S01.** This note keeps the simultaneous rich
intercept and rich two-shore gap from the same positive comparisons.
Neither a general Fourier graph mixer nor a one-axis large sieve is
used for the new payments.

Use the near-critical bin and height envelope of
[the direct positive pruning](polylog-friable-energy-arithmetic-quotients.md).
Let \(X\subseteq S(U),\ U=T/C\), be the real first cofactor stock
of \(D\)-unit roots and \(Y\subseteq S(V),\ V=T/D\), the real
second stock of \(C\)-unit roots. The coprime squarefree marks
have exponents \(v_C,v_D\), \(v=v_C+v_D\), with
\(v_i\le3\rho/2+o(1)\), \(t\le v-2\rho+o(1)\).
We continue to use \(\rho\to1/12,\ \beta\to3/4\) from below
with \(\rho<\beta-2/3\); fixed slack is chosen small enough for
each of the strict conclusions. The required unnormalized count
is \(\mathcal E T^{-2t-o(1)}\) per label pair and
\(\mathcal E T^{-t-o(1)}\) in aggregate. Set \(b_*=\beta-2/3\).
Use the two physical axes
\[
    h=C(x-x')=D(z-z')=CDj\ne0,\qquad
    b=Cx-Dz=Cx'-Dz'.
\]
Each retained \(h,b\) below has this exact same real four-root
witness; \(b\) is a nonzero \(CD\)-unit, and is already a genuinely
rich unmarked difference, not just a color with large multiplicity.

## 1. A two-axis core with actual anchors and prescribed moduli

For fixed \(C,D,h\), take the bipartite graph on
\(X_h=\{x\in X:x-Dj\in X\}\) and
\(Y_h=\{z\in Y:z-Cj\in Y\}\). Its edges are exactly the
retained comparisons at this \(h\), so choosing an edge
\((x,z)\) fixes both other roots. Label the edge by its **integer**
intercept \(b=Cx-Dz\). It is a proper edge coloring: at a fixed
endpoint two different neighbors give different integers \(b\).
Here and below any previously paid positive subpieces can already
have been removed.

Write \(N_X(h)=|X_h|,\ N_Y(h)=|Y_h|\). For a uniform fixed
\(\delta>0\), the actual [residue-cell second moment](polylog-friable-energy-mixed-cell-ap.md)
on the prescribed opposite mark gives
\[
 \sum_{h\ne0} N_X(h)\ll T^{A_X+o(1)},\quad
 A_X=\tfrac13\{2(1-v_C)-(1+\delta)v_D\},
 \qquad A_Y=\tfrac13\{2(1-v_D)-(1+\delta)v_C\}.               \tag{1}
\]
Indeed the first pair has \(x-x'\equiv0\bmod D\);
the units, height and selection restrictions may be retained
or enlarged for this positive upper. For every individual
nonzero \(h\) the same source's uniform genuine gap estimate gives
\[
  N_X(h)+N_Y(h)\ll T^{\theta+o(1)},\quad
       \theta=(1/3-\epsilon_0)\max(1-v_C,1-v_D)               \tag{2}
\]
for some uniform fixed \(\epsilon_0>0\).

For later use prescribe two positive integer moduli \(M_X,M_Y\)
independently of the root comparison. Partition each fixed-\(h\)
graph into its actual residue cells
\(x\bmod M_X,z\bmod M_Y\). For the left anchors \((h,x,z\bmod M_Y)\)
there are at most \(M_Y\sum_h N_X(h)\) possible nonempty
instances; symmetrically at most \(M_X\sum_h N_Y(h)\) right ones.
Let
\[
        \lambda_X^*=\beta-2t-A_X,\qquad
        \lambda_Y^*=\beta-2t-A_Y .
\]
Delete repeatedly all anchor instances of degree below
\(T^{\lambda_X}/M_Y\) or \(T^{\lambda_Y}/M_X\), respectively,
for fixed powers \(\lambda_i<\lambda_i^*\) with strict slack.
All deleted edges cost at most
\(T^{\lambda_X+A_X+o(1)}+T^{\lambda_Y+A_Y+o(1)}\):
each instance is charged once at its deletion.
This is a power less than the required per-pair mass.
In the limiting worst bin either \(\lambda_i^*\) is
\(1/24+\delta/24\); hence \(\lambda_i\) can be just below
\(1/24\) uniformly.

One may interleave two further deletions in the actual bipartite
incidence of \(h\)'s and \(b\)'s, keeping the real edge
multiplicities \(R(h,b)\). Let
\(n_b=\#\{(x,z)\in X\times Y:Cx-Dz=b\}\).
Then \(R(h,b)\le n_b\) and
\(R(h,b)\le\min(N_X(h),N_Y(h))\).
Delete a \(b\) if its number of **distinct** remaining \(h\)'s
is below \(T^{\lambda_b}\), and an \(h\) if its number of
distinct remaining \(b\)'s is below \(T^{\lambda_h}\).
Since each vertex is charged only at deletion, the costs are
\[
     T^{\lambda_b}\sum_b n_b\ll T^{\lambda_b+(2-v)/3+o(1)},
 \qquad
     T^{\lambda_h}\sum_h\sqrt{N_X(h)N_Y(h)}
         \ll T^{\lambda_h+(A_X+A_Y)/2+o(1)} .
\]
In particular \(\lambda_b<b_*-\rho\) and
\(\lambda_h<b_*-\rho/2\), with strict slack, are safe uniformly.
The latter tends to \(1/24\), and the former is positive
in the fixed near-critical bin. These simultaneous deletions
do not pool different witnesses of a given \(h,b\).

**Third directions on the same actual word.** Each remaining
edge now has many partners on its left and right anchors.
Two distinct right neighbors give a nonzero true smooth
parallelogram on that shore, with actual additional cofactor
difference divisible by \(M_Y\). Both intercepts remain
genuinely rich; their difference is exactly \(D\) times
that signed cofactor difference (up to sign). At the same
original edge one can select a left neighbor independently,
giving the analogous true difference divisible by \(M_X\).
This is a three-edge configuration, not an assertion
that the fourth edge is forced. To see that it gives
genuinely long additional directions, if the physical
right difference is restricted to any interval of width \(B\)
after the anchor is fixed, the actual AP cap permits at most
\(T^{o(1)}(1+B/(D M_Y))^{1/3}\) partners.
Any finite preset menu of such intervals with total capacity
below the kept anchor degree can be avoided. In particular
one can avoid a short interval about zero or about \(\pm h\)
while keeping the true arbitrary prescribed modulus. This
does not assert that the additional direction is globally rich.

For a complementary **weighted** projection at fixed \(h\), set
\(W_h=\sum_b R(h,b)\) and \(P_h=N_X(h)N_Y(h)\). Summed over
labels and nonzero \(h\), the ordinary true-quotient Schur
bound is \(\sum P_h\ll\mathcal E T^{t/2-\beta v/2+o(1)}\).
Thus we may also delete the \(h\)'s with
\(W_h<T^{-(3t-\beta v)/2-\eta}P_h\) at power-small aggregate
cost. For the remaining \(h\), the earlier real primitive row
bounds imply \(\max(N_X,N_Y)\ge T^{1/24-\epsilon'}\)
with any desired fixed slack.
Since \(\max_b R(h,b)\le\min(N_X,N_Y)\) exactly and
\((3t-\beta v)/2\) tends to at most \(1/32\), we have
\(W_h/\max_b R(h,b)\ge T^{1/96-\varepsilon}\) with
fixed arbitrarily small slack.

For every fixed \(q\ge2\), and any independently prescribed
integer modulus \(M\) a fixed power below this last ratio,
there are at least \(W_h^q/(2M^{q-1})\) weighted ordered
\(q\)-tuples of **different** \(b\)'s at this same \(h\)
which all agree modulo \(M\). To verify the weight, write
\(S_c=\sum_{b\equiv c\bmod M}R(h,b)\).
The unrestricted tuples have weight
\(\sum_c S_c^q\ge W_h^q/M^{q-1}\).
Repeated colors cost at most
\(\binom q2\max_b R(h,b)\sum_c S_c^{q-1}\).
Hölder bounds this relative to the unrestricted weight by
\(\binom q2 M\max_b R(h,b)/W_h=o(1)\).
Every term uses actual same-\(h\) witnesses and genuinely
rich intercepts. This is a projection of **intercept differences**,
not of the original common quotient \(j\).

## 2. A strict upper for receiver pieces without genuine rainbow cycles

Here a rainbow cycle means a simple alternating cycle with
all its edge intercepts **different as integers**. Use
[Oliver Janzer's rainbow even-cycle bound](https://arxiv.org/abs/2006.01062),
that a properly edge-colored \(N\)-vertex graph without a
rainbow \(2k\)-cycle has \(O_k(N^{1+1/k})\) edges.
Only \(k=7\) is used. We apply it to the actual fixed-\(h\)
root graph above, not to a graph of approximate center phases.

To guarantee all physical roots of the resulting configuration
are distinct, partition each shore's starting roots for a fixed
\(h\) into at most three colors with no two in a color differing
by the true cofactor time step \(\pm Dj\), or \(\pm Cj\),
respectively. This is possible because the conflict graph has
maximum degree two. Split the edge set into all nine pairs of
classes (less if some are empty); no loss beyond a fixed
factor in the subsequent counts. On each color pair and
modular residue cell, apply the properly edge-colored
\(C_{14}\) bound above (Janzer's Theorem 1.4). On such a cell with \(N\) actual
starting vertices, a rainbow-cycle-free subset has at most
\(O(N^{1+1/7})\) edges. With (2), then summing its linear
vertex count over cells and \(h\), this proves the upper
\[
   \#\{\hbox{such remaining edges}\}
   \ll T^{\theta/7+o(1)}
                 \big(M_Y T^{A_X}+M_X T^{A_Y}\big).          \tag{3}
\]
Here “remaining” means every fixed \(h\), modular cell, and
shore color pair is rainbow-\(C_{14}\)-free; it also covers
each rainbow-free subgraph chosen arbitrarily from the
genuine comparisons.

This beats \(\mathcal E T^{-2t-o(1)}\) by a fixed power
whenever \(\max(M_X,M_Y)\le T^\omega\) for a sufficiently
small fixed \(\omega>0\). Indeed the worst margin in
\(\min_i(\lambda_i^*-\theta/7)\) tends to
\(\delta/24+\epsilon_0/8>0\), attained at \(v_C=v_D=1/8\).
For the uniform comparison use \(t\le v-2\rho\);
for example
\[
 \lambda_X^*-\theta/7\ge
 b_*+4\rho-\tfrac43v_C-\tfrac{5-\delta}{3}v_D
       -\tfrac{1/3-\epsilon_0}{7}(1-\min(v_C,v_D)).
\]
This decreases separately in \(v_C,v_D\), including on both
sides of their equality. The symmetric formula is identical
with the labels exchanged. The subtraction of \(\omega\)
and the near-critical parameter errors can be made strictly
smaller than the limiting margin.

Greedily remove all fourteen edges of each witnessed cycle
until a rainbow-free remainder is reached, on each cell
and each shore color pair. Bound (3) therefore says that
all but a power-small part of the required original mass
can be **packed into edge-disjoint genuine rainbow cycles**.
This is a positive upper on the part with no such witness,
not an upper on the cycle-bearing mass itself. Theorem 1.5
of the same paper yields the identical exponent when
forbidding a rainbow \(\Theta_{7,s}\) for **any fixed** \(s\ge2\):
\(s\) paths of seven edges with the same endpoints and
pairwise disjoint interiors. Thus the packing can instead
use that genuine shape. Its \(7s\) distinct real intercepts
give \(s\) disjoint seven-term alternating representations
of the same physical endpoint difference. Each of the
\(12s+4\) physical roots of this configuration (two time
levels) is distinct within the configuration. The shared
endpoint difference need not itself be a retained edge.

Each cycle uses seven true starting roots on each shore,
and their true translates by the common same \(h\).
All twenty-eight physical roots are distinct within this
configuration. Inside one shore this follows from the
three-color time-conflict restriction and \(h\ne0\); roots
on opposite shores cannot equal because each is a multiple
of its own native label and a unit at the other. Its
fourteen distinct \(b_i\) are all genuine rich intercepts
of the original receiver, with
\[
                    b_1+b_3+\cdots+b_{13}
                   =b_2+b_4+\cdots+b_{14}.
\]
This is exact telescoping of physical grid points on the
alternating cycle; it is not a congruence lifted to a
real equality. Each shore's starting cofactors share the
actual prescribed residue modulo its own \(M_i\).
After the same fixed finite coloring one can perform the anchor
pruning in the split classes; the budgets only change by a constant.
At a fixed \(h\), one can additionally use the elementary
two-step codegree dichotomy: for minimum degrees at least
\(L\) on both shores, either each shore has at least
\(L(L-1)/2\) true \(h\)-row roots or there is a pair of
vertices with at least three common neighbors. In the
second case choose two neighbors whose distance is not
the distance between the first pair (three distinct real
points cannot be mutually equidistant). This gives a
genuine \(K_{2,2}\) with four distinct rich intercepts
in an exact additive parallelogram. After the same time
coloring its eight physical roots are distinct.

## 3. A genuine higher-order upper by transposing distinct anchors

The following result can pay an explicit high-order
same-intercept sector if its shapes replicate across
different anchors with thin actual shift fibers.
Fix an integer \(k\ge3\), and an ordered tuple
\(J=(0,j_2,\ldots,j_k)\) of distinct integer shifts.
For the actual first shore let \(A_X(DJ)\) consist of
anchors \(x\) for which \(x+D j_i\in X\) for every \(i\),
and define \(A_Y(CJ)\) analogously. Their product
\(R_J=|A_X(DJ)||A_Y(CJ)|\) parametrizes genuine \(k\)-point
patterns on one physical intercept line, with no stipulation
that some other line repeats the pattern.

For a positive upper make the usual shared-bin enlargement
to \(S(U_*)\) and \(S(V_*)\). Crucially define a *thin*
first-shore different-anchor pair \((x,y)\) using the
**whole enlarged stock**, not by a test made on a restricted
stock before enlarging. It has \(s=x-y\ne0\),
\(a=x\bmod D\), and
\[
   R_{D,s,a}=\#\{u\in S(U_*):u-s\in S(U_*),\ u\equiv a\bmod D\}
                      \le T^\mu .
\]
Use the symmetric definition on the other shore.
Let \(W_X(D,J),W_Y(C,J)\) count ordered thin distinct-anchor
copies in the shared enlarged stocks. A shape qualifies for
the result if there are at least \(T^{-2\eta}R_J^2\)
joint ordered copies of the **actual** shape anchors with
both shifts thin and with different intercepts. The last
inequality is \(C(x_1-x_2)\ne D(z_1-z_2)\); we may drop it
only in the upper \(T^{-2\eta}R_J^2\le W_X W_Y\).
It is enough for this proof to use the weaker joint
criterion without the different-intercept inequality if
one wants only distinct anchors on each separate shore.

For fixed \(D,s,a\), the number of ordered tuples of
anchors and genuine distinct common translates is exactly
the falling factorial \((R_{D,s,a})_k\).
Indeed choose the first ordered anchor pair by choosing
its first point \(u\), then each other first point of
that same shift fiber determines one common translation
\(D j_i\) of the pair. Thus
\[
 \sum_{D,J} W_X(D,J)
     \le T^{(k-2)\mu}\sum_{D,s\ne0,a}R_{D,s,a}^2
     \ll T^{(k-2)\mu+o(1)}
                         \mathcal E(U_*/T)^\beta .            \tag{4}
\]
For the last inequality transpose the genuine **square**
again: the first points of two pairs in one residue give a
same-shore gap \(h_0\) divisible by \(D\), as do the second
points, so the nonzero \(h_0\) terms cost
\(\sum_{D,h_0\ne0:D\mid h_0}r_{S(U_*)}(h_0)^2\).
The true \(h_0\ne0\) allows divisor-many labels, hence
\(T^{o(1)}E_{U_*}\). The \(h_0=0\) debit over all \(D\)'s is
at most \(T^{v_D/3+o(1)}U_*^{2/3}\) by the actual smooth
label menu and actual root counts. It is below
\(\mathcal E(U_*/T)^\beta\) by a fixed power:
the relative saving \(b_*(1-v_C)-v_D/3\) tends to
\(1/32\) in the worst bin. The symmetric estimate holds
on the other shore. Distinct anchors removed the otherwise
dangerous \(s=0\) in the high-order ledger.

Frobenius on the genuine label adjacency, then Cauchy
over \(J\) using (4), now gives for qualifying shapes
\[
 \sum_{(C,D),J} R_J
   \ll \mathcal E
              T^{t/2-\beta v/2+\eta+(k-2)\mu+o(1)} .         \tag{5}
\]
In particular a positive sector of original comparisons
is paid if *each of them* has at least \(T^{(k-2)\lambda}\)
distinct qualifying extensions \(J\) of that exact
comparison (first two ordered offsets fixed by it), where
\[
               (k-2)(\lambda-\mu)>
                          (3t-\beta v)/2+\eta .
\]
Each counted shape with its first two ordered points
recovers its original word, so no independence or
fractional projection was used in division by the extension
count. The rich \(b\) core already yields many extensions
along its one literal line. What it does **not** yield by
itself is the required replication across different real
lines while keeping both full-stock shift fibers thin.
This is a concrete condition that an attempted next
high-order argument must supply, not an unproved step
of the upper (5).

## 4. Determinant menus without paying the label count again

There is an independent genuine two-axis factor:
\[
                  xz'-x'z=-jb\ne0.
\]
Both products are actual smooth integers at height
\(H=T^{2-v+o(1)}\). Recovering their four factors costs
only \(T^{o(1)}\). More importantly the resulting true
nonzero shore differences recover \(C/D=(z-z')/(x-x')\)
in lowest terms. Thus the two actual coprime labels are
uniquely identified; there is no extra \(T^t\) label sum
in this upper over the near-critical bin.

A preset menu of \(T^\kappa\) determinant values therefore
costs at most \(T^{\kappa+(2-v)(1/3-\epsilon_0)+o(1)}\)
in aggregate by the true nonzero smooth-gap bound at
height \(H\). This pays \(\kappa<b_*+(2-v)\epsilon_0\)
with fixed slack. Or, for a specified nonzero divisor
\(p\mid jb\) and a window of \(J_0\) consecutive indices
for \((jb)/p\), fix \(xz'\); the other smooth product
lies in a genuine AP of step \(p\) over \(O(1+J_0)\)
indices. Thus the cost is
\(T^{o(1)} H^{1/3}(1+J_0)^{1/3}\), again without a label sum.
One may let \(p\) be the full part of \(jb\) supported
on a **fixed common** prime palette of \(O(\log T/\log\log T)\)
primes for the whole bin, since the menu of such \(p\le
T^{O(1)}\) is subpower. This pays \(\log_T J_0<3b_*\)
with strict slack even when \(j,b\) and their product are
all long. If the palette is label-dependent this free
summation before factor recovery is not justified.

The lower requirements now include genuinely high-order
patterns with both axes still present. Bounds (3) and (5)
control real rainbow-free and thin-replicated subsectors,
respectively, but do not bound the remaining general
cycle-bearing comparison mass. In particular a general
matrix Cauchy on the two-axis entries would reintroduce
the product of one-axis row moments. For example with no edge
cuts the exact transposition of \(\sum_{h,b}R(h,b)^2\) is
\(\sum_{h,k}P_{CX}(h,k)P_{DY}(h,k)\), with \(P_A(h,k)\) the
count of the four true points \(u,u-h,u-k,u-h-k\) in \(A\).
Summing one argument loses the linkage:
\(\sum_k P_A(h,k)=r_A(h)^2\). This ordinary upper does not
settle the remaining problem; (3) uses proper coloring and
(5) retains a different-anchor thinness condition instead.

The [finite replay](../experiments/polylog_friable_intercept_cycles.mjs)
checks true root cycles and their colors, the exact two
shape transpositions, determinant/label recoveries, and
strict exponent ledgers. It is not a finite test of any
asymptotic estimate.
