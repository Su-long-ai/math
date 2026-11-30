# Simple CRT octagons from the weighted PSD trace

Let \(A\subset[1,M]\), \(n=|A|\asymp M^{1/2}\), and
\(F_A(\theta)=\sum_{x\in A}e(\theta x^3)\). Fix \(0<b<a\), \(a+b<1\), and take
independent primes \(p\asymp n^a,q\asymp n^b\) (inert primes may be used, but are not needed here).
Suppose \(\int|F_A|^8\ge n^{6-\delta}\).
For \(\delta>0\) sufficiently small depending on \(a,b\), for all but an
\(O_{a,b}(n^{-\delta}\log^2n)\) fraction of prime pairs, there are
\[
\gg_{a,b,\delta}n^{6-3(a+b)-14\delta}
\tag{1}
\]
ordered exact cubic octagons, with four distinct \(p\)-vertices, four distinct
\(q\)-vertices, and eight distinct actual roots in \(A\). After forgetting the
prime labels the total is \(\gg n^{6-2(a+b)-14\delta}/(\log n)^2\).
This is a necessary condition for large cubic energy, not an upper bound
for these octagons.

## Weighted PSD and exact repeat errors

For a subset \(A'\subset A\) and residue classes \(r\bmod p,s\bmod q\), let
\[
m_{rs}=|\{x\in A':x\equiv r\pmod p,\ x\equiv s\pmod q\}|,\qquad
U_{rs}(\theta)=\sum_{x\text{ in that cell}}e(\theta x^3).
\]
Write \(B=\max_{r,s} m_{rs}\), and take actual row and column degree caps
\(D_p\ge B\), \(D_q\ge D_p\). Denote
\[
d_r'(\theta)=\sum_s|U_{rs}|^2,\quad
d_s'(\theta)=\sum_r|U_{rs}|^2,\quad
K=D_pB,\quad D=D_qB,\quad G=U^*U,\quad C=G-\operatorname{diag}G.
\]
In particular \(d_r'\le K,d_s'\le D\), \(C\ge-DI\), and
\(\lambda_{\max}(C)\ge\|U\|_{\rm op}^2-D\).

The real trace \(Z\) sums
\(\prod_{i=1}^4\overline{U_{r_i,s_i}}U_{r_i,s_{i+1}}\) over cyclic indices
with four distinct columns and \(r_i\ne r_{i+1}\). Its integral counts
genuine octagons with exact score zero, allowing opposite repeats in
rows. All eight actual roots on these walks are distinct: a repeated
root must use the same sole occurrence of its column, where the two
incident row classes are distinct.

Before removing row returns, the distinct-column trace is
\[
Z_0=\operatorname{tr} C^4-2\sum_s((C^2)_{ss})^2+\sum_{s,t}|C_{st}|^4.
\]
Indeed only opposite columns can coincide in the unrestricted trace.
For the spectral parts \(C_+,C_-\), the vanishing diagonal of \(C\) gives
\((C_+)_{ss}=(C_-)_{ss}\le D\). Spectral Cauchy gives
\(((C_+^2)_{ss})^2\le D(C_+^3)_{ss}\), and
\(((C_-^2)_{ss})^2\le D^2(C_-^2)_{ss}\) since \(C_-^2\le D^2I\).
Thus
\[
Z_0\ge\operatorname{tr} C^4-4D\operatorname{tr} C_+^3-4D^2\operatorname{tr} C^2.
\tag{2}
\]

Now use inclusion–exclusion on the four events \(r_i=r_{i+1}\).

**A single imposed return.** Rotate to \(r_1=r_2=r\), and sum over the
interposed column \(s_2\). In the remaining summand, the factor from
\(s_2\) is exactly
\(d_r'-|U_{r,s_1}|^2-|U_{r,s_3}|^2-|U_{r,s_4}|^2\).
For any matrix \(H\), define
\[
\Phi(H)=\sum_{s_1,s_3,s_4\,{\rm distinct}}H_{s_1,s_3}
 C_{s_3,s_4}C_{s_4,s_1}
=\operatorname{tr}(HC^2)-\sum_s H_{ss}(C^2)_{ss}.
\]
Let \(u_r\) denote row \(r\) and \(V=U|U|^2\) entrywise. The single
return sum equals \(\Phi(H_0)-\Phi(V^*U)-\Phi(U^*V)-Q_4\), where
\(H_0=\sum_r d_r'u_r^*u_r\) and
\[
Q_4=\sum_{r,s}|U_{rs}|^2\left(
\left|\sum_t\overline{U_{rt}}C_{s,t}\right|^2-
\sum_t|U_{rt}|^2|C_{s,t}|^2\right).
\]
The \(t=s\) terms vanish already. (For a real bound the two middle
terms are conjugates.) From \(0\le H_0\le KG\) we get
\(\Phi(H_0)\le K\operatorname{tr}(GC^2)\). Also
\(-Q_4\le D_q B^3\operatorname{tr} C^2\), by
\(\sum_r|U_{rs}|^2|U_{rt}|^2\le B^2 d_s'\).
Since \(|V_{rs}|\le B^2m_{rs}\), the Schur test gives
\(\|V\|_{\rm op}\le B^2\sqrt{D_pD_q}\). Hence Frobenius
Cauchy and Young give
\[
|\operatorname{tr}(V^*UC^2)|\le B^2\sqrt{D_pD_q}
   \sqrt{\operatorname{tr} C^2}\sqrt{\operatorname{tr}(GC^2)}
\le K\operatorname{tr}(GC^2)+D_qB^3\operatorname{tr} C^2.
\]
The omitted diagonal in \(\Phi(V^*U)\) and its conjugate costs at most
\(D_qB^3\operatorname{tr} C^2\) each. Finally
\(\operatorname{tr}(GC^2)\le\operatorname{tr} C_+^3+D\operatorname{tr} C^2\), \(K\le D\), and
\(D_qB^3\le D^2\). Each single-return sum is therefore at most
\(O(D\operatorname{tr} C_+^3+D^2\operatorname{tr} C^2)\).

**Two imposed returns.** In the disjoint case \(r_1=r_2=r,r_3=r_4=r'\),
first fix the two distinct intervening columns \(k=s_2,l=s_4\),
weighted by \(|U_{rk}|^2|U_{r'l}|^2\). In the adjacent case
\(r_1=r_2=r_3=r,r_4=r'\), fix \(k=s_2,l=s_3\), weighted
by \(|U_{rk}|^2|U_{rl}|^2\). In each case the remaining two endpoints
are distinct and avoid \(k,l\). Their sum is an absolute square minus
its diagonal, with lower bound \(-\sum_s |U_{rs}|^2|U_{r's}|^2\).
Summing the two intervening columns costs at most \(K^2\).
So each double-return sum is bounded below by
\(-K^2\sum_s(d_s')^2\). This argument includes empty endpoint sets.

**Three and four imposed returns.** Any three force all rows equal.
Their net coefficient is \(-3\), and the corresponding unsigned sum
is bounded by \(\sum_r(d_r')^4\le K^2\sum_r(d_r')^2\).

Combining inclusion–exclusion with (2), absorb the cubic term
eigenvalue by eigenvalue, using
\(O(D)\lambda^3\le\lambda^4/2+O(D^2)\lambda^2\) for \(\lambda\ge0\).
We obtain the pointwise weighted inequality
\[
Z\ge\tfrac12\operatorname{tr} C^4-O\!\left(D^2\operatorname{tr} C^2+
K^2\sum_s(d_s')^2+K^2\sum_r(d_r')^2\right).
\tag{3}
\]

## Exact integration removes one cell-cap factor from each repeat error

For fixed nonzero \(t\), the number of pairs \(x,y\in[1,M]\) with
\(x^3-y^3=t\) is \(O_\eta(M^\eta)\): choose the nonzero divisor
\(x-y\mid t\) and solve a quadratic. For each fixed column, let
\(R_s(t)\) count such differences among the ordered pairs lying
within one cell of the column. Then \(d_s'=\sum_t R_s(t)e(\theta t)\);
\(R_s(0)=d_s\), the actual degree, and \(\sum_t R_s(t)\le d_s^2\).
Consequently \(\int(d_s')^2\ll_\eta M^\eta d_s^2\). The same holds
for rows. Also \(\operatorname{tr} C^2\) counts squares between distinct columns:
choose two consecutive actual roots on one row in distinct columns
(at most \(nD_p\) choices), then the other consecutive pair has a
prescribed nonzero cube difference, giving at most \(O_\eta(M^\eta)\)
choices. Therefore
\[
\int\sum_s(d_s')^2\ll_\eta M^\eta nD_q,\qquad
\int\sum_r(d_r')^2\ll_\eta M^\eta nD_p,\qquad
\int\operatorname{tr} C^2\ll_\eta M^\eta nD_p.
\]
Because \(D_p\le D_q\), (3) gives
\[
\int Z\ge\tfrac12\int\operatorname{tr} C^4-O_\eta(M^\eta nD_p(D_qB)^2).
\tag{4}
\]

## Fixed-A averaging, saturation, and removal of opposite row repeats

Set \(P=n^a,Q=n^b,R=pq\). For nonzero ordinary root differences and
nonzero four-cube scores the number of prime labels in the fixed
polynomial ranges is \(O_{a,b}(1)\). Averaging and Markov therefore give,
outside an \(O_{a,b}(n^{-\delta}\log^2n)\) fraction of pairs,
nonidentical ordered-pair alias counts
\(W_p\le n^{2+\delta}/P, W_q\le n^{2+\delta}/Q,
W_{pq}\le n^{2+\delta}/(PQ)\), and
\(E_{4,R}(A)\ll n^{4+\delta}/R\).
Here \(E_{4,R}\) is the four-cube congruence count; its exact-zero part
is \(O_\eta(M^\eta n^2)\) by the binary difference bound. For all three
moduli the losses from the logarithmic counts of primes are accounted
for by \(n^{\delta/2}\), more precisely the exceptional fraction
from a cutoff \(n^\delta\) is \(O_{a,b}(n^{-\delta}\log^2n)\)
(or \(O_{a,b}(n^{-\delta/2})\) after loosening).
Trim root classes above
\[
D_p=n^{1-a+4\delta},\quad D_q=n^{1-b+4\delta},\quad
B=n^{1-a-b+4\delta}.
\]
For each modulus, the number of roots in such classes is at most the
nonidentical alias count divided by the cap minus one. Total deletion
is \(O(n^{1-3\delta})\).

The set \(\mathcal E=\{\theta:|F_A(\theta)|\ge n^{1-\delta}\}\)
has measure \(\gg n^{-2-\delta}\), because the eighth moment off it is
bounded by \(n^{4-4\delta}\int |F_A|^4\ll_\eta M^\eta n^{6-4\delta}\).
Trimming preserves at least half the threshold on that set.
For fixed \(\theta\), finite Fourier orthogonality and the triangle
inequality give
\(\sum_{j\bmod R}|F_A(\theta+j/R)|^4\le R E_{4,R}(A)\).
Hence any deck orbit has only \(O(n^{5\delta})\) high points, so
\(|\mathcal E+\mathbb Z/R|\gg Rn^{-2-6\delta}\). Translation by
\(j/R\) is an exact diagonal row and column gauge for \(U\), since
\(x^3\bmod R\) splits under CRT. Throughout the saturated set,
\(\|U\|_{\rm op}^2\gg n^{2-2\delta}/R\), by evaluating on constant
unit row/column vectors at a high point. This exceeds \(D_qB\)
by a factor of order \(n^{b-10\delta}\). Thus
\(\int\operatorname{tr} C^4\gg n^{6-3(a+b)-14\delta}\), while the error in
(4) is \(O_\eta(M^\eta n^{6-3a-4b+20\delta})\). It is negligible for
\(34\delta+2\eta<b\).

An opposite row repeat forms two squares attached at one common row
(possibly both rows common). Choose this row and the first three
consecutive actual edges of one square in at most \(O(PD_p^2D_q)\)
ways; the fourth edge lies in a fixed cell and has at most \(B\) choices.
For the other square choose its two labels at the common row
(\(D_p^2\) choices); its other two labels have prescribed cubic
difference, nonzero for any valid tuple since their columns differ.
Their number is \(O_\eta(M^\eta)\). Thus all such opposite repeats
cost \(O_\eta(M^\eta PD_p^4D_qB)\), of exponent at most
\(6-4a-2b+24\delta+2\eta\). This is also negligible provided
\(38\delta+2\eta<a-b\). We obtain (1) with genuinely simple residue
octagons. A fixed ordered octagon of eight distinct roots admits
\(O_{a,b}(1)\) labels, by the divisibility of nonzero edge-root
differences at each vertex. Counting the good pairs gives the
claimed global bound. Taking fixed \(a,b\) arbitrarily small with
\(a>b>0\) makes the global inverse exponent arbitrarily close to 6.

For comparison, if \(a+b>1\) and \(a<1\), remove all multiple
cells (cost \(O(n^{2+\delta-a-b})\)) and set \(B=1\). The same
integrated proof then works when \(2-2a-b>0\) and \(b<1/2\),
as well as small \(\delta\); these are respectively the error and
opposite-row-repeat margins. In particular \(a=.56,b=.47\) gives
per pair \(n^{2.91-14\delta}\), error \(M^\eta n^{2.50+12\delta}\),
and opposite-repeat count \(M^\eta n^{2.85+20\delta}\), over
\(\gg n^{1.03}/(\log n)^2\) pairs.

## 5. The elementary arithmetic gap is only the smaller prime scale

A sharper elementary upper than exposing four alternating edges is to
remove one \(p\)-turn entirely. What remains is a connected six-edge
path from a column to a column. Choose its first actual edge in \(n\)
ways, and then three successors at a row and two at a column, in at
most \(D_p^3D_q^2\) ways. The two missing edges form one opposite-sign
binary difference; its value is known from the first six edges and,
in any valid completion, is nonzero. Hence the raw upper is
\[
 O_\eta(M^\eta nD_p^3D_q^2)
       =O_\eta(M^\eta n^{6-3a-2b+20\delta}).
\]
This retains the actual root membership and misses the lower by only
\(n^{b+O(\delta)}\). In particular \(a\) can be fixed close to one and
\(b>0\) made arbitrarily small, without converting the root tensor
into a simple graph or losing the four distinct residue rows.
A saving with a fixed exponent depending on \(a\), but independent
of \(b\), would thus be consequential. No such full arithmetic
upper is proved here.

The extraction itself also applies to a **fixed integral polynomial
of any degree at least two**, if the scalar hypothesis is made for
that polynomial. Delete the finitely many head roots before the
polynomial is injective on the positive integers. This has negligible
effect on the common high-phase set. A fixed nonzero binary value is
still divisor-bounded by factoring out \(x-y\) and solving a
polynomial of degree one less. CRT phase gauges work for every
integral polynomial. All height and exceptional-prime constants may
now depend on the polynomial. Results specific to the higher cubic
digits below do not automatically extend.

## 6. Excluding adaptive compressed residues on high \(p\)-strides

Assume \(5/6<a<1\) and \(0<b<1-a\), and take \(\delta,\eta\) smaller
if needed. By the [square-stride average](independent-prime-stride-inverse.md#unconditional-square-stride-pruning-including-the-actual-level),
\(\sum_{p\asymp P}W_{p^2}\ll_\eta M^\eta n^{3/2}M/P^2\).
Thus for almost all such \(p\), deleting all roots in multiply
occupied classes mod \(p^2\) costs at most \(n^{1-2\delta}\), since
the exceptional fraction is \(O_\eta(M^\eta n^{5/2+2\delta}\log n/P^3)\).
Delete the \(p\)-zero row as well (cost at most \(D_p\)).
All other bounds in the extraction retain these additional deletions.
Now every row chord \(x,y\) with \(x\ne y\) satisfies
\[
 u=(x-y)/p,\qquad v=(x^3-y^3)/p,\qquad
 uv\not\equiv0\pmod p,\qquad v\equiv3r^2u\pmod p,\quad r=x\bmod p .
\tag{5}
\]

After rotating a proposed simple octagon, expose two complete
\(p\)-turns and the first edge of the third; leave the fourth turn
unexposed. The first five actual roots cost \(nD_p^2D_q^2\): the
first choice and two transitions of each kind. Based on these
five roots and the primes, let any list of at most \(J\) allowed
residues for \(u_3\) or \(v_3\) be specified. By (5) and injection
modulo \(p^2\), each listed value allows at most one second actual
edge of the third turn. The remaining two edges are a prescribed
nonzero binary cube difference. That selected stratum therefore
costs
\[
 O_\eta(M^\eta J nD_p^2D_q^2).
\tag{6}
\]
It is negligible against (1) if
\(J\le n^{1-a-b-\rho}\) with fixed \(\rho>30\delta+2\eta\).
The same includes an arbitrary list of bounded-degree polynomials
in \((u_3,v_3)\bmod p\), provided their restrictions to the line in
(5) are nonzero, multiplying the list size by the degree.

For instance any bounded fixed family of extra linear relations
among the four \(v_i\bmod p\), not multiples of their automatic zero
sum, can be removed. Eliminate the fourth coefficient by the zero
sum and rotate to place an unequal adjacent coefficient at the
third turn; its residue is then determined from the preceding two.
The first or second \(p\)-turn may instead prescribe a short list
for the sum of its normalized lengths with that of the third turn.
This is an exclusion of specific adaptive constraints. It does not
control the entire distribution of \(u_3,v_3\), or predict the
ordinary defect of the unexposed chord.

There is a stronger geometric consequence of the same \(p^2\)-injection:
no surviving pair of internally disjoint equal-score four-paths with
the same \(p\)-endpoints can lie on an affine rational line contained
in that fixed-score surface. Indeed their primitive integral line
direction \((v_1,v_2,v_3,v_4)\) has \(p\mid v_1,v_4\) and
\(v_2\equiv v_3\not\equiv0\pmod p\), as the two middle rows are
different. (The nonzero integer parameter step must be a unit
modulo \(p\).) The cubic coefficient of the line forces
\(v_2^3-v_3^3=v_1^3-v_4^3\), hence \(v_2\equiv v_3\bmod p^3\).
The quadratic coefficient
\(B v_2^2-C v_3^2=A v_1^2-D v_4^2\) at a point of the line
then gives \(B\equiv C\bmod p^2\) for the two middle actual edges,
contradicting injection. This removes even the balanced line
mechanism, without using an affine ordinary-defect constraint.

A restricted higher-degree test follows similarly. Let
\((A(T),B(T),C(T),D(T))\) be four integral polynomials of degree at
most \(d\) whose signed cubic score is the same constant.
Suppose more than \(d\) parameters are pairwise distinct modulo \(p\)
and give the prescribed \(p\)-endpoint residues and the middle-row
congruence. They imply the polynomial identities modulo \(p\):
\(A\equiv r,\ D\equiv s,\ C\equiv B\). Write
\(A=A(0)+pA_1,\ D=D(0)+pD_1,\ C=B+pW\).
Expanding the constant score modulo \(p^2\), dividing out \(3p\)
after subtracting its constant term, gives
\[
 B(T)^2 W(T) + r^2 A_1(T)-s^2 D_1(T) \equiv \mathrm{constant}\pmod p .
\]
If \(\deg(B\bmod p)>d/2\), the highest degree of a nonzero \(B^2 W\)
could not be canceled by the other terms. Thus \(W\equiv0\bmod p\),
forcing \(p^2\mid C(T)-B(T)\) at the attained parameters, again
impossible. This limited condition is not a theorem about arbitrary
rational or algebraic curves on the level surface.

The independent finite script [crt_weighted_psd_checks.py](../experiments/crt_weighted_psd_checks.py) tests the exact return identities and final trace on 60 complete and irregular multi-edge examples. The [adaptive length-curve cut](crt-asymmetric-octagon-length-curves.md) retains genuinely nonzero ordinary defects and excludes any one finitely prescribed noncubic polynomial defect under the same exponents.
