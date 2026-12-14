# Quantitative joint start and a lower-amplitude projected endpoint

Independent support for the cubic cut. This concerns linear compensation
of a leading cubic phase, not the unrestricted scalar eighth moment.

Fix an integral cubic \(f\) of genuine degree three. For \(X\) of
\(n\) distinct integers in \([-M,M]\), put
\[
 L=\log n,\quad U=\log L,\quad E=L/U,\quad V=\log U,\qquad
 M_0=\max(M,n^2),\quad E_* = E+\log(M_0/n^2).
\]
All assertions below are for sufficiently large \(n\). Constants may
depend on \(f\); fixed constants in the height hypothesis may also
affect the threshold. We prove:

* If \(M\le n^{2+o(1)}\), there are absolute-for-\(f\) constants
  \(C_0,C_1\) and an order \(1\le k\le U^{C_0}\) with
  \[
  a_k=\int_{\mathbb T^2}
  \left|n^{-1}\sum_{x\in X}e(\alpha x+\gamma f(x))\right|^{2k}
  \,d\alpha\,d\gamma
    \le n^{-4}\exp(C_1 E_*).                                      \tag{1}
  \]
* For each fixed \(B_0\), if \(M\le n^2\exp(B_0E)\), there are
  constants \(B_1,c>0\) such that for any fixed complex
  \(|w_x|\le1\),
  \[
  \boxed{\ 
  \left|\left\{\gamma:\sup_{\alpha}
  \left|\sum_{x\in X}w_x e(\alpha x+\gamma f(x))\right|
       \ge n\exp(-L/U^{B_1})\right\}\right|
  \le n^{-2}\exp(-c E V).\ }                                      \tag{2}
  \]
  In (2) powers of \(U\) mean powers of \(\log\log n\), while
  \(V=\log\log\log n\). For every fixed \(\alpha_0>0\), the
  threshold in (2) is eventually lower than
  \(n\exp(-L^{1-\alpha_0})\), but the saving after \(n^{-2}\) is
  subpower, not the stronger fixed power at the latter threshold.

We use the original [four-chord proof](../checkpoints/original-zero-raw-four-chords.md),
the [projected high-set extraction](../checkpoints/original-projected-high-vertical-equivalence.md),
and the [return bridge](../checkpoints/original-return-bridge-bounded-pte.md).
The local support bound below is a quantitative implementation of the
first, not an appeal to its asymptotic \(o(1)\) as a rate.

## 1. Actual supports, with a quantitative loss under thinning

Write \(\Gamma(Y)=\{(x,f(x)):x\in Y\}\), and set
\(D=\log(n/|Y|)\) for nonempty \(Y\subset X\). Then uniformly
\[
 |5\Gamma(Y)-5\Gamma(Y)|\ge
       n^4\exp[-C(E_*+D)].                                       \tag{3}
\]
We may suppose \(D\le L/20\) and \(\log(M_0/n^2)\le L/100\):
otherwise make \(C\) large enough and the bound follows from
nonemptiness. Write \(m=|Y|\), \(H=2M_0\), \(\sigma=m^2/M_0\).
All integers for which a divisor bound is used in the four-chord
proof have height \(M_0^{O_f(1)}\), so their divisor counts are at
most \(\exp(C_f E)\), by the usual worst-case divisor bound.

Use the four-chord proof with
\[
 R=\sigma^{-4}\exp(C_2E),\quad P=\sqrt R,\qquad
 {\cal K}=\{pr:\ p\in[P,2P)\text{ prime},\ r\in[P,2P)\cap\mathbb Z\}.
\]
Choose \(C_2\) sufficiently large, and then \(C_3\) larger still.
Since \(8D+4\log(M_0/n^2)+C_2 E\le (0.44+o(1))L\),
\(R\ll m n^{-1/3}\); the diagonal subtraction in each raw
\(k\)-class is negligible. Summing the Cauchy lower bound
\(\gg m^2/k\) over \(k\in{\cal K}\) supplies
\(\gg m^2/\log(2R)\) incidences. Assume for contradiction
\[
                 |Z_4|\le H\sigma^5\exp(-C_3E),
\]
where \(Z_4\) is the genuine zero-raw vertical set \(2G-2G\)
for all positive physical chords \(G\) on \(Y\).
Equation (3) of the four-chord proof removes raw gaps with
multiplicity at least three at incidence cost
\(\exp(O_f(E))|Z_4|\). Removing every complementary divisor \(d\)
with a nonzero multiple in \(Z_4\) costs
\(\exp(O_f(E))R|Z_4|\), still negligible since
\(RH\sigma^5=H\sigma\exp(C_2E)=2m^2\exp(C_2E)\).
Both removals are on actual incidences. For a single surviving
complement \(d\le H/R\), the table \(B=\{(k,g_k)\}\) in that proof
thus has
\[
 m_B=|B|\gg \frac{\sigma R}{\log(2R)},\quad k\mid g_k,\quad
 |B-B|\ll R,\quad
 \frac{m_B}{R^{3/4}}\gg\frac{\exp(C_2 E/4)}{\log(2R)}.            \tag{4}
\]
The last estimate uses \(\sigma R^{1/4}=\exp(C_2E/4)\);
it is independent of the density loss \(D\).

For clarity, (4) also gives every quantitative margin in the
interpolation step. Primes of size \(P\) with \(b_p<O(R/m_B)\)
cost \(O(PR/m_B)=o(m_B)\); with the other primes a sample of
\(\lfloor P\rfloor\) points matches \(\gg m_B/\sqrt R\) distinct
primes on a positive fraction of targets, by the same
bounded-differences variance \(O(P)\). The polynomial can be
taken of degree \(s=O(R^{1/4})\) and coefficient height
\(\exp(O_f(s\log M_0))\) by using \(2\lfloor P\rfloor\)
monomials in the pigeonhole with that coefficient range.
Thus \(\log|Q(k,g_k)|=O_f(s\log M_0)\) if nonzero.
Its matched prime product has log
\(\gg(m_B/\sqrt R)\log(2R)\), which exceeds this bound:
relative to the degree the gain in (4) is exponential in \(E\),
while \(\log M_0/\log(2R)=O(U)\). Each line costs
\(\exp(O_f(E))\) points by \(k\mid g_k\) and the same Eisenstein
norm calculation on the actual slope. Each nonlinear
degree-\(j\) component has \(O(j\sqrt R)\) points by translation
Bézout and \(|B-B|\ll R\). Choosing \(C_2\) also large enough
that \(\exp(O_f(E))\ll\sqrt R\), all components together cover
only \(O(R^{3/4})\) points, a contradiction. No assertion on
individual large divisors of the raw gaps was used.

We have proved \(|Z_4|\ge H\sigma^5\exp(-O_f(E))\).
The second part of (1) of the four-chord proof follows with
these same constants: if there are enough distinct raw chords,
translate the vertical set by one chord for each first reading.
Otherwise its equation (3) and Cauchy give the stronger
\(H^2\sigma^2\exp(-O_f(E))\) total. Thus
\(|3G-2G|\ge H^2\sigma^6\exp(-O_f(E))\).
Since \(3G-2G\subset 5\Gamma(Y)-5\Gamma(Y)\) and
\(H^2\sigma^6=4m^{12}/M_0^4\), this proves (3).

## 2. A contracting genuine joint-return recurrence

Let \(\mu\) be uniform on \(\Gamma(X)\), \(a_u=\|\mu^{*u}\|_2^2\).
For any \(1\le u\le L/4\), the law \(\nu=\mu^{*2u}\) has
maximum atom \(\le a_u\) by Cauchy and
\(\int|\widehat\nu|^4=a_{4u}\). Write \(\rho=a_{4u}/a_u\le1\).
Truncate atoms below a sufficiently small inverse power of \(n\);
the support is polynomial in \(n\) uniformly for these \(u\),
and \(a_{4u}\) is at least the reciprocal of a polynomial support.
The omitted Fourier \(L^4\) norm is bounded by its small mass.
The triangle inequality in \(L^4\) therefore gives a dyadic
level \(W\) of atoms between \(s\) and \(2s\) with
\[
     s^4 E_+(W)\ge a_{4u}/O(L^4),\qquad s|W|\le1,\quad s\le a_u.
\]
Here \(E_+\) is the genuine additive energy; bounded level weights
are dominated by \(16s^4\) on every equality.
Using \(E_+(W)\le |W|^3\) gives
\[
 s|W|\ge(\rho/O(L^4))^{1/3},\quad
 |W|\le O(L^4)/a_{4u},\quad
 E_+(W)/|W|^3\ge \rho/O(L^4).
\]
Polynomial Balog–Szemerédi–Gowers in the integer vector group
gives \(B\subset W\) of doubling at most \((O(L^4)/\rho)^C\)
and \(\nu(B)\ge(\rho/O(L^4))^C\). Fix all but one root in the
original \(2u\)-word by averaging. A translate of \(B\) contains
\(\Gamma(Y)\) for at least \(n(\rho/O(L^4))^C\) actual roots.
Plünnecke–Ruzsa on the **fixed** ten terms bounds the support
in (3) by \(a_{4u}^{-1}\exp(O(\log L+\log(1/\rho)))\).
Consequently
\[
 d_{4u}\le C_4(E_*+d_u-d_{4u}),\qquad d_u=\log(n^4 a_u),         \tag{5}
\]
after absorbing \(\log L\) in \(E_*\). This uses the loss
depending on the actual density of \(Y\), not a uniform
asymptotic assertion on an increasingly sparse subset.

Rearrange to \(d_{4u}\le\vartheta d_u+O(E_*)\) with fixed
\(\vartheta=C_4/(1+C_4)<1\). Since \(d_1=3L\), iterate
\(J=O(\log U)\) times so \(\vartheta^J L=O(E)\).
All orders remain \(4^J\le U^{C_0}\ll L\). This proves (1);
no lower bound on a qualitative growth limit has been turned
into a uniform rate.

## 3. Variable amplitude on the actual projected angles

Suppose (2) fails indefinitely at its displayed height and
write \(\mathcal E\) for the measured high set,
\(A=\exp(-L/U^{B_1})\). Work along the countersequence.
Choose phases measurably by a countable dense list and rotate
each weighted sum to have real part at least \(An/2\).
The original projected high-set extraction gives \(X_0\subset X\),
\(|X_0|\ge An/4\), such that for every nonempty \(Y\subset X_0\)
there is a set of angles of measure at least \(A|\mathcal E|/8\)
on which its same chosen weighted average has real part \(A/8\).
This follows by taking the mean real part separately at every
root on \(\mathcal E\). The good angle subset need not be the
same for different \(Y\).

We still need a lower-return cap at the longer order. For the
uniform law of \(\Gamma(X_0)\) write \(a_u\) for the joint return,
and \(b_u\) for the raw \(x\)-return. Pass to a subsequence with
\(s_j=\lim -\log b_j/L\) for every fixed \(j\), and \(s=\sup s_j\).
Since \(|X_0|=n^{1-o(1)}\) and its original height is
\(|X_0|^{2+o(1)}\), the lower-only flattening in the projected
high-set proof gives \(X_1\subset X_0\) of full exponent with
\(|jX_1|\le n^{s+o(1)}\) for every fixed \(j\).
At its good angles Cauchy on the true linear Fourier rows gives
\(a_j(X_1)\ge n^{-2-s-o(1)}\) for each fixed \(j\)
(the modulus-one weights only decrease the unweighted equality
count). The qualitative equation (8) of the four-chord proof
then yields \(s\ge2\). Hence for any order \(t\to\infty\),
\[
                         b_t(X_0)\le n^{-2+o(1)},                 \tag{6}
\]
by \(b_t\le b_j\) for each fixed \(j\) eventually. This is the
only use of the flattening in this section. In particular no
growing-order bound on \(|tX_1|\) is used.

For \(X_0\) itself apply (1) to obtain \(k\le U^{C_0}\) and
\(a_k(X_0)\le n^{-4}\exp(O_{B_0,f}(E))\); changing from \(\log|X_0|\)
to \(L\) costs \(O(L/U^{B_1})\). Take
\(t=\lfloor U^{C_0+2}\rfloor\) and \(B_1=C_0+4\).
At its good angles the same Cauchy bound, now using
\(|tX_0|\le 1+2tM\), proves
\[
 a_t(X_0)\ge \frac{|\mathcal E|(A/8)^{2t+1}}{1+2tM}
       \ge n^{-4}\exp[-cEV-O_{B_0,f}(E)] .                     \tag{7}
\]
Indeed \(t\log(1/A)=O(L/U^2)=o(E)\); all actual weights can
again be discarded after integrating.

Use §§2.1–2.3 of the return bridge for the **unweighted** true
steps \(\Gamma(x)-\Gamma(x')\) in \(\mathbb Z^2\), with
\(\pi(x,v)=x\). Those steps use only lattice addition,
the genuine block law and its maximum atom, and a
homomorphic lower projection; the same proof gives a symmetric
convex progression \(P\), of rank \(O(h)\), carrying a translate
of at least
\[
 |X_0|\,\exp[-O(h\log(2h))]
 \quad\hbox{actual root readings}
\]
with vertical size at most
\[
 D_P\le \exp[B+O(D+h\log(2h))],\quad
 D=\log(a_k/a_t),\quad B=\log(b_t/a_t),\quad
 h=1+\log L+D/\log(t/k).
\]
These are the constructions before the final contradiction
of the return bridge; they do not require presupposing its
hypothesis \(B\ll cL\), which is specific to its original
third-coordinate application. Here (6)–(7) give
\(B\le(2+o(1))L\), \(D\le cEV+O(E)\), and
\(\log(t/k)\ge (2-o(1))V\). Thus rank \(O(h)=o(L)\),
\(h\log(2h)=O_f(cL)+o(L)\), and \(D_P\le n^{2+O_f(c)+o(1)}\).

To apply [exact-vertical cubic occupancy](../checkpoints/original-vertical-convex-occupancy-projected-cubic-spectrum.md),
append one integer coordinate of bounded range containing
the **true** \(x^2\) of every retained root. Use the direct
product of the address body and the interval \([-M^2,M^2]\).
The first lower reading is the original raw reading, the
second is the appended coordinate, and the third is the
original \(f\)-reading. Its exact vertical slice has at most
\(D_P\) distinct \(f\)-readings: both lower readings zero
imply the original raw read is zero. The chart rank only
increases by one. Occupancy gives
\(n^{1-O_f(c)-o(1)}\le D_P^{1/3} n^{o(1)}\), impossible for
a sufficiently small fixed \(c>0\). This proves (2).

**Limits.** The critical quantitative height \(M\le n^2\exp(B_0E)\)
is used in the amplitude conclusion, not just \(M=n^{2+o(1)}\)
without a rate. A threshold \(n^{1-\nu}\) with fixed \(\nu>0\)
would cost \(2t\nu L\) in (7), outside the bridge budget;
neither arbitrary quadratic compensation nor the main
scalar eighth moment follows. The two bridge coordinates,
and the appended square coordinate, are all genuine
integer readings.

## 4. Fixed-six starts for actual translated or tilted alphabets

These are independently useful restrictions where the growing order
can be avoided. They do **not** interchange a nearby score with an
exact score of the original cubic.

Let \(q^{\rm full}_6(u_1,u_2,u_3)\) be the law of the true
six-against-six differences \((\Delta x,\Delta x^2,\Delta f)\).
It has maximum at its origin, by Cauchy for two copies of the
same positive word. At \(M\le n^{2+o(1)}\), Schippa's
[quantitative cubic decoupling](../checkpoints/original-return-bridge-bounded-pte.md#3-quantitative-start-including-coarse-third-readings)
gives
\[
                  \|q^{\rm full}_6\|_\infty\le n^{-6}e^{O_f(E)} ,
\]
because exact equality of the three readings is equivalent to
equality of the first three power sums. Write \(b_6=\Pr(\Delta x=0)\).

* **Integer translations.** Define \(a_6(t)=\Pr(\Delta x=0,
  \Delta f(X+t)=0)\) with each original root translated by the
  same integer \(t\), but the polynomial \(f\) unchanged.
  Exactly on \(\Delta x=0\) the new score defect is
  \(\Delta f+3at\Delta x^2\). Each nonzero square defect is counted
  for at most one \(t\). Thus for every nonempty finite \(I\subset
  \mathbb Z\),
  \[
    \sum_{t\in I}\big(a_6(t)-q^{\rm full}_6(0,0,0)\big)\le b_6 .
  \]
  If \(b_6\le n^{-2}e^{O(E)}\), a family of \(n^2\) distinct
  translations has mean at most \(n^{-4}e^{O(E)}\), and for every
  fixed \(\eta>0\) its fraction above \(n^{-4+\eta}\) is at most
  \(n^{-\eta+o(1)}\). An ordinary raw fourth collision cap
  \(b_2\le n^{-2}e^{O(E)}\) suffices for this hypothesis.
  This result leaves the original \(t=0\) free to be exceptional.

* **Deterministic large-denominator tilt.** For reduced
  \(\lambda=u/v\), \(v>0\), the return for the pair
  \((x,f(x)+\lambda x^2)\) is a sum over
  \(\Delta x=0,\ v\mid\Delta x^2,\ 
  v\Delta f=-u\Delta x^2\). There is one physical third defect
  for each permitted second defect. Since
  \(|\Delta x^2|\le12M^2\), it is at most
  \[
                 (1+24M^2/v)n^{-6}e^{O_f(E)}.
  \]
  Hence \(v\ge n^2\) gives exponent four, and for
  \(v\ge n^{2+\eta}\) there is a fixed power improvement at
  critical height (until the full return floor). This uses
  neither raw spread nor a typical denominator. Setting a
  sequence of nonzero tilts arbitrarily close to zero does
  not establish the old exact collision bound: old words with
  nonzero square defect move to nonzero score, regardless
  of the real distance they move.

As a calibration, \(X=n[1,n]\) at height \(n^2\) and
\(f(x)=x^3\) has at most \(O_k(n^4)\) distinct positive
\(k\)-fold joint readings after undoing the two dilations.
So \(a_k\ge c_k n^{-4}\) for every fixed \(k\). The unrestricted
joint target cannot demand a strictly larger saving exponent
than four. A possible strengthening would instead pay
\(t=0\) after imposing true raw spread, or prove its exact
fixed-order \(n^{-4}e^{O(E)}\) starting bound
without such a condition.
