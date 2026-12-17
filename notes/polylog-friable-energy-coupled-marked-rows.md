# A common long gap with two jointly rich genuine primitive rows

17 December 2026 UTC. **Unconditional consequences of a putative
failure, not a long-gap upper.** In the full squarefree smooth stock,
genuine private factors in two slots of the *same* additive word
supply two shorter rich primitive rows. The new arithmetic receiver
uses their common **integer** gap, not two independently selected
rows or merely a common residue. We give the exact remaining
dilation upper and the exponent it must save. We also strengthen the
older one-mark many-row threshold.

Freeze \(y=(\log X)^{3/2}\). Start with the genuine height
envelope and uniform law of equality words \(x-y'=z-w\) in
[the unweighted reduction](polylog-friable-energy-unweighted-marked-rows.md#1-one-genuine-equality-law-without-coefficient-optimization).
Thus at a polynomial height \(T\), \(S(U)\) is the full squarefree
\(y\)-smooth stock up to \(U\), \(\mathcal E=E^+(S(T))\ge T^\beta\),
and \(E^+(S(U))\le \mathcal E(U/T)^\beta\) for \(U\le T\), with
\(2/3<\beta<3/4\) as close to \(3/4\) as needed. Write
\(b=\beta-2/3\), \(L=\log T\), and
\(r_A(h)=\#\{(u,v)\in A^2:u-v=h\}\).
All \(T^{o(1)}\)'s are at fixed parameter choices and frozen cutoff.

## 1. Two literal private marks in a single uniform equality law

Put \(\rho=1/50\) and \(r=\lfloor \rho L/\log L\rfloor\).
On every root use the same deterministic list of
\(k_0=\lfloor .051L/\log L\rfloor\) distinct prime divisors
in \((L^{21/16},y]\) from the cited argument, or the empty list
on the exceptional roots. On probability \(1-o(1)\) all four
lists are long and only \(o(k_0)\) selected primes of a slot
occur on any other root: use the same slot marginal estimate
and the true pair-gcd tail there. Select \(r\) primes from the
list of \(x\), and \(r\) from the list of \(y'\), independently
within this word. Let their products be \(D,C\).
Writing \(H=\binom{k_0}{r}\), there are
\(H^2\exp(-o(r))\) choices for which each mark is private to
its own root. In particular \((D,C)=1\) for those choices.

For a pair \((D,C)\) let \(p_{D,C}\) be the chance that both
lists contain the indicated marks, and \(c_{D,C}\) the chance
of this event with both marks private. The sum of the former
is at most \(H^2\); the sum of the latter is at least
\(H^2\exp(-o(r))\). Keep pairs with
\(c_{D,C}\ge p_{D,C}\exp(-o(r))\) and joint mass \(T^{-o(1)}\),
exactly as in the one-mark argument. Discard improbably tiny
\(p_{D,C}\) using the polynomial menu bound, then take a joint
ordinary dyadic bin for \(D,C,p_{D,C}\) with retained mass
\(T^{-o(1)}\). Write
\[
 D=T^{v_D+o(1)},\quad C=T^{v_C+o(1)},\quad v=v_D+v_C,\quad
 p_{D,C}=T^{-t+o(1)},\qquad |\mathcal I|=T^{t+o(1)}.
\]
The reciprocal menu is at most \(T^{-2\rho+o(1)}\):
on each label apply the elementary factorial bound to
\((\sum_{p\le y}1/p)^r/r!\) and multiply. Consequently
\(t\le v-2\rho+o(1)\) and \(v_D,v_C\le3\rho/2+o(1)\).

For one retained pair write \(A\) for the selected-\(D\)
roots that are units at \(C\), \(A'\) for the selected-\(C\)
roots that are units at \(D\), and \(B\) for all roots that
are units at \(DC\). Cauchy on the literal equality of
\(A-A'\) and \(B-B\), using \(E^+(B)\le\mathcal E\), gives
\[
 c_{D,C}^2 \le \frac{|A||A'|}{\mathcal E}+Z_{D,C},\qquad
 Z_{D,C}=\frac1{\mathcal E}
       \sum_{\substack{h\ne0\\DC\mid h}}r_A(h)r_{A'}(h).
                                                               \tag{1}
\]
Indeed the square norm of \(r_{A,A'}\) is
\(\sum_h r_A(h)r_{A'}(h)\); no fictitious comparison
of the weights after regrouping is used. The diagonal has
size at most \(T^{-b-v/3+o(1)}\) by genuine cofactor
counting. Since \(2t-v/3\le (5/3)v-4\rho+o(1)\le \rho+o(1)<b\),
\[
                  Z_{D,C}\ge T^{-2t-o(1)},\qquad
                  \sum_{\mathcal I}Z_{D,C}\ge T^{-t-o(1)}.       \tag{2}
\]

## 2. A true common quotient and the limit of ordinary Schur

Before further gcd division the exact two normalized gaps are
\(Cj\) on \(A/D\) and \(Dj\) on \(A'/C\),
where \(j=h/(DC)\ne0\) is the **same integer**. For the upper
bound alone, enlarge each \(A/D\) to \(S(T/D_{\min})\)
where \(D_{\min}\) is the lower endpoint of that bin, and
likewise for \(A'/C\). For a fixed \(j\) the two arrays are then
functions just of \(C\) and \(D\), respectively, joined by the
actual label adjacency matrix \(I_{C,D}={\bf1}_{(D,C)\in\mathcal I}\).
Its norm is at most \(T^{t/2+o(1)}\) by its Frobenius norm.
Summing the squared norms of the arrays over \(j\ne0\)
costs at most \(T^{o(1)}E^+(S(T/D_{\min}))\) and
\(T^{o(1)}E^+(S(T/C_{\min}))\): a fixed **nonzero**
normalized gap admits divisor-many choices of the corresponding
label. Apply Cauchy over \(j\) and the actual height envelope.
The result is
\[
           \sum_{\mathcal I}Z_{D,C}
                   \le T^{\,t/2-\beta v/2+o(1)},\qquad
           t\ge \beta v/3-o(1).                               \tag{3}
\]
In particular \(v\ge2\rho/(1-\beta/3)-o(1)\), and
\(t\ge 2\beta\rho/(3-\beta)-o(1)\), tending to \(1/75\)
as \(\beta\to3/4\).

The independent missing upper is a strict improvement on (3)
for the actually retained coupled arrays. At \(\rho=1/50\)
and the limiting \(\beta=3/4\), a uniform improvement by
\(T^{-3/400-\epsilon}\) over its right-hand side would suffice:
\((3t-\beta v)/2\le (3/2)(1-\beta)\rho+o(1)\).
Slightly adjusting \(\beta\) preserves the stated fixed slack.
The label matrix alone need not improve on its Frobenius norm:
a Cartesian patch between disjoint label palettes attains it.
The unresolved estimate concerns the **real common-\(j\)**
dilation amplitudes, not just label graph or row degree.

## 3. Many synchronized rich primitive rows

Fix a sufficiently small error margin \(\varepsilon>0\),
then take \(\beta\) sufficiently close to \(3/4\).
For each \(h\ne0\) in (1), let \(R_{A,g}(h)\) count the
representations in \(A\) with actual gcd \(Dg\), and likewise
\(R_{A',g'}(h)\) with actual gcd \(Cg'\). Dividing exactly by
these gcds leaves coprime squarefree \(y\)-smooth pairs.
Because the original roots are units at the *opposite*
mark, the new gap on the \(A\) side still is divisible by
\(C\), and the one on the \(A'\) side by \(D\).

**First discard genuinely small physical \(h\) and large gcds.**
Set \(J=T^{1/4-\varepsilon}\). For nonzero \(|h|\le J\) the
cofactor progression cap bounds the *first* \(A\)-pair count
by \(|A|\,T^{o(1)}(J/(DC))^{1/3}\); any such row has size
at most \(|A|\). Use the corresponding bound for \(A'\)
and Cauchy. The discarded normalized \(Z\)-mass is
\(\ll T^{-b-2v/3+o(1)}J^{1/3}\), which is
\(o(T^{-2t})\) with a fixed power margin since
\(2t-2v/3\le(4/3)v-4\rho+o(1)\le o(1)\).

Take \(\xi=9\rho/2=.09\). In the \(A\) ledger, the squared
gap count from \(g>T^\xi\) is at most
\[
  \mathcal E\,T^{o(1)}D^{-\beta}
       T^{-\xi(\beta-1/3)}
\]
by divisor-many true gcd choices at each nonzero \(h\),
the shorter-height envelope, and Rankin at \(1/3\).
Cauchy with the ordinary \(A'\)-norm bounds the removed
\(Z\)-mass by
\(T^{-\beta v/2-\xi(\beta-1/3)/2+o(1)}\).
It pays uniformly: at the limiting \(\beta=3/4\),
\(2t-\beta v/2\le(7/8)\rho\), strictly below
\(\xi(\beta-1/3)/2=(15/16)\rho\).
Use the same argument for \(g'>T^\xi\).

**Keep the opposite mark in the first-pair budget.**
For retained \(g\), the normalized height is \(V=T/(Dg)\).
Both primitives lie in \(S(V)\), units at \(C\), with
difference divisible by \(C\). The
[mixed-cell square bound](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
at residue resolution \(C\) gives
\[
 \sum_{\substack{h\ne0\\DC\mid h}}\sum_{g\le T^\xi}
    g^{1/3} R_{A,g}(h)
 \ \le\ T^{o(1)}(T/D)^{2/3} C^{-(1+\delta)/3}.                 \tag{4}
\]
Indeed on each cofactor height dyad \(\ge T^{1/2}\) the
resolution has fixed positive margins, so the same fixed
\(\delta>0\) works. For smaller heights, the trivial squared
stock count is dominated by the displayed upper for the
full height \(V\ge T^{.88-o(1)}\), taking \(\delta\) small.
For mixing different height bins, use the triangle on
their residue-occupancy vectors before squaring. The
resulting \(g\)-sum is bounded by
\(\sum_{g\ {\rm smooth}}g^{-1/3}=T^{o(1)}\).
The bound with \(D,C\) exchanged holds for \(A'\).
Taking \(\delta=0\) by the ordinary AP bound is sufficient
for all explicit numbers below.

At a fixed \(h\), denote the inner sum of (4) by \(M_A(h)\),
and set \(\Gamma_A(h)=\max_{g\le T^\xi}g^{-1/3}R_{A,g}(h)\),
zero if empty. Cauchy across the divisor-many true gcds
gives \(r_{A,\mathrm{kept}}(h)^2\le T^{o(1)}
\Gamma_A(h) M_A(h)\). Define the corresponding quantities
on the other side.

On the sector \(\Gamma_A(h)\le T^\lambda\), take Cauchy
with the *ordinary* \(A'\)-norm. By (4) this sector's
normalized paired mass is
\[
 \ll T^{(\lambda-b)/2+o(1)}
                    D^{-1/3} C^{-\beta/2-(1+\delta)/6}.
\]
At \(\delta=0\), any fixed slack below
\(b-4t+(2/3)v_D+(\beta+1/3)v_C\) pays against (2).
Using \(t\le v-2\rho\) and \(v_D,v_C\le3\rho/2\),
the threshold at \(\beta=3/4\) is at least
\(1/12-(11/8)\rho=67/1200\).
Discard also the low sector on the other shore.
On the sector
\(\sqrt{\Gamma_A(h)\Gamma_{A'}(h)}\le T^\lambda\),
use **both** first budgets with the pointwise Cauchy bound.
This costs at most
\(T^{\lambda-b+o(1)}(DC)^{-(3+\delta)/6}\).
Taking fixed slack below \(b-2t+v/2\) suffices, and the
threshold at \(\beta=3/4\) is
\(1/12-\rho/2=11/150\).
All discards have strict power margins; they are comparisons
on actual nonnegative subpieces, not subtractions of
incomparable weighted norms.

Consequently each label pair in the retained bin gives an
\(h>T^{1/4-\varepsilon}\) in absolute value, with \(DC\mid h\),
for which the actual selected gcds \(g,g'\le T^\xi\) satisfy
\[
 \begin{split}
  g^{-1/3}R_{A,g}(h),\quad (g')^{-1/3}R_{A',g'}(h)
      &\ge T^{67/1200-\varepsilon},\\
  \left(g^{-1/3}R_{A,g}(h)(g')^{-1/3}R_{A',g'}(h)\right)^{1/2}
      &\ge T^{11/150-\varepsilon}.
 \end{split}                                                  \tag{5}
\]
Positive \(h\) may be used by interchanging the endpoints of
both pairs. Each shorter primitive difference is
\(>T^{.13-\varepsilon}\) and contains the opposite native mark.
The geometric-mean condition guarantees at least one shore at
its stronger exponent, not both. Because \(DC\mid h\), each
positive \(h\) can be used by only
\(T^{o(1)}\) label pairs, so (3) gives at least
\(T^{1/75-\varepsilon}\) distinct original gaps with (5),
enlarging \(\varepsilon\) by harmless slack if necessary.

**Independently prescribe almost every polynomial-size prime.**
For \(0<\omega<19/300\), let \(P\asymp T^\omega\) vary
over its entire ordinary prime bank. For any label pair,
\(r_A(DC\,j)r_{A'}(DC\,j)\) is positive definite on the
integer \(j\): both factors are restricted genuine
autocorrelations, and their product is positive definite.
The finite projection argument from the [one-mark proof](polylog-friable-energy-prescribed-modulus.md#3-a-common-optimizer-for-almost-every-prime-of-a-larger-bank)
therefore retains at least
\(T^{-2t-o(1)}/P\) of nonzero normalized mass on \(P\mid j\),
since its zero-gap cost is
\(P T^{-b-v/3+o(1)}=o(T^{-2t})\);
indeed \(b+v/3-2t\ge b-\rho-o(1)\to19/300\).
For each of the discarded nonzero sectors, average the
\(P\)-rescaled losses: each polynomial-height \(h\ne0\)
is divisible by only \(O_\omega(1)\) bank primes, and
\(P/\#\mathrm{bank}\le T^{o(1)}\). Thus the bank mean
of the rescaled bad mass is at most its unprojected bad
mass times \(T^{o(1)}\). Its fixed margins, Markov, and
double counting over label pairs leave
\(T^{1/75-\varepsilon}\) distinct tied gaps for all but a
power-small fraction of the independently chosen primes.
As \(P>y\), it survives both genuine gcd divisions.
This does not assert equidistribution of their endpoint residues.

## 4. The one-mark many-row threshold also improves

In [the previous extraction](polylog-friable-energy-unweighted-marked-rows.md#3-what-this-forces-in-ordinary-primitive-positive-differences),
keep \(D\mid h\) in the \(\sum_g g^{1/3}\) first-pair budget,
just as in (4), using both already high primitive-root
heights. The former \(T^{2/3+o(1)}\) bound becomes
\(T^{2/3+o(1)}D^{-(1+\delta)/3}\), even though the remaining
proof still has a free true gcd. On a good \(D\) the
heavy-row exponent becomes \(b+\beta v-4t+(1+\delta)v/3\).
At the original \(\rho=1/20\) its limiting worst value is
\(31/480+\delta/40\), since \(t\le v-\rho\) and \(v\le3\rho/2\).
Thus the previous *one*-row threshold \(31/480\) is now
available simultaneously on \(T^{1/60-\varepsilon}\)
distinct rich primitive rows, with a further fixed
AP power if desired. The same normalized bank averaging
preserves the gain with almost every external prime in
the earlier range. This lower result does not exclude any
true long row and does not mark S01 as proved.

There is also an absolute payment for repeated macroscopic prefix
labels on **any two** of the four slots in the same marked
comparison. For each root of height at least \(T^{.46}\),
independently of \(D\), assign one true smooth divisor
\(a\in[T^{.46},yT^{.46}]\); let \(U_a\) be this actual root slice.
For a fixed nonzero \(h\) there are divisor-many \(D\mid h\),
so sum the marked comparisons with the repeated label over
the whole bin, then drop unit and residue filters by positivity.
For either repeated-pair sign pattern, Fourier Hölder on the
literal four-slot word gives the upper
\[
 T^{o(1)}\sum_a E^+(U_a)^{1/2}\mathcal E^{1/2}
     \ \le\ \mathcal E\, T^{-.46(\beta/2-1/3)+o(1)}.             \tag{6}
\]
Here actual division by \(a\) and the same height envelope bound
\(E^+(U_a)\), and the menu count is \(T^{.46/3+o(1)}\).
This applies on the already kept high-root stock; dropping any
further restrictions only increases the discarded positive count.
At \(\beta\to3/4\) the saving \( .46/24\) is strictly larger
than \(3/160\), the worst loss in that one-mark aggregate lower.
Thus the genuine marked mass survives deletion of all six
two-slot repeated-prefix comparisons. Independent rough-prime
averaging again applies to this positive nonzero-\(h\) discard.
This shows that even the **single-lane** repeated-prefix part
can be paid globally; the different-prefix covariance is still
unbounded at the needed exponent.

[Finite replay](../experiments/polylog_friable_coupled_rows.mjs)
checks the actual change to the common \(j\), the gcd-weighted
bounds, and the independent-prime projection; it is not a
verification of the asymptotic input.
