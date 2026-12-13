# Simultaneous exact translations of the original chord alphabets

**Proved in the critical low-fold model; not an unrestricted bound.** Fix
an integral cubic \(f\), \(M=n^{2+o(1)}\), and \(X\subset[-M,M]\) of size
\(n\). Let \(S=f(X)\) and assume \(|jS|\le n^{2+o(1)}\) for each fixed
\(j\). Write \(L=n^{o(1)}\) for a changing factor, uniform at fixed
exponents. Unlike an ordinary translation test which evaluates \(f\) at
arguments not necessarily in \(X\), every word below uses actual roots of
\(X\). The common displacement is a true integer **score** shift, not
a shift by which \(X\) is invariant.

For a bank of \(k\ge2\) independent primes \(p_i\asymp n^{\beta_i}\),
\(0<\beta_i<1\) fixed, choose disjoint dyads when exponents coincide.
Set \(D=\prod_i p_i\), \(\kappa=\sum_i\beta_i<2\), \(Q=n^2/D\). Define
\[
 C_i=\{f(x)-f(y)\ne0:x,y\in X,\ p_i\mid x-y\},\qquad
 R_i(h)=|\{(u,v)\in C_i^2:u-v=h\}|.
\]
For almost all bank tuples there are at least \(Q/L\) different nonzero
\(h\in D\mathbb Z\) with
\[
                         R_i(h)\ \ge\ |C_i|/L\qquad(1\le i\le k).       \tag{1}
\]
Each \(C_i\) has size between \(n^2/(Lp_i)\) and \(Ln^2/p_i\). Across
the bank there are \(n^{2-o(1)}\) distinct actual \(h\) with this
property for some tuple of primes. In particular if the first bank's
exponent is small, all those \(h\) have at least
\(n^{2-\beta_1-o(1)}\) true four-root difference representations.

If \(\kappa<1\), the same statements hold with the simultaneous extra
condition \(h=f(u)-f(v)\) for actual \(u,v\in X\).
For \(f(x)=x^3\) and primes \(p_i\equiv2\bmod3\), this anchor also
has \(D\mid u-v\), since cubing is a permutation modulo each \(p_i\).
Thus on every axis it participates in true six-root relations with
three actual raw-congruent chord pairs. No identity between the
individual raw gaps on different axes is inferred.

## 1. Quotient volume from fully independent ordinary primes

The elementary binary difference divisor bound gives
\(|\{(x,y)\in X^2:f(x)-f(y)=c\}|\le L\) for \(c\ne0\):
\(x-y\) divides \(c\) and after its choice one solves a quadratic.
At zero there are at most \(3n\) pairs. Thus the fourth moment is at
most \(Ln^2\) and \(Y=2S\) has size \(n^{2+o(1)}\) by Cauchy.
Every fixed signed fold has size \(\le Ln^2\) by the Ruzsa triangle
inequality with intermediary \(-Y\) and the given bounds on positive
folds.

The number of bank tuples is the product of the dyadic scales
up to subpower factors, and is thus between \(D/L\) and \(LD\). Moduli that
vary within the bank are denoted by the same letter \(D\) here;
a modulus has at most \(k!\) names. Summing the number of ordered
congruences of two elements of \(Y\) over this bank, a nonzero integer
difference of polynomial height occurs for divisor-many moduli.
The bank average is consequently at most
\(L(|Y|+|Y|^2/D)\). By Markov and Cauchy, at almost every tuple,
\(|Y\bmod D|\ge D/L\). The losses can decrease to zero in exponent
slowly enough; this elementary argument is for independent ordinary
factors, not a claim about independent powers sharing primes.

Put \(Z=2S-2S\). Add one representative of each occupied class of
\(Y\bmod D\) to elements of an arbitrary single class of \(Z\bmod
D\). This operation is injective in both choices and lands in \(Z+Y\).
It follows, **uniformly over translations** at every good tuple, that
\[
                        |Z\cap(a+D\mathbb Z)|\le LQ.                    \tag{2}
\]
For each \(p_i\), Cauchy in the true raw residue classes gives at least
\(n^2/p_i-O_f(n)\) ordered nonzero score chords. Factorization converts
this to \(|C_i|\ge n^2/(Lp_i)\). The converse follows from the
[all-grid theorem](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md);
alternatively it follows for almost all individual bank primes by
summing divisors of nonzero raw differences. A union bound suffices
for the latter variant. With that variant the argument only
requires polynomial height, not the critical exponent two.

## 2. A single Cauchy argument over all actual cells

Write \(B_{ij}=C_i\cap(j+D\mathbb Z)\). Only \(D/p_i\) of these cells
may be nonempty. Fix one nonempty actual cell on each axis. On their
product consider the integer map
\[
                   (b_1,\ldots,b_k)\longmapsto
                           (b_1-b_2,\ldots,b_1-b_k).
\]
Each coordinate lies in \(Z\) and a fixed residue class, so by (2)
the image has cardinality at most \((LQ)^{k-1}\). Two tuples agree
in their images precisely when the coordinatewise shifts all equal
the same \(h\). Therefore
\[
             \sum_h\prod_i r_{B_{ij_i}-B_{ij_i}}(h)
              \ \ge\ \frac{\prod_i|B_{ij_i}|^2}{(LQ)^{k-1}}.
\]
Sum over *all* cell tuples. A shift divisible by \(D\) stays within
each cell, and every other shift contributes zero. Hence
\[
 \sum_{D\mid h}\prod_i R_i(h)
 \ \ge\ (LQ)^{1-k}\prod_i\sum_j|B_{ij}|^2
 \ \ge\ \frac{Q}{L}\prod_i |C_i|.                                     \tag{3}
\]
The last inequality is Cauchy over \(D/p_i\) cells and the lower
bound on \(|C_i|\). These are unweighted distinct score alphabets;
choosing a genuine representation for each score gives bona fide
ordered records and requires no model section.

The zero displacement contributes exactly \(\prod_i|C_i|\),
negligible as \(Q\ge n^{2-\kappa-o(1)}\). All possible displacements
lie in the at most \(LQ\) elements of \(Z\cap D\mathbb Z\); always
\(R_i(h)\le |C_i|\). The part where any one \(R_i(h)\) is below a
sufficiently small subpower multiple of \(|C_i|\) is negligible in
(3). This proves (1). Any fixed nonzero \(h\) has divisor-many
possible moduli \(D\) and at most \(k!\) names per modulus, proving
the distinct count across the bank.

## 3. Adding one actual two-root anchor

Fix \(s_0\in S\). Repeat the preceding cell argument with the
extra alphabet \(S-s_0\subset S-S\), still using (2).
Its sum of squared \(D\)-cell occupancies is at least \(|S|^2/D\ge
Q/9\), so the extra image factor \(LQ\) does not change the lower
bound \(Q\prod_i|C_i|/L\). The zero displacement now costs
\(|S|\prod_i|C_i|\), and is negligible only when \(\kappa<1\)
in this argument. Each nonzero displacement has at most \(L\) anchor
representations by the binary divisor bound; this allows the same
pruning and counting of distinct shifts. In particular one cannot
assume the anchoring survives for \(D>n\) from this proof.

**Remaining test.** A common displacement of score alphabets in
(1) is not a supplied shorter list of raw root differences, a short
ordinary translation inside \(X\), or a nonzero phase on the original
eighth-moment winner. Without one further true transfer the sharp
scalar fifth-scale bound and the global near-six contradiction remain
open.


## 4. Deep product banks and simultaneous genuine cubes

**Independent prime powers.** Write \(D=\prod_i p_i^{a_i}\), with
\(a_i\) fixed and \(\sum_i a_i\beta_i<2\). The translated cap (2)
still holds for almost all tuples. Induct on the existing good product
\(R\). The same representative argument gives the cap \(Ln^2/R\)
on every fibre of \(Y\) and of every fixed signed fold. Hence \(Y\)
has at least \(R/L\) fibres of cardinality between \(n^2/(LR)\) and
\(Ln^2/R\). After translating and dividing by \(R\), each is a
polynomial-height integer set with subpower doubling: its doubled
set comes from a single residue fibre of \(2Y\). Apply the
[typical power projection theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md)
to each fibre and an independent new prime \(q\), using that
\(q^a\ll n^2/R\) in exponent. Its exceptional proportion is uniform
over all these fibres (otherwise select a violating sequence in that
theorem). By Fubini and Markov, almost every new \(q\) has
\(q^a/L\) projected values in at least \(R/L\) of the fibres.
Coprimality with \(R\) gives \(|Y\bmod Rq^a|\ge Rq^a/L\).
The per-tuple bounds of §§2–3 now apply unchanged. The number of
tuples is only \(n^{\sum_i\beta_i-o(1)}\); across the bank the
distinct-divisor count is accordingly
\(n^{2-\sum_i(a_i-1)\beta_i-o(1)}\), not \(n^{2-o(1)}\).

**Common actual cubes.** For every fixed dimension \(d\ge1\)
and good \(D<n^{2-\epsilon}\), there are at least \(Q^d/L\)
direction vectors \(\boldsymbol h=(h_1,\ldots,h_d)\in(D\mathbb Z)^d\)
with no nontrivial \(\{-1,0,1\}\)-relation, such that every
\(C_i\) contains an actual cube of these directions. In fact the
same fixed integer offsets \(\tau_i\) work for at least \(Q/L\)
basepoints \(c\) per vector:
\[
                    c-\tau_i+\sum_{j=1}^d\omega_j h_j\in C_i
             \quad(\omega\in\{0,1\}^d,\ 1\le i\le k).
\]
We can require \(C_4(h_j)\ge n^2/L,\ C_8(h_j)\ge n^6/L\)
for each direction; here \(C_{2j}(h)\) counts the true displacement
\(h\) between two \(j\)-fold scores. When \(D<n^{1-\epsilon}\),
we can in addition require each \(h_j=f(u_j)-f(v_j)\) on actual
\(u_j,v_j\in X\). The Boolean cube argument below is from the
secant-algebra branch (with the multiple-anchor extension).

For each \(i\), choose one \(D\)-cell of \(C_i\) of size \(\ge Q/L\).
The difference-vector map in §2 has an image of size
\(\le(LQ)^{k-1}\), so some exact difference vector gives a true
common intersection \(C=\bigcap_i(B_i+\tau_i)\) of size
\(\ge Q/L\) in one \(D\)-cell. All folded sets and translated cell
bounds below use a single fixed larger signed fold, e.g.
\(6S-6S\), in place of \(Z\); the representative proof is unchanged.

Take the fixed anchor alphabets \(Y=2S\) and
\(J=\{u:C_4(u)\ge n^2/L_0\}\), with \(L_0\) large enough among
subpower factors that \(|J|\ge n^2/L\). This follows from
\(\sum_u C_4(u)=n^4\), \(C_4(u)\le Ln^2\), and support of size
\(\le Ln^2\). To obtain the additional two-root assertion, also
take \(S-s_0\) as an anchor alphabet. For each alphabet \(A\)
let \(R_A(h)=r_{A-A}(h)\) and \(\Sigma_A=\sum_{D\mid h}R_A(h)\).
For \(A=Y,J\), \(\Sigma_A\ge Q|A|/L\) by Cauchy in the
\(D\)-cells; for \(A=S-s_0\) it is at least \(Q/L\).
Write \(w(h)={\bf1}_{D\mid h}\prod_A R_A(h)\), \(N_w=\sum_h w(h)\).
The all-cell Cauchy argument gives
\[
 \frac{\prod_A\Sigma_A}{(LQ)^{s-1}}
     \le N_w\le \frac{L\prod_A\Sigma_A}{Q^{s-1}},
 \qquad s=\#\{A\}.
\]
For the upper bound, use \(LQ\) possible shifts, \(R_A(h)\le|A|\)
for \(Y,J\), and in the optional \(S-s_0\) case use
\(R_{S-s_0}(h)\le L\) off zero. Its single zero term is harmless
as \(Q\gg n^{1+\epsilon/2}\). With \(\nu=w/N_w\), this proves
\(\nu(h)\le L/Q\) off zero and \(\nu(0)\le L/Q\) (or \(\le
Ln/Q\) with the extra anchor).

For any \(U\subset C\), insert \(U\) as one additional alphabet
before making the cellwise Cauchy calculation. Its one cell gives
\(|U|^2\) in the numerator, while the extra image factor is \(LQ\).
After normalization,
\(\sum_h\nu(h)r_{U-U}(h)\ge |U|^2/(LQ)\).
With independent \(\nu\)-draws, let \(U_j\) be the set of bases
whose whole \(j\)-cube lies in \(C\). Since
\(U_{j+1}=U_j\cap(U_j-h_{j+1})\), Jensen gives
\(\mathbb E|U_d|\ge Q/L\).
It is harmless to delete any draw with \(R_Y(h)<|Y|/L'\) or
\(R_J(h)<|J|/L'\), choosing a sufficiently large subpower factor
\(L'\): the probability of such a draw is at most \(L/L'\) by
the upper bounds on the other factors and the support of size \(LQ\).
A nontrivial \(\{-1,0,1\}\)-relation between the directions costs
at most \(O_d(\max_h\nu(h))\) by conditioning all but one draw;
in particular the zero-return events are paid. Since
\(|U_d|\le LQ\), the surviving expectation is still \(\ge Q/L\).
The event \(|U_d|\ge Q/L\) after another subpower enlargement has
probability at least \(1/L\). For nonzero directions, every tuple
has probability \(\le(L/Q)^d\); hence there are at least \(Q^d/L\)
different direction vectors.
Finally \(R_Y(h)\le C_4(h)\) and
\(C_8(h)=(C_4*C_4)(h)\ge(n^2/L_0)^2R_J(h)\).
These are true Fourier coefficients in the integer score
displacement, not estimates for the angular shift \(H\).

**A simultaneous shallow raw chart inside these cubes.** In the
critical height regime, keep \(p_i<n^{1/2-\epsilon}\) and assume
\(a_i\ge3\). One may relabel each anchor chord by a chosen actual
\((x,y)\) and make its \(r_i=x\bmod p_i=y\bmod p_i\) fixed
throughout the cube for each axis. The quantitative sufficient
condition is
\[
 P^{2^d}\le Q n^{-\epsilon},
 \qquad P=\prod_i p_i ,
\]
with the stronger \(P^{2^d}\le (Q/n)n^{-\epsilon}\) if the
two-root direction anchor is included. To see this, first restrict
\(C_i\) to chords with \(p_i\nmid f'(x)\) and
\(p_i^2\nmid x-y\). The discarded chords with \(p_i^2\mid x-y\)
are \(\le Ln^2/p_i^2\) by the all-grid theorem. For most \(p_i\)
there are at most \(Ln/p_i\) roots satisfying \(p_i\mid f'(x)\),
by divisor averaging after omitting the fixed \(O_f(1)\) zeros of
\(f'\); their total same-class pair count is \(\le Ln^2/p_i^2\), including the \(O_f(n)\) pairs touching a fixed exact zero.
Choose a real chord for each remaining score. Colour the aligned
intersection \(C\) by the \(k\) raw residues of its chosen chords.
Retain a genuine colour fibre of size \(\ge Q/(LP)\).
The Jensen lower bound weakens to \(Q/(LP^{2^d})\).
The foregoing atom and deletion bounds, with thresholds weakened
by a fixed power of \(P\) if needed, kill degeneracies under the
displayed margins while preserving a nonzero expectation. In this
shallow variant we do not claim subpower-optimal counts or
subpower-relative \(C_4,C_8\) popularity after the colour cost.

In such a cube each actual \(p_i\)-chord has \(x=r+p t,\ y=r+p u\),
with the same \(r,p\) for that axis. Its exact score \(c_\omega\)
is fixed modulo \(p^3\), since every \(h_j\) is. The linear coefficient
\(L_r=f'(r)\) is a \(p\)-unit, so \(t-u\) has a fixed nonzero
residue \(d_0\bmod p\). Write \(t-u=d_0+p v\),
\(B_r=3\operatorname{lc}(f)r+[X^2]f\). The real integer
Taylor expansion gives on every physical vertex the **same** affine
carry test
\[
            L_r v + B_r d_0(2t-d_0)
                 \equiv \frac{c_\omega/p-L_r d_0}{p}\pmod p.
\]
The right side is an integer and is independent of the vertex modulo
\(p\). This is a simultaneous chart for actual rooted chords, not
a statement that the first digit \(t\bmod p\) itself is affine on
the Boolean cube, nor that the true raw carry vanishes.


**A genuine unit two-face is forbidden in the doubled raw chart.**
Suppose \(p>3\), \(L_r=f'(r)\), \(d_0\), and
\(6aL_r-8B_r^2\) are all units modulo \(p\), with \(a\) the leading
coefficient. The last polynomial in \(r\) is nonzero with at most
two exceptional residues for all large enough \(p\). In one true
score parallelogram whose four scores are fixed modulo \(p^4\),
assume both raw readings \(t_\omega,u_\omega\) are affine in the
two Boolean variables **modulo \(p^3\)**. Let their respective
increments be \(\alpha_i,\beta_i\). The preceding affine carry
identity gives
\[
 \alpha_i\equiv\beta_i\pmod p,\qquad
 \alpha_i-\beta_i\equiv-2B_r d_0 p\,\alpha_i/L_r\pmod{p^2}.
\]
The four true cubic scores must have zero second face as integers.
Computing it modulo \(p^4\) on the hypothesized raw affine
readings gives
\[
 \Delta_{12}c\equiv
       p^3d_0\alpha_1\alpha_2(6a-8B_r^2/L_r)\pmod{p^4}.
\]
Indeed the linear parts cancel; the quadratic difference is
\(2B_rp^2(\alpha_1\alpha_2-\beta_1\beta_2)\) and the cubic
second difference modulo \(p\) after division by \(ap^3\) is
\(6d_0\alpha_1\alpha_2\). This is a contradiction when both steps
\(\alpha_i\) are units. The same argument includes a genuine
score three-term progression with a repeated unit direction.

Equivalently, at fixed \(c\bmod p^4\) unit Hensel gives the unique
\(u\bmod p^3\) at each \(t\bmod p^3\), of the form
\[
 u=t-d_0+p(A t+B_0)+p^2(C_2t^2+C_1t+C_0)\pmod{p^3},\qquad
 A=2B_r d_0/L_r,\quad C_2=d_0(3aL_r-4B_r^2)/L_r^2\pmod p.
\]
The leading coefficients come from the \(t\)-coefficient at order
\(p\) and \(t^2\)-coefficient at order \(p^2\) in the true chord
equation. The graph is consequently a linear normalization of
\((t,\bar t^2)\) in \(\mathbb Z/p^3\times\mathbb F_p\).
Adding this raw graph to the score alphabet costs up to \(p^4\)
in pair projection. The score cube supplier above does not
also supply affine readings in this raw graph with unit steps:
a general pair-energy lower bound pays \(p^4\), whereas the
raw faces with a vanishing direction modulo \(p\) may already
absorb that lower bound. No missing relative equidistribution
or exact raw linearity is assumed here.


### A genuine fifth-scale calibration of the missing raw implication

The restriction on simultaneous raw affine readings cannot be inferred
just from a true score cube, even with actual distinct roots and
unit initial raw steps. Here is an infinite family for **one fixed**
integral cubic. It is a fifth-scale calibration, not a counterexample
to the desired upper bound or a positive-proportion near-six stock.

The positive dyads \((15391,12940)\) and \((11399,1262)\) have
the same difference of cubes. For an exact derivation use
\(w=1281,\ y=-14129,\ v=-1541\) in
\(13y^2-19v^2=1554w^2\), giving the equal sums of cubes
\((13w+y)^3+(13w-y)^3=(19w+v)^3+(19w-v)^3\), then divide
all roots by two and rearrange. Denote the gaps by \(g_1,g_2\)
and doubled centres by \(T_0,T_1\), respectively. With \(p=7\),
\(g_1\equiv g_2\ne0\pmod p\),
\(T_1\equiv-T_0\not\equiv0\pmod p\), \(p\Vert(g_2-g_1)\), and
\[
                         A_*=g_2T_1-g_1T_0>0,\qquad p\nmid A_* .
\]

Set \(l_0=2g_1,\ l=l_0+4g_1p^4m\) for positive integers \(m\),
and put
\[
 u=p^2,\quad d=A_*(l-l_0)/(2g_1),\quad s=u+d,\quad
 v=s(lT_0+s)/u,
 \qquad (R_1,R_2,R_3)=(v+u,lT_0+2s,v-u).
\]
The centres are integers of the correct parity for gap \(lg_1\),
all congruent to \(lT_0\bmod p^2\), and satisfy
\((lT_0)^2+R_1^2=R_2^2+R_3^2\). Select three actual dyads with
gap \(lg_1\) and doubled centres \(R_1,R_2,R_3\). For the fourth,
use the second taxicab dyad scaled by \(l\), in place of the
first with centre \(lT_0\). The resulting signed raw moment
differences are
\[
               \Delta_1=(g_2-g_1)l,\quad
               \Delta_2=A_*l l_0,\quad \Delta_3=0 .
\]
The second identity uses \(lT_0+R_1-R_2-R_3=-2d\). Now multiply
all eight roots by \(p\) and use the fixed cubic
\[
             f(x)=x^3+b x^2+Lx,\qquad
                 L=-p b A_*l_0/(g_2-g_1).
\]
First choose \(b\) to clear the denominator, making \(L\) a
\(p\)-unit; one can keep \(b\) a \(p\)-unit because
\(p\Vert(g_2-g_1)\). A further \(p\)-unit multiplier of \(b,L\)
can avoid \(3L-4b^2\equiv0\bmod p\).
Then \(p^3\Delta_3+p^2b\Delta_2+pL\Delta_1=0\) is the true
score face. All four scores agree modulo \(p^4\): this holds for
the three unchanged gap dyads and the replaced gap dyad by the
centre congruence, and replacing it changes the score by
\(p^2b A_*l(l-l_0)\), divisible by \(p^4\).
The two roots of each actual chord have raw class \(r=0\bmod p\)
and common unit normalized gap modulo \(p\).
The three unchanged first-root readings \(t=x/p\) agree modulo
\(p\), whereas the replaced first root differs. Put the replaced
vertex at \(00\), the \(R_1\) chord at \(11\), and the other two
at \(10,01\); then both initial \(t\)-steps are \(p\)-units and
the raw face is nonzero modulo \(p\). All eight actual roots are
positive and distinct for large \(m\): the two quadratic-size
centres differ by the fixed \(2u\) and avoid equality between
opposite endpoints except possibly when \(lg_1=u\); the linear
\(R_2\) centre has nonzero constant correction
\(2u-A_*l_0/g_1\), and the replaced pair is purely linear in \(l\).

The largest root is \(\asymp l^2\). Adjoin these eight roots to
\([1,l]\cap\mathbb Z\). The full interval has scalar eighth moment
\(l^{5+o(1)}\), by the cubic case of
[Hua's lemma](https://www.math.purdue.edu/~twooley/2023ant/2023antnotes.pdf#page=17)
and Cauchy on its fourfold score set of size \(O_f(l^3)\).
Adding eight roots preserves both bounds (positivity of the
count for the lower bound and the \(L^8\) triangle inequality for
the upper bound). Thus the failure of raw affineness occurs on
actual fifth-scale critical hosts without claiming that this
tiny calibration carries their moment.


### The calibration also exists for pure cubing and a growing prime

Take arbitrarily large primes \(p\equiv1\bmod(4\cdot13\cdot19)\);
there are infinitely many by Dirichlet, and quadratic reciprocity
makes \(19/13\) a square modulo each. Let \(k_0\) be a square root.
Use the lattice \(a\equiv k_0 b\bmod p\) in \(\mathbb Z^2\),
of determinant \(p\). A nonzero vector has
\(w=13a^2-19b^2\) nonzero and divisible by \(p\); hence its
norm is at least a fixed constant times \(\sqrt p\).
Minkowski's second theorem gives two independent vectors of norm
\(O(\sqrt p)\), so this lattice has covering radius \(O(\sqrt p)\).
Use a target sufficiently far inside the cone
\(9<a/b<11\) to find \(a,b\asymp\sqrt p\) there.
Then \(w\asymp p\), \(p\Vert w\), and \(b\) is a \(p\)-unit,
for sufficiently large \(p\).

Put \(t=38b-286a,\ y=11w+at,\ v=w+bt\). Substitution gives
\(13y^2-19v^2=1554w^2\). Thus the positive dyads
\[
             (13w-y,\,19w-v),\qquad(19w+v,\,13w+y)
\]
have the same difference of cubes. Write \(g_1,g_2\) for their
gaps and \(T_0,T_1\) for their doubled centres:
\[
    g_1=-16w+(b-a)t,\quad g_2=-4w+(b-a)t,\quad
    T_0=20w-(a+b)t,\quad T_1=44w+(a+b)t,\quad
    A_*=g_2T_1-g_1T_0 .
\]
All of \(g_i,T_i\asymp p\), \(A_*\asymp p^2\);
\(p\Vert g_2-g_1\), \(g_1\equiv g_2\) is a unit, and
\(T_0\equiv-T_1\ne0\bmod p\). In checking these residues,
\(t\not\equiv0\bmod p\) outside finitely many primes since
\(13k_0^2=19\) and \(286k_0=38\) have no common rational root.
Consequently \(A_*\) is a \(p\)-unit. We also use
\(g_1/(6w)>1/2\) uniformly on the chosen cone.

Fix any depth \(j\ge4\), set \(\lambda=p^{j-2}\),
\(W=(g_2-g_1)/p,\ C=2W,\ l=T_0 C^2,\ A_0=T_0C\). Thus
\(W,C\asymp1\), \(l,A_0\asymp p\), and \(lT_0=A_0^2\).
Take the genuine square completion
\[
 d=-\lambda^2 C^2,\quad u=\lambda C(A_0+\lambda C),\quad
 s=u+d=\lambda C A_0,\quad v'=A_0^2 .
\]
Here \(v'=s(lT_0+s)/u\), so
\(R_1=v'+u,\ R_2=lT_0+2s,\ R_3=v'-u\) satisfy
\((lT_0)^2+R_1^2=R_2^2+R_3^2\) and are all congruent to
\(lT_0\bmod\lambda\), with the required parity.
Use gap \(lg_1\) on these three dyads and replace the \(lT_0\)
dyad by the second original taxi dyad scaled by \(l\).
The resulting raw face has
\[
 \Delta_1=(g_2-g_1)l,\qquad
 \Delta_2=A_*l^2-2g_1 l d,\qquad \Delta_3=0.
\]
Put \(r=(2g_1d-A_*l)/W\), an integer and a \(p\)-unit because
\(W\mid l,d\) and \(p\nmid A_*lW\).
Then \(\Delta_2=-r\Delta_1/p\), so the actual pure cube face
on roots \(x'=r+px\) is zero by
\(p^3\Delta_3+3rp^2\Delta_2+3r^2p\Delta_1=0\).

The three unchanged scores and the old \(lT_0\) score agree
modulo \(p^j\) by the centre congruence modulo \(\lambda\).
Replacing that old chord changes the score by
\(6r p^2g_1 l d\), also zero modulo \(p^j\).
The normalized raw gap is a unit, while the three unchanged
first-root readings agree modulo \(p\) and the replaced first
root differs. Thus the score face has two \(p\)-unit initial
raw directions, but the actual raw face is not affine.

All eight actual roots are negative of order
\(p\lambda^2=p^{2j-3}\) before a common sign reflection:
\(r=-p\lambda^2 C^2(g_1/(6w))+o(p\lambda^2)\),
while the centres of the extreme chords are
\(\pm\lambda^2 C^2+o(\lambda^2)\); their two endpoints have
half those leading offsets. The ratio \(g_1/(6w)>1/2\)
puts all real roots on the same strict negative scale.
The \(R_2\) centre has order \(\lambda p\), distinct in scale
from the replaced centre of order \(p^2\), so all eight roots
are distinct. Reflect to positive roots; this flips all scores
and raw digits' signs, preserving the checked properties.
Adjoin the eight to \([1,\lfloor\sqrt M\rfloor]\cap\mathbb Z\).
The same Hua and triangle argument gives
\[
           M\asymp p^{2j-3},\qquad
           n\asymp\sqrt M,\quad T_8=n^{5+o(1)},\qquad
                         p\asymp n^{2/(2j-3)} .
\]
In particular at depth four, \(p\asymp n^{2/5}\).
Only a local original face is calibrated; no real winner mass
or availability of simultaneously affine raw readings is asserted.


### Distinct raw lift digits can also be prescribed

Here is a separate elementary local-to-integer calibration, without
the optimal prime/height relation of the preceding construction.
For every fixed \(j\ge4\) and sufficiently large \(p\), one can
specify **all four different** first-root digits modulo \(p\),
while also making the eight absolute raw residues modulo \(p^2\)
distinct. Its height is \(\le p^{10j+O(1)}\); it too is a local
physical face, not a near-six inventory assertion.

Choose physical trial residues \(x_i=1+pt_i\), with
\(t_i=0,3,10,6\) in sign order \(+,-,+,-\).
Unit Hensel gives \(y_i\equiv1\bmod p\) with
\(x_i^3-y_i^3\equiv3p\bmod p^{j+1}\), so
\((x_i-y_i)/p\equiv1\bmod p\).
Let \(a_i^0=(x_i+y_i)/2\) and let \(b_i^0\) be the
*signed* half-gap (all as local readings); the sign determines
which order of the two output roots is the true positive chord.
Each \(\beta_i^0=b_i^0/p\) is a unit. They satisfy the residue
of the desired face equation
\[
                     3\sum b_i^0(a_i^0)^2+\sum (b_i^0)^3
                            \equiv0\pmod {p^{j+1}} .
\]
Choose integers \(b_1,b_3>0,\ b_4<0\) representing their prescribed
residues modulo \(p^{j+1}\), all of real absolute size \(\asymp D=p^{j+1}\).
Since \(-\beta_2^0/(b_1/p)\equiv1\bmod p\), take its Hensel square
root \(\kappa_0\equiv-1\bmod p\) modulo \(p^j\).
Choose a rational \(\kappa\in[2,3]\) of height \(O(p^j)\)
with that residue: use denominator \(p^j+1\) and choose the numerator
in the interval of length \(p^j+1\) giving that real range.
Set the **actual** \(b_2=-b_1\kappa^2\), which has the required
residue modulo \(p^{j+1}\).

The quadric is now split in \(a_1,a_2\). Set
\(U=a_1-\kappa a_2,\ V=a_1+\kappa a_2\), and solve it exactly by
\[
                      V=-\frac{b_3a_3^2+b_4a_4^2+\frac13\sum_i b_i^3}
                                       {b_1 U}.
\]
Choose integers \(U,a_3,a_4\) agreeing with
\(a_1^0-\kappa a_2^0,a_3^0,a_4^0\bmod p^j\).
Choose their real sizes near \(D,50D,1000D\), respectively,
in intervals of length \(D\). This guarantees \(V\gg1000D\),
positive, so \(a_1=(V+U)/2,\ a_2=(V-U)/(2\kappa)\) have
distinct much larger positive sizes and stay well away from
each of \(a_3,a_4\). All rooted \(a_i\pm b_i\) are then positive
and different. Since \(U\equiv2\bmod p\), dividing the local
quadric by \(p\) proves \(V\equiv a_1^0+\kappa a_2^0\bmod
p^j\). Every actual \(a_i\) is \(p\)-integral with the expected
residue. The true score face holds by the exact formula, and
the scores still agree modulo \(p^{j+1}\) (a change of \(a_i\)
modulo \(p^j\) alters the score by a multiple of \(p^{j+1}\)).
Clear denominators by a \(p\)-unit of size \(p^{9j+O(1)}\):
one may use a divisor of
\(6(p^j+1)^6 b_1 U\,\operatorname{num}(\kappa)\).
After scaling the rooted coordinates the score face is
still exact by homogeneity. The first digits are still all
distinct, their signed face is still nonzero (it was \(1\bmod p\)),
and the second-root digits are disjoint from them, because they
are the first digits minus one before the common \(p\)-unit
scaling. This supplies actual positive pure-cube records with
no raw modulo-\(p^2\) clone. The same fifth-scale filler argument
applies, but does not improve the prime exponent of the preceding
explicit family.
