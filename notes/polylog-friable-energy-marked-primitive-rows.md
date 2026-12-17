# Marked gaps of high ordinary primitive multiplicity

**A necessary condition for failure, not a proof of S01.** A fourth
moment with variational weights is not itself an unweighted row count.
Here we obtain ordinary row lower bounds by an *upper* comparison for
the weighted quantity, keeping the same actual mark through gcd
division. One can restrict the rows to primitive pairs of large
height. The bounds needed to rule them out remain open.

## Statement

Use the frozen smoothness cutoff \(y=(\log X)^{3/2}\) throughout. Let
\(S(U)\) be the positive squarefree \(y\)-smooth integers at most \(U\).
For \(k>0\) put
\[
 R_U^{>V}(k)=\#\{u,v\in S(U):u-v=k,\ (u,v)=1,\ u>V\};
 \qquad R_U(k)=R_U^{>0}(k).
\]
The rows in this note are **positive differences**, not midpoint sums.

Choose fixed \(16/9<q<2\), its conjugate \(q'\), and
\[
 \gamma=3-4/q,\quad 0<\kappa<3/4-4/(3q),\quad
 a_*=\kappa/\gamma,\quad \theta=\kappa q'/4,\quad 0<\rho<2a_*.
\]
If S01 fails for every fixed power saving, there are arbitrarily
large \(X\) and \(X^c\le T\le X\) with \(c>0\) fixed such that the
following hold. Write \(L=\log T\),
\(r=\lfloor\rho L/\log L\rfloor\), \(d=\rho(\gamma/2-\kappa)\).
Only gaps \(k\) divisible by at least \(r\) distinct primes at most
\(y\) are considered below.

1. For any fixed \(0<\eta<1\) with \(\kappa\eta>d\), there are a
   positive integer \(g\) and such a \(k\) with
   \[
     R_{T/g}^{>T^{1-\eta}}(k)
          \ \ge\ g^\theta T^{a_*-d-o(1)}.                         \tag{A}
   \]
   In particular \(g<T^\eta\). If no height filter is desired,
   (A) holds for \(R_{T/g}\) without a choice of \(\eta\).
2. For some \(t\) with
   \(\theta\rho-o(1)\le t\le\rho/2+o(1)\), at least
   \(T^{t-o(1)}\) **distinct** such \(k\) have, for some \(g\)
   depending on \(k\),
   \[
     R_{T/g}(k)\ \ge\ g^\theta
               T^{a_*+\kappa\rho-(1+\gamma)t-o(1)}.               \tag{B}
   \]
   The \(g,k\) in (A) need not occur among those in (B).

For example, take \(\rho=1/20\). For any sufficiently small fixed
\(\epsilon>0\), taking \(q\) close to two and \(\kappa\) just below
its endpoint gives in (A) a row with at least
\(g^{1/24-\epsilon}T^{1/16-\epsilon}\) pairs, all with
\(u>T^{3/4-\epsilon}\). In (B) at least \(T^{1/480-\epsilon}\)
distinct gaps have at least \(g^{1/24-\epsilon}T^{3/80-\epsilon}\)
pairs each. All these gaps have the indicated \(r\) distinct small
prime factors, and the counted roots are units at all of them.
These are simultaneous necessary conditions. The constants describe
limits of *fixed* choices of parameters, not the forbidden \(q=2\)
endpoint or a uniform estimate as \(q\) varies.

## 1. A height-maximal norm pays for genuine divisible roots

Let \(K(U)=\max_{\|a\|_q=1}\int|\sum_{n\in S(U)}a_n e(n\alpha)|^4
\,d\alpha\). Under failure the square-part decomposition in
[the variational marks note, §3](polylog-friable-energy-variational-marks.md)
gives \(K(X)\ge X^{3/4-4/(3q)-o(1)}\). Choose an integer \(T\le X\)
maximizing \(K(T)/T^\kappa\). Then \(T\ge X^c\) since
\(K(T)\le |S(T)|^{3-4/q}\le T^\gamma\) by Young's convolution
inequality. For every real \(1\le U\le T\),
\[
 K(U)/K(T)\le (U/T)^\kappa.                                      \tag{1}
\]
Here \(K(U)=K(\lfloor U\rfloor)\). In particular \(K(T)\ge T^\kappa\)
by comparing at height one.

Use one nonnegative maximizing \(a\) on \(S(T)\), write \(K=K(T)\),
\(\mu(n)=a_n^q\), \(b=K^{-1/\gamma}\le T^{-a_*}\), and
\(\delta=2/q-1\). The equality law with word weights
\(a_xa_ya_za_w/K\) on \(x-y=z-w\) has all four marginals \(\mu\).
The preceding note proves \(\max\mu\le b\) and
\(M_U:=\sum_{n\in U}a_n^2\le b^\delta\mu(U)\) for every substock
\(U\). In particular \(b^{2\delta}/K=b\).

For any substock \(A\) consisting of multiples of \(m\le T\), put
\(p=\mu(A)\). Dividing its roots by \(m\) preserves fourth moment,
and yields a substock of \(S(T/m)\). Consequently
\[
 \mathcal E(a1_A)/K\le m^{-\kappa}p^{4/q},\qquad
 p\le m^{-\theta}.                                                 \tag{2}
\]
For the second inequality use the unrestricted first-coordinate
marginal \(p\), not a marked subevent: Hölder bounds the associated
mixed fourth moment divided by \(K\) by
\((\mathcal E(a1_A)/K)^{1/4}\). This proves (2) including \(p=0\).

## 2. Lower bounds on the same genuinely marked weighted mass

Apply [§§4–5 of the preceding note](polylog-friable-energy-variational-marks.md)
at \(T\). Its selection and binomial estimates use
\(y\ll L^{3/2}\), which holds with a fixed constant since \(T\ge X^c\).
Choose \(\rho<\sigma<2a_*\) there. Use \(H=\binom{\lfloor\sigma
L/\log L\rfloor}{r}=T^{o(1)}\). Let \(D\) range over the selected
squarefree labels, \(p_D\) be the mass of roots selecting all its
primes, \(B_D=\{n:(n,D)=1\}\cap S(T)\), and
\[
 r_D(h)=\sum_{x-y=h,\ x,y\in B_D}a_xa_y,\qquad
 W_D=K^{-1}\sum_{h\ne0,\ D\mid h}r_D(h)^2 .
\]
On a good collection \(\mathcal G\) the preceding note has
\(\sum_{\mathcal G}p_D\ge H e^{-o(r)}\),
\(C_D\ge e^{-o(r)}p_D\), \(bp_D=o(C_D^2)\) uniformly, and at most
\(H T^{\rho/2+o(1)}\) labels in total. Its two Cauchy comparisons,
now with the first bound in (2) for the selected-root self energy,
give
\[
 W_D\ge e^{-o(r)} D^\kappa p_D^{1+\gamma}
       \quad(D\in\mathcal G).                                     \tag{3}
\]
Indeed \(Z_D\ge C_D^2-bp_D\), \(Z_D^2\le W_D J_D\) and
\(J_D\le D^{-\kappa}p_D^{4/q}\), so the exponent is
\(4-4/q=1+\gamma\). Since \(D\ge r!\ge T^{\rho-o(1)}\), power-mean
on \(\mathcal G\) gives
\[
             \sum_{D\in\mathcal G} W_D\ge T^{-d-o(1)}.             \tag{4}
\]
The same facts supply a dyadic \(p_D=T^{-t+o(1)}\) class of mass
\(T^{-o(1)}\) or larger, containing \(T^{t-o(1)}\) distinct labels.
For precision on the upper endpoint of \(t\), if
\(M=\sum_{\mathcal G}p_D\) and \(N_{\rm labels}\) counts all
candidate labels, discard \(p_D<M/(2 N_{\rm labels})\) first.
This loses at most \(M/2\), and the threshold is
\(T^{-\rho/2-o(1)}\) or larger. For the lower endpoint use (2) and
\(D\ge r!\). There are \(O(L)\) remaining dyadic bins.

## 3. Independent ordinary-row upper comparison

Write \(Q=\max_{1\le j\le T}\tau(j)=T^{o(1)}\) and
\(p_g=\mu\{n:g\mid n\}\). For any collection \(\mathcal D\) of
our labels, an unnormalized pair with difference \(h\ne0\),
\(\gcd(x,y)=g\) and \(D\mid h,\ x,y\in B_D\) yields the **actual**
primitive pair \((x/g,y/g)\); its positive gap is \(k=|h|/g\).
As \((g,D)=1\), \(D\mid k\). Reversal takes care of negative \(h\).
Always \(g\mid h\), and for a fixed \(h\) at most \(Q\) distinct
labels can occur.

Allow a cutoff \(V\ge0\); keep only pairs with
\(\max(x,y)>gV\) in \(r_D^{>V}(h)\). Define \(B\) to be the
maximum of \(g^{-\theta}R_{T/g}^{>V}(|h|/g)\) over all genuine
retained \(D,h,g\) (zero if empty). Cauchy over the at most \(Q\)
values of \(g\), then over the ordinary pairs at each \(g\), gives
\[
 K^{-1}\sum_{D\in\mathcal D}\sum_{h\ne0,\ D\mid h}
      r_D^{>V}(h)^2
 \ \le\ Q^2 B K^{-1}\sum_{x,y} a_x^2a_y^2 (x,y)^\theta
 \ \le\ Q^3 B b.                                                  \tag{5}
\]
For the first inequality the number in a fixed \(D,h,g\) cell is
at most \(R_{T/g}^{>V}(|h|/g)\), with no independent recoupling of
labels and normalized roots. For the second, fix \(x\). Using (2),
\[
 \sum_y a_y^2(x,y)^\theta
 \le \sum_{g\mid x}g^\theta M_{\{g\mid y\}}
 \le b^\delta\sum_{g\mid x}g^\theta p_g
 \le b^\delta Q .
\]
The other squared-weight sum is at most \(b^\delta\).

The complementary contribution with both primitive roots \(\le V\)
is at most \(Q^3(V/T)^\kappa\) after normalization, for \(1\le V\le T\).
In fact use Cauchy over \(g\mid h\), drop unit constraints inside
each nonnegative sum and pay at most \(Q\) labels for each \(h\).
The remaining self-energies at each \(g\), divided by \(K\), are
at most \((V/T)^\kappa p_g^{4/q}\) after dividing the roots by \(g\)
and applying (1). Finally \(\sum_g p_g^{4/q}\le\sum_g p_g\le Q\).
Splitting each \(r_D\) into its two parts costs at most two on the
sum of squares. With \(V=T^{1-\eta}\), the complementary budget
is negligible compared to (4) if \(\kappa\eta>d\).
Combining (4) with (5) proves (A).

For (B) use (3) and (5) with a **single** \(D\) in the dyadic bin
and \(V=0\). Each resulting \(k\) can serve at most \(\tau(k)\le Q\)
distinct \(D\). This proves the claimed count without assuming
that one gcd or one mark works for every row.

The [exact finite replay](../experiments/polylog_friable_marked_primitive_rows.mjs)
checks the marked primitive injection and two Cauchy comparisons,
including nontrivial gcd collisions and actual cutoff removal.
It does not test either an asymptotic upper bound or the S01
conclusion. No claim of a closed upstream task follows from this note.

## 4. Sharpening: located primes, both roots large, and no short marked gaps

Here are stronger restrictions on the **same** necessary rows. They
do not use an unweighted full-row bound. Write \(L=\log T\) and keep
the notation of §§1–3. Suppose also that \(1<\lambda<3/2\) and some
fixed \(\rho<\sigma<2a_*\) satisfy
\[
 z+\sigma(3/(2\lambda)-1)<a_*,\qquad z=1-1/\lambda.               \tag{6}
\]
Then every one of our \(r\) selected primes can be taken in
\((L^\lambda,y]\). In fact choose the rarity exponent \(\xi>0\)
sufficiently small, in particular \(\xi<\lambda-1\). Put in the
base palette all primes up to \(L^\lambda\) and all nonrare primes
(marginal divisibility probability \(>L^{-\xi}\)). There are at
most \(O(L^{1+\xi}/\log L)\) of the latter by the distinct-factor
bound. The Rankin Euler cost at \(z\) of squarefree products from
this palette is \(\exp(o(L))\): by Chebyshev and partial summation
\(\sum_{p\le L^\lambda}p^{-z}=O(L/\log L)\), while the other primes
cost \(O(L^{1+\xi-\lambda z})=o(L)\). Thus the number of roots with
fewer than \(\lfloor\sigma L/\log L\rfloor\) remaining primes is
\[
 \le T^z e^{o(L)}
       \sum_{j\le \sigma L/\log L}
          \frac{(\sum_{p\le y}p^{-z})^j}{j!}
 \le T^{z+\sigma(3/(2\lambda)-1)+o(1)}.
\]
For the last inequality use \(\sum_{n\le y}n^{-z}\ll L^{3/(2\lambda)}\)
and Stirling; this majorant's terms increase up to the stated
cutoff. By the atom bound these exceptional roots have vanishing
power mass. The private selection argument otherwise remains
unchanged. Omitting the extra lower endpoint for the primes gives
the results below with \(\lambda=1\) without requiring (6).

**A joint scale and probability bin.** In §2 bin both \(D\) and
\(p_D\), with \(D=T^{v+o(1)}\), \(p_D=T^{-t+o(1)}\). Only
\(O(L^2)\) bins are needed, so one bin has total label mass at
least \(T^{-o(1)}\), and at most \(H=T^{o(1)}\). Its size is
\(T^{t+o(1)}\). The product constraint gives a better menu count:
\[
 \sum_{\omega(D)=r,\ P^+(D)\le y,\ D\ {\rm squarefree}}D^{-1}
 \le \frac{(\sum_{n\le y}1/n)^r}{r!}\le T^{-\rho+o(1)}.
\]
It follows that \(t\le v-\rho+o(1)\). Conversely the actual
nonzero-gap law has \(\sum_D W_D\le Q\), since a nonzero score has
at most \(Q\) divisors. Applying (3) on this same bin therefore
gives the stronger \(t\ge a_*v-o(1)\), not just \(\theta v-o(1)\).
Thus, up to \(o(1)\),
\[
   \max(\lambda\rho,\rho/(1-a_*))\le v\le 3\rho/2,\quad
   a_*v\le t\le v-\rho,\quad
   0\le e:=\gamma t-\kappa v\le d':=\rho(\gamma/2-3\kappa/2).
                                                                    \tag{7}
\]
Harmless vanishing errors in the definition of \(e\) need not be
positive. Each good label in this bin has \(W_D\ge T^{-e-t-o(1)}\);
their sum is at least \(T^{-e-o(1)}\).

**Separating the heights of both primitive roots.** For a true gcd
\(g\), write \(S_g=\{n:g\mid n\}\cap S(T)\) and
\(A_g(V)=\{n\in S_g:n/g\le V\}\). The unrestricted marginal
calculation in (2) gives
\(\mu(A_g(V))\le(V/T)^\theta\): divide by \(g\), then use (1)
at \(V\). Let \(M_1,M_2\) denote the weighted square-gap mass,
summed over these labels and normalized by \(K\), of the truncated
pair sums in which respectively **one or both** normalized roots
are \(\le V\). The expressions are *squares of truncated sums*,
not differences of energies. Uniformly for \(1\le V\le T\),
\[
 M_1\ll Q^3 (V/T)^{2\theta},\qquad
 M_2\ll Q^3 (V/T)^{3\theta}.                                     \tag{8}
\]
As in (5) pay two \(Q\)'s for gcd Cauchy and the number of labels
per nonzero \(h\). For the second inequality the remaining
normalized self-energies sum to at most
\((V/T)^\kappa\sum_g\mu(A_g(V))^{4/q}
 \le Q (V/T)^{\kappa+\theta(4/q-1)}\).
For the first, either coordinate can be the small one; the squared
mixed-difference norm is at most the geometric mean of the two
self-energies by Parseval and Cauchy. Thus the remaining sum costs
at most \(4(V/T)^{\kappa/2}\sum_g\mu(A_g(V))^{2/q}p_g^{2/q}
 \le 4Q(V/T)^{\kappa/2+2\theta/q}\).
The exponents are \(3\theta\) and \(2\theta\), respectively.

**Small primitive gaps: a unit-AP upper, not a density heuristic.**
For a single fixed genuine label the normalized squared mass of
the pair sum restricted to \(0<|h|/g\le J\) satisfies
\[
 W_{D,\mathrm{short}}\ \le\
       T^{o(1)} b(1+J/D)^{1/3}.                                   \tag{9}
\]
For each \(g\) put \(u=x/g,v=y/g\). Then \((g,D)=1\), \(u,v\)
are units at \(D\), \(u\equiv v\bmod D\) and the possible \(v\)
for a specified \(u\) lie in a real interval of length \(2J\).
Their number is \(\ll (1+J/D)^{1/3}T^{o(1)}\).
Indeed set \(U=1+\lceil 2J/D\rceil\). Assign each such \(v\ge U\)
a true divisor in \([U,Uy]\) by multiplying prime factors, and
assign smaller \(v\) itself. The large assigned divisors are
coprime to \(D\); repeats would force a nonzero difference divisible
by \(D\) times the assigned divisor, larger than \(2J\). The
small assignments are distinct. Rankin at \(1/3\) bounds this
divisor inventory by \((Uy)^{1/3}T^{o(1)}\), with the Euler cost
subpower by Chebyshev. At fixed \(g,k\), the weighted pair sum is
at most \(M_{S_g}\). Its sum over all allowed \(k\) is at most the
same quantity times the displayed local degree bound, by
\(a_xa_y\le(a_x^2+a_y^2)/2\). Use gcd Cauchy and
\(\sum_g M_{S_g}^2/K\le b\sum_g p_g^2\le bQ\), proving (9).

**Simultaneous conclusion in a concrete interior case.**
Take \(\rho=1/20,\lambda=17/16\). For any sufficiently small fixed
\(\epsilon>0\), choose \(q\) sufficiently close to two and
\(\kappa\) sufficiently close to its endpoint. Condition (6) holds,
since its left side is \((1+7\sigma)/17\) and \(\sigma\) can be
chosen just above \(1/20\). One marked primitive gap satisfies
\[
    R_{T/g}^{\rm kept}(k)\ \ge\
                 g^{1/24-\epsilon}T^{31/480-\epsilon}.            \tag{10}
\]
In addition there are at least \(T^{1/220-\epsilon}\) distinct
marked primitive gaps each with, for some \(g\),
\[
    R_{T/g}^{\rm kept}(k)\ \ge\
                 g^{1/24-\epsilon}T^{19/480-\epsilon}.            \tag{11}
\]
In both bounds all \(r\) mark primes are \(>L^{17/16}\); here
“kept” requires **all three** inequalities
\[
    u>T^{17/20-\epsilon},\qquad
    v>T^{31/40-\epsilon},\qquad k=u-v>T^{31/160-\epsilon}.
                                                                    \tag{12}
\]

For the details, (8) makes the combined discarded mass for the two
height conditions negligible against \(T^{-e-o(1)}\) when
\(3\theta(1-\log_T V_{\max})>d'\) and
\(2\theta(1-\log_T V_{\min})>d'\). For the gap condition, (9)
is negligible compared with the **individual** lower
\(T^{-e-t-o(1)}\) if \(a_*-e-t>0\) and
\(\log_T J<v+3(a_*-e-t)\), with fixed slack. Uniformly in (7)
the latter endpoint is at least
\[
   3a_*+[\,3/2 +(9/2)\kappa -(3/2)(1+\gamma)\,]\rho-o(1).
\]
Indeed \(v+3(a_*+\kappa v-(1+\gamma)t)\) is minimized on
\(t\le v-\rho,\ v\le 3\rho/2\) at their joint upper corner.
At the limiting parameters \(d'=3/160,\ a_*=1/12,\theta=1/24\);
the gap endpoint is \(31/160\). The two limiting height endpoints
are \(17/20\) and \(31/40\).

One must not subtract the squares of the low components directly.
Use the triangle inequality on the Hilbert space indexed by
\((D,h)\), and by \(h\) alone for a single label. Nonnegative
coefficients allow covering the union of the three discarded sets
by their separate upper bounds. Moreover dropping labels with any
discarded component norm larger than a fixed small multiple of
\(T^{(-e-t-o(1))/2}\) loses only \(O(T^{t-c})\) labels for a fixed
margin \(c>0\), by the aggregate bounds. Thus \(T^{t-o(1)}\) labels
each retain their individual lower order, as well as the aggregate
lower order \(T^{-e-o(1)}\). Formula (5) is valid with the kept
set throughout, so the single-row exponent is at least \(a_*-d'\)
and the per-label row exponent at least
\(a_*+\frac32\kappa\rho-\frac12(1+\gamma)\rho\).
Each resulting \(k\) serves \(T^{o(1)}\) labels, while
\(t\ge \rho a_* /(1-a_*)-o(1)\). Taking strict interior parameters
and absorbing the vanishing errors gives (10)–(12). No upper bound
for rows outside the excluded short or low sectors is proved.
