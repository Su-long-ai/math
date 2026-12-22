# Sequential low-overlap counting in the actual sparse clock

20 December 2026 UTC. **An absolute six-root estimate, uniform
fixed-shape counts, and a conditional payment in actual two-axis
layers.** The layers and their near-critical envelope are not forced.
S01 remains open.

Keep the finite frozen cutoff \(y\le C(\log V)^{3/2}\), \(L=\log V\),
the actual Bernoulli palette \(B=B(t)\), and
\(b=-\log t/\log L\in[.0669,.0671]\). Write
\(\alpha=(1-2b)/3\). The source stock is squarefree. All macro
statements below are for real \(V^{a_0}\le H\le V\), with fixed
\(a_0>0\), and use the same
\[
 X_B=D_*+\int_1^V Q_B(H)\,d\nu(H),\qquad
 d\nu(H)=H^{-\lambda}\,dH/H
\]
of the [strict clock](polylog-friable-energy-strict-singleton-band-feedback.md),
where \(\lambda\) is near \(.748\). The diagonal floor is unchanged.

## 1. The full six-root annealed bound

Let \(T_3(f)=\sum_h r_{f,f}(h)^3\), with \(r_{f,g}(h)=
\sum_x f(x)g(x+h)\). For real nonnegative functions,
\[
 \sum_h r_{f,g}(h)^3
   =\sum_{k,\ell}
      \Big(\sum_x f(x)f(x+k)f(x+\ell)\Big)
      \Big(\sum_y g(y)g(y+k)g(y+\ell)\Big)
   \le \sqrt{T_3(f)T_3(g)} .
\]
Here \(h=y-x\) is physical. Applying Hölder on that same \(h\)
for three pairs bounds the mixed six-slot count by
\(\prod_{i=1}^{6}T_3(f_i)^{1/6}\). No sign decomposition or
new equality is required.

The deterministic full friable stock satisfies
\(T_3(A^{\rm full}(U))\le V^{o(1)}U^{\beta_3}\) uniformly
for \(U\le V\), with \(\beta_3=4/3\), or with a sufficiently
small fixed saving in that exponent. Use the one-root bound
times the [fixed-power fourth moment](polylog-friable-energy-bourgain-fixed-power.md);
zero \(h\) is included. As in the original annealed argument,
polynomially short heights use the frozen theorem, and the
remaining smaller heights use a crude power and the ambient
\(V^{o(1)}\) loss.

Apply the [positive valuation expansion](polylog-friable-energy-annealed-initial-clock.md#1-positive-expansion-of-shared-and-repeated-valuations)
to all six slots, with \(s=-\log t/\log(C'L^{3/2})\) for a
fixed \(C'\ge\max(C,1)\). The local weight before this expansion
is literally \(t^{\mathbf 1_{\sum_i v_i>0}}\), where \(v_i\)
are the six valuations at a prime. The displayed expansion in
that note holds with six slots, including repeated powers.
For fixed actual divisibility labels \(D_i\), the mixed
six-slot bound uses the six true cutoffs \(H_i/D_i\) in root
dyads \(H_i\), at cost
\[
       V^{o(1)}\prod_{i=1}^6 H_i^{\beta_3/6-s}D_i^{-\beta_3/6}.
\]
This follows by integer dilation in each one-slot norm. The
literal common difference is retained in the mixed count.
Since \(\beta_3/6-s>0\), one can sum the dyads with subpower
loss. The enlarged local menu after that step is
\[
     1+t\sum_{j\ge2}\binom{j+5}{5}p^{-j(\beta_3/6-s)}.
\]
Its total log cost is \(O(L^{3/2-\beta_3/2+b+o(1)})=o(L)\).
In particular the Bernoulli flags were averaged once, not
independently for the six roots. We obtain
\[
       {\bf E}_t T_3(A_B(H))\le V^{o(1)}H^{\beta_3-4b+o(1)} .
\]
At \(b=.067\) the exponent is at most \(1.065333\ldots+o(1)\).
This improves the unrestricted row-cap-times-energy estimate
of about \(1.105\). It does not improve the \(.22\)-row slice
bound \(H^{.22}E_B(H)\) when that bound is smaller, and does
not reach the \(.968\) benchmark there.

## 2. Uniform fixed-shape counts by sequential low overlap

On the actual Rankin event of
[the sparse-clock gap estimate](polylog-friable-energy-smooth-gap-pairs.md#a-quadratic-subregion-in-the-actual-sparse-clock),
a true progression of \(J\) indices, including a nonunit
class, contains at most \(H^{o(1)}J^\alpha\) old roots at
macro \(H\). Indeed its harmless common gcd can be divided
out, and a true unit divisor prefix of size \(J\) fixes at
most one index, up to endpoints. This event is simultaneous
over progressions; no independence from a later progression
is required.

Consider a fixed integer shape with \(r\) slots
\(n_i=\epsilon_i x+c_i\), \(\epsilon_i=\pm1\), \(c_i=O(H)\).
All slots are actual positive squarefree roots through \(H\),
and require \(\gcd(n_i,n_j)\le H^\zeta\) for every pair.
For \(r=2,\zeta=0\) this means a primitive book. Fix a number
\(m\) of starts to be selected sequentially. At a new step
let \(P\) be the product of earlier roots, and put
\(d_i=\gcd(n_i,P)\), \(M=\operatorname{lcm}_i d_i\).
The real choices with \(M\ge H^\gamma\) cost at most
\(H^{\alpha(1-\gamma)+o(1)}\): there are divisor-many tuples
from the polynomial-height \(P\), and each consistent tuple
imposes **one** class for \(x\bmod M\). Use the actual AP cap
on one of its physical roots, or at most one point if \(M>H\).
This does not treat the congruences as independent.

Let \(f(n)=t^{\omega(n)}\) on the full allowed squarefree
stock. For a sequence with all \(M<H^\gamma\), between-word
repeat primes are charged once per new word in \(M\).
Within-word excess occurrences are bounded by the prime
counts of its \(\binom r2\) true pair gcds. More explicitly,
a prime appearing in \(j\) slots of a new word contributes
\(j-1\) within-word excess, and at most one more if it has
already appeared in an earlier word. For \(\tau=.005\),
primes \(\le L^{1-\tau}\) cost \(\exp(o(L))\) for fixed
\(m,r\). All other repeats are bounded by the logarithms
of \(M\) and those gcds, divided by \((1-\tau)\log L\).
Consequently the literal joint membership probability of
a deterministic sequence is at most its product of \(f\)
weights times
\[
             H^{m b(\gamma+\binom r2\zeta)/(1-\tau)+o(1)} .
\]

For \(r=2,4,6\) the uniform \(f\)-weight of a fixed shape
is at most \(H^{\theta_r+o(1)}\) with
\(\theta_r=(1-2rb)/3>0\): group by the smallest genuine root
in a physical dyad \(U\), count its possibilities by
\(U^{1/3}V^{o(1)}\), and use all \(r\) weights at that lower
height. For \(r=8\), require every root at least \(H^{.998}\)
when proving the estimate on the upper height dyad. This
gives \(\theta_8=1/3-(16b/3)\cdot.998\), now allowed to be
negative. Without the lower height condition that negative
exponent would not be justified.

If the actual cell has at least \(H^\rho\) starts on the
good AP event and \(\rho>\alpha(1-\gamma)\), the low-overlap
selection has at least \((H^\rho/2)^m\) branches, for large
\(H\). Evaluate the expectation of the deterministic allowed
tuples **without conditioning on the good palette**; it is
at most \(H^{m(\theta_r+b(\gamma+\binom r2\zeta)/(1-\tau))+o(1)}\).
For the choices below both comparisons are strict on the
entire time interval:
\[
\begin{array}{c|c|c|c|c}
r &\zeta&\gamma&\rho&\text{uniform rounded cap}\\ \hline
2&0&.1245&.253& H^{.2532}\\
4&.00003&.3755&.1805&H^{.1807}\\
6&.00003&.625&.1085&H^{.109}\\
8&.00003&.873&.037&H^{.0375}
\end{array}
\]
Take \(m\) fixed sufficiently large before taking \(V\) large.
Markov then pays the polynomial number of literal shape
addresses on each dyad. With the good AP event, all counts
hold outside probability \(\exp(-\Omega_{a_0}(L))\) for each
actual \(t\), simultaneously at all macro heights. Rounding
up the height preserves genuine roots and the gcd cutoff;
in the last line the actual lower bound \(n_i\ge H^{.999}\)
implies \(n_i\ge (H')^{.998}\) on the upper dyad \(H'\le2H\).
The rare event is paid by probability only for original
normalized positive subcounts bounded by one.

The two-slot line gives a uniform \(H^{.254}\) row cap for
real nonzero gaps and positive sums in the squarefree sparse
stock, not just primitive rows. Divide the actual common gcd.
If it exceeds \(H^{1/4}\), the shorter one-root cardinal bound
suffices. Otherwise the primitive scale is still macro
(use the same good event from \(V^{a_0/2}\)), and summing the
divisor menu for the true gap or sum absorbs the exponent slack.

## 3. Conditional real-star payments

Use the actual full-stock difference multiplicities and the
ordinary strict \(Q=Q_B(H)\). Keep a positive subgraph of
genuine primitive-book pairs with the **same** real nonzero
\(h\), retaining the specified genuine signed transverse
gap \(k\); for instance impose the original \(C_\perp\)
gate. Suppose the source dyads have \(r(h)\asymp H^u\)
and \(r(k)\asymp H^v\). By the true strict rows there are
\(O(QH^{-2u})\) first gaps and \(O(QH^{-2v})\) transverse
gaps. The graph has at most \(O(QH^{-u})\) anchor vertices.

Let \(Z(H)\) be the **unfiltered** strict same-\(h\)
four-word count having a pair gcd exceeding \(H^{.00003}\).
On macro heights its integral divided by \(X_B\) is
\(\exp(-\Omega_{a_0}(L))\). Indeed a designated common
divisor \(d\ge V^{.00003 a_0}\) in a pair of slots costs
\(d^{-\lambda/2}\) by mixed fourth-norm Hölder at the two
actual heights \(H/d\); the ordinary full energy norm is
\(O(X_B)\). Sum the genuine smooth \(d\) menu by Rankin at
one fixed \(1/3<\sigma<\lambda/2\). The physical height
changes keep their original finite upper endpoint. The original source edges in this tail may be discarded. For the
eight-root application also discard source words with a
slot below \(H^{.999}\), paid separately by the true
one-slot \(H/V^{.001a_0}\) comparison. Only after these cuts
define the graph degrees.

### A quantitative power moment for the original gcd tail

Keep the squarefree frozen stock and the **unfiltered** ordinary
strict words in (1) of the [strict clock](polylog-friable-energy-strict-singleton-band-feedback.md).
This lemma does not impose, transpose or infer the source
\(C_\perp\) gate. Let \(g(w)\) be the gcd of any one specified
pair of physical slots. Uniformly for \(b\) in the fixed band of
this note, put \(r=2b/3\) and \(s_*=\lambda/2-1/6+2b/3\).
With the actual Bernoulli-\(t=L^{-b}\) palette and the original
\(X_B,d\nu\), one has
\[
 {\bf E}_t\int_1^V {1\over X_B}
    \sum_{w\ {\rm strict\ in}\ B,\ \max w\le H} g(w)^{s_*}\,d\nu(H)
       \le \exp(O(L/\log L)).
 \tag{Z*}
\]
Thus the same \(Z(H)\) above, with any fixed threshold \(H^\zeta\),
can even be charged a factor \(H^\rho\) on \(H\ge V^{a_0}\),
for \(0\le\rho<s_*\zeta\). Its normalized expectation is then
\(V^{-a_0(s_*\zeta-\rho)+o(1)}\). At \(b=.067,\lambda=.748\)
the coefficient is \(s_*=.252\), versus \(\lambda/2-1/3\)
in the unweighted divisor sum. In contrast to the dyadic
factorial moment in [the six-pair trim](polylog-friable-energy-marked-six-pair-gcds.md#4-a-smaller-gcd-trim-in-the-actual-sparse-clock),
(Z*) is one full power moment of the actual gcd, charging its
primes across all scales together. It only strengthens the
high-gcd tail.

For the two original difference pairs use the actual address
\(h\); for the two transverse pairs use the actual \(k\); for
the remaining two pairs use the actual positive sum \(S\).
Work with positive \(h,k\), up to the constant orientation
multiplicity. At a difference address two distinct books
determine the word in their order. At sum \(S\) use unordered
sum books: two distinct books with smaller entries \(x<z\le S/2\)
give endpoints \(x,z,S-z,S-x\), with at most two placements
and at least one, including \(z=S/2\). Swapping one book is
not a strict word. At a row of \(r_z\) books, the strict count
\(e_z\gg r_z(r_z-1)\) when nonzero, and the count \(m_{I,z}\)
with both roots of the designated pair divisible by
\(D=\prod_{p\in I}p\) is \(O(r_{I,z}(r_z-1))\). Here \(r_{I,z}\)
counts true addressed books with those divisibilities.
Writing \(Q_z=\int e_z\,d\nu\), \(A_{I,z}=\int m_{I,z}\,d\nu\),
height Cauchy gives \(A_{I,z}^2/Q_z\ll\int r_{I,z}^2\,d\nu\);
omit zero rows.

Expand \(g^{s_*}\) over its actual prime subsets with weights
\(\prod_{p\in I}(p^{s_*}-1)\). For actual \(I\subseteq B\) of
primes dividing the physical address, apply Cauchy over
\((B,z,I)\), with weights \(p^r\) on \(Q_z/X_B\) and
\((p^{s_*}-1)^2p^{-r}\) on \(A_{I,z}^2/(Q_zX_B)\).

In the latter factor divide both addressed roots by the same
\(D\). The address is \(z/D\), injectively for fixed \(D\),
and squarefreeness leaves those roots in \(B\setminus I\).
The real height change \(H/D\) gives \(D^{-\lambda}\); the
upper endpoint is \(V/D\), and heights below 1 contribute
nothing. The shortened full sum or difference norm (with its
diagonals) is \(O(X_{B\setminus I})\le O(X_B)\).
After conditioning off \(I\), the forced flags cost
\(t^{|I|}\) once. The Euler logarithm is bounded by
\[
 t\sum_{p\le y}p^{2s_*-r-\lambda}=O(L/\log L),
 \qquad 2s_*-r-\lambda=-1/3+2b/3 .
\]

For the \(Q_z\) factor fix a literal word and first condition
on its entire support being present. The free address flags
are independent Bernoulli flags before the reciprocal tilt.
Their increasing subset sum against the decreasing \(1/X_B\)
is bounded by Harris's inequality, at a factor at most
\(\exp(t\sum_{p\mid z}p^r)=\exp(O(L/\log L))\):
\(z\ne0,\ |z|\le 2V,\ t y^r=O(1)\).
Every remaining selected prime divides the address and an
actual root, so divides both roots of at least one addressed
book (also in the sum orientation). Fix its actual occupied
slots and strip it from **all** of them. With these masks
fixed the actual equality has four integer dilations.
Fourier and height Hölder bound its full integral by
\(O(X_{B\setminus I'})\prod_i D_i^{-\lambda/4}\), where
\(I'\) is the occupied selection and \(D_i\) is stripped
from slot \(i\). The dilations preserve each circle norm;
the four finite upper endpoints are \(V/D_i\), and the
original diagonal floor controls the full norms. Since
each selected prime has at least two slots, its cost is
at most \(p^{-\lambda/2}\). Use \(X_{B\setminus I'}\le X_B\)
and the probability \(t^{|I'|}\) once. The constant number
of masks per prime is harmless since
\[
 t\sum_{p\le y}p^{r-\lambda/2}
    \ll L^{(3/2)(1-\lambda/2)}/\log L=o(L/\log L).
\]
Both estimates are uniform in the fixed time band, for
each separate time law. This proves (Z*) and the tail.

### A joint power moment for the two physical shore gcds

For any two actual books at the same nonzero difference (with the
ordinary repeated books now allowed), let \(g_1,g_2\) be the gcds of
their respective endpoint pairs. Set
\[
              G_\triangle=\frac{g_1g_2}{(g_1,g_2)^2}.
\]
In the squarefree stock its support is exactly the symmetric difference
of the two gcd supports. On the original strict cross-coprime word, use
the two true \(k\)-books: \(g_1,g_2\) are then coprime and
\(G_\triangle=g_1g_2\). This is a choice of book address for an upper
count, not a transposition of the source gate.

With \(r=2b/3\) and the same \(s_*=\lambda/2-1/6+r\) as (Z*), in the
sample band \(b\in[.0669,.0671]\) the original finite norm satisfies
\[
 {\bf E}_t\int_1^V\frac{1}{X_B}
       \sum_{\substack{\text{ordered pairs of actual books}\\
                       \text{one true positive difference},\ \max\le H}}
                    G_\triangle^{s_*}\,d\nu(H)
       \ \le\ \exp(O(L/\log L)).                              \tag{Z2}
\]
It is relevant that (Z2) has the full single-pair exponent \(s_*\) on
the joint mark, not \(s_*/2\).

Write \(D_I=\prod_{p\in I}p\) and \(c_I=\prod_{p\in I}(p^{s_*}-1)\).
Expand the symmetric difference by selecting \(I,J\) from the two
exclusive supports. Positively enlarge this to disjoint \(I,J\)
dividing their respective book gcds. They both divide the actual
difference \(k\). For the actual count \(R_{I,k}\) of books with
\(D_I\) dividing both roots, symmetrically apply
\[
 c_Ic_J R_{I,k}R_{J,k}\ \le\
 \tfrac12\big(c_I^2D_I^{-r}D_J^r R_{I,k}^2+
             c_J^2D_J^{-r}D_I^r R_{J,k}^2\big).
\]
The two terms use the same symmetric menu: \(I,J\subseteq B\),
\(I\cap J=\varnothing\), and \(D_ID_J\mid k\). Keep both the
disjointness and the true divisor of \(k\) after symmetrizing.
In particular no new cross-coprime condition is asserted on
the actual, possibly repeated, pair counted by \(R_{I,k}^2\).

For each such literal pair fix its support and split \(J\) into the
occupied and free primes. With the tuple support present, Harris
against the decreasing \(1/X_B\) pays the increasing free subset
sum, at cost at most
\(\exp(t\sum_{p\mid k}p^r)=\exp(O(L/\log L))\), since \(k\ne0\)
and \(ty^r=O(1)\). For the occupied selections, every prime of \(I\)
is in all four slots. Each occupied prime of \(J\) is in both roots
of at least one book because it divides the actual \(k\); it may
be in all four. Record its exact mask and strip it from *every*
occupied slot. Squarefreeness puts the remaining roots in the one
bank with these flags deleted. Their true integer-dilated equality
admits Fourier Hölder, followed by Hölder in the same finite height
norm. For slot divisor \(D_i\) the true height substitution gives
\(D_i^{-\lambda/4}\) with upper endpoint \(V/D_i\). Consequently the
combined cost is at most \(D_I^{-\lambda}D_{J_{\rm occ}}^{-\lambda/2}\).
The ordinary fourth norms, including the repeated-book diagonal,
are \(O(X_{B\setminus (I\cup J_{\rm occ})})\) in that finite norm.
Monotonicity compares this with the numerator's original \(X_B\);
the union of the fixed flags costs \(t^{|I|+|J_{\rm occ}|}\) once.

There are only constantly many masks per occupied \(J\)-prime.
The two Euler logarithms are bounded respectively by
\[
 O\!\left(t\sum_{p\le y}p^{2s_*-r-\lambda}\right)
       =O(L/\log L),\qquad
 O\!\left(t\sum_{p\le y}p^{r-\lambda/2}\right)
       =O(L^{.939}/\log L).
\]
In the first one the exponent is exactly \(-1/3+r\); the estimate
uses the finite prime sum and the sparse clock, not convergence at
the endpoint. This proves (Z2) with the original \(X_B\).

### The conditional star comparison

For \(j=2,3\), count ordered \(j\)-tuples of distinct
neighbors of a real anchor book. If \(Y\) is the number of
directed source edges, this count is
\(\gg Y^j/(QH^{-u})^{j-1}\) unless \(Y=O(QH^{-u})\):
use the vertices of at least half the average degree and
then Hölder. A good star is determined by \(h\), the \(j\)
true offsets of its leaves, and one cell start. The six-
and eight-slot caps \(c_6=.109,c_8=.0375\) therefore give
\[
      W_{\rm good}\ll Q^{j+1}H^{c_{2j+2}-2u-2jv}.
\]
A bad common divisor lies across two distinct books:
each vertex book is primitive. Those two books are an
actual strict same-\(h\) word in \(Z(H)\). They may be
**two leaves**, which need not themselves satisfy the
source cross-coprime or \(k\)-dyad gate. The other \(j-1\)
books have \(O(H^{(j-1)u})\) choices, giving
\(W_{\rm bad}\ll H^{(j-1)u}Z(H)\).

Only where the **same actual** \(Q\le H^e\) holds, these
bounds yield
\[
 Y\ll QH^{-u}
      +QH^{[je-(j+1)u-2jv+c_{2j+2}]/j}
      +(Q^{j-1}Z(H))^{1/j}.
\]
In the last term Hölder in the original height measure and
division by the original \(X_B\) retain the exponential tail.
For \(e=.7488,\ u=.22\), the six-root stars pay \(v\ge.238\)
(the exponent at \(.238\) is \(-.0027\)); the eight-root
stars pay \(v\ge.235\) (at \(.235\), below \(-.002\)).
There is fixed slack for nearby dyads. The four-slot cap
alone gives \(Q^2H^{.1807-2u-2v}\), which pays the specified
\((.22,.245)\) layer on this same actual envelope.

Ordinary ambient difference multiplicities only bound the
numbers of actual axes. No cross-coprime axis was swapped
and no source clique was assumed between leaves. These are
parallel-book stars, not an eight-root affine cube. In
particular the proof does not force \(Q\le H^{.7488}\), nor
does it pay the remaining \((.22,.22)\) region.

## 4. Removing high physical-corner mass in the \((.22,.22)\) band

Keep the hypotheses of §3. Here restrict to \(k>0\), so an
edge from the book with start \(x\) to the book with start
\(z=x+k\) retains its original cross-coprime orientation.
One can take \(h>0\) throughout. The \(Q=Q_B(H)\) used below
is the **full ordinary** strict count of the same stock at
the same height, not a count after imposing the graph gate or
removing short roots. In particular
\[
   E(A_B(H))=Q+2|A_B(H)|^2-|A_B(H)|.
\]
On the actual \(Q\le H^e\) layer with \(e=.7488\), this
implies \(E(A_B(H))\ll H^e\), since the frozen cardinal
bound gives \(|A_B(H)|^2\le H^{2/3+o(1)}\) uniformly at
the macro heights.

Let \(U\) be any set of physical lower-left corners
of size at most \(H^s\). Work on the good palette of §2
and retain edges with \(x\in U\), after the original
short-root and gcd cuts of §3. Write \(R_h=H^u,R_k=H^v\)
for the two dyad scales. For a genuine transverse gap \(k\)
let \(b_U(k)=\#\{x\in U:x,x+k\in A_B(H)\}\).
The original edges with \(b_U(k)<H^{v-\epsilon}\)
cost \(O(QH^{-\epsilon})\): each physical book
\((x,x+k)\) has at most \(O(R_k)\) completions by the
actual book \((x+h,x+h+k)\), and the genuine \(k\)-menu
has \(O(Q/R_k^2)\) labels. Only an upper count by real
\(k\)-books is used; the graph's two axes and its coprimality
gate have not been interchanged.

Let \(D'\) be the remaining \(k\)-menu and define
\(D'_x=D'\cap(A_B(H)-x)\) for \(x\in U\cap A_B(H)\).
There is coefficientwise domination
\(\sum_x 1_{D'_x}\ge H^{v-\epsilon}1_{D'}\).
The additive energy of a nonnegative function is the
positive equal-sum quartic and the fourth power of its
Fourier \(L^4\) norm. Since \(x+D'_x\subset A_B(H)\),
translation and Minkowski give
\[
    E_{\rm add}(D')\le E(A_B(H))\,|U|^4 H^{-4v+4\epsilon}.
\]

For these remaining edges, let \(Y\) be their number.
For each real \(h\), count labeled bipartite four-cycles,
at first including repetitions. Two Cauchy inequalities
give at least the fourth power of the edge count divided
by the square of each side's vertex count. Each side has
\(O(R_h)\) actual books, and there are \(O(Q/R_h^2)\)
actual \(h\)'s. Thus across \(h\) the lower bound is
\(\gg Y^4R_h^2/Q^3\). Repetitions within a side cost
\(O(R_hY)\) by the degree bound, using the very same
filtered edges. So either \(Y\ll QH^{-u/3}\), or the lower
bound still holds, up to a constant, for cycles with
distinct books on each side. Across the two sides all
starts of such a cycle are distinct because all four
edges have \(k>0\).

For four such physical starts \(x_1,x_2,z_1,z_2\) the
literal labels \(k_{ij}=z_j-x_i\) satisfy
\(k_{11}+k_{22}=k_{12}+k_{21}\). The labels, \(h\), and
\(x_1\) recover the cycle. On the low pair-gcd part, the
eight slots therefore cost at most
\(O(QH^{.0375-2u}E_{\rm add}(D'))\) by §2. Otherwise
a large gcd occurs across two distinct genuine books
(each individual book is primitive). Even if the books
are not adjacent, they define a word in the unfiltered
strict \(Z(H)\) of §3. The other two books cost
\(O(R_h^2)\). Shared physical endpoints in different
books are allowed in this bad case and are charged to
the same \(Z(H)\), not to the eight-slot cap.

Consequently the total retained mass with corner in \(U\)
is at most a constant times
\[
 Q\left(H^{-\epsilon}+H^{-u/3}
       +H^{(e+.0375)/4+s-u-v+\epsilon}\right)
      +(Q^3 Z(H))^{1/4}.
\]
In particular, in the actual \(u=v=.22,\ e=.7488\) layer,
let \(w(x)\) be the number of original gated words at the
physical lower-left corner \(x\), before the short-root
and gcd cuts, and take \(U=\{x:w(x)\ge H^{.5056}\}\).
Since \(\sum_x w(x)\le Q\), this gives \(s=.2432\) without
any presupposed concentration or menu. With
\(\epsilon=.0001\), the thick-menu energy exponent is
\(.8420\), compared with the needed \(.8425\), and its
contribution is \(O(QH^{-.000125})\). The thin-menu cost
is \(O(QH^{-.0001})\). The short-root cost from the original
graph, the common-gcd tail by Hölder, and the rare palette
exception are all paid as in §3 in the original
\(d\nu/X_B\) normalization, on the very same near-critical
layer. This excludes high physical-corner mass there;
it neither forces the near-critical envelope nor bounds
the remaining mass at dispersed corners.

## 5. Paying four-cycles with low real transverse autocorrelation

Use the same actual squarefree stock, macro heights, and
\(b\)-interval as in §§2–4. This section does not impose the
high-corner condition from §4. It pays a subregion of the
four-cycle count, not all four-cycles or all central edges.

For the shapes below, one more true book gives a ten-slot
cap \(H^\xi\) with \(\xi=.0001\). Indeed use §2 with all
actual roots at least \(H^{.999}\) and all 45 pair gcds
at most \(H^\zeta\), \(\zeta=.00003\). On the upper height
dyad every root is at least \((H')^{.998}\), so the
deterministic weight exponent is at most
\[
 \theta_{10}=\tfrac13-(20b/3)\cdot .998<-.1117.
\]
Choose \(\gamma=.99985\) in the sequential selection.
Then \(\alpha(1-\gamma)<\xi/2\), and the repeat coefficient
\(b(\gamma+45\zeta)/(1-.005)\) is less than \(.068\).
The old progression cap and literal Bernoulli membership
calculation therefore give both strict comparisons in §2.
Take the tuple length fixed and sufficiently large before
taking \(V\) large. There are \(O((H')^5)\) literal address
tuples below (the common gap, one side difference and
three offsets), including either choice of side, so the
same Markov argument gives the cap on the same good event
for this application, with an additional
\(\exp(-\Omega_{a_0}(L))\) exception per actual \(t\).
No second independent copy of the palette is used.

Let \(D\) be the actual positive \(k\)-menu of the graph
of §4, and \(m_D(d)=|D\cap(D+d)|\).
Fix a real \(h\) and two distinct actual left books with
starts \(x,x+d\). Let \(M\) be their number of common
right neighbors in the original graph. An ordered choice
of two such neighbors gives \((M)_2\) four-cycles for
this ordered pair. Each neighbor \(z_i\) supplies the
one real label \(k_i=z_i-x\) with \(k_i,k_i-d\in D\);
both original edges retain their masks and \(C_\perp\).
Use only pairs with \(m_D(d)\le H^\sigma\).
There are \(O(Q)\) real ordered left pairs because they
are distinct and use the same \(h\). Since
\((M)_2\ll 1+(M)_3^{2/3}\), their total is bounded by
\[
    O(Q)+O\left(Q^{1/3}
          \left(\sum (M)_3\right)^{2/3}\right).
\]
The three distinct neighbors in \((M)_3\) give five
distinct actual books, all at the same \(h\): positivity
of \(k\) keeps the two sides' starts disjoint. For fixed
\(h,d,k_1,k_2,k_3\), the ten physical roots are determined
by the single start \(x\). The menu after summing \(d\) is
\(\sum_{m_D(d)\le H^\sigma}m_D(d)^3\le |D|^2 H^{2\sigma}\).
Thus the good part of \(\sum(M)_3\) is at most
\[
    O(QH^{-2u})\, |D|^2 H^{2\sigma+\xi}.
\]
A bad pair gcd is between two distinct books (each book
is primitive), including the case of a shared physical
root. Use the actual unfiltered \(Z(H)\) of §3 for these
two books. The other **three** books cost \(O(H^{3u})\)
choices at that same \(h\), even if the bad books were
not adjacent. The bad triple sum is \(O(H^{3u}Z(H))\).
The same reasoning with signed offsets applies to two
fixed right books. It does not switch the source axes.

Consequently the number of distinct-book four-cycles
with **either** side satisfying \(m_D(d)\le H^\sigma\)
is at most a constant times
\[
 Q+QH^{(2/3)(2e-2u-4v+2\sigma+\xi)}
       +QH^{2u}(Z(H)/Q)^{2/3}
\]
on the same actual \(Q\le H^e\) layer (the zero-count
case is vacuous). For \(e=.7488,\ u=v=.22,\ \sigma=.238\)
the good exponent is \(1.1846\). The four-cycle
lower bound for an edge mass of \(H^{.748}\) would
have exponent at least \(4(.748)+2(.22)-3(.7488)
=1.1856\). More explicitly, let \(C_{\rm high}\)
denote the good nondegenerate cycles with **both**
side differences above the \(m_D\) threshold. Applying
the lower bound of §4 to the original retained edge mass
gives
\[
 Y\ll QH^{-u/3}+QH^{-.00105}
       +Q(Z(H)/Q)^{1/6}
       +Q\left(C_{\rm high}/(QH^{2u})\right)^{1/4}
\]
at these parameters. The bad eight-slot cycles in the
high branch are charged as in §4. The common \(H^{2u}\)
cancels *before* taking the fourth root of the bad
ten-slot contribution. Height Hölder then pays its
\((Z(H)/Q)^{1/6}\) against the original \(X_B\);
the prior short-root cost and the rare good-event
exception are unchanged. This leaves the actual
simultaneously high-autocorrelation cycles unestimated;
there is no claim that the remaining graph avoids them.


### A whole dyad at a later fixed clock range

The five-book bound can also pay a full dyad without an
autocorrelation restriction. As a separate time range take
\(b=-\log t/\log L\in[.0588,.060]\), with the same frozen
stock and macro conditions. Rerun **only** the ten-slot
selection with \(\gamma=.9955\), \(\xi=.0015\) and the same
\(\zeta=.00003\), \(\tau=.005\). The progression exponent
\(\alpha(1-\gamma)\) is at most \(.0013236\); the literal
tuple exponent
\[
 \tfrac13-(20b/3)\cdot .998+b(\gamma+45\zeta)/(1-\tau)
\]
is at most \(.00102666\). Both maxima occur at \(b=.0588\);
both are strictly below \(\xi\). Thus the actual Markov
argument gives the new uniform ten-slot cap on this interval,
with the same exponential exceptional probability and
the same finite \(X_B\). A smaller \(b\) here means a later
actual clock time \(t=L^{-b}\) than the sample \(b=.067\).

Indeed \(m_D(d)\le |D|\ll QH^{-2v}\) always, so one may
insert \(\sigma=e-2v\) in the bound above up to constants
and cover **all** genuine distinct-book cycles. After the
same lower four-cycle comparison the good edge exponent is
\[
              \frac53e-\frac56u-\frac43v+\frac{\xi}{6}.
\]
It is \(.74758333\ldots\) at \((e,u,v)=(.7488,.22,.238)\),
and is at most \(.74785834\) when \(e\le.7489\) and each of
\(u,v\) varies within \(.00005\) of its stated value. The
original short-root cost, repeated-book case, and same-height
gcd tail are paid as above. For comparison, reoptimizing
the fixed-shape parameters in the four-, six-, and eight-slot
star formulas does not pay the displayed sample at this time:
even at \(b=.060\), their respective good-edge exponents
are approximately \(.77540,.75533,.74882\) at the sample
\(e,u,v\). This comparison is with those specific star
receivers. The full-dyad payment still assumes the actual
near-critical envelope in the same stock; it neither forces
that envelope nor pays the original \((.22,.22)\) layer.

## 6. Two further payments for actual side differences

Keep the same macro, squarefree, and good-event conditions
as in §5, the same retained graph, and the very same
ordinary \(Q\le H^{.7488}\) with \(u=v=.22\).
For a real nonzero side difference \(d\), set
\[
 P(d)=\sum_{h\in D_h} r_{A_B(H)\cap(A_B(H)-h)}(d),
\]
where \(D_h\) is the actual longitudinal menu. This is the
ordinary number of ordered, distinct, same-\(h\) side pairs,
before the graph gate. A term consists of both true
\(d\)-books with starts \(x,x+h\) at the original height.
The starts are distinct and recover the term, so
\(P(d)\le r(d)(r(d)-1)\). This is just an upper count
by ordinary books; no cross-coprime orientation is
transposed.

For either chosen side of a four-cycle, fix the two
books on that side and complete the other side in at
most \(O(H^{.44})\) ways. The contribution of differences
satisfying the actual ratio condition
\(P(d)\le H^{.1276}m_D(d)\) is therefore at most
\[
  O(H^{.44+.1276})\sum_{d\ne0}m_D(d)
     \ \ll\ H^{.44+.1276+2(.7488-.44)}
     \ =\ H^{1.1852}.
\]
Here \(\sum_d m_D(d)=|D|^2\) before dropping \(d=0\), and
the menu is the same transverse \(D\) as in §5.
In particular when \(m_D(d)>H^{.238}\), the actual
condition \(r(d)^2\le H^{.1276}m_D(d)\) suffices, including
\(r(d)\le H^{.1828}\). This ratio is a filter, not a
uniform comparison of the two multiplicities.

Also pay cycles for which either actual side difference
has \(r(d)\ge H^{.236}\). Count the two books on that
side as an auxiliary edge of §3, keeping \(h\) fixed and
using the real difference \(d\) of their starts. Each
constituent book is primitive and macro by the retained
source conditions. The side pair itself need not be
cross-coprime: §3 only requires an actual subgraph of
pairs of primitive books. The signed transverse menu
in this auxiliary count has \(O(QH^{-2(.236)})\) elements;
the upper count in §3 uses only this menu size, not an
upper bound on these \(r(d)\). The three-neighbor bound
of §3, followed by the two actual completion books,
gives a good contribution at most a constant times
\[
 QH^{.44}\bigl(H^{-.22}+H^{-.0040333\ldots}\bigr),
 \qquad
 -.0040333\ldots=\frac{3(.7488)-4(.22)-6(.236)+.0375}{3}.
\]
Its bad term is \(O(H^{.44}(Q^2Z(H))^{1/3})\). The same
argument applies to either side of the four-cycle
without any swap of the original \(h,k\) axes.

Combining these with §5, let \(C_{\rm mid}\) count the
good nondegenerate cycles for which **both** actual
side differences obey
\[
  m_D(d)>H^{.238},\qquad
  P(d)>H^{.1276}m_D(d),\qquad r(d)<H^{.236}.
\]
In particular they both have \(r(d)>H^{.1828}\).
The retained edges satisfy
\[
 Y\ll H^{.7479}
      +Q(Z(H)/Q)^{1/12}
      +Q\left(C_{\rm mid}/(QH^{.44})\right)^{1/4}.
\]
The first exponent is \((1.1852-.44+3(.7488))/4\);
it also dominates the other paid exponents. The \(H^{.44}\)
on the bad contribution cancels before the fourth root,
so its normalized term is paid on the original
\(d\nu/X_B\) by height Hölder, as in §5. This only
reduces the actual remainder to \(C_{\rm mid}\); it
does not give a bound on that remainder or establish
the near-critical hypothesis.

## 7. Two translations of one actual nine-slot shape

Return to the sample clock range \(b\in[.0669,.0671]\)
of §§2–6, with the same actual macro squarefree stock,
height cuts and original graph. The retained short-root
and coprimality conditions are not moved between axes.
We improve the side-autocorrelation cutoff in §5, now by
counting both genuine placements of one common shape
instead of paying a separate \(h\)-menu.

For a fixed affine nine-slot shape, require that every
root is at least \(H^{.999}\) and each of its 36 internal
pair gcds is at most \(H^\zeta\), \(\zeta=.00003\). The
selection in §2 gives a cap \(H^\xi\) with \(\xi=.001\):
take \(\gamma=.997\), so the progression exponent is
at most \(.0008662\), and the probability exponent for
one chosen start is at most
\[
   \tfrac13-6b\cdot .998+
         b(\gamma+36\zeta)/(1-.005)
   \ \le\ -.0001567 .
\]
As before the .998 lower-root exponent allows the upper
height dyad. All inequalities are uniform on this
clock interval. A sufficiently large fixed selection
length absorbs the \(O((H')^8)\) actual shape addresses
and gives the same type of simultaneous good event as
in §2. Its exponential exceptional probability is paid
against the same original normalized positive subcount.

Fix \(h\) and two ordered left books with starts \(x,x+d\),
with \(d\ne0\). Keep the real \(M\) common neighbors
of §5, and now choose seven distinct neighbors with
starts \(x+k_i\). Positivity of the source \(k\)'s gives
\(k_i>0\) and \(k_i-d>0\), so the nine physical offsets
\(0,d,k_1,\ldots,k_7\) are distinct. At fixed offsets,
the lower and upper half of the nine books lie in
\[
          x+\{0,d,k_i\}_{i=1}^7,\qquad
        (x+h)+\{0,d,k_i\}_{i=1}^7 .
\]
Their two starting positions recover the original
\(h\) uniquely and recover all nine books. Thus when
both halves have small internal gcds there are at most
\(H^{2\xi}\) ordered starting pairs in the **same**
deterministic palette and height. This positive
overcount neither assumes independent halves nor
introduces a new graph with interchanged gates. If the
fixed pair is on the right, use the corresponding
signed offsets for both halves, with the identical argument.

Restrict the chosen side to \(m_D(d)\le H^\sigma\).
The good part of \(\sum (M)_7\) is at most
\[
        H^{2\xi}\sum_{m_D(d)\le H^\sigma}m_D(d)^7
            \ \le\ H^{2\xi+6\sigma}|D|^2 .
\]
No additional \(h\)-menu is present. A bad half has
a large gcd between two distinct same-\(h\) books, so
charge the unfiltered \(Z(H)\) and choose the other
seven books at that very \(h\), at cost \(O(H^{7u})\).
No cross-half gcd condition is needed for this split.

Since \((M)_2\ll 1+((M)_7)^{2/7}\) and there are \(O(Q)\)
physical side pairs, Hölder bounds the contribution to
the four-cycle count on either such side by
\[
 O(Q)+O\left(Q^{5/7}
       (H^{2\xi+6\sigma}|D|^2)^{2/7}\right)
       +O\left(QH^{2u}(Z(H)/Q)^{2/7}\right).
\]
At the same \(Q\le H^{.7488}\) and \(u=v=.22\), take
\(\sigma=.276\). The good exponent is \(1.18502857\ldots\),
strictly below the four-cycle budget \(1.1856\) of §5
(equivalently an edge exponent of \(.74785714\ldots\)).
Divide the bad term by the original comparison scale
\(QH^{2u}\) before the fourth root: its relative
\((Z(H)/Q)^{1/14}\) is paid against the same \(X_B\) by
height Hölder. The short-root and repeated-book payments
are unchanged. This now pays the selected cycles with
\(m_D(d)\le H^{.276}\) on **either** real side; the
cycles above this threshold on both sides, within the
remaining conditions of §6, are not estimated here.


### A whole transverse-rich dyad at the sample clock

For a whole dyad one need not truncate the autocorrelation
at all. In the same actual time range, the good seventh
neighbor moment above is at most
\[
 H^{.002}\sum_d m_D(d)^7\le H^{.002}|D|^8
       \ll H^{.002}\bigl(QH^{-2v}\bigr)^8 .
\]
The first comparison uses the same two actual placements
of the nine-slot shape; the second uses only
\(\sum_d m_D(d)=|D|^2\) and \(m_D(d)\le|D|\).
Together with the same factorial-moment Hölder and the
original four-cycle lower bound, this gives
\[
 Y\ll QH^{-u/3}+Q^{13/14}Z(H)^{1/14}
          +H^{\,3e/2-u/2-8v/7+.001/7}
\]
on the actual \(Q\le H^e\) layer, after the existing
short-root cuts. There is no extra \(m_D\) condition.
The exponent is \(.74705714\ldots\) at
\((e,u,v)=(.7488,.22,.233)\), and at most
\(.74762858\) throughout \(e\le.7488,\ u\ge.22,\
v\ge.2325\) in this clock. In particular the sample
\(.233\)-dyad allows \(m_D\) as large as its ambient
\(H^{.2828}\) bound: the \(.276\) test is not automatic.
The optimized eight-slot star formula of §3 still
requires \(v>.23415\) approximately at \(b=.0669\)
for the same \(e=.7488,\ u=.22\) and target \(.748\).

This removes those actual dyads from the unpaid positive
mass on the times and heights satisfying the envelope.
The original denominator and Hölder treatment of \(Z\)
are unchanged. It provides no estimate for the true
mass outside the envelope or for the original balanced
\((.22,.22)\) layer.

## 8. A genuine local intersection inside the double-high remainder

Keep the sample parameters and graph of §7. Let \(T\) be
the signed, nonzero residual side-difference set:
\(m_D(d)>H^{.276}\), \(P(d)>H^{.1276}m_D(d)\), and
\(r(d)<H^{.236}\). Thus the cycles under consideration
have both side differences in \(T\). For a fixed actual
ordered left pair \(x,x+d\) and a true common right center
\(z=x+k\), put
\[
 E_d=\{q\in D:q-d\in D\},\qquad
 \ell_d(k)=|E_d\cap(k+T)| .
\]
These are literal label sets, with \(k\in E_d\) and
\(|E_d|=m_D(d)\). The new condition is
\(\ell_d(k)\le H^\kappa\), \(\kappa=.2745\), for a
chosen corner. It measures the second actual side
condition inside this particular translated intersection;
neither \(m_D(d)\) nor the autocorrelation of the other
side is assumed small.

Fix \(h\), the two real left books and the right center.
Let \(F\) count the other true common right neighbors
\(x+q\) with \(q-k\in T\), retaining the original edges
and masks. Summing \(F\) over the thin centers counts
the cycles in this orientation. There are \(O(QH^u)\)
physical centers: at most \(Q\) ordered distinct side pairs
at the original height and at most \(O(H^u)\) actual
center books per pair. Use \(F\ll 1+((F)_6)^{1/6}\).
The six selected neighbors are distinct from the center
since \(0\notin T\), and their real edges have positive
transverse differences to both left books. Thus the
shape \(0,d,k,q_1,\ldots,q_6\) has nine distinct offsets.
Its two actual placements \(x,x+h\) are counted by
\(H^{.002}\) as in §7 and recover the same \(h\).
The good part of \(\sum(F)_6\) is therefore at most
\[
 H^{.002}\sum_{d\in T,\ k\in E_d:\,\ell_d(k)\le H^\kappa}
                    \ell_d(k)^6
       \ \le\ H^{.002+6\kappa}|D|^2 ,
\]
since \(\sum_d |E_d|=|D|^2\) over all signed \(d\).
The bad same-half gcd part is \(O(H^{7u}Z(H))\):
its pair is two distinct actual books at that \(h\),
with seven further books to choose.

Hölder now bounds the desired four-cycles by
\[
 O(QH^u)
 +O\left((QH^u)^{5/6}(H^{.002+6\kappa}|D|^2)^{1/6}\right)
 +O\left(QH^{2u}(Z(H)/Q)^{1/6}\right).
\]
At \(e=.7488,\ u=v=.22,\ \kappa=.2745\), the good
exponent is \(1.1851<1.1856\), which corresponds to
an edge exponent of \(.747875\) in the original four-cycle
comparison. The bad term gives \((Z/Q)^{1/24}\) in the
edge comparison, with height Hölder against the original
\(X_B\). Either endpoint on the opposite side can be
chosen as center; reversing the roles of the two
bipartite copies uses signed offsets for the very
same edges, not an exchange of the \(h,k\) axes or of
the \(C_\perp\) gate. Thus a thin intersection at any
corner is paid by a finite union. The cycles with
thick intersections at every corner of the actual
double-high remainder are still unestimated.

## 9. Short true index distances between long primitive books

Keep the sample squarefree clock range and macro conditions
of §§2–8. In this section all counted books are genuine
primitive \(h\)-books, with both roots at least \(H^{.999}\).
The estimates bound only specified short-index parts.

First restrict the start to a true progression of step
\(q\) on \(O(H^\eta)\) consecutive indices, and require both
root classes to be units modulo \(q\). We use only steps
\(q\mid h\) below, for which these units follow from
primitivity. The case \(q=1\) is an arbitrary translated
physical interval. Put \(J=(H')^\eta\) on the upper height
dyad. Before the random flags, every allowed \(x\) has a
true smooth prefix in \([J,yJ]\), since all retained roots
are at least \((H')^{.998}>J\) for the \(\eta\)'s below.
Each prefix is coprime to \(q\), so it restricts the
progression indices to one residue and has \(O(1)\)
hits on the \(O(J)\) indices. The full unfactored
start menu therefore costs \(H^{\eta/3+o(1)}\), uniformly
in the actual translation and step.

Rerun the two-slot selection of §2 in those same indices.
With old product \(P\), the actual overlap is
\(M=\operatorname{lcm}(\gcd(x,P),\gcd(x+h,P))\).
It is coprime to \(q\) since both current roots are units.
The two actual divisibility conditions give one class
modulo \(M\); intersecting with the original progression
leaves \(O(1+J/M)\) indices. The physical residue modulo
\(qM\) can be nonunit. Divide its true gcd with \(qM\)
when the class has actual roots, keeping the index length
and the same palette in the reduced progression. By the
same Rankin AP event as in §2, overlap \(M\ge H^\gamma\)
therefore costs \(H^{\alpha(\eta-\gamma)+o(1)}\). The menu
of overlaps of the fixed prior product costs only
\(H^{o(1)}\), as in §2.

For the literal tuple expectation, the two **long**
roots contribute an exponent at most
\(\eta/3-4b\cdot .998/3\), using the unsubsampled
progression menu above and the true squarefree weights.
Primitivity precludes within-book repetitions. The
repeat cost at a low-overlap step adds at most
\(b\gamma/(1-.005)+o(1)\). Uniformly over the stated
time range the two selection comparisons are strict for
\[
\begin{array}{c|c|c}
 \eta & \gamma &\hbox{uniform local book cap}\\ \hline
 .838&.145&H^{.2002}\\
 .888&.139&H^{.2165}.
\end{array}
\]
For example the worst progression and tuple exponents
in the first line are \(.2000922\) and at most \(.2000610\);
in the second line they are \(.2162613\) and at most
\(.2163243\). Use sufficiently many fixed selection steps
and union over the polynomially many literal \(h,q\),
residues and integer index-window starts, and the original
height dyads. The cap holds on the same actual palette
up to an additional exponentially small exceptional
probability. A window may then be centered at an actual
previously chosen book.

For two real starts with nonzero difference \(d\), the
condition \(|d|/\gcd(h,d)\le H^\eta\) can be counted in this
way. At the same true \(h\), enumerate \(q\mid h\) at
divisor-many cost and take \(q=\gcd(h,d)\) on each
eligible term. After the first actual book is fixed,
the other start lies in its genuine \(q\)-progression
on a window of \(O(H^\eta)\) indices. No distribution
among these lanes is invoked and \(q\) need not be
smooth.

For the nine-book sixth factorial moment of §8, the
terms with any two starts satisfying that condition at
\(\eta=.838\) cost at most \(QH^{6u+.2002+o(1)}\):
use the \(O(QH^{-2u})\) true \(h\)-menu, eight free
actual books and one book in the local interval cap.
With \(e=.7488,\ u=.22\) this has exponent \(2.2690\),
below \(2.2696\), the good moment needed for a four-cycle
exponent of \(1.1856\). The saving over the unfiltered
nine-book budget is \(.0198\), compared with the
needed \(.0192\). This pays this **part of the moment**;
the existence of one short extension does not in
itself pay the original ring.

At \(\eta=.888\) the same argument applies directly to
an original short transverse quotient, \(|k|/\gcd(h,k)\),
or to either actual side quotient of a four-cycle. One
local book and, respectively, one or three free books
give \(QH^{-u+.2165+o(1)}\) and \(QH^{u+.2165+o(1)}\).
At the sample parameters their exponents are \(.7453\)
and \(1.1853\). These are positive upper counts with
the original gates retained before enlargement; they
use the original height measure and \(X_B\) as before.
No short pair or short quotient is asserted for the
remaining configurations.

### A step supplied by a different actual gap

The local cap also allows a true step \(q\) not dividing
\(h\). For the fixed actual class \(x\equiv r\pmod q\),
put \(g_0=(r,q)\), \(g_1=(r+h,q)\), and assume
\(g_i\le H^\zeta\), \(\zeta=.00003\). For a book with
start \(x=r+qi\), the two true cofactors are
\[
   \frac{r}{g_0}+\frac{q}{g_0}i,\qquad
   \frac{r+h}{g_1}+\frac{q}{g_1}i .
\]
Each is a unit modulo its **own** step, and both use the
same actual index \(i\). They remain squarefree and mutually
coprime. Since the original roots are at least \(H^{.999}\),
both cofactors are at least \((H')^{.998}\) on the same
upper height dyad for large \(H\). Ignoring whether the
fixed factors \(g_i\) are present is a positive enlargement;
all probability calculations below concern the cofactor
supports in the original palette \(B\).

Apply the deterministic prefix count of §9 to the first
cofactor in its actual unit progression. In sequential
selection use the product of earlier cofactor roots.
The two true overlap divisors are individually coprime to
the respective cofactor steps, so each fixes one index
congruence. The common index therefore lies in one class
modulo their least common multiple \(M\), whenever the
tuple is compatible. This leaves \(O(1+J/M)\) actual
indices, regardless of whether an overlap divisor is
coprime to the *other* step. The same nonunit AP cap, now
on the resulting cofactor progression, gives the high
overlap bound, with the actual index length unchanged.
Literal Bernoulli weights, fixed selection length and
the polynomial union of genuine progressions are as in
§9. Both numerical local caps are unchanged.

In a nine-book donor, choose two **distinct unordered**
pairs of starts with signed nonzero differences \(d_1,d_2\).
One endpoint of the target pair \(d_2\) lies outside the
supplier pair \(d_1\), even if the pairs share a start.
Leave that endpoint free and fix all others, so \(d_1\)
and the target anchor are known. Enumerate only true
\(q\mid |d_1|\), and use \(q=\gcd(|d_1|,|d_2|)\) on each
eligible term. The two target starts are in the same
\(q\)-progression. Their index distance is \(|d_2|/q\).
Each \(g_i\) divides the actual gcd of the corresponding
two roots of the target books in its own half. If this
gcd is large the genuine pair enters the unfiltered
same-\(h\) tail \(Z(H)\), as before. Otherwise the local
cap just proved applies. There is only the subpower
divisor menu of the fixed real \(d_1\), not a new
progression menu depending freely on the moving endpoint.

It follows that donors with
\(\lvert d_2\rvert/\gcd(\lvert d_1\rvert,\lvert d_2\rvert)
\le H^{.838}\) have the same good moment exponent
\(2.2690+o(1)\) as in §9. The corresponding true
four-cycle branch with threshold \(H^{.888}\) has
exponent \(1.1853+o(1)\). Both use the same physical
\(h\), original roots and norm; the genuine oversized-gcd
terms are paid by the original \(Z(H)\) comparisons.
In particular this can apply when the quotients relative
to \(h\) in §9 are all long, because the supplied step
here need not divide \(h\). Neither a short intergap
quotient nor coverage of all long donors is asserted.

### Longer true quotient windows by charging only fresh support

Keep the sample clock band and both true roots of a primitive
\(h\)-book at least \(H^{.999}\). Fix an actual step \(q\mid h\),
a start class modulo \(q\), and a window of \(O(H^\eta)\)
consecutive indices in that class, \(0<\eta\le1\). Primitivity
makes both root classes units modulo \(q\) (including \(q=1\)).
For fixed \(\eta,\epsilon>0\) the number of books in each such
window is at most
\[
 H^{c_{\rm loc}(\eta)+\epsilon},\qquad
 c_{\rm loc}(\eta)=
  \max\{0,\eta/3-.0446(1.996-\zeta)\}.
\]
This holds simultaneously on the same actual palette outside
an exception of probability \(\exp(-\Omega_a(L))\).

Use the moment and exact fresh-support accounting of §15,
but with the *index length* of §9. At each step, for the
actual previous product \(P\) fix the two divisors
\(\gcd(x,P),\gcd(x+h,P)\) at subpower cost. Their lcm \(D\)
is the exact overlap of the new squarefree support and is
coprime to \(q\). Consequently it gives a single compatible
class of indices modulo \(D\), or no indices. Put
\(\Gamma=\log_H D\). The full frozen progression count is
\(H^{(\eta-\Gamma)_+/3+o(1)}\): divide the actual nonunit
gcd of the resulting physical residue and step, keeping
\(O(1+H^\eta/D)\) indices. Independently of whether the same
prime appeared in several earlier books, its flag is paid
only on first appearance. The successive fresh flags thus
contribute at most
\(H^{-.0446(1.996-\zeta-\Gamma)_++o(1)}\), using the
macro cutoff on the upper height dyad. The sum of the two
exponents is nonincreasing up to \(\Gamma=\eta\) and is at
most zero thereafter. Fixed bins and a sufficiently large fixed
moment, as in §15, absorb the polynomial menu of true \(h,q\),
classes, window starts and upper height dyads. This is not
an independence estimate between the two roots of a book.

At \(\eta=.926\) the local exponent before the fixed error
is \(.219646404\ldots\), so use \(H^{.2197}\).
In the *original* strict cross-coprime direction, take
\(h,k>0\) and restrict to the actual gate
\[
 r(h)\ge H^{.22},\qquad 0<k/\gcd(h,k)\le H^{.926}.
\]
Fix the true \(h\) and the first primitive \(h\)-book.
The real \(q=\gcd(h,k)\) is a divisor of \(h\), and the
other start is in precisely this index window in the
first start's class modulo \(q\). Keep the original
orientation, not the \(h,k\) transpose. The number of
choices for the second true book is at most
\(H^{.2197+o(1)}\), including the divisor menu. Since
\(\sum_{h:\,r(h)\ge H^{.22}}r(h)\ll QH^{-.22}\) in the
same stock, this subcount is \(O(QH^{-.0003+o(1)})\)
without an upper gate on \(Q\). In the §18 seven-book
count the same quotient restriction on a specified
true cross edge similarly gives \(O(QH^{1.0997+o(1)})\)
under that count's original hypotheses: fix the other
six books and use the \(O(QH^{-.44})\) true \(h\)-menu.
The exceptional palettes are paid after normalization
of the original word subcount by the same \(X_B\).

This extends the direct \(.888\) index window above, for
which the same budget at \(.926\) does not work with the
older overlap split. The extension is conditional on the
true short quotient; it does not force such a quotient
in the remaining long configurations.

### A true joint modulus from the first book and its quadratic norm

Keep the original positive word \((x,x+h,z,z+h)\), \(z=x+k\),
in its original cross-coprime orientation. Define
\[
 P(v)=v(v+h),\qquad N_x=P(x)+h^2,\qquad
 M_h=(h,kS),\quad M_N=(N_x,kS),\quad M=M_hM_N .
\]
Here \(S=x+z+h\), so \(P(z)-P(x)=kS\). Primitivity gives
\((h,N_x)=1\), and \(M=(hN_x,kS)\) is an actual divisor of
the known first-book integer \(hN_x\). It may be rough.
For the actual thick \(h\)-rows \(r(h)\ge H^{.22}\) the
branch \(M\ge H^{.074}\) also costs \(O(QH^{-.0003+o(1)})\)
in the same \(X_B\), with no upper gate on \(Q\) and no
shortness requirement on \(k/(h,k)\).

Fix the true \(h\) and first book. There are \(H^{o(1)}\)
divisor choices for \(M\). Modulo \(M_h\) one has
\(z^2\equiv x^2\), with unit roots and at most two classes
per odd prime power and four per power of \(2\).
Modulo \(M_N\) one has \(P(z)\equiv-h^2\); both \(z,z+h\)
are units at each of these primes. The discriminant of
\(P(z)\equiv P(x)\) satisfies
\((2x+h)^2\equiv-3h^2\pmod{M_N}\).
There are at most two simple roots at each prime power
away from \(2,3\): \(N_x\) is odd, and if \(3\mid N_x\)
then \(x\equiv h\not\equiv0\pmod3\) and \(v_3(N_x)=1\),
as follows by substituting \(x=h+3j\).
Thus there are \(H^{o(1)}\) actual unit lanes modulo \(M\).

Each lane has \(O(1+H/M)\) consecutive indices. The fresh
support proof above applies verbatim to a step not dividing
\(h\) when **both** root classes are units: each overlap
divisor is coprime to the step, and the exact overlap
congruences use the same index for both roots. The polynomial
menu of progressions includes \(M=O(H^3)\).
Since \(M\ge H^{.074}\) gives the \(.926\) index scale,
the \(.2197\) cap and the same thick-row first moment
give the claimed payment. This uses one modulus for the
actual two roots, not a product of independently estimated
classes or a transferred orientation.

For a finite arithmetic separation put \(F_1=2^{52}\),
\(F_2=5^{22}\), \(S=F_1F_2+2\), and take
\[
 x=1+1153945922893107 F_1,\qquad
 u=1+2242792615503034 F_2,\qquad
 z=S-u,\qquad H=S-x .
\]
The four distinct primes \((x,H,u,z)\) have Pocklington
bases \((5,3,2,2)\), respectively, with known prime-power
parts \(F_1,F_1,F_2,F_2\) of their predecessors.
Take \(h=u-x,\ k=z-x\). The smallest root exceeds \(H^{.999}\).
The actual gcds \((h,k),(h,S),(k,S)\) are \(2,2,6\), and
the four corresponding reduced \(h\) and \(k\) quotients
exceed \(H^{.926}\). In the
[older joined square/diagonal modulus](polylog-friable-energy-opposite-diagonal-content.md)
the value of \(M_*\) is \(15\) (prime-to-\(6\) \(T=5\),
odd \(R=1\), \(D_2=3\), and all root gcd factors are \(1\)).
Here \(M_h=2,\ M_N=183\), and
\(183^{500}<H^{37}<366^{500}\): neither new factor alone
reaches the threshold. This is genuine finite arithmetic
in the full squarefree palette through \(y=H\), for instance
with \(L=H^{2/3}\) and finite macro parameter
\(a=\log H/(2L)\). Even the actual row obeys \(r(h)>H^{.22}\):
excluding the multiples of prime squares on either
translated leg gives \(r(h)\ge 3(H-h)/98-2\sqrt H\).
The example does not assert a typical random palette,
asymptotic mass, or that the long-quotient remainder must
have large \(M\).

## 10. All three actual axes in the nine-slot comparison

**This pays whole dyads on the indicated actual near-critical
layer, not the unrestricted S01 count.** Keep the clock
\(b_{\rm time}\in[.0669,.0671]\), the macro squarefree stock,
the same \(Q\le H^e\) and the original short-root and gcd
cuts. Write the positive source word as
\[
 (x,x+h,x+k,x+h+k),\qquad h,k>0,\qquad
 \gcd((x+h)(x+h+k),x(x+k))=1 .
\]
Set \(S=2x+h+k\), the true equal sum of the two opposite
books. Let the genuine multiplicity dyads on \(h,k,S\)
have exponents \(u,v,w\), respectively. For \(S\), count
ordinary unordered sum-books with distinct roots, using their
lower start below \(S/2\). No coprimality is imposed on the
surrounding multiplicity menus. If \(a,m\) are the second
largest and largest of \(u,v,w\), the positive source count
on the cleaned dyad satisfies
\[
 Y\ll QH^{-a/3}
       +Q^{13/14}Z(H)^{1/14}
       +H^{\,3e/2-a/2-8m/7+.001/7}.                       \tag{4}
\]
Constants allow the usual multiplicative dyad widths.
The rare-palette exception and source cuts keep the original
\(d\nu/X_B\) treatment.

### Use the sum menu on an original difference graph

Keep \(h\) as the book gap. With distinct actual left starts
\(x,x+d\) and actual distinct common rights \(z_i\),
\(1\le i\le7\), the two edges at right \(i\) give
\[
                  S_i=x+z_i+h,\qquad S_i+d
\]
in the *same* specified true sum menu. For fixed \(d,S_i\)
use the following two placements of one fixed signed shape:
\[
           (t,t+d,(S_i-t)_{i=1}^7),
                        \qquad t=x,\ x+h .
\]
They give the genuine two left roots and seven right roots
in each placement, and the pair of placement parameters
recovers the original \(x,h\). The first placement cannot
have a left/right equality because both original transverse
gaps are positive. An equality in the second would mean
\(h=z_i-x\) or \(h=z_i-(x+d)\), forbidden by the original
strict coprimality gate on that edge. Thus the nine roots
within each placement are distinct. There is no claim of
eighteen distinct roots across the two placements.

Use the signed nine-slot cap of §7 on both placements, in
the same stock at the same height. A valid seven-label
list and its first shifted label recover \(d\); the entire
menu costs at most \(|D_S|^8\). The good seventh moment
is therefore \(\ll H^{.002}|D_S|^8\). With \(k\) as the
book gap, use the identical construction with the original
gate transported as a mask, not with a new coprimality
orientation. The same equality exclusions apply, and each
half uses one root per real book. Neither here nor in the
ordinary transverse-gap version does the counting require
the new book to be primitive, since the internal bad pairs
are between distinct books. Using the other difference
as menu instead of \(S\) is the ordinary construction
of §7 with these same qualifications.

### The sum graph can also be used as the anchor

At fixed real \(S\), an edge joins the outer sum-book
\((x,S-x)\) to the middle one with lower start
\(z=\min(x+h,x+k)<S/2\). Thus \(x<z\). Split \(h<k\) and
\(k<h\) to keep true near and far difference labels in
their respective original menus; no gate is exchanged.
For two outer lower starts \(x,x+d\), their distinct
common middle starts \(z_i\) supply the near labels
\(\ell_i=z_i-x,\ \ell_i-d\). The genuine placements are
\[
         x+\{0,d,\ell_i\},\qquad S-x-\{0,d,\ell_i\}.
\]
With the far labels \(\ell_i=S-z_i-x,\ \ell_i-d\), the
first shape uses the two lower outer roots and seven
upper middle roots, and the second is their reflection.
Both arrangements give nine distinct roots within each
shape and recover \(S\) from the two placements. This
counts the good seventh moment by
\(H^{.002}|D_{\rm near}|^8\) or \(H^{.002}|D_{\rm far}|^8\).
The reflected shape is allowed by §2.

On any anchor axis of exponent \(a\) there are
\(O(QH^{-2a})\) genuine rows, \(O(H^a)\) book vertices
per side and \(O(Q)\) ordered distinct side pairs.
This is also true on the sum axis: two distinct unordered,
non-midpoint sum-books yield a nontrivial equal-sum word
and can be counted by \(Q\). A bad within-half gcd on
that graph is between two distinct actual sum-books
\((A,S-A),(B,S-B)\) with lower starts \(A\ne B\).
Their four roots form the two distinct difference books
\((A,B)\), \((S-B,S-A)\) at the same nonzero \(A-B\).
Thus they charge the same **unfiltered** \(Z(H)\) of §3,
and recover the true \(S\). On a difference graph the
bad pair already consists of two distinct difference
books at its real anchor. In each case the remaining
seven books at that anchor have \(O(H^{7a})\) choices.

The four-cycle lower bound and repetition removal in §4
use only these real row and degree capacities. Apply
\((F)_2\ll1+((F)_7)^{2/7}\) as in §7. For a menu
axis of exponent \(m\), its size is \(O(QH^{-2m})\).
The factor \(H^{2a}\) in the bad cycle upper bound
cancels with the one in the lower bound, giving
\(Q^{13/14}Z(H)^{1/14}\) before height integration.
This is paid by Hölder against the original \(X_B\),
not discarded as a signed error. The six distinct
anchor/menu choices have all been made on the *same*
original edge conditions. Take the largest multiplicity
axis as menu and the second largest as anchor to get (4).

For \(e=.7488,\ u=v=.22\), the strict high-\(S\) boundary
in the good term is \(w>.232175\). For example \(w\ge.2325\)
gives at most exponent \(.74762858\), and the repeated
cycle term also pays. This removes a full actual sum
dyad even though neither original difference is in the
transverse-rich range of §7. In the same sample clock,
a genuinely thin axis of exponent below
\(.748-2\alpha=.1706666\ldots\), with fixed slack, is
already paid by the true first-pair count and the
partner cap (for \(S\) this is the sum-book count).
Neither this thin bound nor (4) covers the central
balanced three-axis band. The actual envelope on \(Q\)
and the other clock times are not obtained here.

## 11. A collective prime-neighbour payment across the three real axes

**A fixed-power payment for an explicit part of the actual middle
layer, not a bound for the remainder.** Keep the real clock, frozen
cutoff, macro squarefree roots, and original \(X_B\) above. This
links the adaptive-bank construction of
[§§19–20](polylog-friable-energy-strict-singleton-band-feedback.md)
to the actual old-stock dyads, not to the annealed product-weight
numerator in place of the old stock.

For an actual anchor root, two choices of prime neighbourhood may
be used, each with fixed parameters throughout a count:

* For primes of top size (between fixed positive multiples of
  \(L^{1.5}\)), use distance at most \(L^{.35}\).
* For \(p,r\ge L^{1.15}\), use
  \(\lvert p-r\rvert\le\min(p,r)^{.23}\).

The second range of primes is broader, but its radius is slightly
smaller at the top. These are alternative tests. The union of the
neighbourhoods of any fixed bounded number of actually specified
anchor roots is a legitimate bank. An anchor can be taken from the
previously fixed roots of a true word or donor. The rule is fixed on
the polynomial-size universe of actual anchor integers *before*
averaging the palette. It is not a bank selected by an arbitrary
lookup in the realized \(B\), or from the unseen target book.

### A joint two-root cap in the actual old palette

Fix a physical signed difference or positive sum, and two such
banks for its target book. Require both actual roots to be at least
\(H^{.999}\), their true gcd at most \(H^\zeta\), \(\zeta=.00003\),
and the sum of their two genuine bank log loads at least
\(W\log H\). All parameters below concern **unweighted counts in
the same old random \(B\)**. At sufficiently large \(V\), outside
probability \(\exp(-\Omega_{a_0}(L))\) for each real \(t\), all such
counts, at all macro heights and addresses, satisfy
\[
  W=.45:\quad \ll H^{.2166},\qquad
  W=.66:\quad \ll H^{.1996}.                                  \tag{5}
\]

First bound the deterministic full-stock menu for the target book.
Delete its true gcd only from the candidate divisor labels, not
from either physical root. The disjoint private supports retain
bank load at least \((W-2\zeta)\log H\). Across the two designated
banks use real prime factors to reach this total load, with at most
one-prime overshoot. Then fill from the remaining private factors
of the two real roots until \(D_1D_2\ge H\); this is possible as their
combined private height is at least \(H^{1.998-2\zeta}\). The
resulting product is at most \(y^2H\). The original equation and
these genuine coprime labels fix one class modulo \(D_1D_2\) for
the first physical root, with at most two hits; the other root
is forced. No original difference or sum is rescaled.

Rankin on the split-label menu, using \(a=1/3+\epsilon\) and
reward \(\mu=.1-\epsilon\) on each slot's designated bank, gives
the deterministic count
\(H^{1/3-.1(W-2\zeta)+O(\epsilon)+o(1)}\).
The local factor is
\(1+p^{-a+\mu 1_{\mathcal B_1}}+p^{-a+\mu 1_{\mathcal B_2}}\).
In the first type of bank there are
\(O(L^{1.35}/\log L)\) possible primes. In the second type, one
actual anchor prime \(r\) contributes at most
\(O(r^{.23-a+\mu})=O(r^{-1/300-2\epsilon})\) to the Euler log.
These estimates and the \(O(L/\log L)\) actual anchor prime
budget make the extra Euler logs \(o(L)\) in both cases.
The menu charges the two banks in **one** product for the original
pair equation, not by multiplying independent row probabilities.

Now run the actual low-overlap selection of §2 with \(r=2\).
An overlap modulus \(M\ge H^\gamma\) fixes one physical class
on its previously exposed actual divisors, hence has at most
\(H^{\alpha(1-\gamma)+o(1)}\) continuations on the same good
old-stock AP event. For a fixed number \(m\) of genuinely distinct
target books chosen with smaller overlaps, use their literal
\(t^{|\mathrm{union}|}\) expectation before conditioning on the AP
event. Each selection has exponent at most
\[
 \frac13-.1(W-2\zeta)-\frac{4b\cdot .998}{3}
           +\frac{b(\gamma+\zeta)}{.995}
           +O(\epsilon)+o(1).
\]
Here \(.998\) allows upper-height dyads. The term \(b\zeta/.995\)
pays the genuine within-book excess in the original roots;
primes below \(L^{.995}\) cost \(H^{o(1)}\) for fixed \(m\).
The additive correction to the private-book exponent is at most
\(.000008024\) from the two bank debits and the within-book excess.
For \(W=.45,\gamma=.253\), the worst overlap exponent is
\(.2156838\) and the worst book exponent, before that correction,
is \(.216322487\ldots\). For \(W=.66,\gamma=.31\) these are
\(.199226\) and \(.199154949\ldots\). Fix \(\epsilon\) small
and choose \(m\) large enough for the strict margins in (5) to
pay the entire polynomial address family by Markov. If a cap
fails on the good AP event, at least half the books remain at
each low-overlap selection, just as in §2. Fixed anchor addresses
are allowed whether or not their integers are present in \(B\),
so taking that union never conditions the tuple expectation on
the anchor's Bernoulli flags.

### Spend the cap on the same original word

Write the four true roots as in §10. Count, for each root \(i\),
the log mass \(U_i\log H\) of its primes having a neighbour in
any of the other **three actual roots**, counting each such prime
only once in \(U_i\). Suppose
\[
                        \sum_i U_i\ \ge 1.35.                 \tag{6}
\]
Consider exactly the three genuine perfect matchings by the
\(h\)-books, \(k\)-books, and \(S\)-books of this same word, and
both directions in each (which book is the anchor). For each
prime counted by \(U_i\), choose one true witnessing other root.
It is opposite \(i\) in two of the three matchings, and in each
there is one direction with \(i\) on target and its witness on
anchor. Use the union of both real anchor roots' neighbourhoods
on the target. Therefore the sum of the six actual target loads
is at least \(2\sum_i U_i\), and (6) forces at least one of
those real target loads to be at least \(.45\).

If all three real axis multiplicities are at least \(H^{.22}\)
(up to fixed dyad factors), the available anchor books on each
chosen axis total \(O(QH^{-.22})\), using its true strict
second moment. For \(S\), use distinct unordered sum-books
as in §10: two such books yield an ordinary strict nonzero
difference word and charge the same ungated \(Q\). The midpoint,
if present in the ambient count, costs only a singleton per
row. The native \(C_\perp\) gate stays on the original source
word throughout; changing the axis used to count anchors does
not exchange it. The cap (5), in the forced direction of the
same edge, now gives \(O(QH^{-.0034})\) on (6), modulo the
exceptional palette event. This is relative to the original
\(X_B\) on macro heights, where that event is paid only on
the original positive normalized subcount. If also the same
actual \(Q\le H^{.7488}\), it is the absolute exponent
\(.7454\). The relative statement does not require that
near-critical upper envelope.

The \(.66\) cap in (5) gives a related donor payment. In the
nine-book good moment of §§8–9, suppose one target book has
load at least \(.66\) from a bank determined by fixed actual
other books of that donor. Hold eight books fixed, including
all anchors, and leave only the target free. The whole
specified part of that moment is
\(O(QH^{6u+.1996+o(1)})\), since the true \(h\)-menu is
\(O(QH^{-2u})\). In the sample \(u=.22,e=.7488\) its exponent
\(2.2684\) is below \(2.2696\). No short physical quotient
from §9 is required, no new bank-address menu is inserted,
and this assertion only pays the specified donor part.
Exceptional palettes are not estimated by normalizing a raw
donor moment as though it were at most one.

For a finite check with the first neighbourhood, at \(L=60\),
\(y=464\) and \(H=57330193\), the ordered actual roots are
\(56648381,56739433,57239141,57330193\), with respective prime
triples \((353,383,419),(307,421,439),(349,401,409),(331,379,457)\).
They are squarefree, pairwise coprime and within the macro
window, with \(h=91052,\ k=590760,\ S=113978574\).
The collective load is \(1.9977\ldots\), while every single
directed root-to-root load is \(<.339\); the §15 score is
\(.06897\ldots\log H\). This only checks the arithmetic
condition on a true word, not the asymptotic multiplicities
or a nine-book configuration.

The complementary collective-load segment is not paid here.
In particular no assertion is made that the balanced three-axis
remainder is forced into (6) or that its long donors must pass
this bank test.

### Internal followers also spend the cap when exterior load is low

Keep the actual clock and the two alternative neighbourhood
relations of this section. In each actual root, sort its own
eligible high primes. An **internal follower** is a prime close to
its immediate predecessor in that sorted support. For a chosen
anchor/target direction, tag a target prime if either it is an
internal follower or it has an exterior neighbour in the two
actual anchor roots. Count the union of the two tags, not their
sum. The \(W=.45\) cap in (5) holds with this enlarged tag.

Here the banking rule for exterior tags is still fixed by the
actual earlier anchors. The new internal tags depend on the actual
target root, so they are **not** treated as an adaptive bank or
charged by a free target-dependent menu. In the deterministic
label count they are charged by consecutive-prime chains. Upon
removing the true pair gcd only from the private label supports,
a removed eligible prime can lose its own tag and at most one
genuine old successor's internal tag, whose log size is
\((1+o(1))\) times that of its predecessor. The two labels
therefore retain total tag log mass at least
\((W-4\zeta-o(1))\log H\). Select such true tags until the target
log load, and include the actual predecessor of each selected
internal follower. The labelled product so far has log size
at most \(2W\log H+o(\log H)\), since the predecessor is smaller
than its follower. This is below \(H\) in size for \(W=.45\);
fill from the real remaining private factors until reaching
\(H\). A retained genuine consecutive pair stays consecutive
among the selected eligible primes, even after the fill.
The true integer relation and the private labels give the
same unit CRT reconstruction as before.

For the Rankin menu, decompose each labelled high support into
maximal chains of consecutive close primes. Charge the usual
\(p^{-a}\), \(a=1/3+\epsilon\), at every prime; add \(p^\mu\),
\(\mu=.1-\epsilon\), at a chain start only if it is in the
prescribed exterior bank, and at every later member of that
chain. This majorizes the selected tag weight, once per prime
even for a prime with both tags. It also majorizes any extra
adjacency in the larger labelled family. For either neighbour
rule the total weighted continuation from a prime \(r\) is
uniformly \(o(1)\): for the first it is
\(O(L^{.35-\frac32(a-\mu)})\), and for the second it is
\(O(r^{.23-a+\mu})\). Thus the sum over all possible increasing
chain continuations is bounded by the corresponding geometric
series. A product over all possible starts positively overcounts
the actual disjoint chains, and its Euler log is \(o(L)\) by the
same exterior-bank start estimates and the ordinary untagged
Euler log. Untagged primes outside the eligible range use
ordinary factors. This proves the same deterministic labelled
menu exponent \(1/3-.1W+O(\epsilon)+o(1)\), now with the actual
\(4\zeta\) debit specified above. The sequential selection proof
of (5) is unchanged apart from that debit: even including
the within-book occurrence term, the worst exponent before
the fixed \(\epsilon\) margin is at most \(.21633651\).
All relevant sets are again fixed integer shape families
before the Bernoulli averaging. The construction with retained
predecessors uses \(2W<1\); it does not by itself extend the
\(.66\) donor condition to this new tag.

Let \(I\log H\) be the sum of internal follower log masses in
the four true roots, and \(O\log H\) the corresponding sum for
primes that have an exterior neighbour but are **not**
internal followers. Among the six actual oriented tests,
each internal follower contributes to the three directions
having its root on target, and each exterior-only prime
contributes in at least two, as in (6). Consequently the same
original relative \(QH^{-.0034}\) payment (and absolute
\(.7454\) under the same actual upper envelope) holds on
\[
                             I/2+O/3\ \ge\ .45 .             \tag{7}
\]
In particular this applies to some words with small exterior
load, including the criterion \(I\ge.9\) by itself.
The true three axis multiplicities and the original \(X_B\)
are unchanged.

For a finite arithmetic check with the first relation, take
\(L=76,\ y=662,\ H=155906129\). Real ordered roots are
\(154841233,155159569,155587793,155906129\), with respective
prime triples \((433,541,661),(431,599,601),(521,523,571),
(419,607,613)\). The actual \(h,k,S\) are
\(318336,746560,310747362\), and the roots are all squarefree,
pairwise coprime and macro. Internal followers \(601,523\)
give \(I=.67099\ldots\); the exterior load is
\(.64336\ldots\), entirely exterior-only. The left side of
(7) is \(.54995\ldots\) and all six purely exterior target
loads are \(<.322\), so the arithmetic test is genuinely
different. This check does not demonstrate asymptotic row
multiplicities, force internal followers in the low-exterior
remainder, or pay its low combined-load complement.

## 12. Persistence of the actual three-axis menus under auxiliary thinning

**A near-critical sector, not a bound on the all-light remainder.**
Keep the actual clock \(t=L^{-b}\), \(b\in[.0669,.0671]\),
frozen \(y\ll L^{3/2}\), \(V^a\le H\le V\) for fixed \(a>0\),
and the squarefree stock of the same \(B\). Count the original
positive strict cross-coprime words \((x,x+h,x+k,x+h+k)\)
with all roots at least \(H^{.999}\) and all six actual
pair gcds at most \(H^{.00003}\). Require each of the three
real ordinary multiplicities on \(h,k,S=2x+h+k\) to be at
least \(H^{.226}\), with distinct unordered books for the
sum multiplicity. No upper dyad on any of these three
multiplicities is needed. Let \(Y_B(H)\) be this positive
count on the **actual** layer \(Q_B(H)\le H^{.7488}\), and
zero otherwise. No argument here obtains that \(Q_B(H)\)
gate. Any further restriction, including the six light
half-book tests, is allowed.

On the good original palette event of §2 the bound is
\[
 {\bf E}_t[{\bf1}_{\rm good}Y_B(H)]\ll H^{.74785}.
                                                               \tag{8}
\]
This is an expectation at each fixed real \(H\), not a
claim that a single typical \(B\) satisfies (8) pointwise
for all \(H\). The original \(B\) supplies the uniform AP
bound \(J^\alpha H^{o(1)}\), \(\alpha=(1-2b)/3\). No such
event for a second inventory is assumed.

**Ten original words in a real \((h,S)\)-cell.**
The actual \(h\)- and \(S\)-menus have size
\(O(H^{.7488-2(.226)})=O(H^{.2968})\), by the ordinary
second moments of the same stock; the sum moment is the
full \(E(A_B(H))=Q_B(H)+2|A_B(H)|^2-|A_B(H)|\).
If \(Y_B(H)\ge H^{.74785}\), the cells of size at least
\(H^{.1542}\) retain at least half the mass, since
\(.5936+.1542=.7478<.74785\).

In a cell the four real roots have the forms
\(x,x+h,S-h-x,S-x\). Select ten ordered distinct words
sequentially, requiring no shared physical roots and
requiring the lcm of the new roots' gcds with the product
of previous roots to be less than \(H^{.467}\).
Fixing those genuine gcds costs divisor-many choices and
one compatible progression for \(x\), with that lcm as
modulus; use the actual AP cap, including a nonunit class.
The exclusion costs at most
\(H^{\alpha(1-.467)+o(1)}\), whose largest exponent is
\(.153894867\ldots<.1542\), plus \(O(1)\) choices for
actual repeated roots. Hence at least a constant times the
tenth power of the cell size survives. Hölder over cells
gives at least \(H^{2.1361-o(1)}\) such tuples, since
\(10(.74785)-9(.5936)=2.1361\).

For one true tuple let \(U\) be the union of all its
actual prime supports, with log mass \(\log\prod_{p\in U}p\).
It is at least
\[
 [10(3.996-6(.00003))-9(.467)]\log H=35.7552\log H .
\]
Here a repeated prime inside a word is paid by its actual
pair gcds and between words by the new word's actual lcm.

**Retain the menus, not the original words, in a smaller palette.**
In this fixed \(B\) and actual tuple, use the eleven labels
\(h,k_1,\ldots,k_{10}\). For each label take the ordinary
witness books in the same actual \(B,H\), retaining only
those whose prime-union intersection with \(U\) has log
mass below \(.219\log H\). As above, specify genuine gcds
and use one true AP in the book variable to bound the
rejected count by \(H^{\alpha(1-.219)+o(1)}\), whose largest
exponent is \(.225500734\ldots<.226\). Thus at least
half of each actual ordinary multiplicity \(r_i\) remains.
The witness books are not required to carry the original
strict mask, and need not have independent supports.

Retain each flag of \(B\) in \(B_0\) with independent
fixed probability \(v\le .001/80\), \(v>0\). Let \(M_i\)
count retained filtered books. Expanding \(\prod_i M_i\)
selects one literal witness list. Its success probability
is \(v^{\omega(\text{union of the list})}\ge H^{-o(1)}\)
uniformly for these fixed-size lists, not the product of
individual success probabilities. Conditional on all its
flags being retained, at most \(11(.219)\log H\) of
\(U\)'s mass is forced old. The rest has conditional mean
at most \(40v\log H\); by Markov, the old mass is at most
\(2.410\log H\) with conditional probability at least half.
Therefore the expected witness product on this cap is
at least \(H^{-o(1)}\prod_i r_i\). Always \(M_i\le r_i\);
if any \(M_i<H^{.22599}\), the product loses a factor
\(H^{-.00001}\). It follows that with probability at least
\(H^{-o(1)}\), the cap holds and every label persists in an
actual \(B_0\)-row of size at least \(H^{.22599}\).

**Condition on the actual retained palette.**
In the joint Bernoulli law, given \(B_0\), every
complementary prime independently belongs to \(B\) with
probability \((1-v)t/(1-vt)\le t\). The original gate
implies \(Q_{B_0}(H)\le H^{.7488}\) by monotonicity.
Use this weaker, \(B_0\)-measurable gate for the upper count.
Each of the eleven label menus in \(B_0\) has size
\(O(H^{.29682})\). Given these labels and the first true
\(x\), all other roots are determined: the first word
recovers \(S\), and the other starts are
\((S-h-k_i)/2\). The first \(x\) has at most
\(H^{1/3+o(1)}\) choices in the full frozen smooth stock.
The genuine fresh part of \(U\) has log mass at least
\(33.3452\log H\). With \(y\ll L^{3/2}\) its entry costs
at most \(H^{-(2(.0669)/3)33.3452+o(1)}\), charging each
fresh prime only once. Thus the expected count of
persistent tuples is at most
\[
 H^{11(.29682)+1/3-(2(.0669)/3)33.3452+o(1)}
       = H^{2.111157414\ldots+o(1)}.
\]
The uniform \(H^{-o(1)}\) persistence probability bounds
the original good-palette expected tuple count by this
same exponent with subpower loss. Comparison with the
true tuple lower bound gives a high-\(Y\) probability of
at most \(H^{-.02494258+o(1)}\) on the actual gate.
Since \(Y_B(H)\ll H^{.7488}\) on the gate, this proves (8).

Integrate (8) by positivity in the original finite
\(d\nu(H)=H^{-.748}dH/H\), with \(X_B\ge1\) for the
good-palette expectation. The simultaneous AP-bad event
is charged only by its probability, since the original
integrated strict source divided by its own \(X_B\) is
bounded. No union bound over all physical heights is
used for the high-\(Y\) event. These estimates pay a
fixed power in the stated macro window and time band.
At \(e=.7488\) and all three axis exponents \(.226\),
the good term of (4) is \(H^{.75205714\ldots}\) and
does not pay the \(.748\) budget; the present result
gives a new range using the actual joint three-axis mass.
Neither thinner central axes nor heights violating the
actual \(Q_B\) cap are paid by this result. S01 remains open.


### A mixed real-address count for three multiplicities at least \(H^{.2225}\)

The lower thresholds in (8) can be replaced simultaneously
by \(H^{.2225}\) on the same actual \(Q_B(H)\le H^{.7488}\)
layer and with the same other source conditions.
Use 32 ordered words in each true \((h,S)\)-cell. The
cell menu now has size \(O(H^{.6076})\); discard cells of
size below \(H^{.1402}\) as before. Exclude only literal
shared roots (a bounded set of starts at each step).
The same tuple lower bound has exponent
\(32(.74785)-31(.6076)=5.0956\).

Let \(\gamma_j\) be the log-base-\(H\) of the actual lcm
of the \(j\)th word's gcds with the product of all earlier
roots. Each word contributes at least \(A=3.99582\)
units of prime-union log mass before those between-word
overlaps; the \(j\)th overlap subtracts exactly
\(\gamma_j\) from its own contribution. Set
\(s=2(.0669)/3=.0446\). Persist the actual \(h,k_1\)
and only those later \(k_j\) for which
\(\gamma_j<.0578\). This set is fixed from the original
tuple before auxiliary thinning. For these labels use
the preceding witness argument with overlap threshold
\(.2305\); the rejected exponent is at most
\(\alpha_{\max}(1-.2305)=.2221803\ldots<.2225\).
Use the retained multiplicity threshold \(H^{.22249}\).
The old log cap is \(.2305\) for each persisted label
plus \(.001\) in total, taking \(v\le .001/(8\cdot32)\).
As before this has \(H^{-o(1)}\) joint probability
with all retained labels, even for overlapping witness
lists. Set \(D=.7488-2(.22249)=.30382\).

Condition on \(B_0\) as before. Decode the first word
from its \(h,k_1,x\), recovering the real \(S\). For a
low-overlap extension \(k_j\), charge the persistent
menu \(H^D\) and then use the exact \(x_j=(S-h-k_j)/2\).
For a high-overlap extension, the previous full roots
are already fixed in that branch of the count.
The four genuine gcds with their product cost only a
divisor menu, and impose one class on \(x_j\) modulo
their lcm. The full frozen smooth AP bound gives
\(H^{(1-\gamma_j)_+/3+o(1)}\), including nonunit classes
by dividing the gcd of the residue and the step. This
step does not charge a \(B_0\) address for \(k_j\) or
assume a sparse-palette AP cap for these unknown roots.

Assign the Bernoulli cost once to the **global fresh
prime union**. After subtracting from it the stated old
log cap, the exponent for the first-word address and
its allocated mass is at most
\(2D+1/3-s(A-2(.2305)-.001)=.7833649614\ldots\).
Each low-overlap extension adds at most
\(D-s(A-.0578-.2305)=.138464608\).
For high overlap, bin the actual exponent in a fixed
mesh of width \(10^{-5}\) (finitely many possibilities).
Use the lower endpoint for the AP and the upper
endpoint for the lost fresh mass. Its resulting
increment is at most the maximum of
\((1-\gamma)_+/3-s(A-\gamma)\) on \([.0578,4]\),
plus \(s\,10^{-5}\). The maximum is
\(.138430975\ldots\), by checking the two endpoints
and the change of slope at \(1\); hence the low cost
still dominates. The upper exponent is at most
\(5.07576781+o(1)\), below \(5.0956\).
No intermediate probability factors are claimed to be
independent; the split only organizes the menu count
and the one conditional probability of the fresh union.

The same fixed-height Markov comparison, followed by
integration with the original \(X_B\), proves (8) on
this enlarged sector. For illustration, at the common
axis value \(.2225\), the old good term in (4) has
exponent \(.75780714\ldots\), still above \(.748\).
The layer with all three multiplicities only about
\(H^{.22}\), as well as heights above the actual
\(Q_B\) gate, is not paid by this refinement.


## 13. A central-layer payment for a small actual book-sum menu

**This pays an explicit central subregion under the actual
\(Q_B(H)\) gate; it does not pay its high-menu complement.**
Keep the true Bernoulli clock and the macro range and
normalization of §12. Let \(Q_B(H)\le H^{.7488}\) at the
actual height in question. Count original squarefree
strict cross-coprime words \((x,x+h,x+k,x+h+k)\) with
\(h,k>0\), all roots at least \(H^{.999}\), and actual
ordinary multiplicities on \(h,k,S=2x+h+k\) each at
least \(H^{.22}\). No upper multiplicity dyad or extra
six-pair gcd cutoff is required in this section.

Let \(T=2x+h\) be the actual sum of the first gap book.
In the same actual \(B,H\) define
\[
 R_B^+(T)=\#\{k>0:\ r_B^-(k)\ge H^{.21999},\
                              r_B^+(T+k)\ge H^{.21999}\}.
\]
Here \(r_B^-\) is the ordinary positive-gap count and
\(r_B^+\) counts distinct unordered sum books. Retain
\(R_B^+(T)\le H^{.2715}\). If \(Y_B(H)\) is this count,
zero off the actual \(Q_B\) gate, the good-palette
expectation satisfies \({\bf E}_t[{\bf1}_{\rm good}Y_B(H)]
\ll H^{.74785}\). Good refers to the original AP event
of §2, not to a condition imposed on a new clock.

**Two real moments.** For fixed \((T,k)\), each actual
edge is identified by \(h\). The menu of \((T,k)\) has
size \(O(H^{.6176})\), since \((T,k)\mapsto(S,k)\) is
injective and both labels lie in the original thick
menus. If \(Y_B(H)\ge H^{.74785}\), Cauchy followed by
subtracting the identical-edge term \(Y_B(H)\) gives
at least \(H^{.8781-o(1)}\) ordered wedges with distinct
\(h_1,h_2\), the same \(T,k\), and both original gates.
Regroup by \((T,h_1,h_2)\). This menu has size at most
\(\sum_T r_B^+(T)^2\ll Q_B(H)+|A_B(H)|^2\ll H^{.7488}\).
Groups of common-offset degree below \(H^{.1292}\)
may be removed, since they contribute only \(O(H^{.8780})\).

The four anchors \(c=(x_1,x_1+h_1,x_2,x_2+h_2)\), with
\(x_i=(T-h_i)/2\), are distinct: they are the two distinct
ordered-below/above books of the same sum \(T\). In each
retained group choose 64 different common actual \(k\)'s.
A new offset causing a physical equality with an anchor
or a preceding shift has a bounded set of actual values
(for this fixed number of choices). Thus the number of
such ordered shift lists is at least a constant times
the 64th power of the group degree. The lower exponent
from the second moment argument is
\(64(.8781)-63(.7488)=9.024\).

**Actual repeats and two kinds of addresses.** In each
group the four roots \(c_i+k\) form two primitive books
with their respective true gaps \(h_1,h_2\), by the two
original strict gates. Hence a prime occurs at most
twice among the four current roots. At each step form
the integer \(P\) equal to the product of all anchors
and previous shifted roots times
\(\prod_{i<j}|c_i-c_j|\). This is nonzero and known from
the decoded earlier roots. Put
\(\gamma=\log_H\operatorname{lcm}_i\gcd(c_i+k,P)\).
Every prime previously used or repeated in these four
roots belongs to this lcm if it divides a current root.
Consequently the increase of the true support log mass
is at least \(\max(0,3.996-2\gamma)\log H\), including
primes already in the anchors. The initial four anchors
have log-support mass at least \(1.998\log H\), from one
actual primitive book. The four anchors need not be
pairwise coprime, nor need the two shifted books be
coprime to one another.

Persist the actual labels \(h_1,h_2\) in the auxiliary
palette \(B_0\), and persist **both** \(k,S=T+k\) only
for steps with \(\gamma<.12\). The list is fixed for each
true configuration before thinning. The §12 witness
proof applies to these ordinary gap and sum rows:
requiring each witness to intersect the full candidate
support in log mass below \(.24\log H\) loses at most
\(H^{\alpha_{\max}(1-.24)+o(1)}\), with exponent
\(.219437334\ldots<.22\). For the sum row its variable
has the two affine forms \(u,S-u\); specifying the true
overlap gcds again gives just one compatible progression.
Use the same literal product of actual witness counts,
not independent lists. Take the fixed retention
probability \(v\le .001/[8(64+1)]\).
With probability \(H^{-o(1)}\) every persisted label
has actual \(B_0\) multiplicity at least \(H^{.21999}\),
and the old part of the full support has log mass at
most \([.24(2+2\#\{\text{low steps}\})+.001]\log H\).

Condition on \(B_0\) as before, retaining its necessary
\(Q_{B_0}(H)\le H^{.7488}\) gate. The two \(h\) menus
each cost \(H^{.30882+o(1)}\). The first \(x_1\) costs
\(H^{1/3+o(1)}\) and recovers \(T\) and all anchors.
On the original low-menu event \(R_{B_0}^+(T)\le
R_B^+(T)\le H^{.2715}\), by inclusion and the **same**
relaxed thresholds in both palettes. Thus a low step
has a true \(B_0\) menu of size at most \(H^{.2715}\).
For a high step specify the actual divisor tuple of
the already decoded \(P\), giving a single progression
for \(k\) modulo their lcm. The count uses one actual
full-frozen-stock shifted root in that progression
and costs \(H^{(1-\gamma)_+/3+o(1)}\), after the
usual nonunit gcd reduction if necessary. There is
no new address menu for \(k\) in this branch.

The complementary Bernoulli probability is charged
once to the **global** fresh support in the conditional
law. With \(s=.0446\), the initial exponent is
\(2(.30882)+1/3-s(1.998-.481)=.883315134\ldots\).
A low step costs at most
\(.2715-s(3.996-2(.12)-2(.24))=.1253904\).
A high step costs at most the maximum of
\((1-\gamma)_+/3-s\max(0,3.996-2\gamma)\) for
\(.12\le\gamma\le4\), namely \(.125815734\ldots\).
One can use a fixed bin width \(10^{-5}\),
taking the lower endpoint for the AP and the upper
one for the lost fresh mass. Including the bin
errors gives an upper exponent less than \(8.9356\),
strictly below \(9.024\).

The fixed-height tail comparison and the original
finite \(d\nu(H)=H^{-.748}dH/H\) integration are
then as in §12. The simultaneous AP-bad contribution
is charged by probability using the pathwise bound
by the original \(X_B\); the rare high-count event
on the good palette is a fixed-height estimate.
For comparison, on the original \(.22\) gap dyad
the direct first-book menu \(Q_BH^{-.22}\) pays only
a completion cap below \(H^{.2192}\) at this budget.
The present bound applies to the true mixed menu up
to \(H^{.2715}\), not to a reselected interval.

The second gap book has its actual sum \(T'=T+2k\).
The same proof from that anchor uses \(c_i-k\) and
the menu \(R_B^-(T')\) with sum label \(T'-k\).
This only exchanges the two books, not the gap axes
or their strict cross-shore orientation. Consequently
both true anchor sums in the remaining central source
have their respective mixed menus above \(H^{.2715}\).
Each such center set has size \(O(H^{.34614})\), by
summing the relaxed ordinary \(S,k\) menu products.
Neither the simultaneous high-menu sector nor the
actual heights above the \(Q_B\) gate are estimated
here. S01 remains open.


### Three native books and an active-center core

There is a separate payment which does **not** require low
\(R_B^\pm\). Keep the original central source conditions
and same actual \(Q_B(H)\le H^{.7488}\) above. In any
chosen positive subfamily, let \(a(T)\) count the
distinct original \(h\)'s of edges incident to the
first native center \(T\) in that subfamily. Then the part
with \(a(T)\le H^{.20}\) satisfies the same good-palette
expected bound \(O(H^{.74785})\). Here \(a(T)\) can be
smaller than the actual ordinary \(r_B^+(T)\). The same
statement holds for the second native center \(T'\).

Use the literal \((T,k)\) menu of size \(O(H^{.6176})\)
as above. If \(Y\ge H^{.74785}\), Hölder on the degrees
in this menu gives at least \(H^{1.00835-o(1)}\)
ordered triples of distinct original \(h\)'s, because
\(3(.74785)-2(.6176)=1.00835\). This uses distinct books:
bounded-degree fibers cost only \(O(H^{.6176})\) in the
original first moment and the third falling factorial
is comparable to the cube on the remaining fibers.
Regroup by the true \((T,h_1,h_2,h_3)\). The group
menu satisfies
\[
 \sum_T a(T)^3\le H^{.20}\sum_T r_B^+(T)^2
          \ll H^{.9488}.
\]
This is the ordinary sum energy of the original actual
stock, not that of a palette chosen later. The small
common-offset groups of degree below \(H^{.0595}\)
cost only \(O(H^{1.0083})\). In the others choose
\(m=256\) ordered common \(k\)'s, excluding the
bounded set of actual root coincidences at each step.
The resulting lower exponent is
\(256(1.00835)-255(.9488)=16.1936\).

There are six distinct initial anchors \(c_i\) from
three actual books of sum \(T\). Their prime-union
log mass is at least \(1.998\log H\) from one
primitive book. The six new roots at each step are
\(c_i+k\) and form **three** primitive books, by the
original gates, so a prime occurs on at most three
of those roots. With \(P\) the product of all prior
decoded roots including the anchors times the product
of the nonzero anchor differences, the actual overlap
parameter
\(\gamma=\log_H\operatorname{lcm}_i\gcd(c_i+k,P)\)
therefore gives new support log mass at least
\(\max(0,5.994-3\gamma)\log H\): repetitions either
come from \(P\)'s prior roots or divide a fixed anchor
difference. This does not require pairwise coprimality
between the three books.

Use the same thinning proof, persisting the three
\(h\)'s and only the **\(k\) labels** of steps with
\(\gamma<.042\). The original \(S\) menu was used in
the lower moment, not as an address here. The old
support cap is \([.24(3+\#\{\text{low steps}\})+.001]\log H\);
take fixed \(0<v\le .001/[12(m+1)]\).
All lists still have fixed size, so the literal union
retention probabilities and all fixed-size divisor
menus have only subpower losses. Condition on \(B_0\)
using the same actual inherited \(Q_{B_0}\) gate and
the retained multiplicity threshold \(H^{.21999}\).
The three \(h\)'s cost \(H^{3(.30882)+o(1)}\);
one true smooth first root recovers \(T\) and all six
anchors. Low steps cost one menu of exponent \(.30882\).
For high steps the genuine divisor tuple of the
already decoded \(P\) recovers one nonunit-allowed
full smooth progression, exactly as above.

The single conditional cost of the global fresh
union gives initial exponent
\(3(.30882)+1/3-.0446(1.998-.721)=1.202839134\ldots\).
A low step adds at most
\(.30882-.0446(5.994-3(.042)-.24)=.0578112\);
the high branch gives at most \(.057620534\ldots\)
before the same tiny bin errors (the maximum is at
\(.042\), and at \(\gamma\ge1\) the exponent is
nonpositive). Thus the upper exponent is less than
\(16.0026\), against \(16.1936\). The fixed-height
tail and the original \(X_B\) integration are as in
§13. All constants here, including \(m\), are fixed
before \(V\) tends to infinity. The mirror anchors the
second book with shifts \(-k\) and does not swap the
gap axes. For comparison, the direct \(.1817\) cap
for small native sum rows from the \(H^{.34614}\)
high-\(R\) center menu would also need an actual
\(.22\) upper \(h\) dyad. This triple count needs
neither that upper dyad nor a high-\(R\) hypothesis.

**Stable removal on both ends.** View the original
words as a bipartite multigraph on the two native
center copies, with their actual \(h\) on each edge.
For a given pair of centers, \(k\) is determined,
and an original edge is determined by that pair and
\(h\). Repeatedly remove a center copy having fewer
than \(H^{.20}\) different \(h\)'s on its *current*
incident edges. Charge each edge to its first
deletion, grouped by the side of its removed center.
At a center copy all charged edges occur at its
one deletion, so the union of removals on each side
satisfies the active-\(h\) cap just proved. Thus this
costs two applications, not a charge per iteration.
In the surviving core every center copy on each
side has at least \(H^{.20}\) current active \(h\)'s.
On one side each \((T,h)\) is an actual original
gap book, so
\[
 \sum_T a(T)\le
 \sum_{\{h:\,r_B^-(h)\ge H^{.22}\}}r_B^-(h)
 \ll Q_B(H)H^{-.22}.
\]
Consequently each center menu in this actual core
has size \(O(H^{.3288})\).

Use this **first** core to extend the low-\(R\)
payment to \(R_B^\pm(T)\le H^{.282}\): on one chosen
side the actual \((T,k)\) menu in that positive
subfamily has size \(O(H^{.6108})\), so the
two-book wedge lower exponent is \(.8849\).
The original \((T,h_1,h_2)\) menu still costs
\(H^{.7488+o(1)}\), giving lower exponent \(13.8144\)
for 96 common offsets. In the §13 upper argument
use the same relaxed threshold for the \(B_0\)
menu bound \(R_{B_0}^\pm(T)\le H^{.282}\) and split
at \(\gamma=.0898\). The initial exponent remains
\(.883315134\ldots\), and the low and high costs are
at most \(.13319656\) and \(.13318856\) respectively
before bin errors, giving an upper exponent less
than \(13.6703\). The improved center count was used
only in the original lower bound; the auxiliary
palette is **not** assumed to inherit an active core.

Remove both paid moderate-\(R\) sides as subfamilies
of the first core. Then run the full iterative active
removal again, charged in the same two side families,
since deleting the moderate-\(R\) edges can lower
active counts on either side. The final retained
source has both original ordinary relaxed menus
\(R_B^\pm>H^{.282}\) and at least \(H^{.20}\)
currently active distinct \(h\)'s at both its
center copies. The latter is not a lower bound on
the number of \(h\)'s common to a fixed pair of
centers. This remaining simultaneous sector, the
heights above the actual \(Q_B\) gate, and S01
are still open.


### A core with many actual common-gap completions at each center

Still on the same actual \(Q_B(H)\le H^{.7488}\) layer,
start with the preceding retained source, and count only
its original strict words. An edge between the two center
copies \((T,T')\) fixes \(k=(T'-T)/2>0\); its parallel
edges are exactly its different physical \(h\)'s. In a
current positive edge family write \(a(T)\) for the number
of different \(h\)'s at a center copy and \(d(T,T')\)
for the number of its edges at one fixed opposite center.
These are current counts, not ordinary multiplicities
in the full stock or independent candidate menus.

**Pay relatively large actual codegrees.** Fix one
orientation and a bin \(\sigma\) of width \(.0001\),
with \(0\le\sigma\le1\). Suppose a chosen positive
family has at most \(H^{\sigma+.0001}\) actual
anchored \(h\)'s at each native center on this side,
and at least \(H^{.0299+\sigma/2}\) actual edges
at each of its occupied pairs. If its size is
\(Y\ge H^{.74785}\), the ordered triples of distinct
\(h\)'s at a fixed true pair, counted across all such
pairs, contribute at least
\(Y H^{.0598+\sigma-o(1)}\): use the third falling
factorial of each actual pair multiplicity.
Group by the true \((T,h_1,h_2,h_3)\). As above,
the number of groups is at most
\[
 H^{\sigma+.0001}\sum_T r_B^+(T)^2
        \ll H^{.7489+\sigma}.
\]
Hence 640 different true common \(k\)'s per group,
after removing bounded-degree groups and actual shared
root choices, give a lower exponent
\[
 640(.80765+\sigma)-639(.7489+\sigma)
                    =38.3489+\sigma .
\]
The same three-book decoding and global fresh-support
ledger of the preceding result gives upper exponent
\(1.202839134+640(.0578112)+o(1)<38.2021\), with
the fixed small bin errors included. Its initial
true anchors, repeat multiplicity at most three, and
retained labels are unchanged. In particular it does
not require an upper \(a(T)\) estimate in \(B_0\).
Thus this sign-and-bin family has the same good-palette
expected \(O(H^{.74785})\) payment. The mirrored
orientation again uses signed shifts of the actual
books, not an exchange of the difference axes.

**Iterate, charging each original edge only once.**
Use a fixed deletion order on the finite current
graph. Delete a center copy with \(a(T)<H^{.20}\),
or the edges of a single active anchored book
\((T,h)\) if it has fewer than \(H^{.219}\) current
complete neighbors. Also delete *all* current edges
at a fixed pair if
\(d(T,T')\ge H^{.0299}\sqrt{a(T)}\) on either side.
In the last case choose a violating side and record
the current bin
\(\sigma\le\log_H a(T)<\sigma+.0001\) there.

Charge an edge to the first deletion removing it.
The low-center deletions are grouped by side as
in the previous active-core proof. Each low-book
label can be deleted once per side, and the total
number of actual labels is \(O(H^{.5288})\);
at \(H^{.219}\) edges per label this costs
\(O(H^{.7478})\) per side. Group full-pair deletions
by the chosen side and \(\sigma\). A fixed pair is
removed completely once; its assigned edges still
carry their actual multiplicity at that deletion.
For any one center in a sign-and-bin family,
all charged \(h\)'s lie in its active set at the
first charged deletion in that bin, since the
current sets only decrease. Thus its union of
charged labels is bounded by \(H^{\sigma+.0001}\),
and the just-proved result applies to the whole
sign-and-bin family. There are a fixed finite number
of bins and signs, not a loss per deletion. All
families inherit the same original gates and use
the same finite normalization.

At termination each retained actual \(T\) has
\(a(T)\ge H^{.20}\), and every one of its \(a(T)\)
active books has at least \(H^{.219}\) distinct
fully completed physical \(k\)'s in the remaining
family. Hence the incident edge count there is at
least \(a(T)H^{.219}\). Divide by the upper
\(H^{.0299}\sqrt{a(T)}\) for each fixed opposite
center to obtain at least
\[
                        H^{.1891}\sqrt{a(T)}
                 \ \ge\ H^{.2891}
\]
distinct **actual** \(k\) neighbors on either side.
This is a union across the true books; it does not
give a common \(h\) for all those neighbors. The
old relaxed \(R_B^\pm\) menus are still taken in
the original \(B\), and all true words retain their
own shared \(h\) and strict orientation. The
remaining stable core and the heights above the
actual \(Q_B\) gate are not paid here.


## 14. Relative transport through larger actual \(Q_B\)-bins

**A structural reduction above the old pointwise gate,
not a payment of the high-\(Q_B\) core.** Keep the same
\(B(t)\), \(b\in[.0669,.0671]\), frozen \(y\ll L^{3/2}\),
macro window \(V^a\le H\le V\), and actual finite
\(X_B\) with \(\lambda=.748\). Use the same squarefree
macro roots and original strict words. For a fixed grid
of width \(10^{-5}\), consider the actual pointwise bin
\[
 H^{e-10^{-5}}<Q_B(H)\le H^e,\qquad .7488<e\le .823.
\]
Put \(\Delta=e-.7488\), \(u=.22+.3\Delta\).
First restrict the three true ordinary multiplicities
on \(h,k,S\) to be at least \(H^u\).

The three-book argument of §13 applies in this bin
with threshold \(Y\ge H^\theta\), \(\theta=e-.0002\).
The original \((T,k)\) menu is bounded by the two
actual \(S,k\) menus, each of exponent
\(e-2u=.3088+.4\Delta\). In the smaller palette \(B_0\)
retain the selected labels at threshold \(H^{u-.00001}\);
its necessary upper gate is \(Q_{B_0}(H)\le H^e\).
The new label menu has exponent \(.30882+.4\Delta\).
The actual overlap witness filter \(.24\) still has
rejected exponent at most \(.219437334\ldots<u\).
Nothing about the lower \(Q_B\) gate or the active
center sets is passed to \(B_0\).

Take \(m=640\) once throughout all \(e\)-bins. In the
same three-primitive-book decode, the first-word cost
increases by \(1.2\Delta\) (three \(h\) addresses),
each low-overlap step increases by \(.4\Delta\), and
the high-overlap AP cost is unchanged. The conditional
upper exponent, before the tiny overlap bin errors,
is \(38.20200714+257.2\Delta\).
For the low-active cap \(a(T)<H^{.20}\) the actual
three-wedge lower exponent is
\[
 (e+.20)+m(3\theta-4(e-2u)-(e+.20))
       =40.5008+257\Delta .
\]
For high actual pair codegree use the cutoff
\(d(T,T')\ge H^{\eta_e}\sqrt{a(T)}\),
\(\eta_e=.0299+.2\Delta\). In a current \(a\)-bin of
width \(.0001\) with lower exponent \(\sigma\), the
corresponding lower exponent is
\[
 (e+\sigma+.0001)
   +m\{\theta+2\eta_e+\sigma-(e+\sigma+.0001)\}
       =38.8289+\sigma+257\Delta .
\]
Both margins exceed \(.61\) uniformly, including
the bounded-bin losses in §13. The same genuine
witness expansion and fresh-support cost therefore
give fixed-height probability \(O(H^{-.6})\) for
either exceptional high count, on the original good
palette and stated \(Q_B\)-bin.

Below that exception, the bound is **relative**:
\(Y\le H^{e-.0002}\le Q_B(H)H^{-.00019}\).
Use the original \(d\nu(H)/X_B\) and its pathwise
integral of \(Q_B\) to pay this branch. On the rare
branch use \(Y\ll H^e\) and \(X_B\ge1\) to bound
the expectation absolutely, then integrate at fixed
heights by Fubini; \(e-.6<.748\). Use neither a
ratio of expectations nor a first-crossing argument.

The low anchored-book degree \(H^{u-.001}\) is paid
by the actual original book menu \(O(Q_BH^{-u})\).
The previous deterministic first-deletion charges
by side and by the current \(a\)-bin therefore give
a stable remaining family with actual \(a(T)\ge
H^{.20}\) and a union of at least
\[
                       H^{.1891+.1\Delta}\sqrt{a(T)}
\]
actual different \(k\) neighbors per center. This is
derived by summing the current same-gap edges over
the literal anchored books and using the pair
codegree upper bound, not by claiming one common
\(h\) on all those neighbors. Each retained edge
has its original complete books and its own \(h\).

For upper-bin endpoints \(e\ge.8187\), an original
word with **any** of the three real axis
multiplicities below \(H^u\) is paid directly.
The corresponding ordinary positive first moment
cost is \(O(|A_B(H)|^2H^u)\), also for true sums
using the opposite books. Divide by the actual
lower bin bound for \(Q_B\), using the good-stock
\(\alpha\le .288733334\). The relative exponent
is at most \(.572836668-.7e+o(1)\), strictly below
\(-.00025+o(1)\) on this range. Thus even without
imposing the three thick-axis thresholds at those
upper-bin endpoints, the remaining contribution
comes from the stable family just specified.

Finally the annealed bound
[(3) for the actual \(B\)](polylog-friable-energy-annealed-initial-clock.md#1-positive-expansion-of-shared-and-repeated-valuations)
with its unweighted exponent weakened to \(1\)
gives \({\bf E}_t E(A_B(H))\le H^{.8216+o(1)}\)
at macro heights. Markov on upper endpoints of
ordinary height dyads up to \(V\), with threshold
\(H^{.8225}\) at those endpoints, then monotonicity
give the simultaneous \(.823\) cap except with
exponentially small probability in \(L\). Intersect
with the original simultaneous AP good event.
The bad-palettes contribution is paid only by
probability using the original pathwise strict
normalized integral bound. The grid and the
\(a\)-bin list are fixed finite sets, and the
estimates are uniform in the same clock band.
The stable families, including those with large
actual \(Q_B\), still need a general upper bound.
S01 remains open.


## 15. Fixed-shape moments charging only fresh support

**Uniform shape caps without a \(Q_B\) gate.** Use the same
frozen \(y\), actual squarefree palette \(B(t)\), and
macro heights and clock band. For a fixed number \(r\ge2\)
of actual integer forms \(n_i=\epsilon_i x+c_i\),
\(\epsilon_i=\pm1\) and \(|c_i|=O(H)\), require all roots
in \([H^{.999},H]\) and true pair gcds at most
\(H^\zeta\), \(\zeta=.00003\). For any fixed \(\epsilon>0\),
outside a palette exception of probability
\(\exp(-\Omega_a(L))\), simultaneously in these true
shapes and heights the number of starts is at most
\(H^{\theta_r+\epsilon}\), where
\[
 A_r=.998r-\binom r2\zeta,\qquad
             \theta_r=\max\{0,\,1/3-.0446 A_r\}.
\]
Only fixed values of \(r\) are used below. In particular
one may take \(c_4=.1554,\ c_6=.0664,\ c_7=.022\);
for \(8\le r\le10\) one has \(\theta_r=0\). Here \(.998\) permits the true upper
height dyad while leaving the original \(.999\) cut.

For the proof expand a fixed large ordinary moment
of the number of starts. Allow repeated starts.
Enumerate tuples in the full frozen stock, charging
each prime's Bernoulli probability only upon its first
actual occurrence. In one step let \(P\) be the product
of all earlier true roots. The genuine divisors
\(d_i=\gcd(n_i,P)\) have only divisor-many choices
because \(r\) and the moment are fixed. Put
\(D=\operatorname{lcm}_i d_i\), \(\Gamma=\log_H D\).
The affine equations give one compatible class for
the start modulo \(D\). Count one actual root in the
full frozen smooth progression at ratio \(O(H/D)\);
for a nonunit class divide its actual residue/step
gcd, preserving this ratio and the original cutoff.
The resulting exponent is \((1-\Gamma)_+/3\).

The union within the new word has log mass at least
\(A_r\log H\): one excess occurrence of a prime costs
at most its contributions to the actual pair gcds.
Because the roots are squarefree the overlap with
prior support is **exactly** the radical \(D\).
The fresh contribution to the exponent is therefore
at most \(-.0446(A_r-\Gamma)_+\), up to a uniform
subpower factor from the allowed prime bound.
Partition \(\Gamma\) into fixed small bins, paying
the lower endpoint for progression length and upper
endpoint for overlap. For \(0\le\Gamma\le1\) the
combined exponent is nonincreasing; for
\(\Gamma\ge1\) it is at most zero. It is not counted
as a negative term on this latter range. This gives
\(\theta_r\) with an arbitrarily small fixed bin
loss, uniformly at each actual history. Iteration
bounds the chosen moment, without independence of
roots or windows. Pick its order sufficiently large
and fixed before \(V\), so Markov beats the
polynomial menu of true integer shapes and upper
height dyads. This proof does not need the
good-\(B\) AP assumption of §2.

There is also an ordinary nonzero-gap and positive
sum row cap \(H^{.2444}\), without requiring macro
individual roots. For a primitive book split by
the actual smaller-root dyad \(U\) and count that
root in one interval of length \(O(U)\), with the
other root determined by the real ordinary row.
The corresponding step has
\[
 (1+U/D)^{1/3}\min\{1,U^{-2(.0446)}D^{.0446}\}
                         \ll (1+U)^{1/3-2(.0446)} .
\]
This uses the same full frozen progression bound and
exact fresh support, including when \(U\) is short.
Sum the dyads for the primitive cap. For an
ordinary book split by its exact internal gcd
\(g\mid h\) or \(g\mid S\), passing to its actual
primitive quotient book in the same stock (which
may then be enlarged to height \(H\)). The true
divisor menu is subpower and the bound is uniform
in quotient row labels. The possible identical
midpoint in a sum row adds at most one. This
improves the row cap of §2, not the total energy.

### Three consequences with the original \(Q_B\) gate

The following are uses of these unconditional
shape caps on the same good palette; the source
hypotheses of §§3, 6 and 8, including their true
\(Q\le H^e\) gate, macro/gcd cuts and unfiltered
same-\(h\) bad count \(Z\), are unchanged.

* **Two-axis stars.** In §3 take the two genuine
  distinct neighbors and \(c_6=.0664\). At
  \(e=.7488,u=.22,v=.2265\) the good edge exponent
  is \(2e-3u/2-2v+c_6/2=.7478\), without a third
  axis condition. The old two-axis ninth-slot
  payment used \(v\) at least about \(.2325\).
  The two-neighbor \(Z\) error is still
  \((QZ)^{1/2}\); height Cauchy uses the same finite
  \(X_B\).
* **Large actual side multiplicity in a central cycle.**
  At \(e=.7488,u=v=.22\), use a chosen real nonzero
  side difference with \(r(d)\ge H^{.2278}\),
  instead of the old \(.236\) threshold in §6.
  The true signed \(d\)-menu has size
  \(O(QH^{-2(.2278)})\).
  Apply the six-root two-neighbor bound to the
  auxiliary side pair at the same \(h\), and
  complete the other two actual books at cost
  \(O(H^{2u})\). The good cycle exponent is
  \(.7452+.44=1.1852\), below \(1.1856\).
  The auxiliary pairs need not satisfy a
  transported cross-shore gate. The bad term
  \(H^{2u}(QZ)^{1/2}\) loses \(H^{2u}\) before
  the cycle fourth root, giving
  \(Q(Z/Q)^{1/8}\) in the edge comparison.
* **Small intersection at one actual corner.**
  In §8 use the very same \(d,k,E_d,T,\ell_d(k)\)
  (one may restrict \(T\) further by the preceding
  high-\(r(d)\) payment). For a chosen true corner,
  require \(\ell_d(k)\le H^{.2933}\).
  Choose four new actual common neighbors distinct
  from the center. This gives seven different
  offsets in each half of the physical words:
  \(0,d,k,q_1,\ldots,q_4\).
  The two actual placements \(x,x+h\) give the
  bound \(H^{.044}\) with \(c_7=.022\) and recover
  the same original \(h\); no cross-half
  independence or distinctness is required.
  The good fourth factorial moment is at most
  \(H^{.044+4(.2933)}|D|^2\).
  Apply Hölder over the \(O(QH^u)\) actual
  centers. The good cycle exponent is
  \(1.1853<1.1856\), in place of the old
  \(.2745\) corner test. A bad same-half pair is
  an original same-\(h\) word in \(Z\), leaving
  five true other books. Its resulting cycle
  error is \(QH^{2u}(Z/Q)^{1/4}\); after the
  original cycle comparison and fourth root,
  height Hölder pays \(Q(Z/Q)^{1/16}\) in the
  same \(X_B\). The actual side orientation and
  all directed source gates are as in §8.

The good-palette failure for the shape caps is
paid only by its probability against the
original bounded normalized source. The refined
central region with both side multiplicities
below \(H^{.2278}\) and all four actual
intersections above \(H^{.2933}\) is not covered
by these comparisons. Neither general high \(Q_B\)
nor S01 is proved.


## 16. Five true common neighbors and seven-slot half shapes

**A whole two-axis band, and a separate central-side cutoff.**
Keep the sample actual clock, frozen palette, physical
height and source cuts of §§7, 10 and 15, with the same
ordinary strict count \(Q=Q_B(H)\) and the actual gate
\(Q\le H^e\). Let \(a\) be the exponent of the real anchor
multiplicity dyad and \(m\) that of a different real menu
dyad. The third axis need not be restricted.

On the chosen anchor graph let \(M\) be the number of
genuine common neighbors of a fixed ordered pair of
distinct books on one side. Count \((M)_5\): the pair and
the five ordered distinct neighbors give seven books.
For the original \(h\)-anchor and \(k\)-menu, write the two
starts \(x,x+d\), with \(d\ne0\). Each neighbor has start
\(x+k_i\) for \(k_i,k_i-d\) in the actual positive menu
\(D\). Thus at fixed \(d,k_1,\ldots,k_5\) the two shapes
have offsets \(0,d,k_1,\ldots,k_5\) and placements \(x,x+h\).
Their positions recover the original physical \(h\). Each
half has seven distinct roots; no inter-half distinctness
or independent palette is required. With
\(m_D(d)=|D\cap(D+d)|\), the good moment is bounded by
\[
 W_5^{\rm good}\ll H^{.044}\sum_{d\ne0}m_D(d)^5
             \le H^{.044}|D|^6.
\]
Both half counts use \(c_7=.022\) of §15 in the same
actual \(B,H\). A bad pair lies within one half and comes
from distinct actual books at that anchor. Those two
books are a true contribution to the **unfiltered**
\(Z(H)\) of §3; the other five books cost \(O(H^{5a})\).
Hence \(W_5^{\rm bad}\ll H^{5a}Z(H)\).

The other choices of axes use the actual graph maps of
§10, with five neighbors in place of seven. For a difference
anchor and sum menu, the two half-shapes are
\((t,t+d,(S_i-t)_{i=1}^5)\) at \(t=x,x+h\) for the
\(h\)-anchor (and with the actual book gap \(k\) for the
\(k\)-anchor). The second half has no cross-copy equality:
such an equality would give \(h=k\) on an original strict
edge. For a sum anchor first split the original orders
\(h<k\) and \(k<h\), and use the lower-start outer and
middle books. With lower outer start \(x\) and middle start
\(z_i\), use either the true near label \(z_i-x\) or true
far label \(S-z_i-x\), together with its translate by
\(-d\). The two half-shapes are the indicated placements
and reflections of §10 (the far case pairs lower outer
roots with upper middle roots, and conversely). The first
menu label and its translate recover \(d\), so the total
label menu is at most \(|D|^6\) in every case. A bad pair
of distinct true sum-books \((A,S-A),(B,S-B)\), with
\(A\ne B\) the lower starts, gives the real distinct same-gap
books \((A,B),(S-B,S-A)\) up to ordering. Their four roots
recover \(S\) and retain the large pair gcd in \(Z(H)\);
the other five books use this same actual \(S\).
All these are upper counts with the original source
orientation as a mask, not a transport of \(C_\perp\)
to a different axis.

There are \(O(Q)\) real ordered side pairs; apply
\((M)_2\ll 1+((M)_5)^{2/5}\) and Hölder. The contribution
of distinct-book four-cycles in the unrestricted menu is
bounded by a constant times
\[
 Q+Q^{3/5}\bigl(H^{.044}|D|^6\bigr)^{2/5}
       +QH^{2a}(Z(H)/Q)^{2/5}.
\]
A zero \(Q\) case is vacuous. As in §4, the lower
four-cycle comparison (subtracting repeats at cost
\(O(H^aY)\)) gives for the actual source edge count
\[
 Y\ll QH^{-a/3}+Q^{9/10}Z(H)^{1/10}
      +H^{\,3e/2-a/2-6m/5+.0044}.
\]
Here \(|D|\ll QH^{-2m}\) is the actual menu size.
The factor \(H^{2a}\) cancels before taking the fourth
root of the bad term. Height Hölder, against the original
finite \(d\nu/X_B\), pays the remaining
\(Q^{9/10}Z(H)^{1/10}\); the shape exception and short-root
cut use their earlier normalized payments.

For example \(e=.7488,\ a=.22,\ m=.2248\) gives the
strict edge exponent \(.74784\), compared with \(.7512\)
in the six-slot star of §15 or \(.75642857\ldots\) in
the old seven-neighbor comparison of §7 in the same
difference orientations. This is an actual entire two-axis
dyad on the stated \(Q\) layer; the three-axis argument
of §12 does not apply without its third multiplicity
condition. One may choose any two of the actual axes
using the graph maps above.

**A central cutoff on either true side.** In the
original \(h/k\) graph at \(e=.7488,\ a=m=.22\), keep only
the side pairs with \(m_D(d)\le H^{.2945}\) in the same
factorial moment. Its good menu is bounded by
\(H^{4(.2945)}|D|^2\), so the good cycle exponent on
that side is
\[
 (3/5)(.7488)+(2/5)\bigl(.044+4(.2945)+2(.3088)\bigr)
     =1.18512<1.1856.
\]
The opposite side uses the signed-offset mirror without
switching the original \(h,k\). The resulting good term
in the original edge comparison has exponent \(.74788\);
the bad term has the identical \(X_B,Z\) treatment.
This is a cutoff on the **actual side-menu size**, not
the local corner intersection of §15. It can be applied
without \(\ell_d(k)\le H^{.2933}\) or the high-\(r(d)\)
test, and does not assert that any particular cycle must
enter these subregions. The cycles above the new
side-menu cutoff on both sides can still remain; the
balanced central layer, general high \(Q_B\), and S01
are not proved here.


## 17. Exact-\(Q\) payments and genuinely common seven-book witnesses

Keep the fixed sample clock, actual macro height, positive
source cuts and shape event of §§15–16. The gate remains
the **same actual** \(Q=Q_B(H)\le H^{.7488}\), and the
normalization remains the original \(X_B\).

### Relative bounds on that actual layer

In the unrestricted five-neighbor comparison of §16, retain
the exact \(Q\) in both the menu size and the four-cycle
comparison. The good edge term is
\[
      Q^{3/2}H^{-a/2-6m/5+.0044}.
\]
For actual distinct-axis dyads \(a=.22,\ m=.2241\), this is
at most \(QH^{-.00012}\), without a third-axis condition.
The original graph maps, repeated-book term and normalized
\(Z\) term of §16 are unchanged.

In the original balanced \(h/k\) graph put \(u=v=.22\).
The actual side-menu cut \(m_D(d)\le H^{.2967}\) in §16
costs a good cycle term at most
\(Q^{7/5}H^{.0176+(8/5)(.2967)-(8/5)v}
 \le QH^{2u-.00016}\).
After the already-paid \(P(d)\) and high-\(r(d)\) cuts of
§§6 and 15, let \(T\) consist of the nonzero residual side
differences: \(m_D(d)>H^{.2967}\),
\(P(d)>H^{.1276}m_D(d)\), \(r(d)<H^{.2278}\).
For \(\ell_d(k)=|(D\cap(D+d))\cap(k+T)|\) use the actual
corner comparison of §15 with \(\ell_d(k)\le H^{.2967}\).
Its good cycle term is
\[
 Q^{5/4}H^{3u/4-v+.011+.2967}\le QH^{2u-.0001}.
\]
The mirror on either side uses the original \(h/k\)
orientation. These bounds are relative to the actual
\(QH^{2u}\), not absolute \(H^{1.1856}\) comparisons.

### Seven actual books at one and the same \(h\)

Let \(C\) be the number of distinct-book four-cycles in
the original positive graph with edge count \(Y\). Call
a cycle bad if it fails a side or corner test just used,
or has a true large pair gcd among its roots. The old
\(P,r\) and same-height \(Z\) estimates, with the exact
\(Q\) in the menus, and the two relative cuts give
\[
 C_{\rm bad}\ll QH^{2u}
      \bigl[H^{-.0001}+(Z(H)/Q)^{1/4}\bigr].
\]
The zero \(Q\) case is vacuous. If a fixed positive fraction
of \(C\) is already bad, apply the original four-cycle
comparison to this bound. Otherwise group the cycles by
their **true right book pair at its actual \(h\)**. If the
pair has \(M\) common left books and more than one percent
of its \(\binom M2\) pairs of left books form bad cycles,
discard it; this loses at most \(100 C_{\rm bad}\) cycles.
With constants chosen in the preceding alternative this
does not exhaust the good mass. Pairs with \(M<3\) cost
\(O(Q)\) cycles, already harmless in the original cycle
comparison. In every remaining right pair, all three
pairs in a triple of left books are good for at least a
fixed fraction of its \(\binom M3\) triples: a bad left pair
spoils at most \(M-2\) triples. Hölder over \(O(Q)\) actual
right pairs therefore gives a genuine incidence count
\(W_{3,2}\gg C^{3/2}/Q^{1/2}\).

Group these incidences by the **same \(h\) and same true left
triple**. Let \(g\) count its qualifying right pairs in
\(W_{3,2}\). There are at most \(O(QH^u)\) such groups,
from the true book multiplicities. Then
\[
 \sum g^2\gg W_{3,2}^2/(QH^u)
          \gg Y^{12}H^{5u}/Q^{11}
\]
unless the old original-cycle repetition term already pays.
Two chosen right pairs sharing a book cost
\(O(H^u W_{3,2})\); if this is comparable to the lower
comparison it implies \(Y\ll QH^{-u/6}\). Thus one may
require four distinct right books. The two designated
right pairs each give three good four-cycles with the
chosen left triple; no condition on the other right
pairs is asserted.

Groups with \(g\le H^{.4398}\) cost \(O(QH^{5u-.0004})\).
Every group left has at least \(H^{.2199}\) actual common
right neighbors at that **same** \(h\). Write the three
left starts as \(x,x+d,x+e'\) and let
\[
 t(d,e')=|D\cap(D+d)\cap(D+e')|.
\]
These three actual left side differences are in \(T\), and
the four true right offsets \(q_i\) all enter this literal
triple menu. At fixed \((d,e',q_1,\dots,q_4)\) the two
placements \(x,x+h\) of the seven distinct offsets recover
the actual \(h\) and all the books. If \(t(d,e')\le H^{.2927}\),
the good two-half count and \(\sum_{d,e'}t(d,e')=|D|^3\)
give \(H^{.044+3(.2927)}|D|^3\ll QH^{5u-.0003}\).
If any pair of the fourteen roots has gcd above the cut,
including across halves, its roots lie in two distinct
books: each individual \(h\)-book is primitive by the
original source gate. That real pair belongs to the same
**unfiltered** \(Z(H)\) at \(h\); choosing the other five
books costs \(O(H^{5u})\). This also covers any shared root
between distinct books.

Let \(W_{\rm deep}\) be the remaining actual count with
\(g>H^{.4398}\), \(t(d,e')>H^{.2927}\), the two qualifying
disjoint right pairs and all fourteen roots distinct with
small pair gcds. The comparisons yield
\[
 Y\ll QH^{-.000025}
       +Q(Z(H)/Q)^{1/16}
       +Q\left(\frac{W_{\rm deep}}{QH^{1.10}}\right)^{1/12}.
\]
The worse \(Z\) exponent comes from the initial bad-cycle
alternative; seven-book bad terms alone would give \(1/12\).
The positive terms in \(Q\) are integrated only against
the original finite \(d\nu/X_B\). In particular height Hölder
uses \((\int Q\,d\nu/X_B)^{1-\theta}
(\int Z\,d\nu/X_B)^\theta\) for the corresponding bad
error. There is no pointwise small-\(Z\) assumption.
The shape exception is paid as in §15.
A thick *label* triple does not imply any of these full
witnesses by itself. This is a reduction to a smaller
real count \(W_{\rm deep}\), **not an estimate for that
count**, the balanced central layer, general high \(Q\),
or S01.


## 18. A true side-ratio payment from the two right pairs

Keep the original balanced \(h/k\) graph and the same
actual \(Q=Q_B(H)\le H^{.7488}\), with \(u=v=.22\) and
the sample clock, heights and shape event of §17.
Here \(r\) is the ordinary actual difference multiplicity
at this very stock and height. Consider the actual side
menu \(T_0\) of nonzero differences satisfying
\[
       m_D(\Delta)\le H^{.0765}r(\Delta).
\]
We only need differences realized by two distinct same-\(h\)
books. Such a \(\Delta\) has \(r(\Delta)\ge2\): the two
lower endpoints and the two upper endpoints give different
true \(\Delta\)-books, even if the pairs share an endpoint.
Thus \(\sum_{\Delta\in T_0}r(\Delta)^2\ll Q\), with no
diagonal term needed.

Let \(C_0\) count all distinct-book cycles in the original
graph for which the two right books have their actual
difference in \(T_0\). No passage through the former
side or corner tests is required. At each true qualifying
right pair all \(\binom M2\) pairs of common left books
count in \(C_0\), for \(M\) the number of real common
lefts. Pairs with \(M<3\) cost \(O(Q)\) cycles. Otherwise
Hölder gives a true three-left, two-right incidence count
\(W_{3,2}\gg C_0^{3/2}/\sqrt Q\). Group it by the same
actual \(h\) and left triple and denote by \(g_0\) its count
of qualifying right pairs. There are \(O(QH^u)\) groups.
The sum \(\sum g_0^2\) counts two designated right pairs,
**each** with its true difference in \(T_0\). Pairs of right
pairs sharing a book cost \(O(H^u W_{3,2})\). If this is
comparable to the lower bound from Cauchy, then
\(W_{3,2}\ll QH^{2u}\) and \(C_0\ll QH^{4u/3}\).
Otherwise the resulting seven-book count \(W\) has
\(W\gg C_0^3/(Q^2H^u)\).

For a set \(E\) let
\[
 t_E(d,e')=|E\cap(E+d)\cap(E+e')|.
\]
Fix the actual left offsets \(0,d,e'\). A true right pair
with positive gap \(\Delta\) and lower offset \(q\) has the
six original \(k\)-labels \(q,q-d,q-e'\) and those same
three labels plus \(\Delta\). Thus it is addressed by
\(q,q-d,q-e'\in E_\Delta=D\cap(D-\Delta)\). The two
designated right pairs are addressed by the square of
\(\sum_{\Delta\in T_0}t_{E_\Delta}(d,e')\) (allowing
extra choices only for this upper count). This uses the
**same** \(E_\Delta\) in all three memberships. Expanding
the square for one set \(E\) gives the exact identity
\[
      \sum_{d,e'}t_E(d,e')^2=\sum_s m_E(s)^3\le |E|^4.
\]
Indeed each two base labels at signed difference \(s\)
have \(m_E(s)\) choices for each of the two translations.
The triangle inequality in \(\ell^2(d,e')\) gives the
label-menu bound
\[
    \sum_{d,e'}\left(\sum_{\Delta\in T_0}t_{E_\Delta}(d,e')\right)^2
       \le \left(\sum_{\Delta\in T_0}m_D(\Delta)^2\right)^2
       \ll Q^2 H^{.306}.
\]
For every genuine disjoint address, the seven distinct
offsets are placed at \(x,x+h\), recovering the same
actual \(h\). Section 15 supplies \(H^{.044}\) for the
two good placements, in the same palette. Any true bad
pair among the fourteen slots goes to the original
unfiltered \(Z(H)\) and costs five further actual books,
as in §17. Hence
\[
 W\ll Q^2 H^{.350}+Z(H)H^{1.10},
 \qquad
 C_0\ll QH^{.4396}+QH^{.44}(Z(H)/Q)^{1/3}.
\]
The zero \(Q\) case is vacuous. For cycles on the other
side use the signed-offset mirror, not an exchange of
the original \(C_\perp\) gate. The old four-cycle comparison
divides the bad term by \(QH^{.44}\) before its fourth
root, and height Hölder still uses the original finite
\(X_B\).

For comparison, the budget point \(r(\Delta)\) at exponent
\(.2255\) and \(m_D(\Delta)\) at exponent \(.3020\) meets
the new ratio. In this dyad even including the cardinality
bound \(O(QH^{-2(.2255)})\) in the old five-neighbor menu
gives cycle exponent \(1.1900\), above the same relative
reference \(1.1888=.7488+.44\); the old high-side star
gives \(1.1898\). At \(Q\le H^{.7488}\) that cardinality
bound has exponent \(.2978\); it does not ensure that a
local intersection using this smaller opposite-side menu
is below \(.2967\). The bound is not the actual intersection
size. This separates sufficient criteria at the level of
their budgets, not by assuming a real stock attains the
sample simultaneously. The new result pays one actual
side or its mirror. It does not bound the whole \(W_{\rm deep}\)
or prove S01.


### A middle ratio on all nine actual same-side pairs

Use the same \(u=v=.22\), same \(Q\) gate and same \(D\).
The other ratio extreme also has a direct payment.
For a nonzero actual side difference with
\(m_D(\Delta)\ge H^{.0889}r(\Delta)\), the ordinary count
\(P(\Delta)\) of §6 is at most
\(r(\Delta)(r(\Delta)-1)\): the two fixed same-\(h\)
books give two different genuine \(\Delta\)-books from
their lower and upper roots, and these recover the side
pair and its actual \(h\). Complete the other two books
at this same \(h\) at cost \(O(H^{.44})\).
Since \(\sum_\Delta m_D(\Delta)^2\le |D|^3\), such
side cycles contribute at most
\[
 H^{.44-.1778}|D|^3
       \ll Q^3 H^{.44-1.4978}
       \le QH^{.4398}
\]
on the actual gate. This comparison uses the true
\(P(\Delta)\), not a count of labels guessed to be books.

Each of the seven-book witnesses of §17 has all twelve
original edges: each of its four right books belongs
to one of the two designated qualifying right pairs
and is a common neighbor of the same true left triple.
Consequently **any** two books on one side and any two
on the other make an original subcycle, even for an
undesignated right pair. If any of the three left or
six right position-pairs fails the open window
\[
      H^{.0765}<
      \frac{m_D(\Delta)}{r(\Delta)}
      <H^{.0889},
\]
take a subcycle containing that very pair. The two
endpoints on the opposite side can be selected by a
fixed slot rule. Given this actual four-cycle and its
\(h\), the other three books have \(O(H^{.66})\)
choices in the same real row, with bounded slot
multiplicity. The two proved side bounds, and their
mirrors, therefore remove these witnesses at cost
\[
  O\!\left(QH^{1.10}\bigl[H^{-.0002}
                         +(Z(H)/Q)^{1/3}\bigr]\right).
\]
Here the nine pairs are position-pairs; their nonzero
distances need not be nine different numbers.

Write \(W_{\rm mid}\) for the resulting part of the real
\(W_{\rm deep}\), with all nine ratios in that window.
The right-pair count \(g\) used to define its original
groups is still the actual count of §17, before this
additional cut. The twelve-th-root edge comparison
becomes
\[
 Y\ll QH^{-1/60000}
       +Q(Z(H)/Q)^{1/36}
       +Q\left(\frac{W_{\rm mid}}{QH^{1.10}}\right)^{1/12}.
\]
In particular the new bad exponent is \(1/36\), not the
old \(1/16\); it is paid by the same finite-height Hölder
argument against the original \(Z\) and \(X_B\).
The subcycle argument requires actual complete books in
one true row throughout. It does not assert good old
corner tests for the undesignated pairs or estimate
\(W_{\rm mid}\).


## 19. An exact support-erasure bound at an earlier clock band

**This pays the full two-axis \((.22,.22)\) dyad only on the
actual \(Q_B(H)\le H^{.7488}\) gate at \(b\in[.072,.074]\).**
Keep \(t=L^{-b}\), the frozen \(y\ll L^{3/2}\), the original
\(X_B\) and finite height measure \(d\nu\), and \(V^{a_0}\le H\le V\)
for fixed \(a_0>0\). Retain positive original cross-coprime
words with squarefree roots in \([H^{.999},H]\) and pair gcds
at most \(H^\zeta,\ \zeta=.00003\). Let \(Y_B(H)\) count this
family with both *actual ordinary* \(r(h),r(k)\asymp H^{.22}\),
and be zero off the gate. The two multiplicities are those of
the original stock, not of a smaller palette. Then, for some
fixed \(c=c(a_0)>0\), uniformly on this actual clock band,
\[
       {\bf E}_t\int_{V^{a_0}}^V {Y_B(H)\over X_B}\,d\nu(H)
                    \ll V^{-c}.
\]
No sum multiplicity condition is imposed.

**Uniform true witnesses after restoring a small intersection.**
For any deterministic \(U\) generated by the prime supports
of at most 48 smooth integers at height at most \(H\), consider
macro squarefree \(d\)-books with internal gcd at most
\(H^\zeta\) whose union support has intersection with \(U\)
of log mass at least \(\gamma\log H,\ \gamma=.064\).
Simultaneously for all \(d\ne0,U,H\) their number even in
\(B\cup U\) is at most \(H^{.2194}\), except on a palette event
of probability \(\exp(-\Omega_{a_0}(L))\) at each fixed \(t\).

Indeed expand a sufficiently large fixed ordinary moment at
fixed \(d,U,H\). With \(U\) inserted deterministically,
the next book's actual gcds with the product of the
generators of \(U\) and previous book roots impose a single
physical AP of modulus their lcm \(H^\Gamma\), with
\(\Gamma\ge\gamma\). The true divisor menu is \(H^{o(1)}\)
at fixed order. The full smooth AP cap, including the
nonunit class, is \(H^{(1-\Gamma)_+/3+o(1)}\).
The two-root union has log mass at least
\((1.998-\zeta)\log H\), and the exponent for its fresh flags
is at most \(-(2b/3)(1.998-\zeta-\Gamma)_++o(1)\).
These are sequential factors of the **one** literal union
probability; no independent book sampling is asserted.
Their combined exponent is maximal on \([\gamma,1]\) at
\(\gamma\), and is at most zero beyond \(1\). At \(b=.072\)
it is \(.21916944\ldots\), uniformly improving as \(b\) grows.
The positive slack supports a fixed large Markov order and
the polynomial universe of the deterministic generators and
physical \(d\). Upper height dyads only introduce \(o(1)\)
in the macro, gcd and intersection exponents. Thus the
uniform event also covers \(U\) produced by any realized star.

On either axis delete labels with fewer than \(H^{.2199}\)
actual \(d\)-books meeting the macro and internal gcd cuts.
The cost is \(O(Q_B H^{-.0001})\): there are
\(O(Q_B H^{-.44})\) original labels and each qualifying book
has \(O(H^{.22})\) genuine mates in the same actual row.
This upper count does not assert a symmetry of \(C_\perp\).

**A star in the fixed transverse row and its exact denominator.** Fix
the original transverse \(k>0\). Write an original word as
the edge from book \((x,x+k)\) to \((x+h,x+h+k)\). Keep
the original directed edge and gate; no new adjacency between
leaves is required. The ordered 23-neighbor factorial
moment at these actual anchor books is
\(\gg Y^{23}H^{22(.22)}/Q_B^{22}\), with \(Y\) the surviving
count, unless \(Y\ll Q_BH^{-.22}\), by the actual
\(O(Q_B H^{-.22})\) anchor menu and the degree cutoff.
If any pair among the 48 roots has gcd \(>H^\zeta\), it
belongs to two distinct \(k\)-books (all individual books
are good). That pair of books is an ordinary strict word
in the original unfiltered \(Z(H)\), including a repeated
numerical root across distinct books. Completing the
other \(22\) books costs \(O(H^{22(.22)})\). No swapped
cross-coprime condition is imposed on this ordinary bad count.

For each remaining star let \(S\) be its actual union support.
Every one of its 24 labels \(k,h_1,\ldots,h_{23}\)
has at least \(\tfrac12 H^{.2199}\) witnesses whose support
intersects \(S\) in log mass at most \(\gamma\log H\).
Pigeonhole separately by the exact intersection \(W_i\);
there are at most \(2^{|S|}=H^{o(1)}\) choices. Each label
therefore has \(H^{.2198}\) actual witnesses in
\((B\setminus S)\cup W_i\). All labels persist in
\((B\setminus S)\cup W\), where \(W=\bigcup_i W_i\) has log
mass at most \(24\gamma\log H\). The union, not a common
intersection or product of independent witness probabilities,
is paid.

Fix the integer star and a possible \(W\subseteq S\).
Conditional on \(C=B\setminus S\), its persistence test
depends only on \(C\cup W\). With \(S\subseteq B\) it
costs \(t^{|S|}\). In an ordinary palette \(B\) given \(C\),
restrict first to \(W\subseteq B\), at cost \(t^{|W|}\).
Every such configuration satisfies \(C\cup W\subseteq B
\subseteq C\cup S\). The persistent rows only grow;
the actual upper gate \(Q_{C\cup S}(H)\le H^{.7488}\)
implies the same upper gate at \(B\); and
\(1/X_{C\cup S}\le 1/X_B\). Thus for this star and \(W\)
the annealed weighted source is at most \(t^{|S|-|W|}\)
times the ordinary expectation of its 24 retained true
row tests, with the actual upper gate and \(1/X_B\).
The good-palette property is only needed in the source.
There is no ratio of expectations or odds loss.

The target log prime-union mass is at least
\((48(.999)-\binom{48}{2}\zeta)\log H=47.91816\log H\).
Primes \(\le L^{.995}\) cost \(H^{o(1)}\) in the count of
\(W\); the others give \(|W|\le
(24\gamma/.995+o(1))\log H/\log L\).
Hence the fresh factor is at most \(H^{-F+o(1)}\), with
\[
  F=b\big((2/3)47.91816-24\gamma/.995\big)
             \ge 2.1889239413\ldots .
\]
This distinguishes the upper count of the restored set
from the lower count of the whole star. After the comparison
the real label menu has size \(O(Q_B H^{-.4396})\) per
label. The labels and one root determine every root;
the latter costs \(H^{1/3+o(1)}\) in the full frozen inventory.
The possible \(W\)-menu per star is again subpower. Write \(M\)
for the good-star count on the actual pointwise gate.
Then
\[
  {\bf E}_t{M\over X_B}
     \ll H^{1/3-F+23(.7488)-24(.4396)+o(1)}
                    {\bf E}_t{Q_B\over X_B}.
\]
Subtract \(22(.22)\) from the exponent to match the factorial
lower bound, obtaining \(-.02359060\ldots\) at the worst
endpoint. Hölder with the original \(Q_B\,d\nu/X_B\)
and then the true palette expectation gives the good-edge
relative exponent \(-.02359060\ldots/23\), before the
separate thin-row loss. The bad term is
bounded by \(({\bf E}_t\int Z\,d\nu/X_B)^{1/23}\)
with the original finite large-gcd payment. The thin-row
loss, low-degree loss and same-normalization exceptional
probability give the stated \(V^{-c}\). Any original
nonnegative word markings bounded by a fixed power of \(L\)
are harmless on this compact band; fixed-height Fubini
uses the original law at each \(t\), not one common good
palette across all times. The logarithmic time length on
this band is \(.002\log L\); the original time weights and
polynomial marks do not consume the fixed-height-power gain.

**Scope.** This is a relative payment of the full specified
two-axis dyad, not a new whole-clock endpoint. The earlier
full-dyad comparisons in §§5 and 7 require materially
larger transverse exponents; even the older eight-slot
star formula with its placement cost set to zero gives
\((3(.7488)-4(.22)-6(.22))/3=.0154666\ldots>0\)
as its relative exponent. The ordinary fresh two-root cap
without a specified overlap is \(.2346\ldots\) or larger
over this clock band, so it does not remove a .22 row.
The general initial-clock estimate would need the full
stock saving \(\eta\ge 1-\lambda-8b/3\) here, between
\(.054666\ldots\) and \(.06\). The proved initial-clock
argument supplies no numerical saving of that size; taking
its positive \(\eta\le .01\) gives the usable early endpoint
\(b_*\ge .09075\). This does not rule out a stronger early
bound. These are comparisons of proved budgets, not a
claim of asymptotic nonempty mass in this dyad. The
actual \(Q_B\) gate is not forced. In particular this
does not cover the usual \(b\simeq .067\) central dyad,
the large-\(Q_B\) part, or S01.


### At the sample clock: the two \(.2222\) dyads

On \(b\in[.0669,.0671]\), the same proof pays the whole
actual \((.2222,.2222)\) two-axis dyad, on the same
\(Q_B(H)\le H^{.7488}\) gate, without imposing a sum-axis
threshold. Keep the same root and gcd cuts and the
original \(X_B\). Use 48 actual books (47 ordered leaves),
\(\gamma=.079\), a real witness trim at \(H^{.2221}\),
and retained row thresholds \(H^{.2220}\). The worst
overlap exponent at \(b=.0669\) is \(.221413938\), so
the same deterministic-support test applies with 96
generating roots and the required fixed moment order.

The exact comparison again restores the one union
\(W\) for 48 genuine labels. The target union log mass
is at least \((1.998(48)-4560\zeta)\log H\); the
restored union mass is at most \(48\gamma\log H\).
The relative moment exponent after removing the one
true \(Q_B/X_B\) factor and the anchor scale is at most
\[
 \tfrac13+47(.7488)-48(.4440)
 -\tfrac{2(.0669)}3(1.998(48)-4560\zeta)
 +\tfrac{.0669(48)\gamma}{.995}-46(.2222)
   =-.0225241886\ldots .
\]
It improves as \(b\) increases. The 47th root gives
the relative good-edge saving \(.000479238\ldots\);
the thin-row loss is \(H^{-.0001}\), and the bad
term retains the original \(Z\) with root \(1/47\).
The same finite height and actual time comparison
therefore gives a \(V^{-c}\) bound on this dyad.

At these same exponents the older whole five-neighbor
comparison of §16 gives \(.74986\), above the actual
relative reference \(.7488\). The three-axis clause of
§12 instead needs all three exponents at least \(.2225\).
This pays a different whole two-axis slice, not the
\((.22,.22)\) dyad at the sample clock, and does not
remove the upper \(Q_B\) gate.


## 20. A fixed-shape cap without pair-gcd or lower-root cuts

Keep the actual squarefree clock \(B(t)\), \(t=L^{-b}\),
the same frozen \(y\ll L^{3/2}\), and macro upper heights
\(V^{a_0}\le H\le V\). For a fixed number \(r\) of distinct
physical affine forms \(n_i=\epsilon_i x+c_i\), \(\epsilon_i=\pm1\),
with polynomial-height integer offsets, and an interval
of \(J\) physical indices, with a fixed polynomial height exponent, the count of starts for which
all \(n_i\) belong to the actual \(A_B(H)\) satisfies
\[
    \#\mathrm{starts}\ \ll H^\varepsilon
          (1+J)^{\max(0,\;1/3-2br/3)} .
\]
This holds simultaneously for these shapes, windows and
heights outside probability \(\exp(-\Omega_{a_0}(L))\)
at each fixed time in the sample band. There is no \(Q_B\)
gate and no lower bound on the minimum root other than
positivity. Identical forms must first be merged, counting
only distinct forms in the exponent; opposite forms with
the same zero cannot both be positive.

Let \(P_0\) be the radical of the product of the nonzero
integer cross coefficients \(\epsilon_jc_i-\epsilon_ic_j\).
If a prime divides two roots of one actual start, it
divides the corresponding cross coefficient. In an
ordinary fixed large moment, upper bound by allowing
all primes of this fixed \(P_0\) at no cost. This is
only a positive overcover for this one deterministic
shape, not a change of the original palette for any
application. Let \(P\) be the product of the previous
actual roots. Fix \(D_i=\gcd(n_i,P_0P)\) and
\(D=\operatorname{lcm}_i D_i\); the tuple of genuine
divisors costs \(H^{o(1)}\) at fixed moment order.
The congruences give one compatible class of physical
starts modulo \(D\).

Split by the slot attaining the smallest actual root
and its dyad \([U,2U)\). Intersect that slot's interval
of physical starts with the original window; the
result has \(O(1+\min(J,U))\) possible indices before
the congruence. The full frozen smooth AP cap, dividing
the actual residue-step gcd in the nonunit case, is
\(H^{o(1)}(1+\min(J,U)/D)^{1/3}\); this division does not
lengthen the physical index interval. Since the roots
are squarefree, the fresh part of slot \(i\) is
\(n_i/D_i\ge\max(1,U/D)\). The parts outside \(P_0P\)
are pairwise disjoint **in this one start**. Thus
their one literal Bernoulli weight is at most
\(\min(1,(D/U)^{2br/3+o(1)})\). For \(D\) above the
index length the count is bounded; below it the
product is at most the claimed power of \(1+J\)
up to \(H^{o(1)}\). Iterate this actual fresh-support
bound, including repeated starts in the moment.
A sufficiently large fixed order beats the polynomial
menu of integer offsets, interval endpoints and heights.
In particular, at the sample clock the cap for eight
distinct forms is \(H^\varepsilon\) even for a word with
large shared factors or a small root. This was not
covered by the pointwise hypotheses of §15.

### A real seven-offset recapture in §18

Use exactly the original balanced graph of §18 with
\(Q_B(H)\le H^{.7488}\). Widen the true right-pair test,
or its signed mirror, to \(m_D(\Delta)\le H^{.0768}r(\Delta)\).
The old overlap and repeated-book alternatives are
unchanged. For the disjoint two-pair group \(W\), each
genuine seven-offset address has seven distinct forms in
**each** placement. The two placements are in the same
actual stock and together recover the original \(h\).
They need not avoid common numerical roots across the
placements, or large gcds within either placement.
Use \(.0212>1/3-14(.0669)/3\) for each half.

The label menu of §18 is now \(O(Q^2H^{4(.0768)})\).
Consequently \(W\ll Q^2H^{.3496}\) with **no**
\(Z(H)H^{1.10}\) term in this upper count. The same
lower comparison \(W\gg C_0^3/(Q^2H^{.22})\), or the
old cheap overlapping-pair alternative, gives
\[
       C_0\ll QH^{(.7488+.22+.3496)/3}
                =QH^{.43946666\ldots}.
\]
The old two-placement cap \(.022\) per half gives
\(.44\) at this same true side-ratio threshold. This
only improves the true low-ratio branch. A failed shape
palette is charged to the original source \(Y/X_B\le1\)
after the finite height integration, not to an asserted
bounded normalized cycle count. The original \(Q_B\),
\(X_B\), gate orientation and other uses of \(Z\) are unchanged. It neither pays the remaining
\(W_{\rm mid}\) nor closes the sample \(.22/.22\) layer
or S01.


### A true translated substock for two representatives of one cell

For a nonzero physical translation \(\Delta\) put
\[
       P_\Delta=A_B(H)\cap(A_B(H)-\Delta),\qquad
       N_\Delta=|P_\Delta|=r_A(\Delta).
\]
On the same good palette as the fixed-shape estimate above,
uniformly in \(\Delta\),
\[
                   E(P_\Delta)\ll H^\varepsilon N_\Delta^{8/3}.
                                                               \tag{36}
\]
This estimate does not itself require a \(Q_B\) gate or a
hypothesis about the size of \(\Delta\).

For actual difference \(j\) in \(P_\Delta\), choose four
ordered starts from \(P_\Delta\cap(P_\Delta-j)\), excluding
coincidence and differences \(\pm\Delta\) among them.
Each earlier start forbids at most three integers. Thus
if the row has at least a fixed number of starts, this
selects a fixed fraction of its fourth power. Once the
four starts \(a_i\) are fixed in the true substock, the
eight moving forms \(a_i+j,a_i+j+\Delta\) are distinct
and belong to the **same** original palette. Section 20
bounds their possible \(j\)'s by \(H^\varepsilon\).
The small rows cost \(O(\sum_j r_{P_\Delta}(j))=O(N_\Delta^2)\).
Consequently \(\sum_j r_{P_\Delta}(j)^4\ll H^\varepsilon
N_\Delta^4+N_\Delta^2\); this includes the genuine zero
difference. Interpolate the first and fourth moments:
\[
 \sum_j r_{P_\Delta}(j)^2
 \le \left(\sum_j r_{P_\Delta}(j)\right)^{2/3}
      \left(\sum_j r_{P_\Delta}(j)^4\right)^{1/3}.
\]
This proves (36), absorbing the fixed exponent slack.

Now use the original positive \((.22,.22)\) layer in the
sample clock, on the same true gate \(Q=Q_B(H)\le H^{.7488}\).
Let \(Y\) be its original cross-coprime count and \(M\) the
count of genuine pairs of different representatives of the
same physical \((h,k)\), ordered by their starting root.
They have positive translation \(\Delta\). One can discard
cross-representative coincidences: with the first word fixed,
a coincidence determines \(\Delta\) from two of its four
offsets, so the discarded count is \(O(Y)\). The lower
representative lies in \(P_\Delta\) as a complete four-root
word, and is an injection into its ordinary energy for each
fixed \(\Delta\) (the upper representative is its actual
translate). Dropping the strict orientation there is just
a positive overcount, not a transposition of either axis.

Write \(M_{\rm lo}\) for the genuine pairs with
\(r_A(\Delta)\le H^{.1965}\). Every contributing \(\Delta\)
has at least four distinct starts in \(P_\Delta\); hence
\(\sum_\Delta N_\Delta^2\ll Q\) over these terms without
adding a singleton or zero-difference term. By (36),
\[
                  M_{\rm lo}\ll QH^{(2/3)(.1965)+\varepsilon}
                               =QH^{.131+\varepsilon}.
\]
The original real cell menu has size \(O(Q^2H^{-.88})\).
Cauchy on its actual representatives, with the \(O(Y)\)
repetitions above, therefore gives, for a sufficiently small
fixed \(c>0\),
\[
   Y\ll QH^{-c}
        +Q\left(\frac{M_{>}}{QH^{.1312}}\right)^{1/2},
\]
where \(M_{>}\) is the remaining genuine collision count with
\(r_A(\Delta)>H^{.1965}\). Here
\(.1312=.88-.7488\) comes from the very same actual \(Q\)
gate, not an assumption on a shifted energy. Height
Hölder uses \(Q\,d\nu/X_B\) as before; bad palettes are
charged only against the original bounded \(Y/X_B\) integral.

The old \(E(P_\Delta)\le N_\Delta^3\) payment using the
same \(Q\) only reaches a cutoff below \(.1312\).
This improves the **low-translation-multiplicity part of
the two-representative statistic**, not the whole central
source. It does not force the collisions into this part
or estimate \(M_{>}\). In particular the sample clock S01
proof is not obtained.


### Paying the high-translation end by copies of the same physical cell

Keep the original \((.22,.22)\) layer, sample clock
\(b\in[.0669,.0671]\), macro upper heights and actual gate
\(Q=Q_B(H)\le H^{.7488}\). Denote by \(M_{\rm hi}\) the genuine
two-representative count with \(r_A(\Delta)\ge H^{.226}\).
The estimate below is for its contribution after the following
original-source trims. As in §3, delete original words with a
root below \(H^{.99999}\) or any within-word pair gcd above
\(H^{10^{-7}}\), charged to the original \(X_B\). On each of the
two axes delete labels with fewer than \(H^{.21999}\) true
books meeting these root and internal-gcd cuts. The edge loss
per axis is \(O(QH^{-.00001})\): the actual label menu is
\(O(QH^{-.44})\) and a good book has at most \(O(H^{.22})\)
mates in its actual row. This upper count does not swap the
source coprimality gate. Use the trimmed family also for the
two-representative comparison.

**Select complete translated words, not independently selected
endpoints.** Group \(M_{\rm hi}\) by the actual lower
representative \(x,x+h,x+k,x+h+k\); there are \(O(Q)\) such
anchors. Each leaf consists of all four physical roots of a
higher representative of this *same* \((h,k)\), addressed by
one positive \(\Delta\). If \(M_{\rm hi}\ge QH^{.1310}\),
discard anchors below half the average degree. At each remaining
anchor choose 128 ordered leaves, successively forbidding a
log support intersection exceeding \(.085\log H\) with the
union of the anchor and all earlier chosen leaves.

Here the overlap test of §19 applies to the four actual forms
instead of two. The four distinct roots of a source word have
log union at least \(A_4\log H\), where \(A_4=4(.99999)-6(10^{-7})\).
For a deterministic support generated by at most 516 integers
of height at most \(H\), insert that support in the positive
overcover. In the fixed-order moment, the next word's four
genuine gcds with this bank and the previous roots determine
one physical class modulo their lcm \(H^\Gamma\).
Its full smooth AP cost, including nonunit classes, is
\(H^{(1-\Gamma)_+/3+o(1)}\), and the true fresh union costs
at most \(H^{-.0446(A_4-\Gamma)_++o(1)}\).
The product on \(\Gamma\ge .085\) has maximum exponent
\(.13039281076\ldots\), with the \(\Gamma\ge1\) branch only
bounded above by zero. The fixed large Markov order beats
the polynomial universe of supports and shapes as in §19.
Thus the bad overlap menu is \(o(H^{.1310})\) uniformly on a
good palette. Greedy selection and Hölder give at least
\(c M_{\rm hi}^{128}/Q^{127}\) stars. All counts here keep
the source orientation; no relation between two leaves beyond
their shared actual cell is assumed. The target star union \(S\)
has log mass at least
\[
      U\log H,\qquad U=129 A_4-128(.085).
\]
This uses actual overlap at each step and needs no bound on
pair gcds *between* different representatives.

**Restore only the live labels.** For each genuine high
\(\Delta\), there are at least \(\tfrac12 H^{.226}\) true
\(\Delta\)-books with minimum root at least \(H^{.924}\)
and internal gcd at most \(H^{.076}\), on the same good
palette. For the small-root tail apply the two-form bound
of §20 with physical index length \(H^{.924}\). For a large
gcd, group by the actual divisor \(d\mid\Delta\), divide
*both* roots by \(d\), and apply the same two-form bound in
the real index interval of length \(H/d\le H^{.924}\).
The quotient roots still belong to the original \(B\).
Both removed menus have exponent at most
\(.924(1/3-2(.0446))+o(1)=.2255792+o(1)\), including
the subpower divisor menu. This trims auxiliary witnesses,
not the physical source or its \(\Delta\).

For each \(h,k\) use the actual good-book pool above;
its \(.085\)-overlap cap is \(.219591897\ldots\).
For each leaf \(\Delta\) use the new witness pool and the
\(.101\)-overlap cap \(.225140067\ldots\) from §19's
two-root test with union lower exponent \(2(.924)-.076\).
In each case pigeonhole by the actual intersection of the
witness support with \(S\). Returning the single union \(W\)
of these intersections makes the two original axes persist
at threshold \(H^{.21997}\) and all 128 true translations
persist at \(H^{.22597}\). Its log mass is at most
\(W_0\log H\), where \(W_0=2(.085)+128(.101)\).
Use exactly the conditional comparison of §19: given
\(B\setminus S\), restoring \(W\) costs \(t^{|W|}\) against
\(t^{|S|}\) for the source, retaining the same upper \(Q\)
gate and the original monotone \(1/X_B\). Sum the possible
\(W\)'s at subpower cost. The fresh factor is at most
\(H^{-.0446U+(.0671/.995)W_0+o(1)}\).

A star is determined by its first root, the two actual axes,
and the 128 ordered \(\Delta\)'s. After the comparison the
true retained label menus cost \(QH^{-2(.21997)}\) per
original axis and \(QH^{-2(.22597)}\) per translation.
The first root costs \(H^{1/3+o(1)}\). Apply the actual
gate to 129 of the 130 factors \(Q\), leaving exactly
\(Q/X_B\). The resulting exponent for the good moment,
after division by 128, is
\[
 \frac{1/3+129(.7488)-4(.21997)-256(.22597)
                  -.0446U+(.0671/.995)W_0}{128}
     =.12933989986\ldots .
\]
The comparison uses the expectation of the normalized
moment, not a ratio of expectations. Hölder with the
original \(Q\,d\nu/X_B\), and the separate low state
\(M_{\rm hi}<QH^{.1310}\), give the safe relative collision
bound \(H^{.1310+o(1)}\) on good palettes in this measure:
for each frozen height and time, writing \(\mathcal G\) for the
good-palette event,
\[
 {\bf E}_t[{\bf1}_{\mathcal G}M_{\rm hi}/X_B]
       \ll H^{.1310+o(1)}{\bf E}_t[Q_B/X_B].
\]
The zero-\(Q\) case is empty.

In the original real cell Cauchy comparison this pays the
high branch: \(.1310<.1312\), so its contribution has a
fixed relative gain (any smaller exponent than \(.0001\)
after the square root). The shape exceptions are charged
only on the original \(Y/X_B\), not on a pointwise bound
for \(M_{\rm hi}/X_B\). No common good palette over all
times is required. For comparison, fixed eight-shape
counting with the same true \(h,k,\Delta\) menus gives
\(M_{r_A(\Delta)\ge H^\rho}/Q\ll H^{.6176-2\rho+\varepsilon}\),
which pays only above \(\rho=.2432\) at this budget.
The direct star argument pays a higher-multiplicity subregion
of the real two-representative statistic, but does not force
the statistic into it. The middle \(H^{.1965}<r_A(\Delta)
<H^{.226}\), the rest of the original layer and S01 remain
unproved.


### Extending the low end by a local star in the same translated stock

Keep the same sample clock, actual \(Q_B(H)\) gate and original
\((.22,.22)\) source, including the macro-root and within-word
gcd trims just above. In the noncoincident part of the original
two-representative count, restrict to
\(N_\Delta=r_A(\Delta)\le H^{.2118}\).
For \(v=h\) or \(k\), a pair of opposite sides of such a cube
gives two actual \(v\)-books in \(P_\Delta\). An auxiliary book
with start \(z\) is
\[
       z,\ z+v,\ z+\Delta,\ z+v+\Delta .
\]
The two layers (before and after translation by \(\Delta\))
inherit the original small gcd *within* each layer. No
small-gcd condition across the layers is automatic.
Write \(C\) for the gcd of the lcms of the two layers.

**Charge the large cross-layer content within the original
collision count.** Put \(u=.99999\), \(\zeta=10^{-7}\).
At fixed \(\Delta,v\) with \(v\ne\Delta\), the primes of
\(C\) belong to the deterministic bank
\(\operatorname{rad}|\Delta(\Delta-v)(\Delta+v)|\).
In the fixed-order moment insert this bank for the upper
count, and take the lcm \(D=H^\Gamma\) of the four actual
gcds with that bank and the previous roots. The true
divisor menu is subpower and fixes a physical residue class
modulo \(D\). The union of the four roots has log mass at
least \(4u-2\zeta-\log C/\log H\) in units of \(\log H\);
hence after subtracting the actual overlap, the fresh log
mass is at least \((4u-6\zeta-2\Gamma)_+\).
For \(C\ge H^{.100}\) we have \(\Gamma\ge .100\).
The AP and fresh exponents
\[
        (1-\Gamma)_+/3-.0446(4u-6\zeta-2\Gamma)_+
\]
have maximum \(.13052181076\ldots\) on this range (the
saturated part is at most zero). Thus on the simultaneous
good-palette event the bad-book count is at most
\(H^{.130521811+\varepsilon}\) at each actual \((\Delta,v)\).

If an auxiliary side of a collision is bad, its opposite
side is an actual book at *the same* \((\Delta,v)\), with
at most \(r_{P_\Delta}(v)\) choices. Sum using
\(\sum_v r_{P_\Delta}(v)\le N_\Delta^2\) for positive \(v\)
and then \(\sum_\Delta N_\Delta^2\ll Q_B\) on the
contributing shifts, which have \(N_\Delta\ge4\).
This charges all four possible bad sides without exchanging
the original axes or stipulating a new gcd property of the
original source. Call the remaining auxiliary books good:
their roots are macro, the two layer gcds are small, and
\(C\le H^{.100}\).
Now remove a collision if either local \(h\)- or \(k\)-label
has fewer than \(H^{.1310}\) good books in this same
\(P_\Delta\). Each of the two required books on that axis
is good, so its row contributes at most
\(H^{.1310}r_{P_\Delta}(v)\) on this branch. This again
costs \(O(Q_BH^{.1310})\) for the collision count, not
for its squared or unnormalized receiver.

**Restore local witnesses, not independent menus.** Fix the
actual \(\Delta\). The surviving collisions \(M_\Delta'\)
are grouped by the actual auxiliary \(h\)-book at \(x\),
at most \(N_\Delta^2\) anchors. A leaf adds the book at
\(x+k_i\), addressed by one \(k_i\). Each chosen leaf is
a genuine two-representative configuration with its own
original \((h,k_i)\) and original cross-coprime direction.
A good auxiliary book has log union at least
\(A\log H\), \(A=4u-6\zeta-.100\).
By the §19 overlap test with deterministic old support,
the number with old intersection at least \(.101\log H\)
at fixed \(h,\Delta\) is bounded with exponent
\[
       (1-.101)/3-.0446(A-.101)=.13023307742\ldots .
\]
The same test holds for any true local label \(v\) in place
of \(h\). When \(M_\Delta'\ge N_\Delta^2 H^{.1310}\), the
large-degree anchors therefore allow 256 ordered distinct
leaves, successively avoiding such overlap. This yields
\(\gg (M_\Delta')^{256}/(N_\Delta^2)^{255}\) stars.
The lower degree states contribute \(O(Q_BH^{.1310})\)
after summing. For the high states sum the star lower
bounds by Hölder with the actual weights \(N_\Delta^2\);
the resulting denominator is \(O(Q_B^{255})\).
The star union \(S\) has log mass at least
\((257A-256(.101))\log H\).

For each of \(h,k_1,\ldots,k_{256}\) use its true good
auxiliary witness pool in \(P_\Delta\). Exact intersection
pigeonholing at cutoff \(.101\log H\) gives at least
\(H^{.13097}\) such witnesses for each retained label after
restoring the *one union* \(W\) of the intersections.
Thus the log prime-product mass of \(W\) is at most
\(257(.101)\log H\). Apply the conditional comparison
of §19 to \(B\setminus S\). For every compared palette
between \((B\setminus S)\cup W\) and the full source
palette, the **local** witness lower thresholds persist,
and the original pointwise upper conditions on \(Q_B(H)\)
and \(N_\Delta\) persist under shrinking. The same
\(1/X_B\) is used, in its monotone direction.

In that compared palette, the restored \(h\)-row alone
certifies \(N_\Delta\ge H^{.13097}\). Thus the outer menu
of real \(\Delta\)'s costs \(O(Q_BH^{-2(.13097)})\);
there is no separate global \(\Delta\)-witness condition.
At each such \(\Delta\), the local first moment bounds
each of the 257 actual labels by
\(N_\Delta^2 H^{-.13097}\le H^{2(.2118)-.13097}\).
The first root costs \(H^{1/3+o(1)}\) and recovers the
whole star with these labels. The normalized moment
exponent divided by 256 is
\[
 \frac{1/3-2(.13097)+257(2(.2118)-.13097)
    -.0446(257A-256(.101))+(.0671/.995)257(.101)}{256}
     =.13077669271\ldots .
\]
Only one \(Q_B/X_B\) remains in this upper bound.
Consequently the good-palette contribution of the whole
low branch satisfies, for each frozen height and time,
\[
 {\bf E}_t[{\bf1}_{\mathcal G}M_{N_\Delta\le H^{.2118}}/X_B]
       \ll H^{.1310+o(1)}{\bf E}_t[Q_B/X_B],
\]
where the original \(O(Y)\) numerical coincidences are
handled separately. This follows from the star moment and
the already paid low states and side trims, all on the
original \(Q_B\,d\nu/X_B\). The original cell Cauchy step
then spends the strict margin \(.1310<.1312\); exceptional
palettes are charged only to the original \(Y/X_B\).

Thus this original-normalization argument extends the low
part beyond the pointwise \(.1965\) consequence of (36),
without transferring its shape cap to another stock.
Together with the preceding high bound, the open interval
in this two-representative comparison is
\(H^{.2118}<r_A(\Delta)<H^{.226}\). The rest of the
original problem and S01 remain unproved.


### Return one actual translated-stock point per leaf

Use the previous local-star receiver, but take
\(N_\Delta\le H^{.2144}\), and put \(n=2048\).
The macro-root, original within-word gcd and numerical
coincidence trims are unchanged. Discard the bad auxiliary
cross-layer content \(C>H^{.100}\) by the same opposite-side
count; this costs \(O(Q_BH^{.130522+\varepsilon})\) in the
original collision statistic. No lower local label witness
threshold is needed here.

At fixed true \(\Delta,h\), the real anchor consists of
the two points \(x,x+h\) in \(P_\Delta\), and a real
leaf consists of \(z_i,z_i+h\) in \(P_\Delta\), where
\(z_i=x+k_i\). Here a point in \(P_\Delta\) means **both**
actual roots, at that point and at its translate by
\(\Delta\). Each leaf keeps the two original words and
their original \(C_\perp\) mask. For fixed \(\Delta\)
there are at most \(N_\Delta^2\) anchors. In states with
collision count at least \(N_\Delta^2 H^{.1311}\), the
\(.101\)-overlap cap above allows greedy selection of
\(n\) ordered leaves at the large-degree anchors.
In particular the full support of each chosen leaf
intersects that of the anchor and earlier leaves in log
mass at most \(.101\log H\). The remaining states cost
\(O(Q_BH^{.1311})\), and Hölder over the actual \(\Delta\)
with weights \(N_\Delta^2\) gives the same normalized
star lower bound, with powers \(n,n-1\).

**An exact prime-support estimate for partial return.**
Return both anchor points and just one genuine
\(P_\Delta\) point per leaf. To select these returns,
choose the two possibilities for each leaf independently
and uniformly for this averaging argument only.
Let \(S\) be the full star support and \(W\) the support
of all returned points. For a prime occurring in the
leaves, let \(m\) be the number of root occurrences,
\(d\ge1\) the number of leaf blocks containing it, and
\(a=1\) if the anchor contains it (\(a=0\) otherwise).
Its expected hidden-root occurrence count is \(m/2\).
If it occurs at at most one of the two points within
each leaf, its probability of belonging to \(S\setminus W\)
is exactly \((1-a)2^{-d}\). The difference is at most
\[
       \tfrac12(m-d)+\tfrac34(d-1+a).
\]
Indeed for \(a=1\) use \(d/2\le3d/4\); for \(a=0\)
use \(3/4-d/4\le2^{-d}\). If it occurs in both points
of any one leaf, add at most \(1/2\) to that bound,
once for the prime. All such primes divide the fixed
nonzero \(h(h-\Delta)(h+\Delta)\), by comparing an
actual root at each point. The \(h=\Delta\) case has
a cross-copy numerical coincidence and was already
excluded. The total additional debit is consequently
at most \(\tfrac32\log H+O(1)\) for the whole star.

The sum of \((m-d)\log p\) is the exact total within-leaf
repeat log mass. It is at most \(n(.100+2\zeta)\log H\)
by the two actual layer gcds and the cross-layer content
bound. The sum of \((d-1+a)\log p\) is precisely the
cumulative old-support overlap of the chosen leaves,
at most \(n(.101)\log H\). The expected log of the
product of hidden roots, counted with multiplicity, is
at least \(2nu\log H\). Therefore some choice of returns
has
\[
       \sum_{p\in S\setminus W}\log p
             \ \ge\ (n f-\tfrac32)\log H-O(1),
       \qquad
       f=2u-\tfrac12(.100+2\zeta)-\tfrac34(.101)
        =1.8742299 .
\]
Choose such a bit pattern for the star. This averaging
does not sample or decouple the actual palette.

**A returned point supplies one whole address.**
Apply the exact comparison of §19, conditioning on
\(B\setminus S\): returning this one union \(W\) gives
the factor \(t^{|S\setminus W|}\), at most
\(H^{-.0446(nf-3/2)+o(1)}\). This uses the log mass of the
actual fresh primes directly, not a separate upper cost
for returning all root incidences. In every compared
palette the same cap \(N_\Delta\le H^{.2144}\) is inherited
from the full palette, along with the upper \(Q_B\) gate.
The returned anchor points are distinct and present in
the actual \(P_\Delta\) of the compared palette. This
alone gives \(N_\Delta\ge2\) and permits the outer actual
\(\Delta\) menu \(O(Q_B)\).

At each such \(\Delta\) choose the two returned anchor
points, which recover \(x,h\), and one returned point and
one bit per leaf. These recover \(z_i\) (the returned
point or that point minus \(h\)), hence the actual \(k_i\)
and all roots. Thus the menu is bounded by
\(2^nN_\Delta^{n+2}\), with **one**, not two, local point
choices per leaf. The star has only one \(Q_B/X_B\)
factor in the upper expectation. The exponent after
the \(n\)-th root is
\[
       .2144+\frac{2(.2144)+\tfrac32(.0446)}{2048}
                    -.0446(1.8742299)
         =.131051387475625<.1311 .
\]
All orders are fixed, so the shape, divisor and bit
losses are uniform subpower losses. The high and low
degree states therefore give the safe collision exponent
\(.1311\) in the same \(Q_B\,d\nu/X_B\) comparison.
The original cell Cauchy uses the margin below \(.1312\);
rare palettes are charged to the original source
\(Y/X_B\), not to the star or collision statistic.

This extends the preceding low payment from \(.2118\)
to \(.2144\) by changing the returned address, not by
retuning its local witness parameters. The middle
\(H^{.2144}<r_A(\Delta)<H^{.226}\), high \(Q_B\) and the
general S01 proof remain open.


### Complementary color moduli for the returned point

There is a further extension to \(N_\Delta\le H^{.216}\)
in the same original source comparison. It uses a colored
subgraph before cell Cauchy, not an upper bound for the
uncolored two-representative count.

Color the frozen primes fairly once, independently of the
actual palette \(B\). Use the **same** coloring \(\chi\) for
both representatives and all leaves. In the source retain
a word only when its lower \(h\)-shore \(x,x+k\) is red and
its upper \(h\)-shore \(x+h,x+h+k\) is blue. Call this count
\(Y_\chi\). By the original \(C_\perp\), the color requirements
on each true word do not conflict, and its color probability
is \(2^{-|\operatorname{supp}(\text{word})|}=H^{-o(1)}\)
uniformly. Thus \({\bf E}_\chi Y_\chi\ge H^{-o(1)}Y\).
Use cell Cauchy on this same \(Y_\chi\) at fixed coloring.
In its clone count a true \(P_\Delta\) point, comprising
its two actual roots, has the same color in both copies.
Keep the original macro-root trim \(u=.99999\), the same
gate \(Q_B(H)\le H^{.7488}\) and the same sample clock.
Numerical coincidences still cost \(O(Y_\chi)\).

**A two-root count with complementary moduli.**
Fix the coloring, the physical \(\Delta\), and coprime
squarefree moduli \(D_R,D_B\) supported respectively in
the return and hidden colors. Suppose a returned point
\(z,z+\Delta\) of height at least \(H^u\) is prescribed
one class modulo \(D_R D_B\) in which each prime of \(D_R\)
divides a specified one of the two returned roots. There
is no need to put the hidden primes in the returned palette.
Set \(d_R=\log D_R/\log H\), \(d_B=\log D_B/\log H\),
\(s=.0446\), \(c_2=1/3-2su\) and \(\alpha_2=1/3-2s\).
On a good event the number of possible returned points
in the original palette is
\[
        \ll H^{[c_2-d_B/3-\alpha_2d_R]_++\varepsilon}.
\]
Here and below a zero exponent means \(H^\varepsilon\),
not zero points. To see this, in the fixed-order moment
allow the return-colored primes of \(\Delta D_R\) for free
and take the actual lcm of the current gcds with that
bank and the previous returned roots. With log exponent
\(G\ge d_R\), it is coprime to \(D_B\) by the fixed
coloring. The physical progression thus has index length
\(O(1+H^{1-d_B-G})\), and the real fresh support has log
mass at least \((2u-2G)_+\log H\). The fresh parts of the
two roots outside that bank do not share a prime. The
full frozen AP bound, including a nonunit residue, gives
exponent \((1-d_B-G)_+/3-s(2u-2G)_+\). On the unsaturated
branch its relaxed linear bound is decreasing in \(G\);
on the saturated branch the exponent is at most zero.
This proves the claimed upper cap by the usual divisor
menu and Markov argument. The sizes of the histories,
moduli and all address menus below are polynomial in \(H\)
at the fixed order, so choose a fixed larger moment for
the desired error. The good event is uniform in height
and addresses for **each** fixed coloring, with
\(\exp(-\Omega_{a_0}(L))\) failure uniformly in the coloring.
No simultaneous good event over all colorings is needed.
This upper-count event is inherited by smaller palettes.

**True per-leaf moduli and the choice of return side.**
At fixed \(\Delta\) group the colored clone pairs by their
true lower anchor \((x,x+h)\) in \(P_\Delta\). There are
at most \(N_\Delta^2\) anchors. In states above
\(N_\Delta^2H^{.13119}\), take \(n=16384\) ordered
distinct leaves. The ordinary large-degree lower bound
and Hölder with the true \(N_\Delta^2\) weights apply as
above. No good cross-layer gcd or greedy overlap restriction
on the leaves is needed here. A leaf consists of the two
points \(x+k_i,x+h+k_i\) in the same \(P_\Delta\). Return
both anchor points, and return the same color side on all
leaves; the other side is hidden. For each color point
of each leaf let \(a\) be its internal gcd log exponent
and \(o\) its log support intersection with the earlier
roots of that color, including the anchor. Write \(b=a+o\).
The lcm of these two overlap divisors has log exponent
\(d\ge b/2\). This is the actual modulus of that color
used in the preceding cap. The internal gcd divides
\(\Delta\); the other divisors are supported by the already
decoded preceding roots. Thus these two actual moduli
and the incidences assigning their primes to the two roots
come from subpower menus. No current hidden root has to
be known in advance. The hidden incidences prescribe a
class for the returned start by the known signed \(h\)
shift, while the return incidences prescribe the other
class. The two classes combine by the true complementary
color CRT. After choosing the returned point, the whole
leaf is decoded with the same \(h,\Delta,k_i\) and source
direction.

Outside the returned support, the hidden color union gains
at least \((2u-b_B)_+\log H\) at this leaf. There is no
overlap with returned roots of the other color. Take
\(\rho=.216\) for the true \(N_\Delta\le H^\rho\) upper
gate. Returning one color gives per-leaf score at most
\[
   e_R=\min\{\rho,[c_2-d_B/3-\alpha_2 d_R]_+\}
                      -s(2u-b_B)_+ .
\]
The other score exchanges the two actual colors. If
either AP cap has exponent zero, their average is at
most \(\rho/2\). Otherwise \(b_R,b_B<6c_2<2u\).
With \(w=(b_R+b_B)/2\), \(d_i\ge b_i/2\) and convexity
of the positive part give the common average upper bound
\[
    \rho-2su+sw-
       [\,\rho-c_2+(1/6+\alpha_2/2)w\,]_+ .
\]
Its maximum is at \(w_0=(c_2-\rho)/(1/6+\alpha_2/2)\).
For each actual star use the orientation with the smaller
sum of scores over all leaves, not a different orientation
at each leaf. This accounts together for the overlap loss
and the saving available in the actual label menu.

**Original-weight comparison.** Band the genuine log
exponents above by logarithms of dyadic sizes. At fixed
\(n\) the band menu is subpower and changes the score by
\(o(1)\). Given the previously decoded leaves and their
subpower divisor metadata, the next returned point in
the compared palette has both the two-form AP cap and the
actual \(N_\Delta\) cap. Apply the §19 comparison returning
the one union of true returned supports. Its fresh factor
\(t^{|S\setminus W|}\) pays the hidden credit used in the
scores; it does not multiply independent color events.
Every compared palette is a subset of the full source
palette, so the \(N_\Delta\) and \(Q_B\) upper gates and
the two-form AP event persist. The same monotone \(1/X_B\)
is used throughout. Two actual returned anchor points
certify \(N_\Delta\ge2\), giving the one outer menu
\(O(Q_B)\) of true \(\Delta\)'s. At each such \(\Delta\)
choose the anchor points in at most \(N_\Delta^2\) ways,
and count the leaves sequentially by the score bounds.
Thus only one \(Q_B/X_B\) remains in the upper
expectation. The resulting exponent after the \(n\)-th
root is
\[
        \rho-2su+s w_0+2\rho/n
         =.13117309080791\ldots<.13119<.1312 .
\]
All error exponents can be chosen smaller than this
strict margin: the orders are fixed, the divisor and band
costs are subpower, and the AP cap can use an arbitrarily
small fixed \(\varepsilon\).

The low degree states have the same safe exponent
\(.13119\) in the original \(Q_B\,d\nu/X_B\) comparison.
After cell Cauchy, average \(Y_\chi\) over the independent
coloring and then use the \(H^{-o(1)}\) color lower bound on
the original source. Previously paid positive branches
may still use their uncolored upper bounds. Only the
original normalized source is charged for the rare
palette events. This pays the low end through
\(H^{.216}\) in the source comparison, not the pointwise
uncolored \(M\). The middle
\(H^{.216}<r_A(\Delta)<H^{.226}\), general high \(Q_B\)
and S01 remain open.


### A high-end bridge using the true translation witness row

On the same actual gate and sample clock, the high payment
extends to \(r_A(\Delta)\ge H^{.22465}\). It suffices to treat
\(H^{.22465}\le N_\Delta<H^{.226}\). Use the original
macro-root, within-word gcd and axis witness trims of the
direct star above. For each actual positive \(\Delta\), call
its **ordinary** witness row bad if at least half of its true
books have minimum root below \(H^{.96}\) or internal gcd
above \(H^{.034}\). This divides the collision statistic
without changing the physical word, \(\Delta\), or palette.

**Pay the bad witness rows in the original finite norm.**
For the true \(P_\Delta\), use three starts in a genuine
difference row, excluding equal starts and differences
\(\pm\Delta\) between them. For a large row a fixed fraction
of ordered triples remains, and the moving other endpoints
give six distinct forms. Small rows and the zero difference
are charged by the trivial \(N_\Delta^2,N_\Delta^3\) terms.
The six-form cap of §20 therefore gives a cubic row moment
\(\ll H^{c_6+\varepsilon}N_\Delta^3\), where
\(c_6=1/3-6(.0446)=.065733333\ldots\).
Interpolate with the first row moment to get
\[
         E(P_\Delta)\ll H^{c_6/2+\varepsilon}N_\Delta^{5/2}.
\]
The original clone pair injects into this actual energy,
as in (36). Since \(N_\Delta\le H^{.226}\), the factor
over \(N_\Delta^2\) is \(H^{.1458666667+\varepsilon}\).

Write \(S_\Delta,G_\Delta\) for the counts of the two
types of exceptional true books (small minimum root and
large internal gcd). On bad rows
\(N_\Delta^2\ll S_\Delta^2+G_\Delta^2\).
For small roots, the smaller endpoint of an actual
positive-\(\Delta\) book is its lower endpoint. Mixed
Parseval and Cauchy give
\(\sum_\Delta S_\Delta^2\le (E_B(H^{.96})E_B(H))^{1/2}\).
On a physical dyad \(R\le H<2R\), use
\(H^{.96}\le H/R^{.04}\), real height substitution and
Cauchy in the finite height measure, with the same
\(1/X_B\) in both norms. The bound of §3 for the full
energy norm then gives
\[
        \int_{[R,2R)\cap[1,V]}
             \sum_\Delta S_\Delta^2\,d\nu(H)/X_B
                    \ll R^{-.02\lambda}=R^{-.01496}.
\]

For a large actual gcd \(d\mid\Delta\), divide **both**
squarefree roots by \(d\). Their cofactors are in
\(C=B\setminus\operatorname{supp}d\), at real height \(H/d\).
Cauchy over the actual divisor list costs \(H^{o(1)}\)
in the square sum. Thus the bound uses
\({\bf1}_{\operatorname{supp}d\subseteq B} E_C(H/d)\),
summed over actual squarefree smooth \(d>R^{.034}\).
Condition on \(C\). Present flags of \(d\) cost exactly
\(t^{\omega(d)}\); for every intermediate palette filling
an arbitrary subset of those primes, \(E_C\) is no larger
than its energy and \(1/X_{C\cup\operatorname{supp}d}\)
is no larger than its inverse denominator. Hence the
expected normalized term is at most
\(t^{\omega(d)}{\bf E}_t[E_B(H/d)/X_B]\). This is one
erasure of the actual divisor support; no clock or
denominator is changed. Substitution in the finite
height integral gives \(d^{-\lambda}\), with empty
nonzero rows when \(H/d<1\). Weighted Rankin at
\(\sigma=.29\) gives a tail
\(R^{-.034(\lambda-\sigma)+o(1)}=R^{-.015572+o(1)}\):
indeed the log Euler product at \(\sigma\) is
\(O(t y^{1-\sigma})=O(L^{.9981})\) at the worst clock
endpoint. This bounds the expected normalized large-gcd
square sum on the same dyad.

Thus on the good shape event the bad-row collision
contribution has expected finite norm on \([R,2R)\)
at most \(R^{.130906667+\varepsilon}\). This is an
integral bound, not a pointwise \(Q_B\)-relative estimate.
It suffices in the original cell Cauchy comparison with
\(Q_B\le H^{.7488}\) and \(\int Q_B\,d\nu/X_B\le1\).

**Use the surviving true witnesses in the direct star.**
On the other rows at least \(\tfrac12H^{.22465}\)
actual \(\Delta\)-books already have minimum root
\(H^{.96}\) or larger and internal gcd at most \(H^{.034}\).
Their own log union is at least \(1.886\log H\);
the uniform §19 overlap test at \(.087\log H\) has
exponent \(.2240979333\ldots\). The actual intersection
pigeonhole therefore retains \(H^{.22462}\) witnesses
per such leaf label. The original \(h,k\) row tests and
their \(.085\) returns are unchanged.

Use the direct same-cell star with 256 ordered leaves,
requiring the actual higher representative at each leaf
to use such a good \(\Delta\). Above the genuine collision
degree state \(M_{\rm good}\ge Q_B H^{.1310}\), the same
four-root greedy overlap test still permits all choices,
and the source moment lower is
\(\gg M_{\rm good}^{256}/Q_B^{255}\).
There is only one returned union of the original axis
witness intersections and the surviving translation
witness intersections. The bad-row saving is **not**
used in that comparison. With
\(A_4=4(.99999)-6(10^{-7})\), the analog of the direct-star
moment exponent after the \(256\)-th root is
\[
 \frac{1/3+257(.7488)-4(.21997)-512(.22462)
        -.0446(257A_4-256(.085))
        +(.0671/.995)(2(.085)+256(.087))}{256}
           =.13095781259878\ldots<.1310 .
\]
In particular the reconstruction uses the same two original
axes, one true translation per leaf and the first physical
root, with the same \(Q_B/X_B\) factor. The low degree
states and good-star term give the safe exponent \(.1310\).
Cauchy against the original cell menu uses the strict
margin below \(.1312\) in both branches. Summing the
macro dyads is harmless. As before, rare palette events
are charged only to the original \(Y/X_B\).

This moves the high end to \(.22465\) by using the
normalized short-scale tails to supply better **actual**
witnesses in its complement. It does not pay
\(H^{.216}<r_A(\Delta)<H^{.22465}\), general high \(Q_B\),
or the S01 main claim.


### A second necessary band at the true reflection center

Keep the same sample clock, true \(Q_B\) gate, original
root trims and original finite \(X_B\). For a two-representative
configuration with lower start \(x\) and upper start
\(x+\Delta\), define the physical cross-center sum
\[
                   S=2x+h+k+\Delta .
\]
The map \(z\mapsto S-z\) sends the lower four roots to
the four upper roots in reverse order. This is a counting
identity only: the original two oriented \(C_\perp\) tests
are unchanged. Given \(S,x,h,k\), the original positive
\(\Delta\) is uniquely recovered. The lower word belongs
to the true reflected stock
\[
 P_S^+=\{z\in A_B(H):S-z\in A_B(H)\},\qquad
 N_S=r_+(S)=|P_S^+|.
\]
For fixed \(S\), the collision therefore injects into the
ordinary energy of this stock. Discard the original
\(O(Y)\) numerical coincidences as before.

Use the **strict** sum menu. With \(N=|A_B(H)|\), Parseval
and the actual diagonal give
\[
 \sum_S\bigl(r_+(S)^2-2r_+(S)
                   +{\bf1}_{S=2a,\ a\in A_B(H)}\bigr)
      = E(A_B(H))-2N^2+N=Q_B(H).
\]
All summands are nonnegative, and at \(r_+(S)\ge4\)
each is at least a fixed multiple of \(r_+(S)^2\).
The noncoincident source has \(N_S\ge8\).
Thus both the quadratic weight at the source and the
number of qualifying labels in the compared palette
can be charged to the same strict \(Q_B\).

**Low reflection rows.** For a fixed \(S,h\), the auxiliary
book at \(z\) has roots \(z,z+h,S-z,S-z-h\). Each of
the direct and reflected layers inherits the actual
within-word gcd and macro-root cuts. Their cross-layer
common content has primes in
\(\operatorname{rad}|S(S-h)(S+h)|\), with \(S>h\).
The four roots have slopes \(\pm1\); the true residue
classes and high-content bound of the preceding auxiliary
book argument apply with those signs. A bad auxiliary
book costs its actual opposite book in \(P_S^+\), just
as before. Summing the bad-side cap uses
\(\sum_v r_{P_S^+}(v)\le N_S^2\) and then the strict sum
quadratic weight. Thus the cross-content trim at \(H^{.100}\)
and the subsequent \(.101\) greedy-overlap test carry over.

Return both true anchor points \(x,x+h\) in \(P_S^+\)
and one literal \(P_S^+\) point per leaf. A prime
occupying both points of a leaf divides one of
\(h,S-h,S+h\), so the same prime-by-prime averaging
has the same single \(3\log H/2+O(1)\) extra debit.
The anchor points do not form the same unordered sum
pair, since \(S-2x-h=k+\Delta>0\); neither is a
midpoint because numerical cross-copy coincidences were
discarded. All four anchor roots therefore persist
distinct in the compared palette. The upper gate on
\(N_S\) is inherited under shrinking and the two returned
anchor points certify \(N_S\ge4\) there. At fixed \(S\),
the two anchor points recover \(x,h\), and a returned leaf
point and its bit recover \(k_i\); then the actual
\(\Delta_i=S-2x-h-k_i\) is determined. In particular it
is not assumed constant across the leaves of this star.
The same \(N_S^{n+2}2^n\) menu, \(n=2048\), gives the
exponent \(.13105138748\ldots\) at \(N_S\le H^{.2144}\),
with one \(Q_B/X_B\). The source comparison is unchanged.

**High reflection rows.** For fixed original \(x,h,k\),
a true high leaf label can instead be its \(S\):
it determines \(\Delta\), hence its actual higher word.
All the direct same-cell star counts retain their original
orientation. For \(N_S\ge H^{.226}\), the two-form
small-root and large-gcd witness estimates use the actual
sum row, with signed forms \(z,S-z\) and actual \(d\mid S\).
The strict sum formula above bounds the retained high label
menu. This gives the same direct high-witness bound.

For \(H^{.22465}\le N_S<H^{.226}\), use the preceding
bridge on the **sum** witness row. Three distinct starts
in a genuine row of \(P_S^+\) give the six moving
forms \(a_i+j,S-a_i-j\). Same-slope forms are distinct,
and opposite forms with identical zero could not both
be positive; numerical coincidences in a nonempty shape
are allowed by the §20 cap. The same first/third
interpolation gives the bad-row energy factor
\(H^{.1458666667+\varepsilon}N_S^2\). The mixed small-root
Parseval bound applies to actual sums as well (an
absolute factor covers either endpoint). If the actual
gcd is large, divide both roots by the genuine \(d\mid S\)
and erase its squarefree support once. The shortened
sum energy is bounded by the same full \(E_C(H/d)\), so
the finite-height substitution, weighted Rankin and
the original \(1/X_B\) give the same bad-row integral
exponent \(.130906667+\varepsilon\). The good sum rows
have the real \(H^{.96}\), \(H^{.034}\) witness cuts,
and the direct \(256\)-leaf recovery uses only their own
returned union. Its exponent remains \(.1309578126\ldots\).
Neither branch spends the saving of the other.

Consequently the source comparison can discard both
\(r_+(S)\le H^{.2144}\) and \(r_+(S)\ge H^{.22465}\)
in addition to the paid ends on the original true
\(\Delta\). These uncolored reflection upper counts can
also overcount the corresponding pieces of the colored
clone receiver. The remaining witness in that receiver
must satisfy **both**
\[
        H^{.216}<r_A(\Delta)<H^{.22465},\qquad
        H^{.2144}<r_+(2x+h+k+\Delta)<H^{.22465}.
\]
The first lower deletion still uses the fair-color
average of the original source, not an uncolored low
collision upper bound at \(.216\). This second real
band restricts what remains; it does not pay the
intersection, general high \(Q_B\), or S01.


### One joint label at the actual word center

Continue with the two middle bands just obtained, on the same
sample clock, heights, original \((.22,.22)\) source and actual
\(Q_B(H)\le H^{.7488}\) gate. For the fixed ordinary palette at
height \(H\), put
\[
 \mathcal D=\{d>0:r_A(d)\ge H^{.21597}\},\qquad
 \mathcal U=\{s>0:r_+(s)\ge H^{.21437}\},\qquad
 L_T^\pm=\#\{d\in\mathcal D:T\pm d\in\mathcal U\}.
\]
Use these precise, retained thresholds even when evaluating
the **original** \(L_T^\pm\). These are ambient counts, not
degrees in a chosen subgraph. For the two actual words put
\(T=2x+h+k\), \(T'=2(x+\Delta)+h+k\). Their common
reflection center is \(S=T+\Delta=T'-\Delta\).
Thus for a fixed real anchor on either end, the true
\(\Delta>0\) is a single joint address for the other
representative and the reflection label. The signs
distinguish the two ends, not a change of \(h,k\) or of
\(C_\perp\).

**Pay a small joint menu at its own anchor.**
First discard a collision if either its actual difference
row or its actual reflection sum row has at least half
bad witnesses, with the \(.96\) minimum-root and \(.034\)
internal-gcd cuts of the high-end bridge. Both multiplicities
are now at most \(H^{.22465}\), so the short-root Parseval
and actual-divisor finite tails used there give the same
strict payment (the collision factor over the quadratic
row weight is even smaller). Only original-normalization
integral bounds are used for those bad rows. In the
complement the two labels have true good witness pools,
of sizes at least \(\tfrac12 H^{.216}\) and
\(\tfrac12 H^{.2144}\), respectively.

Consider the remaining collisions with \(L_T^+\le
H^{.289}\) at their lower anchor, or with \(L_{T'}^-\le
H^{.289}\) at their upper anchor. Count each sign
separately. The direct same-cell star at this actual
anchor uses 256 ordered leaves when the collision count
is above \(Q_B H^{.1310}\). The upper-anchor version
simply subtracts the positive \(\Delta_i\) from that
anchor's start. The original order of the four roots
in each source word and the strict orientation are
unchanged. The original four-root greedy overlap cap
\(.085\) and the lower star moment are those of the
direct star above.

Restore the original \(h,k\) labels as before. For each
leaf use the good difference-witness pool at overlap
cutoff \(.118\) and the good sum-witness pool at cutoff
\(.123\). Their actual two-root support has log exponent
at least \(2(.96)-.034=1.886\). The high-overlap cap
exponents are at most \(.2151472\) and
\(.2137035334\), respectively, by §19 (the sum has
slopes \(+1,-1\)). Exact intersection pigeonholing
gives witnesses at the retained floors \(.21597\)
and \(.21437\). Take the **one union** \(W\) of both
witness intersections per leaf and the two original
axis intersections. The conditional comparison is in
the same palette and with the same \(1/X_B\).

After this return, the joint menu bound persists by
monotonicity at the **same** floors. The first root and
the two original axes recover the actual anchor \(T\)
or \(T'\). Each leaf now has at most \(H^{.289}\)
actual joint choices; there is no product of difference
and sum label counts per leaf. The two global axis
menus cost \(O(Q_B^2H^{-4(.21997)})\), and the actual
gate absorbs one \(Q_B\), leaving \(Q_B/X_B\).
For \(A_4=4(.99999)-6(10^{-7})\), the direct-star
moment exponent after the \(256\)-th root is
\[
 \frac{1/3+.7488-4(.21997)+256(.289)
      -.0446(257A_4-256(.085))
      +(.0671/.995)(2(.085)+256(.118+.123))}{256}
          =.13078313923194\ldots<.1310 .
\]
Together with the low degree state this pays either
small signed menu in the original collision comparison.

**Delete low ordinary center rows in the original source.**
For each sign, \(\sum_{T\in\mathbb Z}L_T^\pm
=|\mathcal D|\,|\mathcal U|\), so the number of centers
with either signed menu above \(H^{.289}\) is
\(O(Q_B^2H^{-2(.21597+.21437)-.289})\). This uses the
strict difference and sum menus, not additive-energy
diagonals. At a fixed actual word center \(T\), the two
ordinary ordered sum books \((x,x+h+k)\) and
\((x+h,x+k)\) determine \(x,h,k\); hence there are at
most \(r_+(T)^2\) original words there. Delete from the
original source the words whose actual center has some
large signed menu and \(r_+(T)\le H^{.20}\). The cost
in the **source** itself is
\[
 Q_B^2 H^{.4-2(.21597+.21437)-.289}
       \ll Q_B H^{-.00088}
\]
on the original actual gate. This deletion is before
the colored cell Cauchy comparison. It need not be
iterated: each word is charged at its own center, while
the menus and witness counts were defined using the
ambient \(A_B(H)\) and do not change upon deleting words.

Thus any remaining collision in the two middle bands
can be restricted to
\[
 L_T^+>H^{.289},\qquad L_{T'}^->H^{.289},\qquad
 r_+(T)>H^{.20},\qquad r_+(T')>H^{.20}.
\]
The new uncolored upper counts may overcount the
corresponding colored subcounts; the existing fair
color recovery of the original source is unchanged.
Unlike the source-book center menus of §13, these menus
pair a true clone's translation with its reflection
sum at a fixed **word** center. The two signs and the
ordinary center cuts restrict the remaining
intersection, not the whole midrange, general high
\(Q_B\), or S01.


### Returning a true time-book at two fixed word centers

There is a further conditional payment across the two
middle windows. Use the same original source, actual
\(Q_B(H)\) gate, macro range, and normalized clock. Write
\(T,T'\) for the two **word** centers, \(T<T'\); fix these
two centers in the receiver. They determine the true
\(\Delta=(T'-T)/2>0\) and \(S=(T+T')/2\).
If the parities are inconsistent the receiver is empty.

A position \(z\) used by an original collision has the
two actual time-books
\[
       (z,T-z),\qquad (z+\Delta,T-z+\Delta).
\]
Use the positions \(x,x+k\) of that collision. They determine
the original \(k=z-x\) and \(h=T-x-z\), with the original
positive directions and \(C_\perp\) tests unchanged.
Let \(N_{T,T'}\) count the needed positions, only with
four distinct roots. Each ordered position witness is
itself a genuine strict pair of \(\Delta\)-books:
\((z,z+\Delta),(T-z,T-z+\Delta)\).
It recovers \(z,T,T'\) and hence
\(\sum_{T,T'}N_{T,T'}\ll Q_B\), without additive-energy
diagonals. The original collision count at the pair of
centers is bounded by \(N_{T,T'}^2\).

**Trim and select actual positions.** Both within-time
gcds are small by the original source cuts. Let \(C\)
be the gcd of the lcms of the two time-books at a
position. Its primes belong to the fixed bank
\(\operatorname{rad}(\Delta S)\): the aligned comparisons
give difference \(\Delta\), and the crossed comparisons
give sum \(S=T+\Delta\). Both are nonzero. For fixed
\(T,T'\), the four-form CRT moment argument above applies
to \(z,T-z,z+\Delta,T-z+\Delta\). For \(C\ge H^{.100}\)
its exponent is \(.13052181076\ldots\). Multiplying by
the number of true opposite positions at the same pair
and summing using \(\sum N_{T,T'}\ll Q_B\) pays this
part of the original collision count. Now keep the
good positions, with \(C\le H^{.100}\). Their log
union lower bound is
\((4u-2\zeta-.100)\log H\), with \(u=.99999,\zeta=10^{-7}\).
The same uniform high-overlap test at \(.101\log H\)
is bounded with exponent at most \(.130233078\).

Rows with at most \(H^{.1311}\) good positions cost
\(O(Q_BH^{.1311})\). In each larger row take a genuine
four-root seed, and then \(n=2048\) ordered different
positions by greedy selection, forbidding at each new
leaf log overlap greater than \(.101\log H\) with the
seed and all previous leaves. If \(W_n\) counts these
stars, it is at least a constant times the sum of the
\(n\)-th powers of the large row sizes. Interpolation
against the strict first moment gives the collision
upper \(O(Q_B^{(n-2)/(n-1)}W_n^{1/(n-1)})\) in this
branch. This deletes repeated positions by their actual
full root supports; it does not impose a new relation
on two different original words.

**One returned time-book per leaf.** Return the complete
seed. At each leaf return either of its two literal
time-books. The returned root in its known role, together
with its time bit, recovers the position \(z\) and the
other three roots. The complete seed recovers
\(T,T',\Delta\); in the compared palette it still belongs
to the one strict \(Q_B\) menu. If the true ordinary
center rows are bounded by \(H^a,H^b\), both upper
bounds persist after erasure. Thus one leaf pays
\(H^a\) or \(H^b\), according to its actual return bit.
Use tiny fixed bands for the two ordinary log exponents,
taking the upper endpoints for these menu bounds.

The support score is paid for the **same** bits.
For a prime appearing in \(m\) leaf roots across \(d\)
different leaves, let \(a_0\) be its seed indicator.
Under fair bits its mean hidden occurrence count is
\(m/2\). If it lies in at most one time-book per leaf,
the probability that it is genuinely fresh after return
is \((1-a_0)2^{-d}\). The expected loss is at most
\(\tfrac12(m-d)+\tfrac34(d-1+a_0)\), as in the
one-point return calculation. If it occurs in both
times in any leaf, add at most \(1/2\) once for that
prime; all such primes divide the fixed \(\Delta S\),
so the total extra debit is only \(\log H+O(1)\).
The two repeat sums are bounded respectively by
\(n(.100+2\zeta)\log H\) (the actual per-leaf gcds)
and \(n(.101)\log H\) (the actual greedy overlaps).
The expected fresh log mass is therefore at least
\((n(1.8742299)-1)\log H-O(1)\).
The expected log menu cost is \(n(a+b)\log H/2\).
Choose one bit pattern with no larger **combined**
menu-minus-fresh score than its mean. This averaging
chooses a return pattern, not a new palette law.

For a second option return the smaller ordinary center
side throughout. Deterministically the hidden-root
occurrence loss at a prime is at most
\((m-d)+(d-1+a_0)\): if any root was returned or the
seed has that prime, no fresh incidence can be counted
again. This bound also charges a later return of a
prime from an earlier hidden root. Hence the actual
fresh log mass is at least
\(n(2u-.100-2\zeta-.101)\log H=n(1.7989798)\log H\).

In either option apply the exact §19 comparison with
the one real union of returned supports. The menu and
fresh probability are charged for the same bit pattern
and the same original \(1/X_B\); the original \(Q_B\)
gate is retained. The finitely many bits and the fixed
band precision incur only the stated subpower or
arbitrarily small fixed exponent errors. Keeping the
seed menu as \(Q_B/X_B\), the interpolation of the
star moment gives the following relative exponents:
\[
\begin{array}{c|c}
 (a+b)/2\le .2144&
 \bigl[n(.2144-.0446(1.8742299))+.0446\bigr]/(n-1)
             =.130895037396\ldots\\
 \min(a,b)\le .2112&
 n(.2112-.0446(1.7989798))/(n-1)
             =.131029480158\ldots .
\end{array}
\]
These bounds can be rounded to \(.1311<.1312\) on the
same original finite normalized measure. Exceptional
palettes are still charged only on the original
\(Y/X_B\). No coloring is needed for this upper
receiver, which can therefore also dominate the
corresponding colored collision counts. The two
conditions are on the *ordinary* multiplicities of
the true two word centers, not on the degrees of the
source's book-center graph.

For a complementary upper band, bin the ordinary
center exponents and suppose their sum is at least
\(.4639\). The strict sum menu gives
\(O(Q_B^2H^{-2(a+b)+o(1)})\) center pairs at lower
dyad exponents \(a,b\). At each actual pair the
four-form cap is \(H^{.154933333+\varepsilon}\) for
\(N_{T,T'}\), hence the collision exponent relative
to \(Q_B\) is at most \(.130866667\ldots\), with strict
slack for the bin errors. Together the new payments
once again restrict, rather than estimate, the
remaining joint receiver: its center exponents must
satisfy \(\min(a,b)>.2112\) and
\(.4288<a+b<.4639\), alongside the previous signed
joint menus and the two actual middle bands. This
does not pay the interior or prove S01.


### One actual seed and the exact visible CRT modulus

There is a direct improvement of the small-center payment
which does not use a large star. Keep the same frozen time,
actual \(Q_B(H)\) gate and original \(X_B\). For the
noncoincident two-representative source, with word centers
\(T,T'\), retain the complete four-root seed
\[
        x,\ T-x,\ x+\Delta,\ T-x+\Delta .
\]
It recovers \(T,T'\) and the true \(\Delta>0\), and is one
ordered strict \(\Delta\)-book pair. Thus the seed costs
one actual \(O(Q_B)\) menu, also after the return below.
The only other position to reconstruct is \(z=x+k\);
its four roots are \(z,z+\Delta,T-z,T-z+\Delta\).
Together these recover the original \(h=T-x-z\), \(k=z-x\)
and both original oriented words.

In this other position, split the roots into the two
actual time sum-books, at \(T\) and \(T'\). Their within-book
gcds are at most \(H^\zeta\) by the original source trim;
all roots are at least \(H^u\), where
\(u=.99999,\ \zeta=10^{-7}\).
Return the whole book at the smaller ordinary center
when its sum multiplicity is at most \(H^{.216}\).
There is also a reflected version: split into
\((z,T-z+\Delta)\) and \((z+\Delta,T-z)\), both of sum
\(S=T+\Delta\), and return one when \(r_+(S)\le H^{.216}\).
Use this version only on the same fairly colored source
as above. Each reflected book is then red-blue and has
internal gcd one. No coloring is needed for the time
version. In either case write \(H^a\) for the upper
returned-book menu, with \(a\le .216\).

**Actual modulus, not an extra residue-density factor.**
Let \(D\) be the squarefree product of the primes in the
four other roots which either occur in the seed or occur
in both of the two books of that split. Its true divisor
menu is subpower: the latter primes divide
\(S\Delta\) in the time split and \(\Delta TT'\) in the
reflected split, and the seed is already known.
The true assignments to the four affine slots are also
subpower and prescribe one class for \(z\bmod D\).
Let \(D_v,D_h\) be the actual supports of \(D\) in the
visible returned and hidden books, respectively. Write
\(d,g_v,g_h\) for their log exponents to base \(H\), with
\(d\) belonging to \(D\). In particular \(g_v,g_h\le d\).

Set \(s=.0446,\ A=s(2u-\zeta)\) and \(B_2=1/3-A\).
For the fixed true residue address, the returned book has
an actual two-slot AP bound
\[
             \ll H^{[B_2-d/3+s g_v]_++\varepsilon}.
\]
To prove it, force \(D_v\) in the auxiliary moment
overcover. In that moment use the actual lcm of the
current returned overlaps with \(D_v\) and the previous
returned roots, with log exponent \(G\ge g_v\).
The fixed residue of the visible book makes its
intersection with \(D\) **exactly** \(D_v\): primes in
\(D\setminus D_v\) do not divide either visible root
anywhere in this class. The gcd of the overlap lcm
with \(D\) is thus exactly \(D_v\), and the true
combined modulus has exponent \(d+G-g_v\).
Use the full smooth AP bound, including nonunit
classes. The visible union outside the actual bank has
log mass at least \((2u-\zeta-G)_+\log H\).
The unsaturated exponent
\((1-d-G+g_v)/3-s(2u-\zeta-G)\) decreases in
\(G\); the saturated part costs at most exponent zero.
The fixed-order moment beats the polynomial universe
of real addresses as above. The upper event is
downward monotone and still holds in the comparison
palette. Here a zero exponent means \(H^\varepsilon\)
candidates, not an empty set.

**Compare this very menu with its hidden cost.**
Return the whole seed and the visible book by the
exact §19 comparison, retaining the original \(1/X_B\).
The returned sum-row upper cap \(H^a\) persists in
smaller palettes. The hidden union outside the actual
return has log mass at least \((2u-\zeta-g_h)_+\log H\):
all its primes in the seed or visible book were
already included in \(D_h\). This is the actual fresh
set for the comparison, so it is paid once.

The paired exponent per strict seed, up to arbitrarily
small fixed errors, is bounded by
\[
   \min\{a,[B_2-d/3+s g_v]_+\}-s(2u-\zeta-g_h)_+ .
\]
If the AP exponent clips to zero this costs at most
zero. Otherwise \(d<B_2/(1/3-s)<2u-\zeta\);
using \(g_v,g_h\le d\) the score is at most
\[
      \min\{\,a-A+sd,\ B_2-A-(1/3-2s)d\,\}.
\]
The two lines cross at \(d=(B_2-a)/(1/3-s)\).
At \(a=.216\) the maximum is
\(.131146728769\ldots\), strictly below the safe
\(.13118\) and then \(.1312\). The tiny fixed precision
and moment losses can be chosen inside that margin.
The residue menu, the visible AP saving and the hidden
fresh cost refer to the same actual four roots.

This gives an uncolored payment for
\(\min(r_+(T),r_+(T'))\le H^{.216}\), throughout the
two middle windows. In the reflected version it gives
a payment for \(r_+(S)\le H^{.216}\) in the **colored**
collision receiver. For that version use cell Cauchy
and then the existing fair-color averaging on the
original \(Y\); there is no corresponding uncolored
pointwise claim. Thus the prior lower native-center
and reflection thresholds can be replaced there by
\(.216\), without any large-degree star hypothesis.
The actual signed joint menus, the center-sum upper
restriction, and the other middle gates are unchanged.
The remaining intersection, high \(Q_B\) and S01
are not proved.


### Opposite-time books on the high center-sum branch

On the same actual gates, the high combined center
payment extends to
\(\log_H r_+(T)+\log_H r_+(T')\ge .4608\).
This uses both actual word centers, not a bound on
either one alone.

For the original noncoincident collision use its two
positions \(x,z=x+k\) at the fixed real \(T,T'\).
Write \(A_0,A_1\) for the books at the first position
at times \(T,T'\), and \(B_0,B_1\) for the second
position. As above discard the branch where either
position has cross-time common content above \(H^{.100}\).
Next discard those with log support intersection between
the two positions above \(.101\log H\): the complete
first position is an actual strict seed in the \(Q_B\)
menu, and the four signed forms of the second position,
with its own cross-time content already bounded, satisfy
the preceding \(.130233078\) overlap cap. This charges
only the original collision statistic. The original
within-time gcd cut holds for **all six** root pairs in
each time's original word.

**Return two books from opposite times.** The choices
are \((A_0,B_1)\) and \((B_0,A_1)\). Each returns one
real book at \(T\) and one at \(T'\). Their actual sums
give \(\Delta=(T'-T)/2\); the true position, time and
root roles (a constant menu) determine \(x,z\) and
hence \(h,k\). The source orientation is not exchanged.
In this comparison there is no extra fully returned seed.

Average over these two possible returns, not over new
inventories. The total hidden-root log multiplicity is
at least \(4u\log H\), \(u=.99999\), in either case.
Primes repeated within an original time have log
radical mass at most \(12\zeta\log H\),
\(\zeta=10^{-7}\), using the twelve actual gcds.
Their loss per prime is at most four occurrences,
so charge \(48\zeta\log H\) for them. Any other
repeated prime occurs once per time. For a repeat at
the same position, exactly one occurrence is returned
and one hidden, costing one copy of its log; the two
true cross-time contents bound this loss by
\(.200\log H\). For a repeat at different positions,
both occurrences are returned or both hidden, with
equal probabilities, and the mean loss is half a
copy. The actual inter-position overlap bounds this
by \(.0505\log H\). Singletons cost nothing in this
comparison. Thus one real choice of opposite books has
fresh log support, before the extra witness returns, at least
\[
         f\log H,\qquad
         f=4u-.200-.0505-48\zeta=3.7494552.
\]

**Restore the two real center menus.** Use log bands
of width \(.00001\) for the actual \(r_+(T),r_+(T')\),
with lower exponents \(a,b\). Then \(a+b\ge.46078\);
the original upper bounds on these rows are
\(H^{a+.00001},H^{b+.00001}\). Put \(s=.0446\) and
\(c_2=1/3-2s\). On the two-slot §20 event, the true
row at \(T\) has at least \(\tfrac12H^a\) books with
minimum root at least \(H^{u_a}\) and internal gcd at
most \(H^{1-u_a}\), where \(u_a=(a-.0002)/c_2\).
Indeed the small-root cut uses a real index window of
length \(H^{u_a}\) (either endpoint); the large-gcd
cut divides both roots by the actual \(d\mid T\)
and uses \(H/d\le H^{u_a}\). Each discarded menu has
exponent at most \(a-.0002+\varepsilon\), including
true divisors. The full two-slot cap ensures that
\(0<u_a<1\) in the nonempty bands, taking the fixed
error sufficiently small. Define \(u_b\) likewise.

The real witness union at the first center has log
exponent at least \(3u_a-1\). At the overlap threshold
\[
 \gamma_a=\frac{1/3-s(3u_a-1)-a+.0001}{1/3-s}
\]
the true §19 high-overlap two-root menu has exponent
at most \(a-.0001\); above saturation use the zero
exponent bound. The thresholds are positive in the
actual bands. Exact intersection pigeonholing gives
a witness return restoring the real center threshold
\(H^{a-.00003}\). Use \(\gamma_b\) and \(H^{b-.00003}\)
at the other center. Take one \(W\) consisting of the
selected opposite-time books and the two actual witness
intersections. The comparisons of §19 preserve the two
ordinary upper bands by shrinking, the original actual
\(Q_B\) gate and \(1/X_B\). The fresh cost is at most
\(H^{-sf+(.0671/.995)(\gamma_a+\gamma_b)+o(1)}\):
this subtracts only the possible debit for the added
witness returns from the already measured fresh
support, not a second cost of the visible books.

The strict retained sum menu counts the two true
centers in \(O(Q_B^2H^{-2(a+b)+.00012})\) ways.
The two real books then cost at most
\(H^{a+b+.00002}\). Absorb one \(Q_B\) with the
original upper gate and leave \(Q_B/X_B\).
The total relative exponent is bounded by
\[
 .7488-(a+b)+.00014-sf
                      +(.0671/.995)(\gamma_a+\gamma_b).
\]
It decreases with \(a+b\); at the lower bin sum
\(.46078\) it is \(.130970526908\ldots<.1311\).
Fixed band and moment errors fit inside that margin.
The good-palette expectation therefore pays this
part by the original cell Cauchy comparison, using
no low-center return saving. Rare palettes are
charged on the original \(Y/X_B\) only.

This changes the upper center-sum end of the
conditional receiver from \(.4639\) to \(.4608\).
The lower gates, the two physical middle bands and
the signed joint menus are unchanged. The remaining
intersection, general high \(Q_B\), and S01 are not
proved.


### Pay an actually marked aligned book in the central translation band

Keep the same frozen sample clock, macro heights, actual
\(Q_B(H)\le H^{.7488}\) gate and original \(X_B\). Use the common
fair coloring of the two original representatives: the two
\(h\)-lower roots in each are red and the two \(h\)-upper roots
are blue. All eight roots are distinct, all are at least
\(H^u\), \(u=.99999\), and the six within-word gcds in each
time layer are at most \(H^\zeta\), \(\zeta=10^{-7}\).
In this source we pay the branch
\[
 r_A(\Delta)\le H^{.2211},\qquad
 \gcd(z,z+\Delta)\ge H^{.04}
 \quad\text{for at least one actual aligned endpoint }z.
\]
This is a mark on the source itself, not on an unrelated
witness or a majority of a row.

**The paired count for a fixed true seed.**
Choose the position containing the marked book as the leaf.
The other position is a full four-root seed, of the form
\(x,T-x,x+\Delta,T-x+\Delta\), with a constant choice of
position and ordering. It supplies a genuine nondegenerate
ordered \(\Delta\)-pair, so all seeds cost \(O(Q_B)\).
It fixes \(T,\Delta\); the leaf consists of the two aligned
books \((z,z+\Delta)\), \((T-z,T-z+\Delta)\).
Recovering one determines both original words with their
original \(h,k\) orientation. The two leaf books have
disjoint prime supports: one is red and the other blue.

Write \(g_i\) for the actual internal gcd of leaf book \(i\)
and \(D_i\) for its prime overlap with the seed (as a
squarefree product). Put \(m_i=\log_Hg_i\), \(d_i=\log_HD_i\)
and let \(m,d\) be the respective sums. The \(g_i\) divide
\(\Delta\); the \(D_i\) divide the seed product. Their exact
divisor lists and slot masks have subpower cost. A prime in
\(D_i\cap g_i\) is in both time layers of the leaf, so its
occurrence in the seed meets an actual same-time pair gcd.
There are eight such original seed-to-leaf pairs across
the two times. Consequently the modulus
\(\operatorname{lcm}(D_1,D_2,g_1,g_2)\) has log exponent
\(d+m+O(\zeta)\).

Return one complete leaf book \(v\), hiding the other \(j\).
Write \(s=.0446\), \(A=2su\), \(B_2=1/3-A\),
\(\beta=1/3-s\). In the real residue class the two-slot
AP cap for the returned book has exponent
\[
 [\,B_2-(d+m)/3+s(d_v+2m_v)+O(\zeta)\,]_+.
\]
Indeed force only the visible part \(D_v\cup\operatorname{supp}g_v\)
in the moment overcover. The actual overlap lcm with this
bank and with previously read visible books meets the
fixed modulus in exactly that visible part, by the true
residue masks. If its log exponent is \(G\), the combined
modulus is obtained by adjoining the fixed residue modulus
and deleting only this intersection. Use the nonunit AP
bound and the fresh log mass \((2u-m_v-G)_+\).
The unsaturated exponent decreases in \(G\), whose
minimum is \(d_v+m_v+O(\zeta)\); saturation gives the zero
exponent, not an empty class. This is the same fixed-order
uniform shape argument as above. The hidden book has
new log mass at least \((2u-m_j-d_j)_+\) after returning
the seed and book \(v\).

With \(l=d+m\), if the returned book has a real menu
\(H^\eta\), the two unsaturated lines for its paired cost
are therefore, up to the small fixed errors,
\[
 \eta-A+s(l-m_v-d_v),\qquad
 B_2-A-\beta l+s m_v .
\]
A clipped AP term costs at most zero after subtraction;
if both AP terms are positive then \(l<2u\), so the
hidden bound is not clipped. For the ordinary menu
\(\eta=\rho=.2211\), choose the better of the two returns.
Averaging the displayed lines bounds the score by the
minimum of \(\rho-A+sl/2\) and
\(B_2-A-(1/3-3s/2)l\). If one orientation clips, choosing it
is already cheaper. Thus the uniform raw bound is
\[
 F(\rho)=\rho-A+\frac{s(B_2-\rho)}{2\beta}
                  =.1336799149448\ldots .
\]

**Low and high actual marked rows.**
Let \(R_\gamma(\Delta)\) count ordinary \(\Delta\)-books
with internal gcd at least \(H^\gamma\), \(\gamma=.04\).
When \(R_\gamma(\Delta)\le H^\tau\), \(\tau=.2181\),
return the marked book itself, whose original upper
menu persists in the comparison palette. Since \(m_v\ge\gamma\),
set \(w=l-m_v\) and bound the paired cost by the minimum
of \(\tau-A+sw\) and
\(B_2-A-\beta w-(1/3-2s)\gamma\).
The two lines meet at the score \(.1310776697496\ldots\).
The seed still costs \(O(Q_B)\), with \(Q_B/X_B\) in the
original comparison.

When the actual \(R_\gamma(\Delta)>H^\tau\), do not move
this lower gate to a smaller palette for free. Remove
from the marked witness row roots below \(H^{.892}\) or
internal gcd above \(H^{.108}\). The physical short shape
cap, and for the second cut division by the true divisor
of \(\Delta\), bound both removed menus by
\(H^{.217766934+o(1)}\). The survivors have true support
log mass at least \(1.676\log H\). Witnesses intersecting
the source support above \(.141\log H\) have uniform
cap \(H^{.217872334+o(1)}\). An exact intersection class
then supplies at least \(H^{.21807}\) marked witnesses.
Return its one intersection \(W\) in addition to the
seed and the chosen aligned book. The extra log cost
is at most \((.0671/.995)(.141)\), and only primes not
already returned need be added. The comparison now
preserves the actual marked lower gate, the ordinary
upper menu, and the same \(1/X_B\) normalization.

In that comparison the seed menu is bounded by
\(H^{2(.2211-.21807)}\sum_\Delta R_\gamma(\Delta)^2\).
On each real height dyad \([R,2R)\), the same normalized
marked-gcd tail as in the high-translation bridge gives
an expected square-sum cost \(R^{-.04(.748-.29)+o(1)}\).
This uses the actual divisor \(d\mid\Delta\), division of
both roots, one presence cost \(t^{\omega(d)}\), and the
real finite-height substitution before weighted Rankin.
The additional tail is charged only after the true lower
menu has been restored, not assumed in the thinner
palette. The net exponent is
\[
 F(.2211)+(.0671/.995)(.141)
            +2(.2211-.21807)-.04(.748-.29)
                 =.1309285581609\ldots .
\]
These strict margins suffice in the original two-representative
comparison at exponent \(.1312\); palette exceptions are
charged only in the original \(Y/X_B\) integral. Fair color
averaging is on the original source, not an assertion about
the uncolored collision count. A single aligned gcd of
size \(H^{.04}\) need not make a same-position cross-time
content exceed \(H^{.1}\), nor does it imply a majority-bad
ordinary witness row. The payment gives no estimate for the
unmarked central population or for S01 as a whole.


### The full sample \((.22,.22)\) dyad by returning a whole shore

On the sample clock \(b\in[.0669,.0671]\) the whole
original positive \((.22,.22)\) dyad is paid in the
original finite normalization, on the pointwise gate
\(Q_B(H)\le H^{.7488}\). There is no translation,
reflection, center-row or mark gate in this estimate.
For specificity the calculation allows \(r(h),r(k)\ge
H^{.21999}\) and \(r(k)\le H^{.22001}\), all in the
original ambient stock. Keep the original macro and
pair-gcd cuts \(u=.999,\ \zeta=.00003\) of §3, whose
complements are already charged in the source measure.
Use \(\lambda=.748\) and the same \(X_B\).

**A marked seed bound in the finite norm.**
For a real positive difference or sum label \(j\), let
\(R^\pm_{\gamma,B,H}(j)\) count actual ordered books
with internal gcd at least \(H^\gamma\), \(\gamma\ge0\).
For either sign and each macro height dyad \(R\le H<2R\),
\[
 {\bf E}_t\int_{[R,2R)\cap[V^{a_0},V]}
    \sum_j |R^\pm_{\gamma,B,H}(j)|^2\,{d\nu(H)\over X_B}
 \ll R^{-(\lambda-.29)\gamma+o(1)} .
\]
For the difference this is the actual divisor tail in the
high-translation bridge; for the sum the same proof uses
\(d\mid j\) for the true common divisor of the two positive
summands. In both cases the divisor Cauchy cost is subpower
since \(0<j\le2H\). Squarefree division of both roots by
their true \(d\) gives the actual old stock outside
\(\operatorname{supp}d\), at height \(H/d\). Conditioning
outside \(d\) costs \(t^{\omega(d)}\) once. Monotonicity
of the numerator and inverse denominator gives the usual
comparison to the full palette under the original law.
The real height change contributes \(d^{-\lambda}\);
nonempty genuine rows require \(H/d\ge1\), and the
finite height interval only enlarges to the original
one. Weighted Rankin at \(.29\) then gives the displayed
tail. Its Euler log error is \(O(L^{.9981})=o(L)\) at
the worst clock endpoint. At \(\gamma=0\) one may simply
use the full energy and the diagonal floor. Cauchy in
the same measure \(d{\bf P}_t\,d\nu(H)/X_B\), with the
same \(j\), bounds the mixed two-mark seed menu by
\(R^{-.229(\gamma_1+\gamma_2)+o(1)}\).
This is an integrated estimate, not a pointwise seed cap.

**Use both possible whole-shore seeds.**
Use one fixed fair coloring of the frozen primes and
retain the original words whose two lower \(h\)-endpoints
are red and two upper \(h\)-endpoints are blue. In the
true same-cell comparison, two representatives at starts
\(x,x+\Delta\), \(\Delta>0\), have two actual shores of
four roots each. On either shore, with start \(x_C\),
these are
\[
       x_C,\quad x_C+k,\quad x_C+\Delta,\quad x_C+k+\Delta .
\]
As before discard coincident roots between the two
representatives at cost \(O(Y)\); now all eight are
distinct. In shore \(C\), write \(a_C\) for the sum of
the two \(\log_H\)-gcds of its aligned \(\Delta\)-books.
Write \(m_C\) for the sum of the two \(\log_H\)-gcds
of the crossed books
\((x_C,x_C+k+\Delta)\) and
\((x_C+k,x_C+\Delta)\). These are two different genuine
books of the same positive ordinary sum \(2x_C+k+\Delta\).
Their fixed roles (or a constant ordering menu) recover
the original \(k,\Delta,x_C\). Likewise the two ordered
aligned books, at the same positive \(\Delta\), recover
the same whole shore. Neither construction swaps the
original coprimality direction.

Return the whole shore \(C\). It has an actual marked
seed menu in the preceding finite norm: choose the
aligned or crossed pair, whichever has greater total
mark. Its normalized cost is at most
\(R^{-.229\max(a_C,m_C)+o(1)}\), with arbitrarily small
fixed bin errors. In the other shore \(C'\), return
only the lower-time \(k\)-book. The genuine ordinary
\(r_A(k)\) upper menu persists in every smaller palette,
and returning this book recovers the other time's book
by the known \(\Delta\). The hidden two roots are
squarefree, macro, and have within-time gcd at most
\(H^\zeta\). They share no primes with the other-colored
seed; their intersection with their own visible book
costs at most \((a_{C'}+m_{C'})\log H\), since these are
exactly the four actual cross-time pairs in that shore.
Consequently the hidden fresh log mass is at least
\((2u-\zeta-a_{C'}-m_{C'})\log H\).

Use the exact support-erasure comparison once, returning
only the four seed roots and the other shore's \(k\)-book.
No row lower bound needs to survive. The arithmetic
seed marks are retained with the actual seed, and the
paired count in that smaller palette uses its inherited
\(k\)-row upper bound. The subsequent marked seed
estimate is in the original palette law with the same
functional \(X_B\); it charges returned seed marks, not
a second activation of the hidden leaf flags.

Split the eight gcd strengths into fixed bins of width
\(10^{-6}\). On each bin either color choice bounds the
same source, and the better exponent is no larger than
their average. At \(s=.0446\), that average is at most
\[
 .22001-s(2u-\zeta)+10^{-5}
    +\left({s\over2}-{.229\over4}\right)
          \sum_C(a_C+m_C)
 < .13096 ,
\]
with arbitrary small subpower errors. The coefficient
is \(-.03495\). This argument uses no exceptional shape
event. It bounds the normalized collision integral by
\(O(R^{.13096})\) on each macro dyad, uniformly in the
fixed coloring. It is not a pointwise bound on \(M/Q_B\).

Finally, before averaging the coloring, apply the real
same-cell Cauchy inequality to the colored source. With
the actual \(Q_B\) gate its cell menu is
\(O(Q_B^2H^{-4(.21999)})\), so the required collision
exponent is \(4(.21999)-.7488=.13116\).
The diagonal and repeated-root contributions are
\(O(Y)\) and can be moved to the separate small-menu
term. Cauchy in the original normalized height measure
and then in palette expectation uses the pathwise
\(\int Q_B\,d\nu/X_B\le1\) and the absolute normalized
collision estimate above. The fixed margin gives a
power saving in the macro norm. Only now recover the
original uncolored \(Y\) by fair color averaging: each
original strict word survives with probability
\(2^{-\omega(\text{its root product})}\ge V^{-o(1)}\).
This pays the specified whole conditional dyad. It does
not force the \(Q_B\) gate, cover the general clock or
all multiplicity bands, nor prove S01.


### Any two actual cell axes: a whole-shore return with exemptions

Keep the original positive cross-coprime words, finite
height \(V^{a_0}\le H\le V\), frozen squarefree stock,
and \(X_B\) at \(\lambda=.748\). Keep the original macro
and pair-gcd cuts \(u=.999,\ \zeta=.00003\). The argument
below is uniform at each actual \(t=L^{-b}\),
\(0\le b\le1/8\). Put
\[
 s_b=2b/3,\qquad \alpha_b=1/3-s_b,\qquad
 A_b=s_b(2u-13\zeta).
\]
Partition actual \(Q_B(H)\) and actual ordinary axis
multiplicities into exponent bins of sufficiently small
fixed width. In a bin write \(H^e\) for the \(Q_B\) upper
endpoint, and \(u_1\le u_2\le u_3\) for the lower exponents
of the three axes \(h,k,S=2x+h+k\), in the corresponding
order. All conditions below are used with a fixed positive
margin absorbing the bin widths. The relative payment is
\[
                    e<2u_3+u_2+A_b .
\]
The two fixed cell axes are the axes at \(u_2,u_3\);
the returned book is at **the fixed axis at \(u_2\)**.
The unused axis at \(u_1\) is not a return menu. The
selected axis exponents are bounded away from zero, as
they are in the nonthin bins below.

**Original roles and true book projections.**
For a fixed cell keep the actual source parameter \(x\).
For cells \((h,k),(h,S),(k,S)\), its four physical
coordinates move with signs respectively
\[
       (+,+,+,+),\quad (+,+,-,-),\quad (+,-,+,-)
\]
when \(x\) increases. Write \(\Delta>0\) for the increase
between two different representatives. Physical
coincidences cost \(O(Y)\): in a fixed cell each
coordinate is affine in \(x\) with slope \(1\) or \(-1\),
so a coincidence with a given representative allows
only finitely many other starts.

Group the four positions into their two true books of
the selected fixed label \(j\). For \(h\) these pairs
are the two genuine \(h\)-books; for \(k\) they are the
two transverse books; for \(S\) they are
\((x,x+h+k)\), \((x+h,x+k)\). These are only choices of
encoding: the original strict cross-coprime gate is not
changed. If \(j\) is a fixed difference, in each group
its endpoints move in parallel, by \(+\Delta\) or
\(-\Delta\) as just specified. The two aligned
across-time books have difference \(\Delta\); the two
crossed across-time books have the same positive sum.
If \(j=S\), the two endpoints move in opposite
directions. A book \((u',v')\) becomes
\((u'+\Delta,v'-\Delta)\) with suitable original roles.
The aligned projection again gives two \(\Delta\)-books;
the crossed projection gives two books of common
difference \(|v'-u'-\Delta|\). The latter is nonzero
because all eight actual roots are distinct. Each
projected pair recovers the complete shore with constant
multiplicity (record the physical roles). A whole shore
determines the actual \(j,\Delta\) and orientations; one
book of the opposite shore at the actual fixed \(j\)
then determines its other time book by the displayed
movement. This recovers the original two words.

**Fair coloring with actual exemptions.**
For each word exempt precisely the primes occurring in
at least two of its four original roots. The total log
mass of its exemptions is at most \(6\zeta\log H\).
Require one common fair coloring of the frozen primes
to color the two selected book groups oppositely on
all nonexempt primes. The word survives with probability
at least \(V^{-o(1)}\); its exemptions are computed from
its true roots, not from the palette after erasure.
Any cross-color overlap between two surviving words
lies in their combined exemptions, of log mass at most
\(12\zeta\log H\).

In each shore \(C\), let \(a_C,m_C\) be the sums of logs
to base \(H\) of the two respective gcd marks in its
aligned and crossed projections. Return a whole shore
as the seed. Choose its stronger projection for the
marked menu in the preceding proof. In the other
shore \(C'\), return one actual initial book of label
\(j\). Its ordinary row upper bound persists under
the exact support-erasure comparison. The other book
has true fresh log mass at least
\(2u-13\zeta-a_{C'}-m_{C'}\) in units of \(\log H\):
its own book gcd costs at most \(\zeta\), the
cross-color overlap at most \(12\zeta\), and the
four remaining across-time gcds give the indicated
two sums. Nothing has to be restored in addition to
the complete seed and the actual returned book.

For the same finite normalized seed tail, now use
\(\sigma_b=\alpha_b+.001\), so the Euler log error is
\(O(L^{.9985})\) uniformly. True division is by a
divisor of the actual sum or actual nonzero difference,
according to the projection; weighted Cauchy precedes the
divisor menu as in the preceding proof. Thus the chosen
seed costs \(-(\lambda-\sigma_b)\max(a_C,m_C)/2\) in
the normalized height-dyad exponent, not pointwise.
With finite gcd bins choose the better shore. Averaging
the two bounds gives the absolute normalized collision
exponent at most
\[
 u_2-A_b+
    \left(\frac{s_b}{2}-\frac{\lambda-\sigma_b}{8}\right)
          \sum_C(a_C+m_C)
\]
up to the fixed bin errors and \(o(1)\).
The parenthesis is negative on the entire stated
\(b\)-range. One may use \(s_b-o(1)\) for the literal
fresh flag price; this does not affect a strict margin.
The cost occurs once after returning the seed and
opposite book; it is not an independent sampling of
the two colors or an additional seed erasure.

The cell menu is \(O(Q_B^2H^{-2(u_2+u_3)})\) on the
actual gate. For a sum axis the strict sum identity
above controls thick rows just as the difference
identity does; its diagonal adds no thick label menu.
Use true cell Cauchy on the colored source, then the
original normalized height and palette estimates, and
only then recover the uncolored source. The required
collision exponent is \(2(u_2+u_3)-e\), proving the
asserted condition.

**Combining the true low-axis first moment.**
With \(N=|A_B(H)|\le H^{n+o(1)}\), the first moment
on any actual returned or unused axis pays
\(u_1<e-2n\), since its thin contribution is
\(O(N^2H^{u_1+\text{bin width}})\) on an actual
\(Q_B\) bin with lower endpoint close to \(H^e\).
This applies also to sums. Thus an entire \(Q_B,N\)
bin is paid if \(e>3n-A_b/2\) with fixed margin:
otherwise the first moment or the two-axis condition
applies to each multiplicity bin individually.
For unconditional use of the stock upper bound,
\(n\) can be taken arbitrarily close to \(\alpha_b\).
Weighted Rankin gives the expected stock bound with
any fixed small slack; Markov at physical dyad endpoints
gives the simultaneous upper event. Its exception
is charged only in the original source integral.

The trivial bins \(e<\lambda\) already pay absolutely.
The whole-bin threshold \(3\alpha_b-A_b/2\) is near
the original annealed \(1-8b/3\) boundary; it does
not remove a new complete interval of high \(Q_B\).
The joint condition does give new conditional coverage.
For example at \(b=.0669,\ e=.8187\), one needs
\(2u_3+u_2>.729606594\ldots\); the exponents
\((.2416,.242,.24405)\) give \(.73010\), whereas the
thin-axis threshold \(.241233333\ldots\) does not apply.
This distinguishes the numerical conditions, not
existence or forced coverage of that box. In particular
three exponents near \(.2415\) there are not paid by
either test. Having a uniform clock range for these tests is not a
payment of the whole clock. The remaining high-\(Q_B\)
bins and S01 remain open.


### Absolute bounds on an actual high-\(Q_B\) bin, up to the ceiling

An unconditional pointwise expected upper can be used
on a true high-\(Q_B\) bin even when its exponent is
above \(\lambda\). Keep the original finite \(X_B\)
and \(d\nu(H)=H^{-\lambda}dH/H\). Suppose
\(Z_B(H)\ge0\) and, uniformly for
\(V^{a_0}\le H\le V\) at the time in use,
\[
             {\bf E}_t Z_B(H)\ll H^{e-\delta+o(1)} .
\]
In the source retain the **actual** lower gate
\(Q_B(H)\ge H^{e-\eta}\), with \(0\le\eta<\delta\)
and fixed slack. Write \(G_H\) for this event. Neither
this statement nor its proof substitutes an expected
energy for the true lower gate. A simultaneous upper
gate of an existing \(Q_B\) bin, or an additional
source mask, may remain in \(G_H\).

The strict ordinary \(Q_B\) is nondecreasing in the
real height in the very same frozen stock. On \(G_H\)
the original denominator therefore satisfies both
\[
 X_B\ge1,\qquad
 X_B\ge Q_B(H)\int_H^V u^{-\lambda}\frac{du}{u}
     =\frac{Q_B(H)H^{-\lambda}}{\lambda}
                          \big(1-(H/V)^\lambda\big).
\]
It follows by separate deterministic upper bounds on
the same integrand that
\[
 H^{-\lambda}{\bf E}_t\frac{{\bf1}_{G_H}Z_B(H)}{X_B}
 \ll H^{o(1)}
       \min\!\left(H^{e-\lambda-\delta},
          \frac{H^{-\delta+\eta}}{1-(H/V)^\lambda}\right).
\]
For \(H\le V/2\) integration costs
\(O((1+\log V)V^{-a_0(\delta-\eta)+o(1)})\).
For \(V/2<H<V\) set \(\ell=\log(V/H)\). The
denominator factor is comparable to \(\ell\), and
the two terms are bounded by constants times
\(V^{e-\lambda-\delta}\) and
\(V^{-\delta+\eta}/\ell\), up to the subpower
error. The integral of their minimum on
\(0<\ell<\log 2\) is
\(O((1+\log V)V^{-\delta+\eta+o(1)})\): split at
their crossing if it lies in the interval. This uses
the \(X_B\ge1\) bound arbitrarily close to the real
ceiling and never a positive interval above \(V\).
The single height \(H=V\) has zero height measure.
Thus the actual high-gate normalized contribution has
a fixed-power saving with no separate terminal cut.

For an application on the sample clock use the
[asymmetric score bound (26a)](polylog-friable-energy-strict-singleton-band-feedback.md#an-asymmetric-log-degree-profile-for-the-squarefree-strict-receiver).
Its positive Euler/Young calculation before subtracting
the score gives exponent at most \(.8219\), uniformly
for \(b\in[.0669,.0671]\). None of the local Euler
estimates depends on the chosen lower threshold for
the actual score. On the genuine \(e=.8187\) bin take
score at least \(.0034\log H\) in one of the four
original rotations. Its unconditional expected count
is \(O(H^{.8185+o(1)})\). The lower gate
\(Q_B(H)\ge H^{.8187-\eta}\), with \(\eta<.0002\),
therefore pays this source on the original normalized
bin. One can use any analogous strict margin between
the absolute score exponent and the actual lower
energy exponent. This is a smaller score gate on this
high-\(Q_B\) portion than the earlier heavy-book cuts;
it does not assume any switch of \(h,k\), or a smaller
expected \(Q_B\). It supplies no upper for the
near-zero-score balanced remainder and does not prove S01.

### High-\(Q_B\) same-cell collisions with shared true support

Keep the squarefree clock and original finite \(X_B\), the sample
time band \(b\in[.0669,.0671]\), and the same macro-height range.
Use the actual \((k,S)\) cell, \(S=2x+h+k\), with actual ordinary
multiplicities at least \(H^{.2415}\) on both axes and the true
upper gate \(Q_B(H)\le H^{.8187}\). The four original roots are
at least \(H^{u_0}\), \(u_0=.999\), and their six pair gcds are
at most \(H^\zeta\), \(\zeta=.00003\), in each representative.
As in the whole-shore comparison, use the same one fair prime
coloring on both representatives. Here the two \(k\)-books are
exactly the two sides of the original cross-coprime condition,
so no exemptions are needed. For two representatives of the
same cell let \(\Gamma\) be the sum, in units of \(\log H\),
of the eight across-time pair gcd logs taken within the two
respective shores. The collision term with \(\Gamma\ge .028\)
can be discarded with fixed-power savings in the original
relative comparison.

To see this, consider a common prime in the two true words.
It is in one and the same shore, and has multiplicities
\(a,b\in\{1,2\}\) in the two books on that shore. Its contribution
to the eight gcd logs is \(ab\log p\), versus \(\log p\) in the
intersection of the two root supports. Since
\(ab-1\le\frac32[(a-1)+(b-1)]\), the excess is charged to the
four original within-shore pair gcds, at most \(6\zeta\log H\).
Each leaf word also has true union log mass at least
\((4u_0-2\zeta)\log H\): its shores are cross-coprime.

Now apply the deterministic-old-support moment of §19 directly
to the four original moving roots. Fix the complete first word
and allow its actual prime support \(P\) deterministically only
for the upper count; the comparison does not change \(X_B\). The other representative moves by \(+\Delta\)
in the lower \(k\)-book and by \(-\Delta\) in the upper one.
In each fixed-order moment step take the four exact gcds of
the current leaf with the support of \(P\) and the preceding
leaf roots, and let their lcm have log \(d\log H\).
For the original overlap gate, \(d\ge .028-6\zeta\).
The divisor tuples are a subpower menu at fixed order and
give one actual residue class of \(\Delta\) modulo that lcm
(the slopes are \(\pm1\)). A single physical root gives
the full frozen smooth progression cap
\(H^{(1-d)_+/3+o(1)}\), also in a nonunit class. The one
literal fresh-support probability gives exponent at most
\(-s_b(4u_0-2\zeta-d)_+\). Their sum decreases on
\([.028-6\zeta,1]\) and is nonpositive for \(d\ge1\).
At \(s_b=.0446\) its maximum is
\[
  \frac{1-(.028-6\zeta)}3
    -.0446\bigl(4u_0-2\zeta-(.028-6\zeta)\bigr)
  =.147081848<.1473.
\]
This is the §19 sequential literal union estimate, not an
independent factor for each root or word. A fixed sufficiently
large moment gives a simultaneous upper for all first words
and macro height dyads. There is no need to union over
colorings: the deterministic leaf test only requires that
there be no cross-shore shared prime between the two words.
The actual same-color source satisfies this test. Height
rounding and subpower terms fit inside the strict margin.

Summing over the actual first words gives a bound
\(O(Q_B H^{.147081848+\varepsilon})\) for this part of the
collision count on the good palette event. The original
true cell menu is \(O(Q_B^2 H^{-4(.2415)})\), so its
collision target exponent is \(4(.2415)-.8187=.1473\).
Use Cauchy in the actual colored cells, then the original
\(\int Q_B\,d\nu/X_B\le1\) and color averaging as above.
Any exceptional palette is charged only to the original
positive \(Y/X_B\). In particular this pays a term of the
collision comparison, not a claim that all contributing
words have a large-overlap collision.

The new use is on this high-\(Q_B\) cell bin. At the same
sample parameters the previous marked whole-shore estimate
pays this high-overlap term starting above
\(\Gamma=.14597\ldots\); the earlier low-translation
local-star application used a different shape and the old
near-critical \(Q_B\) gate. The present estimate uses neither
a translation-multiplicity bound nor a short-quotient window.
The actual low-overlap high-\(Q_B\) remainder and S01 remain
open.

#### Three collision-created return differences

In the same high-\(Q_B\) \((k,S)\) comparison, with the same
source cuts and exact two-shore coloring, the collision term
also pays whenever **any one** of the three genuine difference
rows
\[
             j\in\{\Delta,\ k+\Delta,\ |k-\Delta|\}
\]
has actual ordinary multiplicity \(r_A(j)\le H^{.2363}\).
This uses the whole-shore return above, but the returned
difference need not be a source cell axis.

Indeed, a whole shore of two different representatives fixes
\(k,\Delta\), and the signed motion of the other shore is then
known. Its four slots relative to its first start are
\(0,k,\epsilon\Delta,k+\epsilon\Delta\) with the actual sign
\(\epsilon\). Each of the displayed \(j\)'s is the positive
difference of a pair with one root at each time. The aligned
choice gives \(\Delta\); the two crossed choices give
\(k+\Delta\) and \(|k-\Delta|\), in the order appropriate to
the sign. The excluded numerical coincidences include
\(k=\Delta\). Return one actual book of the chosen difference
in the other shore. A bounded spatial/time role choice records
which root occupies a specified slot; it recovers that shore's
start and hence all four roots. Thus \(j\) is a known real
return address in either orientation, not a menu of unknown
difference labels added after thinning. Its ordinary upper
row bound survives in the smaller palette.

Let \(a_C,m_C\) be the aligned and crossed sums of actual
across-time gcd logs on shore \(C\), as above. The hidden
pair has one root at each time. Its union outside the returned
book loses at most two same-time gcd logs and the four
across-time logs on that shore. The opposite-color seed is
disjoint from it. Its fresh log mass is therefore at least
\((2u_0-2\zeta-a_{C'}-m_{C'})\log H\).
Use one actual support erasure, returning the whole seed and
the other shore's actual \(j\)-book. The unchanged marked seed
estimate costs \(-(\lambda-\sigma_b)\max(a_C,m_C)/2\) in the
normalized dyad exponent. The favorable mark is a property
of the returned seed, not another restoration of hidden
support. Averaging the bounds from the two actual seed choices
gives, in the original \(Q_B/X_B\) comparison, the exponent
\[
 .2363-s_b(2u_0-2\zeta) +
 \left(\frac{s_b}{2}-\frac{\lambda-\sigma_b}{8}\right)
            \sum_C(a_C+m_C).
\]
The mark coefficient is negative. At the worst sample time the
constant term is \(.147191876<.1473\), allowing the fixed fine
mark bins and subpower errors. The original cell Cauchy
inequality, finite \(d\nu/X_B\) comparison, and fair color
average are unchanged.

In particular the two diagonal-row cuts are different from
the earlier return of the original \(k\)-book or a cut on the
ordinary translation alone. Together with the preceding
overlap payment, the remaining collision term in this layer
can be restricted to \(\Gamma<.028\) with all three displayed
rows exceeding \(H^{.2363}\). No such thickness or thinness is
assumed on the whole original source, and the remaining term
and S01 are not proved.

#### A concentrated across-time gcd at the same high gate

Keep this same high-\(Q_B\) \((k,S)\) comparison: the same
time band, original orientation and fair coloring, \(r_A(k),r_+(S)
\ge H^{.2415}\), \(Q_B(H)\le H^{.8187}\), \(u_0=.999\),
and \(\zeta=.00003\). Work with the different representatives
whose eight roots are distinct. For a chosen full shore \(C\),
let \(g_C\) be the **largest individual** across-time pair
gcd in that shore, and let \(\Gamma_{C'}\) be the sum of the
four across-time gcd logs, in units of \(\log H\), on the
opposite shore. Return a complete book there of one of the
actual labels
\[
 j\in\{k,\Delta,k+\Delta,|k-\Delta|\},\qquad
 \kappa_j=\begin{cases}1&\text{for the original \(k\)-book return},\\
                         2&\text{for a cross-time return}.
          \end{cases}
\]
Write \(r_A(j)\) for its ordinary row size in the **source**.
A collision part satisfying, for some fixed \(\rho<.1473\),
\[
 r_A(j)\,H^{-s_b(2u_0-\kappa_j\zeta-\Gamma_{C'})}
                      \le H^\rho g_C^{s_*},
 \qquad s_b=2b/3,\quad s_*=\lambda/2-1/6+2b/3 ,
 \tag{41}
\]
has a fixed-power saving in the original comparison. The
choice of shore, return role and marked gcd is a finite union.

The whole returned shore is an ordinary strict \(\Delta\)-word:
the two aligned books are distinct, and their physical roles
recover \(k,\Delta\) and the signed motion of the other shore.
It need not be cross-coprime in this seed encoding. The marked
pair can be aligned or crossed, since (Z*) covers all six
physical pairs of this actual seed. For the chosen \(j\),
returning a genuine opposite book then determines both
representatives, up to a constant role choice. The two hidden
roots share no primes with the opposite-colored seed. For a
\(k\)-book return the same-time loss is just the gcd within the
hidden book, at most \(\zeta\log H\). For a cross-time return
there can instead be two hidden-to-visible same-time pair
gcds; charge both, at \(2\zeta\log H\). The other overlaps
are bounded by \(\Gamma_{C'}\log H\), using the actual four
across-time pairs. Thus the fresh log mass is at least the
quantity in the parentheses of (41), times \(\log H\).

For each fixed integer seed and visible book use the one
literal support comparison of §19, returning their union
of supports \(W\) instead of the full support \(P\). Its price
\(t^{|P|-|W|}\) is at most \(H^{-s_b(2u_0-\kappa_j\zeta-\Gamma_{C'})
+o(1)}\). Fixing \(B\setminus P\), the compared palette contains
the visible book and is contained in the source palette
with all of \(P\) present. Its true row size \(\widetilde r(j)\)
is therefore positive and no larger than the source
\(r_A(j)\). The source condition (41) bounds the erasure
price by \(H^{\rho+o(1)}g_C^{s_*}/\widetilde r(j)\) in that
comparison. The height is unchanged and the reciprocal
\(1/X_B\) has the same monotone direction as in §19.
At fixed seed and return role the number of possible
returned books is \(O(\widetilde r(j))\), so this division
pays exactly that menu in the same compared palette. There
is no new probability for the marked pair: both roots of
that pair are already in the returned seed.

On each actual height dyad \([R,2R)\), (Z*) now bounds the
expected normalized integral of this part of the collision
count by \(R^{\rho+o(1)}\). This is not a pointwise bound on
the collision count divided by \(Q_B\). Apply the original
colored cell Cauchy comparison with the true \(Q_B\) gate
and \(\int Q_B\,d\nu/X_B\le1\); the required exponent is
\(4(.2415)-.8187=.1473\). Only after that step average the
same fair coloring of the source. No lower witness gate
is transferred to a smaller palette.

For example, return the original \(k\)-book, take
\(g_C\ge H^{.021},\ \Gamma_{C'}\le .002,\ r_A(k)\le H^{.24152}\).
The upper exponent at the worst sample time is
\[
 .24152-.0446(2(.999)-.00003-.002)
       -(.748/2-1/6+.0446)(.021)
       =.147209138<.1473 .
\]
For a cross-time return with the same upper menu the extra
\(\zeta\) changes this to \(.147210476\), still strict.
The old marked-seed rate was at most \(.230\) times the
greater of the two paired log marks on a shore, rather
than the full \(s_*=.2519333\ldots\) on this individual
large mark. To compare within the old low-overlap region,
one may take the narrower budget \(\Gamma_C\le .0214\),
\(\Gamma_{C'}\le .0002\), and \(b\in[.0669,.06694]\).
Even granting the old rate on the entire \(.0216\) mark
sum, with no hidden overlap debit and a \(.2415\) return
exponent, its bound is at least \(.14736792>.1473\).
The total overlap is below the old \(.028\) test. The
numerical comparison allows all the old return rows
and all the original axes to have exponents near \(.2415\),
so neither the earlier thin-return test nor the general
balanced two-axis budget pays it. A bare application of
(Z*) to a source representative does not see the new mark:
it is across the two times, not a within-word gcd.
This is a strict enlargement of the conditional collision
payment, not an existence assertion for the sample budget,
not a payment of the general low-overlap three-thick
remainder, and not a proof of S01.

#### Two aligned marks and a return to the uncolored source

In the same high-\(Q_B\) \((k,S)\) comparison, retain the original
macro-root and within-time pair-gcd gates \(u_0=.999,\ \zeta=.00003\).
For the returned whole shore \(C\) of two different representatives,
let \(g_1,g_2\) be the two true *aligned* across-time gcds. Its aligned
books are at the actual nonzero \(\Delta\); use their ordinary
\(G_\triangle\), not an inferred cross-coprime gate on that seed.
In fact \((g_1,g_2)\) divides the within-time book gcd on \(C\).
If \(a_C=\log_H(g_1g_2)\), then \(G_\triangle\ge H^{a_C-2\zeta}\).

The original (41) argument works with \(G_\triangle^{s_*}\) in place
of \(g_C^{s_*}\) for this aligned seed. The entire seed is returned,
so both marks are already present. Returning one true opposite
\(k\)-book fixes the original two representatives with constant role
multiplicity. Its two hidden roots still lose at most
\(\zeta+\Gamma_{C'}\) from their log support in the exact coloring.
For the true full support \(P\) and returned support \(W\), compare
the source palette containing \(P\) with the smaller palette
containing \(W\) in the very same flag coupling as (41).
Its positive \(\widetilde r(k)\) is at most \(r_A(k)\).
If
\[
 r_A(k)H^{-s_b(2u_0-\zeta-\Gamma_{C'})}
              \le H^\rho G_\triangle^{s_*},
\]
then the erasure price \(t^{|P|-|W|}\) divided by the source \(X_B\)
is at most \(H^{\rho+o(1)}G_\triangle^{s_*}/(\widetilde r(k)
X_{\widetilde B})\) on the source. Sum the actual returned
\(k\)-books in this comparison stock against their own positive
\(\widetilde r(k)\). Neither a lower row gate nor a lower \(Q_B\)
gate is moved to the smaller stock. Thus (Z2) bounds the fixed-color
positive collision integral in the original \(d\nu/X_B\).

For a strict numerical range use \(b\in[.0669,.06694]\).
Take each aligned log on \(C\) in \([.0106,.01065]\), its two
crossed log marks of total at most \(.00006\), and
\(\Gamma_{C'}\le .0001\). Use the actual original \(k\)-book
return and \(H^{.2415}\le r_A(k)\le H^{.24152}\).
Then \(a_C-2\zeta\ge .02114\), and the worst return exponent is
\[
 .24152-.0446(1.998-.00003-.0001)
          -(.748/2-1/6+.0446)(.02114)
       =.147089127333\ldots .                                \tag{42}
\]
The upper margin is uniform across the time band. For comparison,
even granting the old paired-mark rate \(.230\) on the *entire*
\(\Gamma\le .02146\), with no hidden overlap debit, its budget at
the most favorable clock and allowed return is
\[
 .2415-(2\cdot .06694/3)(1.998)-.230(.02146)
                    =.14740012>.1473 .
\]
The largest individual mark on either shore also does not pay
(41) here. This range lies below the old \(.028\) overlap gate
and does not require a thin return axis. These are comparisons
to the indicated receivers at the same budget, not exclusions
of all other conditions on a given pair.

There is an explicit conditional source return. Let \(Y(B,H)\)
be a subfamily of the original uncolored words, selected before
the fair coloring, on the same true \(r(k),r_+(S)\ge H^{.2415}\),
\(Q_B(H)\le H^{.8187}\) gate. In its genuine cells write
\(D(Y)=\sum_{\rm cells}n_c(n_c-1)\) for the ordered, non-diagonal
pair count. Require that at least \(H^{-.0001}D(Y)\) of these
pairs meet the above marked range, have eight distinct actual
roots, and admit a common shore coloring: the union support on
one physical shore of the two words is disjoint from the union
support on the other. All original roles and signs persist.
This condition is on the aggregate actual count; it need not
hold separately in each cell.

Each qualifying pair survives the *same* fair prime coloring
with probability at least \(V^{-o(1)}\), for fixed actual \(B,H\).
If \(L_\chi\) is the fixed-color selected collision count, positivity
gives \(H^{-.0001}V^{-o(1)}D(Y)\le {\bf E}_\chi L_\chi\).
The fixed-color return upper can cover all qualifying pairs, so
neither the selection of \(Y\) nor the density need persist under
erasure or after coloring. Average this linear collision count
in the original \(d\nu/X_B\) before doing the uncolored cell
Cauchy estimate. Equation (42) gives a normalized dyad exponent
\(.147089127333\ldots+.0001=.147189127333\ldots\) for \(D(Y)\).
Indeed the actual cell menu is \(O(Q_B^2H^{-.966})\), and
\(Y^2\ll Q_B^2H^{-.966}(D(Y)+Y)\). The diagonal costs
\(O(Q_BH^{-.1473})\) after solving this inequality at the actual
upper gate. Cauchy in height and palette against the pathwise
\(\int Q_B\,d\nu/X_B\le1\) gives a relative power with per-height
margin \((.1473-.147189127333\ldots)/2=.000055436333\ldots\)
before fixed slack. If a simultaneous good-palette event is used
for any of the preceding source cuts, its exception is charged
only to the original \(Y/X_B\); (Z2) and this return do not divide
by a comparison energy.

This is a payment of the specified density-conditioned original
subfamily, not a lower bound for that density. Neither its
asymptotic nonemptiness, payment of the general high-\(Q_B\) thick
rows, nor S01 is proved.

### Short residue progressions at the upper end of the sample clock

There is a fixed-power stock improvement in a short **residue**
progression, not merely a short physical interval. Keep the actual
squarefree palette \(B\) at time \(t=L^{-b}\), the frozen threshold
\(y\ll L^{3/2}\), \(V^{a_0}\le H\le V\), and
\(\alpha_b=1/3-2b/3\). For prime \(p\asymp H^{1/16}\), let \(I\)
be an arithmetic progression in \(\mathbb F_p\) of nonzero step
and length at most \(p^{.30}\). For a fixed \(\eta>0\) the count
\(N_I\) of actual roots in \([H^{.999},H]\) with residue in \(I\)
satisfies
\[
                       N_I\ll H^{\alpha_b-\eta}.
\]
This is a pointwise good-palette statement, simultaneous in the
indicated \(H,p,I\) at each actual \(b\in[.0669,.0671]\).
Its exceptional palette probability can be made a fixed negative
power of \(V\). The value of \(\eta\) below is not numerical.

**Complete factors and actual residue weights.**
Take seven successive actual prime prefixes in
\([H^{1/8},yH^{1/8}]\) from each macro root and keep its last
cofactor. There are enough factors to make all seven choices:
even seven such upper bounds have product below \(H^{.999}\)
for large \(H\). The last cofactor is at most \(H^{1/8}\).
All eight complete factors are present in the same actual \(B\)
and are at most \(Z=yH^{1/8}\). The true root is their product.
Counting all ordered tuples from the complete stock up to \(Z\)
is a positive overcover for a residue-membership count; it is
not a replacement of an exponential sum of the original roots
by one of independent factors. In particular \(p>y\), so each
factor is a unit modulo \(p\).

Write \(f(a)\) for the number of actual roots up to \(Z\) in
residue \(a\bmod p\). The one-slot fresh-support moment as in
§19–20 gives the true arithmetic progression bound
\(H^{o(1)}(1+J)^{\alpha_b}\) in a window of \(J\) indices, with
arbitrarily small fixed power slack on a uniform good event.
For the present progressions this follows by taking, at each
fixed moment step, the exact gcd with the product of the earlier
roots. It is prime to \(p\), and fixes one index class. A
physical height dyad \(U\) restricts the index interval to
\(O(1+\min(J,U))\) indices. The full frozen smooth progression
cap and the fresh flag factor, with actual modulus \(D\), are
respectively bounded by
\(H^{o(1)}(1+\min(J,U)/D)^{1/3}\) and
\(H^{o(1)}\min(1,(D/U)^{2b/3})\).
A fixed large moment handles the polynomial menu of progressions,
upper height dyads and residue classes; \(a=0\bmod p\) is empty.
The identical argument of step one also bounds the full stock.
In particular, on this event, for any fixed small
\(\varepsilon>0\) and sufficiently large \(H\),
\[
            \sum_a f(a)\le H^{\alpha_b/8+\varepsilon},\qquad
              \max_a f(a)\le H^{\alpha_b/16+\varepsilon}.
\]
Here the actual index length in one class is at most
\(1+Z/p=H^{1/16+o(1)}\), with the same frozen \(y\) and time.
Normalize both inequalities by \(U_*=H^{\alpha_b/8+\varepsilon}\).
The resulting \(\mu=f/U_*\) has total mass at most one and
point mass at most \(p^{-.27}\).

**Multiplicative product followed by a positive interval test.**
Use [Bourgain's prime-field multilinear estimate, Theorem A](https://www.math.ias.edu/files/avi/Bourgain_expon2.pdf#page=1).
Eight sets of cardinality at least \(p^{.25}\) obey its fixed
entropy conditions (one can use \(\delta=.1\) there), so the
normalized nonzero additive coefficient of their product has
a fixed power saving. Multiplying the first set by the nonzero
frequency makes the constant uniform in that frequency.
For the actual weights use
\(\mu(a)=\int_0^{p^{-.27}}{\bf1}_{\mu(a)>s}\,ds\) in each
variable. The contribution with at least one level set of
size below \(p^{.25}\) is bounded by \(8p^{-.02}\), since
its integrated mass is at most \(p^{.25-.27}\).
On the other levels use the set estimate and integrate the
eight masses, each at most one. This bounds all nonzero
coefficients of the product of the actual subprobability
weights by \(O(p^{-\eta_1})\) for a fixed \(\eta_1>0\).

The normalized Fourier coefficients of \({\bf1}_I\) have
\(\ell^1\)-norm \(O(\log p)\), by the usual geometric series
for an interval and a permutation of frequencies for its
unit step. Its principal coefficient is at most \(p^{-.70}\).
Fourier expansion and the positive complete-factor overcover
give \(N_I\ll U_*^8 p^{-\eta_2}\) for some fixed \(\eta_2>0\).
Choose the earlier \(\varepsilon\) sufficiently small after
this exponent is fixed, and use \(p\asymp H^{1/16}\); this
proves the claimed stock estimate. It uses a genuine product
constraint modulo the prime. Merely summing the one-class
progression cap on \(|I|=p^{.30}\) would give exponent
\(\alpha_b+(.30-\alpha_b)/16+o(1)\), not a saving over the
full stock at this clock time.

**Use on a real high-\(Q_B\) source.**
At \(b=.0671\), \(\alpha_b=.2886\). Restrict to a fixed
nonzero time band ending at this point so narrow that
\(2(\alpha_b-.2886)\le\eta/4\). In the real \(e=.8187\)
high-\(Q_B\) bin, use \(Q_B(H)\ge H^{.8187-\eta/8}\) and
the upper dyad \(r_A(k)\le H^{.2415+\eta/10}\).
For a specified common address \((p,I)\) count only words
with at least one actual endpoint in that residue progression.
There are \(O(N_I N)\) possible actual \(k\)-books containing
that endpoint, where \(N=|A_B(H)|\). For each book multiply
by the actual ordinary \(r_A(k)\) for the other complete
\(k\)-book, an upper count preserving the original orientation.
On the same good event \(N\le H^{\alpha_b+\eta/10}\).
The resulting exponent is at most \(.8187-.55\eta\), so the
true lower \(Q_B\) gate gives \(Y_I/Q_B\ll H^{-\eta/3}\).
Integrate using the original pathwise
\(\int Q_B\,d\nu/X_B\le1\). Any good-event failure is
charged only to the original positive source.

The residue address is common to the source being counted
at the height in question; a union has to pay its menu cost.
The uniform stock estimate does not permit a separate free
choice for each word. This lemma does not force such residue
concentration in the long thick layer, does not claim a gain
of the required size at \(b=.0669\), and does not prove S01.

### Return the varying third axis from a complete actual shore

Keep the original finite normalization, the squarefree and
macro/gcd cuts of the two-axis whole-shore return, and
\(t=L^{-b}\), \(0\le b\le1/8\). In an actual bin let
\(u_1\le u_2\le u_3\) be lower multiplicity exponents of the
three ordinary axes, with sufficiently fine fixed dyad width.
Let \(Q_B(H)\le H^e\); as before all strict inequalities below
use fixed slack. Put \(s_b=2b/3\) and
\(A_b=s_b(2u_0-13\zeta)\). A relative payment in this bin is
\[
                      e<2u_2+2u_3-u_1+A_b ,
\]
with the harmless diagonal requirement \(e<2(u_2+u_3)\).
For \(e\ge\lambda\) in the nonthin bins of the preceding
first-moment test this requirement is automatic: the ambient
stock upper uses \(\alpha_b=1/3-s_b\), so \(u_1\) is at least
\(e-2\alpha_b\) up to small bin errors, which exceeds \(A_b\).
This changes which books make up a shore. It does not simply
return an unknown label using the earlier fixed-axis encoding.

**Three actual coordinate checks.** Fix in the cell the two
true labels at \(u_2,u_3\), and group each word into its two
books of the *remaining* axis. Use the physical roles
\((x,x+h,x+k,x+h+k)\) and let the next representative have
first root \(x+\Delta\), \(\Delta>0\).
* For fixed \((h,S)\), the physical roots are
  \((x,x+h,S-h-x,S-x)\).
  The two varying \(k\)-books are the first and third roles,
  and the second and fourth roles. Each moves by
  \((+\Delta,-\Delta)\); its true label changes from
  \(k_1\) to \(k_1-2\Delta\).
* For fixed \((k,S)\), the roots are
  \((x,S-k-x,x+k,S-x)\).
  The two varying \(h\)-books are the first and second roles,
  and the third and fourth roles. They move by
  \((+\Delta,-\Delta)\) and their true labels change from
  \(h_1\) to \(h_1-2\Delta\).
* For fixed \((h,k)\), group into the sum-books of the first
  and fourth roles, and the second and third roles. Both
  translate by \((+\Delta,+\Delta)\); the sum changes from
  \(S_1\) to \(S_1+2\Delta\).

In each case the complete role-labelled shore alone gives
\(\Delta\) and the two genuine third-axis labels at their
respective times. Returning one actual first-time book of
that label in the other shore, with bounded physical role
choices, thus determines the second book there. This recovers
both original words, not words with transposed coprimality.
No further split by the actual third-axis value is made.
Its ordinary upper multiplicity bound at the recovered label
is \(H^{u_1+\text{bin width}}\) and survives palette shrinking;
no lower gate at that label is needed in the comparison.

The two aligned seed pairs have true difference \(\Delta\).
In the opposite-motion case the crossed pairs
\((a,b-\Delta)\) and \((a+\Delta,b)\) have the same absolute
difference, nonzero when the eight roots are distinct. In
the parallel-motion case the crossed pairs have the same
positive sum. Numerical coincidences and the diagonal have
\(O(Y)\) cost as above, since all four physical roles at a
fixed cell have slope \(+1\) or \(-1\) in \(x\).

**Unchanged erasure and normalized count.** Color the two
third-axis book groups oppositely in one common fair
coloring, exempting only the actual shared primes of each
original word as before. This is a filter on the original
coprime source, not a new coprimality gate. There is at most
\(12\zeta\log H\) log support across the two colors of the
pair, charged to the combined exemptions. With the complete
seed and one actual opposite book returned, the other
hidden book has fresh log mass at least
\((2u_0-13\zeta-a_{C'}-m_{C'})\log H\), with the same
aligned and crossed across-time gcd sums. Use one exact
erasure. The two true seed projections have the existing
marked finite \(Q_B/X_B\) budgets. Choosing the better side
and bounding by the average of the two costs gives the
same negative coefficient on the sum of the marks as above;
the constant exponent is now \(u_1-A_b\).
This is an absolute normalized collision bound on each real
height dyad, not a pointwise divisor estimate for \(Q_B\).

The cell menu is still \(O(Q_B^2 H^{-2(u_2+u_3)})\).
Apply real same-cell Cauchy to the colored source and use
\(Q_B\le H^e\) and the original
\(\int Q_B\,d\nu/X_B\le1\). The normalized collision
target is \(2u_2+2u_3-e\), proving the asserted condition.
The separate \(O(Y)\) term is paid under the stated diagonal
requirement. Only after this comparison recover the original
\(Y\) by fair color averaging, at subpower cost. Both the
literal erased support and the finite \(X_B\) are the same
as in the preceding return.

For a strict new numerical range take \(b=.092\), \(e=.7512\),
and \((u_1,u_2,u_3)=(.2074,.2090,.2092)\).
Here \(A_b=.12252008\), so the new threshold is \(.75152008\);
the former fixed-axis threshold is \(.74992008\), and the
thin-axis cutoff \(e-2\alpha_b=.2072\) is below \(u_1\).
The inequalities have uniform slack on a sufficiently small
fixed time interval about \(.092\) (for example
\([.09195,.09205]\) with sufficiently fine bins and actual
lower \(Q_B\) near \(H^e\) for the thin-axis comparison).
This is anisotropic noncontainment of the numerical conditions,
not an asymptotic existence or coverage assertion. It does
not pay the balanced high-\(Q_B\) term, the whole time interval
of the original clock, or S01.

### A deterministic two-root saving inside the actual four-slot shape moment

Keep the same finite clock and macro heights as in §20.
For \(r\ge2\) fixed, take distinct physical forms
\(n_i=\epsilon_i x+c_i\), \(\epsilon_i=\pm1\), and count their
actual squarefree \(B(t)\)-smooth starts through height \(H\).
Identical forms are merged as before. In addition to the
existing window bound, there is the following improvement
at **full height**. For \(c_r(b)=1/3-rs_b>0\),
there is a fixed \(\varepsilon_*>0\) such that for every
fixed \(\xi>0\) the count is
\[
                \ll H^{(1-3\varepsilon_*)c_r(b)+\xi}
\]
on a good palette event. The event is simultaneous for the
same polynomial menus of forms and macro heights at each
actual clock time, with probability of failure
\(\exp(-\Omega_{a_0,\xi}(\log V))\). The constants can be
taken uniformly on a fixed clock band with \(c_r(b)>0\).
This is not an assertion of the same saving over an arbitrary
short physical window.

Use the [true shorter-root affine pair bound](polylog-friable-energy-smooth-gap-pairs.md#fixed-affine-readings-with-a-genuinely-shorter-root)
in the §20 fixed moment. Keep its deterministic exceptional
support \(P_0\), the previous actual roots \(P\), and the
exact same divisor tuple \(D_i=\gcd(n_i,P_0P)\), with
\(D=\operatorname{lcm}_i D_i\). Split by the slot attaining
the smallest actual root and its real dyad \([U,2U)\).
Fix a lower height exponent \(0<\varkappa<1\) first. For
\(U\ge H^\varkappa\), that slot and any second distinct
slot satisfy a fixed equation of the form \(n_i\pm n_j=d\)
with \(d\ne0\). For equal slopes this follows from the
distinct offsets; for opposite slopes a zero sum cannot
have two positive roots. Both coefficients have modulus
one and all actual lengths and offsets are polynomial.
The shorter bound applies at its physical upper height
\(2U\), not the index or residue-class length. Its constants
are uniform because \(H\ge V^{a_0}\), \(U\ge H^\varkappa\),
and the cutoff remains the original \(y\ll(\log V)^{3/2}\).

On the same genuine divisor fiber we can therefore upper
bound the number of starts by
\[
 H^{o(1)}\min\{U^{1/3-\varepsilon_*},(1+U/D)^{1/3}\}.
\]
The first term ignores the congruence; the second uses it
and includes the nonunit reduction of §20. The literal new
prime-support probability, conditional only on the fixed
moment history, is bounded by
\(H^{o(1)}\min(1,(D/U)^{rs_b})\), exactly once. When
\(D\le U\), the two powers cross at \(D=U^{3\varepsilon_*}\).
On the smaller-\(D\) side the combined power is increasing
in \(D\); on the larger-\(D\) side it is decreasing because
\(c_r(b)>0\). The maximum is
\(U^{(1-3\varepsilon_*)c_r(b)}\). When \(D\ge U\) the
progression cap gives a bounded count up to subpower factors.
For \(U<H^\varkappa\) use the old
\(U^{c_r(b)}H^{o(1)}\) estimate and decrease
\(\varepsilon_*\), if necessary, so that
\(\varkappa<1-3\varepsilon_*\). The exact history menu is
subpower at fixed order as in §20. Iteration and Markov give
the simultaneous good event, with the fixed order chosen
after the slack. The shorter-root exponent is only known to
be positive here; no numerical value is used.

**A near-balanced two-axis bin.** Use the same source,
actual axis bins, \(Q_B(H)\le H^e\), and original \(X_B\)
as in the varying-axis return. Fix the actual axes with
lower exponents \(u_2,u_3\). Each fixed cell has the four
physical forms with slopes displayed there, now counted
without an erasure. The ordinary true cell menu remains
\(O(Q_B^2H^{-2(u_2+u_3)})\); the four roots in each
original strict word are distinct. Multiplying by the new
four-form cap gives a fixed-power relative payment when
\[
              e<2(u_2+u_3)-(1-3\varepsilon_*)c_4(b).
\]
Keep the original strict orientation and use
\(\int Q_B\,d\nu/X_B\le1\) on good palettes; on exceptional
palettes charge only the original positive source integral.
There are no auxiliary colors or returns in this estimate.

For numerical noncontainment at \(b=.092\), put
\(c_4=.088\), \(A_b=.12252008\),
\(e_*=3c_4+4A_b=.75408032\) and \(u_*=.21052008\).
The old direct shape and the varying-axis return conditions
both meet equality at \((e_*,u_*,u_*,u_*)\). Choose all
three \(u_i=u_*-\rho\) with
\(0<\rho\le\min\{\varepsilon_*c_4/4,.00005\}\).
The new margin is \(3\varepsilon_*c_4-4\rho>0\), whereas
the old shape and return tests fail strictly. The ambient
thin threshold \(e_*-2\alpha_b=.21008032\) remains below
these exponents. Fine bins and a sufficiently small fixed
time interval preserve the strict comparisons. This compares
conditions, not the existence or mass of such actual bins.
It does not cover the deeper balanced \(e=.7512\) example,
nor the whole clock or S01.

### Nine common neighbors on an earlier logarithmic clock band

There is a relative full-dyad payment at a smaller clock
exponent \(b\) (a later physical time \(t=L^{-b}\)) than in
§§5 and 7. Keep the actual squarefree \(B(t)\), frozen \(y\),
macro heights and the original \(X_B\). Retain the actual
\(h>0,k>0\) graph, with the original cross-coprime condition
as a source mask. Write \(H^u,H^v\) for the genuine ordinary
\(h,k\) multiplicity dyads and keep the actual bound
\(Q=Q_B(H)\le H^e\).

For an integer \(m\ge3\) fixed independently of \(V\), put
\[
 c_{m+2}(b)=\big(1/3-2b(m+2)/3\big)_+.
\]
Run the literal-support shape moment of §20 at the actual
time in use, with \(m+2\) slots, and fixed power slack \(\xi\).
Its proof applies uniformly on compact \(b\)-bands here:
the full frozen progression bound is unchanged and the
literal fresh log-support price is \(2b/3+o(1)\).
On its good event a fixed placement shape through height
\(H\) has at most \(O(H^{c_{m+2}(b)+\xi})\) starts. No
event common to different clock times is required.

For one ordered pair of true left books at common \(h\),
write their starts as \(x,x+d\), \(d\ne0\), and let \(M\)
be their number of genuine common right neighbors.
Choose \(m\) ordered distinct neighbors, with starts
\(x+k_i\). Both \(k_i\) and \(k_i-d\) belong to the actual
positive transverse menu \(D\). The offsets
\[
                         0,\ d,\ k_1,\ldots,k_m
\]
are distinct: the neighbors are distinct and no neighbor
equals either left start because both physical transverse
gaps are positive. Each of the two halves is a placement
of this shape, with starts \(x\) and \(x+h\) respectively.
Both counts use the same actual palette; the product
of their pointwise caps is an upper bound and does not
assume independence. The ordered starts uniquely recover
the actual \(h\), and the offsets then recover the entire
record. Inter-half numerical coincidences do not affect
distinctness within either shape. Thus this comparison
requires neither a short-root or pair-gcd cut nor a
separate \(Z(H)\) term.

Write \(m_D(d)=|D\cap(D+d)|\). The total falling-factorial
moment \(W_m=\sum (M)_m\) is at most
\[
 O_m\!\left(H^{2(c_{m+2}+\xi)}
                     \sum_{d\ne0}m_D(d)^m\right)
 \ll_m H^{2(c_{m+2}+\xi)}|D|^{m+1}.
\]
This uses \(\sum_d m_D(d)=|D|^2\), not a side-menu
cutoff. There are \(O(Q)\) genuine ordered side pairs.
For every integer \(M\ge0\),
\((M)_2\ll_m 1+((M)_m)^{2/m}\); the constant handles
\(M<m\). Hölder therefore bounds distinct-book four-cycles
by \(O_m(Q+Q^{1-2/m}W_m^{2/m})\).
As in §4 the lower four-cycle bound is
\(\gg Y^4H^{2u}/Q^3\) after subtracting \(O(H^uY)\)
repetitions, unless \(Y\ll QH^{-u/3}\). The \(O(Q)\)
cycle term costs only \(O(QH^{-u/2})\) in the edge bound.
Using the actual \(|D|\ll QH^{-2v}\) yields
\[
 \frac{Y}{Q}\ll_m H^{-u/3}
       + H^{\,e/2-u/2-(1+1/m)v+(c_{m+2}+\xi)/m}.
\]
The zero-\(Q\) case is empty. The original physical orientation
was never swapped. Integrate on the real macro heights
using \(\int Q_B\,d\nu/X_B\le1\). A bad shape palette
is charged only to the original \(Y/X_B\) integral, also
bounded by one; fixed-order Markov gives an exponentially
small bad probability at each actual \(t\). Thus a strict
negative exponent provides the same finite normalized
payment, including bounded logarithmic marks.

For a sample take
\[
 m=9,\quad b\in[.0454,.0464],\quad e\le .74885,\qquad
 |u-.22|\le .00001,\quad |v-.2381|\le .00001.
\]
There are eleven distinct roots in each of the two
placements. The worst relative exponent before \(\xi/9\)
is \(-.00007\), so \(\xi=.00009\) leaves a fixed margin.
This is relative to the same \(Q_B\), not an absolute
\(H^{.748}\) count.

For comparison in the near-upper bin \(e\ge .74875\),
even at the favorable endpoints of this box the
\(m=7\) paired comparison with the current numerical
\(c_9\) is above zero by \(.00009190\ldots\);
\(m=5\) and the ordinary six-, eight- and ten-slot
whole-dyad bounds above likewise do not pay this box
with their stated numerical caps. Even the \(m=8\)
paired comparison is positive by at least
\(.00003791\ldots\) in the sub-band \(b\le .04575\)
with the numerical \(c_{10}\); it can pay at the
upper end of the larger band. These comparisons do
not rule out stronger future shape exponents.
This is a full specified dyad without an extra
autocorrelation filter, but it does not force the
actual \(Q_B\) gate, give a whole-clock estimate,
or prove S01.

### Low multiscale content in the actual companion menu

**A payment for one contribution to a ten-slot moment, not a
payment for the source count.** Keep the finite squarefree clock,
\(X_B\), \(d\nu\), and macro heights of this section. Here use
\(b=.088\), \(s_b=2b/3\), \(e=.7645\), \(u=.2154\),
\(m=e-2u=.3337\), and \(\delta=.0019\). Small fixed time
bands about \(b=.088\) and fine exponent bins are allowed
by the strict margins below. Take the actual energy bin
\(H^{e-\xi}\le Q_B(H)\le H^e\) with \(\xi=10^{-5}\).
The source consists of true positive strict words with
all four roots in \([H^{.999},H]\), ordinary \(h,k,S\)
multiplicities \(\asymp H^u\), and the actual forward
menu at the first book center \(T=2x+h\) at least
\(H^{m-\delta}\). This menu is
\(\#\{k\in D:T+k\in U\}\), where \(D,U\) are the ordinary
thick gap and sum menus at threshold \(H^u\).
Use one fixed fair prime coloring, with the lower endpoints
of the two \(h\)-books red and the upper endpoints blue.
All statements below are in that same color class; an
original word is recovered by fair averaging, with only
subpower loss, after a source comparison.

**The moment and its role.** For each actual \(h\), let
\(A_h(x,y)\) be the directed source edge between the true
books starting at \(x<y\), so its actual \(k=y-x\) and
\(S=x+y+h\) obey the original gates. Write \(Y\) for the
color-class edge count and let \(\tau\asymp H^u\) bound the
full ordinary book count of every source row. Set
\[
 v_h(2x+h)=\tau^{-1}\sum_y A_h(x,y),\qquad
 a(T)=\sum_h v_h(T),\qquad
 R(\ell)=\sum_T a(T)a(T+\ell),\qquad
 c(\ell)=\sum_h\sum_T v_h(T)v_h(T+\ell).
\]
In particular \(0\le v_h\le1\) and \(\sum a=Y/\tau\).
The ten-slot moment is
\[
 \mathcal L_B=\sum_{h,x,x',y}
      A_h(x,y)A_h(x',y)R(2(x'-x)).
\]
It has two original edges with a common real \(h\)-book
and two other actual anchor books, counted by \(R\).
Their weights are the original outgoing companion weights.

For clarity, \(\mathcal L_B\) is a receiver because
Cauchy on \(U\) followed by additive-energy Cauchy gives
\(E_+(a)\gg (YH^{m-\delta}/\tau)^4/(|U|^2|D|^3)\).
Fourier Cauchy on the genuine \(h\) labels gives
\(\widehat c\ge |\widehat a|^2/|D_h|\), hence
\(\sum_\ell c(\ell)R(\ell)\ge E_+(a)/|D_h|\), where \(D_h\)
is the actual original \(h\) menu. The kernel
\(R(2(x'-x))\) is the Gram kernel of integer translates
of \(a\). Jensen over the actual right books of each
\(h\) row gives \(\mathcal L_B\ge\tau\sum_\ell c(\ell)R(\ell)\):
indeed the sum of the column vectors is weighted by the
true outgoing degrees \(\tau v_h\), and there are at most
\(\tau\) columns. Since each label menu is
\(O(Q_BH^{-2u})\), these comparisons on the actual bin give
\[
       (Y/Q_B)^4\ll H^{4\delta}\mathcal L_B/(\tau Q_B^2).
\]
The \(x=x'\) term is \(O(Y(Q_B+2N^2))\) for \(N=|A_B(H)|\).
For \(x\ne x'\), the first three books give six distinct
roots in the one coloring; the positive edges ensure
\(y>x,x'\). At fixed such three books, a root repeated in the
other two books leaves two mates of prescribed difference,
with \(O(N^2)\) choices. A shared root with the first six
also costs \(O(N^2)\), by choosing its mate and using the
other book's prescribed sum. There are \(O(\tau Y)\) raw
three-book choices. Thus these repetitions are lower
order on the stated macro bin. The payment below can also
be made without filtering these latter repetitions.

**The actual low-content restriction.** Fix the eight
anchor slots before the common partner \(y\); let
\(d=x'-x\), \(T=2x+h\), and \(p=y-x\). The four source
labels are exactly \(p,p-d,T+p,T+p+d\). Define the relaxed
menus \(D^-,U^-\) at level \(H^{u-\xi}\) from the outset,
and the actual joint menu
\[
 F_B(T,d)=D^-\cap(D^-+d)\cap\big((U^-\cap(U^--d))-T\big).
\]
One may intersect it with the deterministic offsets for
which \(x+p,x+p+h\) are complete frozen smooth roots in
the original physical range. Its content is
\[
       \inf_{F_B(T,d)\subseteq\bigcup_j I_j}
               \sum_j (1+|I_j|)^{1/3},
\]
over finite covers by physical integer intervals, with
\(|I_j|\) the number of indices. Retain the component with
content at most \(H^{.3215}\). This upper condition is
downward monotone in the actual palette. The uniform
full-frozen interval bound pays all complete partner
books in a qualifying menu by \(H^{.3215+o(1)}\);
the bound is applied to a cover, with no enumeration or
probability charge for choices of covers.

**Two positive payments on the original normalization.**
A real partner whose support meets the eight anchor
roots in at least \(.034\log H\) of log mass is already
cheap. Fix those roots and the true \(h\). The two-slot
fixed-history moment with this actual old support, as
in §§15 and 20, bounds the number of such partners by
\(H^{(1-.034)/3-s_b(1.998-.034)+o(1)}\) with arbitrarily
small fixed exponent slack, on a simultaneous good
palette event. For overlap exponent \(d_0\le1\) the
progression and fresh factors give
\((1-d_0)/3-s_b(1.998-d_0)\), decreasing in \(d_0\);
beyond \(1\) use at most the zero exponent. All words
use the original macro root cuts and the common color.
This pays the high-overlap component even without
the content restriction.

Otherwise the squarefree primitive partner has fresh
support outside the eight anchors of log mass at least
\((1.998-.034)\log H\). Erase this fresh support only.
For each of its four actual \(k,S\) labels retain genuine
ordinary witnesses meeting the erased support in less
than \(.003\log H\) of log mass. The ordinary uniform
two-slot overlap test here may use both the nonzero
address's prime bank and the fixed erased support.
At a step with actual lcm exponent \(d_0\ge .003\)
and minimum root of size \(U_0\), the interval and fresh
factors are bounded by
\((1+U_0/H^{d_0})^{1/3}
\min(1,(H^{d_0}/U_0)^{2s_b})\).
Taking the true minimum-root dyads and the fixed-order
moment gives exponent
\((1-.003)(1/3-2s_b)=.215352<u\).
Possible sum midpoints contribute only a bounded count.
This test needs no macro cut on the ordinary witnesses.
Thus in the original good palette each label keeps
\(H^{u-o(1)}\) actual witnesses after returning one
chosen literal intersection for that label. Return
their one union \(W\), of log mass at most
\(4(.003)\log H\). The subset menu is subpower. Primes
below \(L^{.995}\) contribute only \(H^{o(1)}\) to
the returned flag price; the rest cost at most
\(H^{4b(.003)/.995+o(1)}\).

Condition on the palette outside the erased support.
The original literal partner costs its fresh flags once;
the comparison requires just the returned flags once,
so their ratio is the price above times the fresh
support factor. The eight seed roots stay fixed. The
relaxed label floors survive, while the low content and
the upper \(Q_B\) gate persist in every intermediate
palette. The reciprocal of the same original \(X_B\)
is bounded in the required direction by monotonicity.
No lower energy gate and no outgoing-degree weights
are carried to the comparison palette: drop the latter.
The actual seed menu there is
\(O(Q_B(H)(Q_B(H)+2N^2))\ll H^{e+o(1)}Q_B(H)\),
using the strict two-book count for the first pair
and the ordinary sum-book Cauchy bound for the two
other books at prescribed center difference. This
does not assume \(Q_B\gg N^2\) in the comparison.
The payment exponent per partner is thus
\[
  .3215-s_b(1.998-.034)+4b(.003)/.995
       =.207339973\ldots < .20776
       =u-4(\delta+.00001).
\]
The earlier high-overlap exponent is \(.206778667\ldots\),
also strictly below the same cutoff.

For the source integral with \(\mathcal L_B/(\tau Q_BX_B)\),
apply the actual source lower gate to \(1/Q_B\) before
any erasure; the \(10^{-5}\) loss fits the margin.
The comparison then uses only the original
\(\int Q_B\,d\nu/X_B\le1\). Uniform good events are at
each actual time; the exceptional contribution is
controlled by \(\mathcal L_B\ll\tau Q_B^2\) on the source
bin and the original normalized integral. This proves a
fixed-power payment for the specified component in the
fourth-power receiver, including the separate
high-overlap part.

The condition is on the **joint four-label menu** and
arbitrary physical covers, not the low single-center
menu or a prespecified short window. As a comparison
of the conditions, \(H^{.321}\) widely spaced offsets
across a macroscopic interval can have content at most
\(H^{.3215}\) by singleton covers, without lying in one
short interval; either individual center menu can be
much larger than their joint intersection. This
distinguishes the gates, not the existence of a
macroscopic sequence of such actual inventories.
The unrestricted high-content part of \(\mathcal L_B\)
is still open. The payment does not bound the original
\(Y\) by itself, force the menus to have low content,
or prove S01.

### Put the deterministic saving on the actual fresh cofactors

**Uniform shape upper, not an original-energy payment.** Use the
original genuine squarefree Bernoulli stock with \(L=\log V\),
\(y\ll L^{3/2}\), \(t=L^{-b}\), \(V^{a_0}\le H\le V\), and \(b\)
in a fixed bounded nonnegative clock range. Fix \(r\ge2\), a coefficient
height bound \(H^C\) with \(C\) fixed, and \(s_b=2b/3\),
\(c_r(b)=1/3-rs_b\). There is an absolute
\(0<\varepsilon_0<1/3\) such that, for every fixed \(\xi>0\), on
the simultaneous good event at each actual time, the number of
starts in an actual window of \(J\ge1\) consecutive integer
indices satisfies
\[
 \#\mathrm{starts}\ \ll H^\xi \min\!\left\{
 H^{(c_r(b)-\varepsilon_0)_+},
 (1+J)^{((c_r(b)-\varepsilon_0)/(1-3\varepsilon_0))_+}
 \right\}.                                                    \tag{*}
\]
Here \(a_0,C,r,\xi\) are fixed, and failure has probability
\(\exp(-\Omega_{a_0,C,r,\xi}(L))\). The \(r\) requirements are on
distinct, nonproportional primitive forms \(n_i=a_i x+c_i\) with
nonzero integer \(a_i\), \(\gcd(a_i,c_i)=1\), and all actual
\(1\le n_i\le H\). Fixed integer contents can first be divided out
with a positive upper bound (drop their flag tests, not an
equivalence of stock probabilities). After that division combine
identical forms; opposite proportional primitive forms cannot
both be positive. Use the resulting number \(r\) of forms. Thus
an original arithmetic-index window permits nonunit physical
steps too. No lower root, pair-gcd, or pointwise \(Q_B\) gate is
needed for this shape cap.

**An exponent uniform in the shorter-height cutoff.** In the
[Bourgain energy input](polylog-friable-energy-bourgain-fixed-power.md),
replacing \((\log X)^{3/2}\) by any fixed constant times it changes
the onset and the \(o(1)\) bounds, not the choices of
\(\gamma=1/6,k,\theta,\tau_0\) and a fixed positive energy exponent
saving \(\eta\). Use positivity for cutoffs below that constant
multiple; the lower stock estimate in the product construction
uses the enlarged cutoff. In the
[true divisor-gap argument](polylog-friable-energy-smooth-gap-pairs.md#statement)
at any one fixed power scale, the dimension and the losses in its
inverse step are fixed, so its positive saving can likewise be
chosen independently of that cutoff multiplier. In the
[shorter affine pair proof](polylog-friable-energy-smooth-gap-pairs.md#fixed-affine-readings-with-a-genuinely-shorter-root)
take the genuine divisor mark in \([B^{1/4},yB^{1/4}]\)
at the shorter reduced height \(B\). It is above the fixed
\(1/3\)-power of the two-factor height \(y\sqrt B\) for large
\(B\). A real pair gcd above a small fixed power of the shorter
height pays by shrinking that height; otherwise \(B\) stays within
a fixed power of it. The fixed coefficient-supported part
costs only a subpower menu. The mark sum has physical diagonal
\(B^{1/4+o(1)}\), and the off-diagonal uses the uniform divisor-gap
saving at the two-factor height. These give a weakened positive
affine saving \(\varepsilon_0\), taken smaller than the available
fixed energy saving, for every **fixed** lower height exponent
\(\kappa>0\). At a shorter root \(U\ge
H^\kappa\), the cutoff multiplier relative to \(\log U\) may depend
on \(a_0,\kappa\), and the \(H\)-threshold may also depend on
the fixed coefficient exponents and \(\kappa\). No threshold
uniform as \(\kappa\to0\), and no numerical value of
\(\varepsilon_0\), is used.

**One moment step.** In the fixed-shape moment let \(P_0\) be the
radical of the product of the nonzero cross coefficients
\(a_jc_i-a_ic_j\), and allow its primes for free as in the earlier
shape argument. Let \(P\) be the product of the earlier **actual**
roots. Fix the true \(D_i=(n_i,P_0P)\) at divisor-many cost and
put \(D=\operatorname{lcm}_i D_i\). The conditions on \(x\)
either conflict or give one class modulo \(D\): \(a_i\) is a unit
at every prime of \(D_i\). The actual quotients
\(z_i=n_i/D_i\) are smooth, share no primes with \(P_0P\), and have
pairwise disjoint supports. Indeed any prime common to two
roots divides their fixed cross coefficient. If their shortest
genuine height dyad is \([U,2U)\), the one literal fresh flag
weight is at most \(H^{o(1)}U^{-rs_b}\). This charges each fresh
prime once, also for repeated starts; allowing \(P_0\) at no
cost is only a positive upper in the moment.

For the minimum slot \(i\) and another slot \(j\), the **same**
divisor fibre has the genuine affine relation
\[
   a_jD_i z_i-a_iD_j z_j=a_jc_i-a_ic_j\ne0.
\]
Both coefficients have fixed polynomial height, and \(z_i\)
determines the real \(x\). For \(U\ge H^\kappa\) the deterministic
affine count is \(H^{o(1)}U^{1/3-\varepsilon_0}\). On this very
fibre \(z_i\) is also in a progression of step \(a_iD/D_i\).
The original \(J\)-window and its true shorter-height dyad
leave \(O(1+\min(J/D,UD_i/(|a_i|D)))\) indices. The full frozen
smooth AP bound, including its real residue-step gcd reduction,
is therefore at most \(H^{o(1)}(1+J)^{1/3}\). Take the **minimum**
of these two bounds before multiplying by the fresh flag weight.

The quantified step is bounded by \(H^{(c_r-\varepsilon_0)_++o(1)}\)
since \(U\le H\); optimizing over \(U\ge1\) instead gives the
window term of (*), with crossover \(U=(1+J)^{1/(1-3
\varepsilon_0)}\) when \(c_r>\varepsilon_0\). If \(c_r\le
\varepsilon_0\), the affine term already makes the optimized
exponent zero. For \(U<H^\kappa\) the crude one-quotient count
costs at most \(H^{\kappa/3+o(1)}\), so choose the fixed
\(\kappa\) after \(\xi\) and after fixing \(\varepsilon_0\),
not the reverse. Iterate on the actual moment history. The
fixed-order divisor and dyad menus are \(H^{o(1)}\), and the
menu of actual polynomial-height coefficients, window endpoints
(which can be clipped to the feasible index range), and upper
height dyads is polynomial in \(V\). Choose one sufficiently
large fixed moment order after the slack and this menu; Markov
gives one simultaneous event at each real \(t\), not a
pointwise statement for a comparison palette.

This improves the earlier \(H^{(1-3\varepsilon_0)c_r+\xi}\) at
full height for \(0<c_r<1/3\), with the same weakened exponent
available in both arguments. It also improves the earlier
\((1+J)^{c_r}\) arbitrary-window exponent on polynomial windows
when \(0<c_r<1/3\) and the slack is sufficiently small. In
particular the \(H^\xi\) bound for every fixed \(\xi>0\) begins
at \(b=(1-3\varepsilon_0)/(2r)\) rather than \(1/(2r)\).
For example this is a fixed positive-width interval for six
distinct physical slots of three books with a fixed common
difference and any two fixed relative offsets. This caps
placements for each such shape simultaneously; it does not
pay the menu of the offsets or force the shape in the
original receiver. No particular numerical central clock band,
or the remaining fixed-power S01 bound, follows.

### Repeated true side pairs and a joint four-label intersection

**A relative conditional payment up to the actual \(.7500\)
upper gate.** Use the original positive \(h,k\) graph, retaining
each original strict cross-coprime edge and the two ordinary
multiplicity dyads \(r(h)\asymp H^a,\ r(k)\asymp H^v\).
The genuine menus \(D_h,D\) have sizes \(O(QH^{-2a})\) and
\(O(QH^{-2v})\) in the same actual \(Q=Q_B(H)\). The
source may be further restricted. All placements below are
actual in the same squarefree palette, frozen cutoff and
macro height; \(X_B\) is unchanged. Use \(a=v=.22\),
\(b\in[.0669,.0671]\), and the upper gate \(Q\le H^{.7500}\).
Exponent boxes can be as fine as needed for the strict margins.
The result is not an absolute \(H^{.748}\) source bound.

Count nondegenerate four-cycles \(C\), with canonical increasing
orders on each side. At fixed \(h\) write the two left starts as
\(x,x+d\) and the two right starts as \(z,z+e\), with \(d,e>0\).
Let \(M_h(x,x+d)\) be the number of real right common neighbors
of the specified left pair in the original retained graph.
For \(\nu=.2183\), let \(p_L(h,d)\) count the actual left
pairs at this same \(h,d\) with \(M\ge H^\nu\). Define \(p_R\)
with genuine left common neighbors for a right pair. This does
not change the original \(h,k\) roles or the gate on any edge.

**Cut locally before choosing two repeated side pairs.** There
are \(O(Q)\) distinct physical side pairs in total, since all
are pairs of true books in the ordinary same-\(h\) rows. Pairs
with \(M<H^\nu\) cost \(O(QH^{2\nu})\) cycles on either side.
At fixed \(h,d\) a pair has \(M\ll H^a\) and \(M\le m_D(d)\),
where \(m_D(d)=|D\cap(D+d)|\): each partner gives distinct
\(k,k-d\in D\). The right-side mirror uses \(k,k+e\in D\).
Consequently the cycles from active left pairs with
\(p_L(h,d)\le H^\kappa\), \(\kappa=.039\), cost at most
\[
 O\!\left(|D_h|H^{\kappa+a}\sum_{d>0}m_D(d)\right)
       \ll Q^3H^{\kappa-a-4v},
\]
with the same bound on the right. This uses the actual local
active fibre, not the global ordinary \(P(d)\) of §6.

For each true \((h,d,e)\), form a graph on the actual left
and right pairs, joining them if their cycle survived these
cuts. Iteratively discard vertices of current degree less than
\(H^\beta\), \(\beta=.035\). For a fixed \(h,d\), all right
vertices across \(e\) give at most \(O(H^{2a})\) actual pairs.
Every right vertex is deleted at most once; the corresponding
first deletions cost \(O(H^{2a+\beta})\) edges at this address.
If the address occurs here, its **original** cycle count was
\(\gg p_L(h,d)H^{2\nu}\gg H^{\kappa+2\nu}\), even if later
cuts made its graph much thinner. Group right deletions by
\(h,d\), and left deletions by \(h,e\). Their combined loss is
\(O(H^{2a+\beta-\kappa-2\nu}C)=O(H^{-.0006}C)\).
This is absorbed in the original total \(C\), not in any
subcount after filtering.

**Recover a joint menu from two actual copies.** Put
\[
 K(d,e)=\{q:q,\ q-d,\ q+e,\ q+e-d\in D\}.
\]
In a stable graph choose a cycle and another left pair with
start \(x_1\) at the same \(h,d\) adjacent to its fixed right
pair. Then choose another right pair with start \(z_1\) at
the same \(h,e\) adjacent to its fixed left pair. Each choice
has \(\gg H^\beta\) possibilities after excluding \(O(1)\)
choices per step so that the eight physical lower starts
are distinct. The two new pairs are not required to be
adjacent to each other. Write \(k=z-x,\ k_L=z-x_1,\
k_R=z_1-x\). All three are in the **same** \(K(d,e)\). Fix
\(d,e,k,k_L,k_R\). The eight offsets are
\[
 0,\ d,\ k,\ k+e,\ k-k_L,\ k-k_L+d,\ k_R,\ k_R+e .
\]
The two actual placements at \(x,x+h\) recover \(h\) and all
eight role-labelled books. For eight distinct offsets the
uniform shape cap of §20 is \(H^\xi\) at the sample clock,
for any fixed \(\xi>0\). Use the cap on both placements in
the same good palette; no independence or disjointness
between halves is asserted.

Restrict the stable cycles to \(|K(d,e)|\le H^\omega\),
\(\omega=.1645\). The expanded count is at least their
count times \(\gg H^{2\beta}\). It is at most
\(O(H^{2\xi}\sum_{|K|\le H^\omega}|K|^3)\).
Indeed \(\sum_{d,e>0}|K(d,e)|\le |D|^3\), as
\(q,q-d,q+e\) recover all the labels. The low joint-menu
part of the stable count is therefore at most
\[
 H^{2\xi+2\omega-2\beta}|D|^3
       \ll Q^3 H^{-1.061+2\xi}.
\]
Together with the low \(p_L,p_R\) terms this is at most
\(O(QH^{.44}H^{-.001+2\xi})\) on the stated upper gate.
The low-\(M\) cost is \(O(QH^{.4366})\). Absorb the
relative deletions before taking the original real four-cycle
fourth root, retaining the high-\(|K|\) stable term. The
old repeated-pair lower-bound correction gives \(QH^{-a/3}\)
as usual. Thus the good paid contribution to the source
count is \(O(QH^{-.00025+\xi/2})\), with \(\xi\) small
and box errors within the strict slack. Dividing by the
same \(X_B\) and integrating uses \(\int Q\,d\nu/X_B\le1\).
On exceptional palettes charge only the actual source.

For comparison, with all three ordinary axes in the \(.22\)
dyad at the higher actual \(Q\)-bin near exponent \(.7500\),
the whole-shore gates above reach at most
\(3(.22)+2s_b\le .7494667\), even giving the limiting
macro and gcd allowances for free. The §19 leaf coefficient
is already positive in all axis roles before witness
return costs, and the ordinary thin cutoff \(e_Q-2\alpha_b\)
is at most \(.1728\) here (where \(e_Q\) denotes the energy
exponent, not the physical side length \(e\)). The lower
\(.7488\) whole-dyad layer has other payments. Local older
side-ratio, short-window and intersection conditions can
overlap this branch, but are not the joint \(K(d,e)\)
test or the true same-\((h,d,e)\) reproduction used here.
Neither the higher \(Q\) gate nor a low \(K\) is forced.
There is no assertion of asymptotic nonemptiness or of the
general S01 bound.

#### The same anchored pair with a further common book

**A stricter necessary condition inside the high-\(K\) stable
remainder.** Work on the same actual \(Q\le H^{.7500}\) gate,
sample clock and \(a=v=.22\) dyads. All groups below are
formed from the preceding stable graphs, before this new cut.
One can restrict to the high-\(K(d,e)\) graphs, which is a
restriction by the whole address. The two sides are considered
separately on these same graphs, not by asserting that the
first cut preserves the other side's degrees.

Fix \(h,d,e\) and its actual right pair \(z,z+e\). Its stable
left neighbors are pairs \(x,x+d\) in a set of size
\(p\ge H^{.035}\). For each of them let \(N(x)\) denote its
actual common right books in the original retained positive
graph for \(h\). They satisfy \(|N(x)|\ge H^{.2183}\)
and are contained in the same true \(h\)-book universe of
size \(O(H^{.22})\). In particular \(z,z+e\) belong to
every \(N(x)\). Write \(E_d=D\cap(D+d)\) and
\[
 F_d(u)=|E_d\cap(E_d+u)|.
\]
Here \(u=x_1-x\) is a **replacement displacement on the left**,
not the original right spacing \(e\) in \(K(d,e)\). Only
consider replacements \(x_1\) in that same stable group whose
two left books are disjoint from the original left pair.
The replacement's weight is the number of genuine books in
\(N(x)\cap N(x_1)\) other than the fixed two right books.

**A weighted bad-anchor charge in the original count.**
Call a base anchor bad if its total replacement weight from
\(F_d(u)>H^{.2344}\) is less than \(pH^{.2164}\).
If there are \(m<pH^{-.0001}\) bad anchors in the group,
their cycles cost only this relative fraction of its original
stable edges. Summed over the groups these losses are
\(O(H^{-.0001}C)\) in the original total \(C\) of the
preceding comparison, not a relative bound with respect to
any sliced high-\(K\) or bad-anchor count.

Otherwise \(m\ge pH^{-.0001}\ge H^{.0349}\).
Cauchy on the true common-right-book universe gives at least
\(\gg m^2H^{2(.2183)-.22}=m^2H^{.2166}\) ordered
common-book occurrences between the \(m\) bad anchors.
The diagonal or shared left starts \(x_1=x,x\pm d\)
cost \(O(mH^{.22})\), and the fixed two right books cost
\(O(m^2)\). Both are negligible. The high-\(F_d\) replacement
weight among the bad anchors is at most \(mpH^{.2164}\)
even when the sum is restricted to the other bad anchors.
This is \(o(m^2H^{.2166})\). Therefore the valid low-\(F_d\)
weight is
\[
 \gg m^2H^{.2166}\gg m H^{.2515}.
\]
This is a lower count of actual marked configurations with an
extra common book, not a product of two marginal replacement
frequencies.

**Recover the three true labels in one intersection.** Fix
\(d,u=x_1-x\ne0\). For the two original right books and the
extra one \(w\), the labels \(q=z-x,\ q+e,\ q_w=w-x\) all
belong to \(E_d\cap(E_d+u)\), since they are actual edges of
both left pairs. The seven lower offsets are
\[
 0,\ d,\ u,\ u+d,\ q,\ q+e,\ q_w.
\]
The four left starts are distinct by the exclusion above,
and the three right starts are distinct and strictly larger
than the left starts on the original positive edges. The
two true placements \(x,x+h\) in the same stock recover
the original right pair, the source anchor, its replacement,
and the extra book. Each half uses the same seven-form bound
\(H^{c_7+\xi}\) of §20 (it suffices to take
\(c_7=1/3-7(.0446)=.021133333\ldots\) as a uniform upper exponent on the stated clock band); no independence
between halves and no disjointness between their supports is
used. On the opposite side use the reflected label set \(-D\);
this reverses the label signs for the count, not the original
edge gate. The two groups of starts are again disjoint by the
original direction.

Summing low-\(F_d\) labels costs
\[
 \sum_{d>0,\ u\ne0:\,F_d(u)\le H^{.2344}}\! F_d(u)^3
 \ \le H^{.4688}\sum_d m_D(d)^2
 \ \le H^{.4688}|D|^3 .
\]
Divide the resulting upper by \(H^{.2515}\).
Besides the relative \(O(H^{-.0001}C)\) deletions, the
bad-anchor cycles on either side thus cost at most
\[
 O\!\left(Q^3H^{-1.0604333\ldots+2\xi}\right)
 \ \ll QH^{.44} H^{-.0004333\ldots+2\xi}
 \quad (Q\le H^{.7500}).
\]
The old good-palette event and \(d\nu/X_B\) are the same.
Absorb the relative loss in the original four-cycle inequality
before taking its fourth root, retaining the other cycles and
taking \(\xi\) and the box widths within the fixed slack.
The exceptional palettes still charge only the actual source.

For each of the two original sides of a surviving cycle,
with its opposite physical pair held fixed, there are
\(\gg pH^{-.0036}\) real replacements with \(F_d(u)>H^{.2344}\)
and at least \(H^{.2163}\) further common books per
replacement (use the corresponding fibre size \(p\) and the
mirrored displacement on the other side). This follows by
removing from \(pH^{.2164}\) the total \(O(pH^{.2163})\)
weight of individually smaller extensions, then dividing
by the \(O(H^{.22})\) common-book bound. These replacements
are read in the original stable graphs, and need not survive
both new cuts. There is no required edge between the two
sides' replacements. A large \(K(d,e)\) for the original
opposite pair does not provide this new weighted condition
on actual replacements. This pays bad-anchor cycles even
in the high-\(K\) range, not the surviving high-\(F_d\)
core or S01.

#### Keep an actual alternate opposite spacing alive

**A simultaneous closure of one redirection, not arbitrary
left-right closure.** Keep the original \(C,Q_B,X_B\) and
sample gates above. Start in the remaining high-\(K\) stable
graphs, after the preceding bad-anchor cut if used. All
reference sizes \(p\) are those in the original stable
graphs before the new cuts; thus \(p\ge H^{.035}\).
No assertion is made that the new graphs keep those reference
sizes as ordinary live degrees.

In a live cycle with fixed left pair \(x,x+d\), choose
one of the two original right books, with start \(z\).
Let \(U_x(z)\) be the actual starts \(w\ne z\) for which
the cycle with this left pair and the opposite pair
\(\{z,w\}\) is **currently live**. The other original
right book has start \(z'\), so \(e=|z'-z|\).
Use both choices of the original \(z\), and the two mirrored
choices of an original left book. First process any nonempty
such bucket with fewer than \(H^\mu\) live cycles,
\(\mu=.21825\), by deleting all its currently live cycles.

For a fixed original left pair, the number of its possible
right-book bucket labels is at most its original common
neighbor count \(M\ge H^{.2183}\). Each bucket is charged
only once, and costs at most \(H^\mu\). Its original
left-pair contribution to \(C\) was \(\binom{M}{2}\).
Thus all first deletions of this type, including the mirrored
ones, cost \(O(H^{-.00005}C)\). This uses the original
four-cycle count, not the size of a later restricted family.

When there is no such low bucket, test each live cycle's
weighted replacement degree. On the left, fix the same
\(h,d,z,z'\), and allow the same disjoint true replacement
pair \(x_1,x_1+d\) only when its cycle with \(\{z,z'\}\)
is also still live. Weight it by
\[
 {\bf1}_{F_d(x_1-x)>H^{.2344}}
       \bigl|(U_x(z)\cap U_{x_1}(z))\setminus\{z,z'\}\bigr|.
\]
If the sum of these **current** weights is below
\(pH^{.2163}\), delete this cycle and assign its first
deletion to that test group. Include the mirrored tests.
Return to the first type of deletion whenever necessary.
This procedure is finite; the final family satisfies all
tests simultaneously.

**Freeze at deletion, and charge earlier endpoints.**
Consider the \(m\) cycles first deleted by one particular
left weighted group \((h,d,z,z')\), whose reference size
is \(p\). If \(m<pH^{-.0001}\), sum over groups and
charge \(O(H^{-.0001}C)\) as before. Otherwise freeze
each \(U_x(z)\) immediately before that cycle's deletion.
All frozen sets have size at least \(H^\mu\), by priority
of the low-bucket test. They are in the same real universe
of \(O(H^{.22})\) \(h\)-books. Their total ordered common
weight is therefore \(\gg m^2H^{2\mu-.22}=m^2H^{.2165}\).
Removing \(z,z'\) and the diagonal or repeated left starts
costs \(O(m^2+mH^{.22})\), negligible since
\(m\ge pH^{-.0001}\ge H^{.0349}\).

For an unordered pair of these deleted cycles, the later
cycle was still live at the earlier cycle's deletion.
Its later frozen set is contained in its live set at the
earlier time. Thus the high-\(F_d\) weight of their frozen
intersection is bounded by what that earlier cycle was
charged at its **current** degree test. Summing charges
gives at most \(2mpH^{.2163}=o(m^2H^{.2165})\) in
ordered weight, regardless of the interleaving of other
tests. Hence valid low-\(F_d\) weight is
\[
     \gg m^2H^{.2165}\gg mH^{.2514}.
\]
There is no summation of losses over the number of pruning
rounds.

The low-weight tuples are actual seven-start configurations
from the preceding count: fix the true \(d,u\) and the
three real labels for \(z,z',w\) in \(E_d\cap(E_d+u)\).
Their roles recover the chosen \(z\) and the other original
opposite book; the difference \(z'-z\) may now have either
sign. The three right starts and four left starts are distinct
within each half, as before. The two genuine placements
recover the same physical \(h\). With the same bound
\(H^{.5110667\ldots+2\xi}|D|^3\) for their total,
the large-group deletions cost
\[
 \ll Q^3H^{-1.0603333\ldots+2\xi}
 \ll QH^{.44}H^{-.0003333\ldots+2\xi}
 \qquad (Q\le H^{.7500}).
\]
A frozen tuple is only used as a positive count; it need
not survive the algorithm. Both relative-to-\(C\) losses
are absorbed before applying the original four-cycle
fourth root. The fixed-power term uses the same
\(d\nu/X_B\); no extra change of stock or new time gate
has been introduced.

**The surviving repeated displacement is in the same
final family.** Each surviving original cycle, on either
side and with the chosen original opposing book fixed,
has \(\gg pH^{-.0037}\) genuine high-\(F_d\) replacements
whose individual live weight is at least \(H^{.2162}\).
Indeed individually smaller weights total at most
\(pH^{.2162}\), and each individual weight is
\(O(H^{.22})\). For each such replacement and each further
live book \(w\), all four cycles
\[
 (x,x+d;\{z,z'\}),\qquad (x_1,x_1+d;\{z,z'\}),\qquad
 (x,x+d;\{z,w\}),\qquad(x_1,x_1+d;\{z,w\})
\]
belong to the **same final family**, with the same genuine
\(h\) and original edge conditions. Thus the one real
displacement \(u=x_1-x\) is repeated at
\(\gg H^{.2162}\) distinct opposite spacings \(|w-z|\)
(a given spacing has at most two starts). These are two
live copies of a single-side redirection, not a closure
between arbitrary replacements chosen on opposite sides.
The earlier external common-book test did not ensure the
two redirected cycles were live. The surviving live
remainder, and S01, are still open.

#### Erase one live extra book on the moderate joint-menu branch

**A relative payment inside the high-intersection layer.**
Keep the actual \(Q\le H^{.7500}\) gate, the \(.22/.22\)
dyads, the sample time band, squarefree frozen stock, and
the original finite \(X_B\). Before building the preceding
cores, use the standard short-root and large-gcd source
tail cuts of §3. Thus the physical roots of each retained
edge are at least \(H^{.999}\) and its pair gcds at most
\(H^\zeta\), \(\zeta=.00003\). An eligible ordinary
\(k\)-book has these two height bounds and its own pair
gcd bound. Also discard source edges whose true transverse
label has fewer than \(H^{.2199}\) eligible ordinary
books. The cost is \(O(QH^{-.0001+\mathrm{box\ error}})\):
for a true label at that dyad each eligible book has at most
the actual ordinary \(r(k)\) completions, and there are
\(O(QH^{-.44})\) labels. Rebuild the cores in this retained
original edge graph. No eligibility test is applied to
unrelated stocks or future copies.

Use the monotone menu \(D^+(B)\) of positive actual labels
with at least \(H^{.2197}\) eligible ordinary books.
Define
\[
 E^+_d=D^+(B)\cap(D^+(B)+d),\qquad
 F^+_d(u)=|E^+_d\cap(E^+_d+u)|.
\]
The extra book in a left redirection has start \(w\);
the two real left pairs start at \(x,x+d\) and
\(x_1,x_1+d\), and \(u=x_1-x\). Its four labels are
\[
 w-x,\quad w-x-d,\quad w-x_1,\quad w-x_1-d .
\]
They are genuine edges of the source graph. The moderate
part of a live anchor's high-\(F_d\) weight counts just
those redirecting pairs \((x_1,w)\) with \(F^+_d(u)\le
H^{.27}\), tested in the original \(B\). The auxiliary
\(F^+\) uses the eligible-book menu and a weaker threshold;
we need inclusion of the four **actual** labels, not a
pointwise comparison with the entire old label function.
Pay the branch on which this moderate weight is at least
\(\tfrac12p_0 H^{.2163}\), where \(p_0\) is the original
stable group size of the preceding live-core test.
The opposite direction uses the reflected encoding.

**An ambient, monotone replacement weight.** For the
specified true \(h,d\) and fixed opposite pair \(z,z'\),
let \(p_{\rm free}(B)\) count all true left pairs at this
same address which form the four genuine positive
cross-coprime edges to \(z,z'\). Do not impose the
transverse multiplicity gates or any live-state conditions
on this count. It increases with \(B\), and
\(p_0\le p_{\rm free}(B)\). Groups with
\(p_0<H^{-.001}p_{\rm free}(B)\) cost at most
\(O(H^{-.001}QH^{.44+\mathrm{box\ error}})\) cycles:
sum the ambient physical group sizes at the same height,
using \(r(h)\ll H^{.22+\mathrm{box\ error}}\) and the
ordinary strict \(Q\). This is a charge against the
original four-cycle scale, not a relative claim on a
filtered family.

Weight the remaining marked live witnesses by
\(1/p_{\rm free}(B)\). Fix the six complete seed books
(the two left pairs and the original right pair) before
looking at the extra book. Its two roots are macro and
primitive. The ordinary fixed-support moment (§§15, 19)
bounds the number sharing log support at least \(.099\log
H\) with the seed by \(H^{.2161}\), uniformly in the
actual seed and gap. Indeed its step exponent at the bad
endpoint is at most
\((1-.099)/3-.0446(1.998-.099)<.21564\).
The deterministic bank is generated by at most twelve
actual integers; the usual fixed moment absorbs that
polynomial-sized universe. This high-overlap part costs
at most \(p_0 H^{.2161}\) per base anchor before the
weight, negligible. The **original** marked count for a
remaining moderate cycle is therefore
\(\gg H^{.2153}\) after applying the weight.

**Erase the extra book, return four labels once.**
Let \(S\) be the support of the two actual extra roots
outside the seed support. Its log mass is at least
\(1.899\log H\), so the literal cost of its flags is at
most \(H^{-.0846954+o(1)}\) uniformly in the time band.
Both seed sides stay present. The four labels of the
extra book have their original strong witness floors
\(H^{.2199}\). For each label the same fixed-bank bound
for overlap at least \(.085\log H\) with \(S\) has exponent
\[
 (1-.085)/3-.0446(1.998-\zeta-.085)=.219681538.
\]
Here \(S\) is generated by actual divisors of the extra
roots. Discard the high-overlap witnesses, and choose a
single exact intersection \(W_i\subset S\) retaining
\(H^{.2197}\) witnesses for that label after erasure
and return of \(W_i\). This uses only a subpower menu of
intersection masks. Restore the one **union**
\(W=\bigcup_i W_i\), of log mass at most \(.34\log H\).
All four labels are then in the comparison \(D^+\).
Nothing requires the extra book or its original live
witnesses to be present in the comparison.

For each fixed integer record and mask \(W\), fix the flags
off \(S\). In the source all of \(S\) is present; in the
comparison require \(W\) present, leaving the other flags
of \(S\) free. The literal compensation is
\(t^{|S|-|W|}\), charging the union once. Primes up to
\(L^{.995}\) cost a subpower in the return and the rest
cost at most \(H^{.0671(.34/.995)+o(1)}\).
Between the erased-plus-return and full source palettes
the eligible menus are monotone. In particular the
\(F^+\) upper gate, \(Q_B(H)\) upper gate and actual
\(r(h)\) upper gate hold in the smaller comparison.
The weight \(1/(p_{\rm free}X_B)\) only increases there,
and the unchanged genuine seed makes \(p_{\rm free}>0\).
These are comparisons under the conditional flag law,
not ratios of expectations.

**Count in the comparison, measure the original branch.**
Choose a true base cycle, at cost \(O(QH^{.44})\)
apart from box errors. No transverse masks are needed
for this ambient menu. Choose the replacement in its
one true \(p_{\rm free}\) group; its comparison weight
cancels this count. The first label from the extra
book determines \(w\) in the recovered \(F^+\) menu
of size at most \(H^{.27}\). The mask choice is
subpower. Consequently the expected weighted count
divided by \(X_B\) is bounded by the expected
\(QH^{.44}/X_B\) times the factor with exponent
\[
 .27-.0846954+.0671(.34/.995)=.208233243\ldots .
\]
The original lower exponent was \(.2153\).
The finite positive height integral, and then the
original fourth-root comparison, therefore pay this
conditional cycle term with fixed relative savings.
Exceptional palettes are charged against the original
source; the strict margins allow fine fixed boxes
and moment slack.

After paying this branch in either orientation, every
residual anchor must put weight at least
\(\tfrac12p_0 H^{.2163}\) on actual **live**
redirections with \(F^+_d(u)>H^{.27}\), in addition
to the preceding high-\(K\) and high-\(F_d\) gates.
This does not show that the moderate branch is forced.
Unlike the whole-star return of §19, this erases one
extra book, keeps six real seed books, and cancels
one true ambient reciprocal replacement count.
It is not the conditional multiscale content test
on the ten-root companion menu. The remaining
high-\(F^+\) term and S01 are open.

### Two heavy physical sum rows on one integer fibre

Use the original frozen squarefree stock, actual clock, and finite
\(X_B\) above. At \(V^{a_0}\le H\le V\) write \(Q=Q_B(H)\) and
fix the actual upper gate \(Q\le H^e\), with no lower gate.
For the original word \((x,x+h,x+k,x+h+k)\), \(h,k>0\), the
five physical sum labels are
\[
 T_1=2x+h,\quad T_2=2x+h+2k,\quad
 U_1=2x+k,\quad U_2=2x+2h+k,\quad S=2x+h+k .
\]
The two \(h\)-books at the **same** height and palette have
sums \(T_1,T_2\); the two \(k\)-books have sums \(U_1,U_2\).
The remaining two endpoint pairs have the one common sum
\(S\), which is only **one** label. Write \(r_+(s)\) for the
ordinary ordered sum multiplicity. Fix any two distinct label
roles, with actual values \(s_1,s_2\), and impose
\(r_+(s_i)\ge H^{a_i}\), with fixed \(a_i>0\).
There is no requirement on the ordinary \(h,k,S\) dyads,
the smallest root, or the pair gcds. The original \(C_\perp\)
mask is retained in the source; all affine estimates are
positive upper bounds for it.

Put \(c_4(b)=(1/3-8b/3)_+\). For any fixed \(\xi>0\), on the
simultaneous affine-shape good event at the actual time,
\[
 \frac{Y_B(H)}{Q_B(H)}
 \ll H^{\,e+c_4(b)-2(a_1+a_2)+\xi}
       +H^{\,1/3-2\max(a_1,a_2)+o(1)}.                 \tag{*}
\]
The zero-\(Q\) case is empty. The bound allows any of the ten
role pairs, with a constant union cost. In particular,
one can use the two largest actual multiplicities among the
five labels after a fixed fine partition of their exponents.

**Actual addresses and proportional exceptions.** Each heavy
ordinary sum menu has size \(O(QH^{-2a_i})\): in a sum row
the identical/reversed ordered pairs account for at most
\(2r_+(s)\), so for \(r_+(s)\gg1\) its square is bounded
by a constant times its genuine nontrivial count in \(Q\).
This needs neither a diagonal \(N^2\) payment nor an
independent menu on another palette.

At fixed \((s_1,s_2)\) the original variables belong to an
empty integer fibre or to a translate of a primitive integer
line. The dot products of that direction with the four
root rows have absolute value \(1\) or \(3\), in particular
none is zero. Number the labels in the displayed order.
For pairs \(12,13,14,15,23,24,25,34,35,45\) the slopes can be taken
to be respectively
\[
 \begin{gathered}
 (1,-1,1,-1),\ (1,-1,-1,-3),\ (1,-1,3,1),\ (1,-1,1,-1),\\
 (1,3,-1,1),\ (-3,-1,-1,1),\ (-1,1,-1,1),\\
 (-1,-1,1,1),\ (-1,-1,1,1),\ (1,1,-1,-1).
 \end{gathered}
\]
For the pair \(T_1,T_2\) in particular the genuine transverse difference
is \(k=(s_2-s_1)/2>0\) (or the fibre is empty);
the forms are \(x,s_1-x,x+k,s_1+k-x\), and \(h=s_1-2x\).
There is no second time and no leaf-menu product.

On a fibre without proportional slot forms, divide their
fixed integer contents positively, dropping the corresponding
prime tests. The resulting four primitive nonproportional
forms have polynomial-size coefficients, with \(O(H)\)
possible consecutive indices after intersecting the physical
bounds. The uniform primitive affine cap above, weakened to
\(H^{c_4(b)+\xi}\), gives the first term of (*).
The two address ranges merely overcount the **same** actual
two-label set. They do not replace a joint probability.

If two slot forms are proportional on a fibre, let \(w_i,w_j\)
be their nonzero slopes and \(\ell_i,\ell_j\) their original
root functionals on \((x,h,k)\).
The nonzero linear functional \(w_i\ell_j-w_j\ell_i\)
annihilates the direction, so it is a linear combination
of the two fixed label rows. The proportional fibre
therefore satisfies \(c_1s_1+c_2s_2=0\). Both coefficients must
be nonzero on a nonempty positive fibre. For each pair of
slot roles this leaves at most one second address once the
first is fixed. Choose the thicker of the two actual sum
menus; any one physical root, counted in the full frozen
\(H^{1/3+o(1)}\) stock, determines the index on the fibre.
This gives the second term of (*), including degeneracies
where fixed-content division would have merged slots.

For instance, \(b\in[.089999,.090001]\), \(e=.758002\), and
\(a_1=a_2=.21330\) give exponents at most
\(-.001862+\xi\) and \(-.0932666\ldots+o(1)\).
Use \(Q_B\,d\nu/X_B\) on the good event, with pathwise integral
at most one. Charge the rare bad affine event to the original
\(Y_B\,d\nu/X_B\), also bounded (up to constant role factors)
by the original \(Q_B\,d\nu/X_B\). Thus the finite expected
normalized integral over the stated macro heights is
\(O(V^{-c})\) for some fixed \(c>0\), uniformly at each time
in this band. Bounded logarithmic marks are harmless. No event
common to several times, separate random denominator, or
hypothetical lower \(Q\) is used.

The two source-book sums here differ from the one native
center plus \((k,S)\) of §13 and from opposite-time clone
centers above. At the comparison point \(b=.09,e=.758\) and
actual \(h,k,S\) exponents all \(.212\), replacing the second
high address \(.21330\) by one of those ordinary axis floors
in the direct four-slot bound would leave a positive
exponent \(.0007333\ldots\). The thin-axis cutoff is
\(e-2(1/3-2b/3)=.2113333\ldots\); the whole-shore threshold
even without its macro/gcd debit is \(.756\). In the numerical
§19 one-anchor return, reselecting any of the three balanced
axes still leaves the limiting relative exponent
\(e-3(.212)-4b/3=.002\) even with free witness restoration;
the full-stock seed has a positive finite-order correction.
These compare the proved numerical routes, not unknown
constants in stronger deterministic caps or a claim that a
specified asymptotic sample occurs. The condition that two of
the **actual** five rows are thick is not forced. The rest of
this clock band and S01 remain open.
