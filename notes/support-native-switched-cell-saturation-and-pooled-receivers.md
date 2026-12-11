# A genuine switched four-pair saturation cell, and two bank bounds

This concerns the original same-prime score cells, not new auxiliary primes.
Notation agrees with [the exact switch, §2](https://github.com/Su-long-ai/math/blob/43820fda/notes/support-rectangle-direct-angular-gram-and-late-score-rank.md).
The aim would be a bank bound smaller than the original $T/P^2$ per prime
when $T\gg n^{5+\delta}$, $p\asymp P=n^{1+\beta}$, $\beta<\delta$.
The observations below do not give that bound for the unrestricted stock.

Write $L=M^{o(1)}$ at polynomial height. At a prime $p$, work on an
actual cleaned score alphabet $A_p\subset A$ (the map $x\mapsto f(x)\bmod p$
is injective). A binary pair here is an ordered physical pair with a
noncentral score $u=f(x)+f(y)$; $b_p(u)$ is its multiplicity, at most $L$
by the usual binary divisor bound. A bound established below for counting
measure applies also to any such actual pair occurrence weights in $[0,1]$.
Put $B_{r,p}=\{(x,y): f(x)+f(y)\equiv r\bmod p\}$, with the same
noncentral restriction. In the switch
\[
 q_{k,r}=\sum_{u\equiv r\bmod p} b_p(u)b_p(u+k),\qquad
 \rho_p(c,k)=\sum_u b_p(u)b_p(u+k)b_p(u+c)b_p(u+c+k),
\]
$k$ is a multiple of $p$ on the marked stock. In particular
$E(B_{r,p})=\sum_k q_{k,r}^2$, with the sum here restricted to $p\mid k$.

## 1. A proper all-positive-alphabet example that saturates a true cell

Let $0<\beta<1$ be fixed, choose an arbitrarily large prime $p\equiv1\bmod3$
with $p\asymp n^{1+\beta}$, and let $a^2-ab+b^2=p$ with positive
$a,b\asymp\sqrt p$. The norm representation follows by splitting in the
Euclidean Eisenstein integers. Multiplying a factor by a unit puts its
argument in $[30^\circ,90^\circ]$ in the $1,\omega$ basis ($\arg\omega=120^\circ$),
so both coordinates have size comparable to $\sqrt p$. In particular
$a\ne b$ because $p$ is not a square. Work with $f(x)=x^3$.
Consider the two real ordered raw pairs
\[
 U_t=(at-b^2,\ bt+a^2),\qquad V_t=(at+b^2,\ bt-a^2)
\]
and write $u_t=f(U_{t,1})+f(U_{t,2})$, $v_t=f(V_{t,1})+f(V_{t,2})$.
This is a regrouping of the cubic identity in [Choudhry, *Integers* 24
(2024), A26, equation (2)](https://math.colgate.edu/~integers/y26/y26.pdf#page=2);
direct expansion gives the entire identity used here:
\[
 u_t=(a^3+b^3)(t^3+3abt)+(a^6-b^6),\qquad
 v_t=(a^3+b^3)(t^3+3abt)-(a^6-b^6).
\]
Thus $k=u_t-v_t=2(a^6-b^6)\ne0$ and
\[
 a^3+b^3=(a+b)p,\qquad
 v_p(k)=1,\qquad
 u_t\equiv v_t\equiv0\bmod p .
\]
Indeed $a,b,a+b$ are units mod $p$, $a^3\equiv-b^3$, and $p>3$.

Take $t$ in a length $C n$ integer interval at $t_0\asymp n^2/\sqrt p$,
for a sufficiently large absolute $C$. This interval has length $<p$
and all four roots are positive of size $\asymp n^2$. It contains
$m=\lfloor n/4\rfloor$ parameters such that all $4m$ cube scores
are distinct mod $p$. In fact, equality between any two of the four
within-parameter cubic polynomials is nonidentical mod $p$: for different
slopes the leading cube terms are opposite; for equal slopes the shift
difference gives a nonzero quadratic coefficient. These exclude $O(1)$
parameters. A chosen $t$ excludes only $O(1)$ other $t'$ from all sixteen
cross-role cube equalities because each role in $t'$ has unit leading
coefficient. Greedy choice suffices. Using precisely these $4m$ roots as
$A$ gives the advertised alphabet; $4m$ can replace $n$ in scaling.
These are not high-volume unrestricted moment examples.

For two chosen parameters $t\ne s$, put $c=v_s-v_t$.
The four true score values $v_t,u_t,v_s,u_s$ form the switch
\[
 (v_t,\ v_t+k,\ v_t+c,\ v_t+c+k).
\]
The true eight-root positive shores $(U_t,V_s)$ and $(V_t,U_s)$ balance
exactly and have eight distinct roots. For all but $O(m)$ pairs $(t,s)$,
each of $c,c+k,c-k$ has $p$-adic valuation exactly one. After dividing
by $p$, any failure is a degree-three congruence in $s$, with unit
leading term $a+b$; the parameter window has length $<p$. Hence the
four values have distinct residues mod $p^2$, and in particular the
parallelogram is neither a diagonal nor a reversal.

One can also insist on **no proper nonempty signed zero subsum**.
Inside one four-root parameter block the signs are $(+,+,-,-)$ up to
simultaneous reversal, and every proper nonempty signed subset gives a
nonconstant polynomial: the leading coefficient settles one or three
terms and the unlike-slope pairs, and the same-slope opposite-sign pairs
have nonzero quadratic coefficient. The full block has sum $k$ or
$-k$, both nonzero. For each proper signed subset of the eight positions,
either its restriction to at least one parameter is nonconstant
(giving $O(m)$ zeros in the parameter square), or its sum is the nonzero
constant $\pm k$. There are only $2^8$ subsets.

This yields $q_{k,0}\gg n$ (and $q_{k,0}\ll Ln$) and $\gg n^2$ true
physical contributions to $\sum_{c:p\mid c,\ c\ne0,\pm k}\rho_p(c,k)$
already from the indicated cell. It rules out a deterministic fixed-cell
power saving below the natural $n^2$ cap, despite strict raw/score
injectivity, depth-one exact differences and no proper zero subsums.
It does **not** put $n^2$ words on one prescribed $(c,k)$; this $c$ varies.
Indeed for $c\ne0$ the true difference $s-t$ divides
$c/(a^3+b^3)$, using
\[
 c=(a^3+b^3)(s-t)(s^2+st+t^2+3ab).
\]
Each of its $L$ divisor choices gives a quadratic in $t$, hence
the planted support of $c$ has size at least $n^2/L$; even for this
saturated cell the old-prime/exact-lag menu in §4 cannot be tiny.
It supplies neither a nonzero residue centre $r$ nor excess at scale
$n^4/P$, since $n^2\ll n^4/P$ here. It need not survive a separate raw
separation filter. Even on the same alphabet, for this selected family
and any second prime $q\asymp p$, $q\ne p$, at most $O(m)$ planted
ordered parameter pairs have $q\mid c$: $q\nmid a^3+b^3$ and the cubic
in $s$ has at most three roots, in a window shorter than $q$. This holds
even if $q\mid k$. The alphabet depends on the chosen $p$.

### True higher depth is impossible in this affine template at critical height

The construction cannot be made deep merely by varying the shifts. Take
any two physical affine pairs $(da t+A,db t+B),(da t+C,db t+D)$, where
$a,b$ are coprime nonzero integers, and their pure cubic-score difference
is a nonzero constant $k$. Equating the quadratic and linear coefficients
in $t$ gives
\[
 A-C=-b^2h,\quad B-D=a^2h,\quad b(A+C)=a(B+D),\quad
 4k=h^3(a^6-b^6)
\]
for a nonzero integer $h$. The last equation uses
$U^3-V^3=(U-V)(3(U+V)^2+(U-V)^2)/4$, in which the midpoint terms
cancel by the displayed relation.

Assume $p>3$, $p\mid k$, and a true proper $p$-clean switch.
The corresponding roots are different and their absolute gaps
are $|h|b^2,|h|a^2$, so $p\nmid hab$; otherwise relevant physically
distinct roots have the same residue. Likewise if $p\mid d$ two
different parameters share a raw residue in each role, impossible on
this stock. The four factors
\[
 a^6-b^6=(a-b)(a+b)(a^2-ab+b^2)(a^2+ab+b^2)
\]
are pairwise disjoint as possible $p$-divisibility branches when
$p\nmid ab$ and $p>3$ (divide through by $b$ modulo $p$).
In either linear branch, $k\ne0$ and $p\mid a\pm b$ imply
$\max(a^2,b^2)\ge p^2/4$. In either quadratic branch,
$p^2\mid k$ implies the nonzero quadratic norm is at least $p^2$,
so $\max(a^2,b^2)\ge p^2/3$.
Every actual record has $|h|\max(a^2,b^2)\le M-1$.
Thus at $M\asymp n^2$ and superlinear $p$, the entire clean proper
parallel-affine template can only supply depth one in a quadratic
branch. On the $a^2+ab+b^2$ branch the leading coefficient of the
common score polynomial is $d^3(a^3+b^3)\ne0\bmod p$, so any fixed
score centre admits at most three parameters on the clean stock.
The other quadratic branch is the nontrivial negative cube root
used in the construction. These observations do not constrain
unrelated sparse configurations.

For clarity, without score cleaning the original negative-root branch
instead has exact depth
$3v_p(h)+v_p(a^2-ab+b^2)$ for $p\nmid ab$.
Both mechanisms for depth $\ge2$ in this last formula still force
$|h|\max(a^2,b^2)\ge p^2/3$.

### The whole shared-template substock costs at most $Ln^{7/2}$

This higher-depth veto is complemented by a direct bank count for the
same algebraic template. Allow arbitrary $a,b,h$ in the preceding
affine classification, with $p\nmid dab$ and $p\mid (a^2-ab+b^2)(a^2+ab+b^2)$,
and count two true rows of the **same** primitive slope ratio and
same shift $h$ joined as a switch at that $p$. The initial exact
root stock and all of these parameters can vary, but all roots must
come from one master alphabet $A$. For positive $h'$ let
\[
 g_{h'}(j)=\#\{(x,y)\in A^2:y-x=h'j^2\},\qquad X_{h'}=\sum_{j\ge1}g_{h'}(j).
\]
Given either of the actual raw pairs separated by $|h|b^2$ or
$|h|a^2$, the other raw pair is determined: the two actual midpoints
are in the signed ratio $a:b$, and both absolute gaps are fixed.
The few sign and pair ordering charts cost an absolute constant.
There are at most
$\min(g_{|h|}(|a|),g_{|h|}(|b|))$ possible rows for the fixed template.
Consequently the two-row switch count is bounded by
$g_{|h|}(|a|)g_{|h|}(|b|)$. Finite bank prime tags of the **actual**
nonzero integer product $(a^2-ab+b^2)(a^2+ab+b^2)$ cost only $L$. No particular
affine origin or step $d$ is counted as an extra label: the bound
counts actual raw rows, including the union over all such origins
or step representations for the fixed ratio/gaps.

For any $h'$ the bipartite true raw graph $y-x=h'j^2$ has
codegree at most $L$. Indeed two distinct sources $x,x'$ with a
common actual $y$ give
$h'(j^2-j'^2)=x'-x\ne0$, and factoring
$(j-j')(j+j')$ gives at most $L$ ordered solutions.
Cauchy–Schwarz in the target degrees yields $X_{h'}\ll Ln^{3/2}$.
Also $\sum_{h'}X_{h'}\ll Ln^2$, because each true nonzero raw
difference has at most $L$ factorizations $h'j^2$. Thus the indicated
shared-template component over the entire bank costs
\[
 L\sum_{h'} X_{h'}^2\ll Ln^{7/2}.
\]
If $h$ is fixed, the bound is $Ln^3$. This is an absolute count of
physical switches with prime marks. It is not a parametrization
or a payment for all eight-root words in those same residue cells.

## 2. Pooled payment for global residue-centre forecasts

Let an integer polynomial $G$ be fixed before $p$, nonzero, of bounded
degree and polynomial coefficient height. The actual p-clean alphabets
can vary with $p$. For the complete energy of the corresponding cells,
\[
 \sum_{p\asymp P}\ \sum_{\substack{r\bmod p\\G(r)=0}} E(B_{r,p})
 \ \ll_D\ L n^4 + L P. \tag{1}
\]
This includes primes dividing the content of $G$. Indeed, in every cell
there are at most $n$ physically ordered pairs, since choosing the first
root fixes the second residue and thus the second root. If one chord with
actual score $u$ satisfies $G(u)\ne0$, declare that chord and count all
completions in the cell by choosing two of the remaining chords and using
the exact additive equality for the last; this costs $\le Ln^2$.
Each actual pair with $G(u)\ne0$ has only $O(1)$ bank primes dividing
$G(u)$ by integer height. There are at most $n^2$ actual pairs in the
master alphabet. The remaining words have all four scores among the
bounded number of integer roots of $G$, so cost $\ll_D L$ per prime.
Neither the clean subalphabet nor the pair occurrence weights are required
to be the same at those primes.

The same bound applies to any prescribed polynomial witness
$H(u,c,k)\equiv0\bmod p$ on a switched word with $p\mid c,k$ if
$G(u)=H(u,0,0)$ is a nonzero polynomial of the advertised height.
It suffices that any chosen chord score satisfy this condition; it
need not be true of all four. In particular the entire $r=0$ stock,
not just this example, is paid on the bank. For $J$ such globally fixed
forecasts the cost is $\ll_D LJn^4$ if $P\le n^2$. This is a fixed
integer forecast, not an arbitrary prime-dependent list of centres or
coefficients.

In particular this pays **all singular residue centres** of the actual
pair-score cubic, not just $r=0$. In the fixed depressed chart
$f(x)=x^3+\kappa x$ the projective plane cubic
\[
 X^3+Y^3+\kappa(X+Y)Z^2-rZ^3=0
\]
has no singularities at infinity in characteristic $>3$. In the affine
chart a singular point has $X^2=Y^2=-\kappa/3$, and hence either
$Y=-X,r=0$, or $Y=X,27r^2+16\kappa^3=0$. Thus
$G(r)=r(27r^2+16\kappa^3)$ suffices, after clearing fixed denominators and
omitting finitely many bad characteristics for a general fixed cubic.
The fixed affine changes of the raw coordinate and of the score centre
do not change which actual words are being counted. A nonsingular cell
also cannot be parametrized by a bounded-degree nonconstant polynomial
raw template mod $p$ on more than three times its degree distinct
parameter values: the defining equation would then be a polynomial
identity, giving a nonconstant rational map from the projective line
to a smooth genus-one curve. Lüroth rules this out even for inseparable
maps. This last observation is an obstruction to that *construction*,
not a bound for arbitrary sparse physical lifts in a smooth cell.

## 3. Arbitrary pre-prime tables on three actual heads

The $Ln^4$ bank bound extends from one global forecast to independent
tables on $n^3$ true head triples, without enumeration of the forecast
names. Take one designated physical root $x_i$ in each of three
*different* chords $i=1,2,3$ of the energy word. Before the prime, allow
each head triple $\mathbf x=(x_1,x_2,x_3)$ its own nonzero integer
$G_{\mathbf x}(Z)$ of uniformly bounded degree and polynomial
coefficient height. Count all words in the common residue cell $r$
such that $G_{\mathbf x}(r)=0\bmod p$. Then the count on the bank is
\[
 \ll_D L(n^4+n^2P).
\]
In particular $P\le n^2$ again gives $Ln^4$, even for arbitrary such
pre-prime table entries and any true weights bounded by one.

Write $u$ for the exact score of chord 1. On $G_{\mathbf x}(u)\ne0$,
the three true heads and the mate in chord 1 determine a nonzero
integer $G_{\mathbf x}(u)$ and hence only $O(1)$ bank choices of
$p$. For each such $p$, the other two anchored mates are determined
by their required scores $r-f(x_i)\bmod p$. The fourth chord's
exact score is then known from the original equality, with $\le L$
choices. These are $Ln^4$ completions.

On $G_{\mathbf x}(u)=0$, there are only $O_D(1)$ possibilities for
the mate in chord 1 for each head triple (even if $f$ is not injective
over the integers). If the second or third chord score differs from
$u$, choose the mate in such a chord ($\le n$ choices). The nonzero
exact score difference then supplies the finite bank menu for $p$.
Complete as before, at total cost $Ln^4$. Otherwise all three anchored
chords have exact score $u$, so the additive equality forces the
fourth to have the same exact score. The exact count of these
diagonals over the entire bank is $\le \sum_p\sum_u b_p(u)^4\le Ln^2P$.
This last term can be omitted for any switch requiring $k\ne0$ or
$c\ne0$.

The head table can depend on the whole master alphabet before $p$.
It can choose an arbitrary polynomial separately for each true head
triple. The same proof pays $J$ such choices per triple, losing a
factor $J$. A witness $H_{\mathbf x}(u,c,k)\equiv0\bmod p$ can again
be specialized at $c=k=0$ if that specialization is nonzero. There is
no inference for a table chosen after $p$, a specialization vanishing
identically, or general forecasts reading two roots from the same
chord. In particular the forecast supply is a separate issue.

## 4. Pooled payment for short old-prime/exact-lag menus

Unrelated to (1), one may allow for each already given $(p,k)$ an arbitrary
menu $\mathcal C_{p,k}$ of at most $J$ exact $c$ values (not necessarily
chosen by any low-degree rule). For $k\ne0$,
\[
 \sum_{p\asymp P}\sum_{k\ne0:p\mid k}
       \sum_{c\in\mathcal C_{p,k},\ p\mid c}\rho_p(c,k)
 \ \ll\ LJn^4. \tag{2}
\]
Indeed $\rho_p(c,k)\le L^2 q_k^{\rm full}$ with the exact untrimmed
master-pair convolution $q_k^{\rm full}$, and every nonzero exact $k$
has $O(1)$ prime tags; $\sum_k q_k^{\rm full}\le n^4$. This is also
a bound for arbitrary moving length-$J$ intervals of the integer $c/p$.
No claim is made if one picks the interval after seeing the still-free
score $u$. Any positive bank at size $T/P$ would require at least
$T/(L P n^4)$ such old-prime/exact-lag choices to cover it.
For a signed ledger, (1)–(2) bound the absolute mass under weights
bounded by one, not the sign of the retained contribution.

The outstanding case is simultaneous dispersed residue centres and
unpredictable $c/p$ for the original bank of primes. Neither the true
fixed-cell counterexample nor the two exact bank receivers make an
assertion about that case.
