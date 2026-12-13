# Coarse inverse-cubic windows force three powers of actual score growth

**Proved on the stated class; the scalar eight-moment problem is OPEN.**
This treats a big class of potential nearly-sixth-power obstructions, not
the arbitrary middle-amplitude stock. No arithmetic progression, common
step, bounded rank, typical prime or smooth choice of true representatives
inside bins is assumed. The key transfer uses true integer cubes of orders
\(3,9,27,\ldots\) at different scales. Nonvanishing at these orders keeps
the entire entropy gain in the *same original integer scores*.

## 1. Statements

Let \(f(x)=ax^3+bx^2+cx+d\in\mathbb Z[x]\), \(a\ne0\), be fixed. Take
\(n=|X|\to\infty\), \(X\subset[c_1 M,c_2 M]\cap\mathbb Z\),
\(0<c_1<c_2<\infty\) fixed, \(M=n^{C+o(1)}\), \(1\le C<\infty\).
A negative shell is allowed by reflection. Let \(Q\asymp M^2\) be real and
\[
       Y=f(X),\qquad H=\{\lfloor y/Q\rfloor:y\in Y\}.
\]
Here \(|Y|=n\) for large \(n\) and \(|H|\asymp n\) by monotonicity
and \(|f'|\asymp M^2\). For a set \(D\), \(kD\) denotes \(k\)-fold sum,
not scalar dilation. Suppose
\[
                 |H+H|\le n^{1+o(1)}.                         \tag{1}
\]
Then for every \(\epsilon>0\) there exists a fixed \(\ell=\ell(C,\epsilon)\)
such that eventually
\[
                \boxed{\quad |\ell Y|\ \ge\ n^{3-\epsilon}.\quad} \tag{2}
\]
If moreover the roots are pairwise separated by at least
\(M n^{-1-o(1)}\), the conclusion strengthens to
\[
                         |\ell Y|\ge n^{1+2C-\epsilon}.          \tag{3}
\]
We neither take a growing order in (2)–(3) nor claim one common finite
order for every \(\epsilon\). All comparisons are uniform for fixed shell
and comparability constants. The statement gives large support, not a
multiplicity estimate on four-score sums.

**Scalar consequence.** For every fixed polynomial height cap \(M\le
n^{C_*}\) and fixed constants as above, there is a \(\nu>0\) such that
for sufficiently large \(n\), on a comparable shell,
\[
 |H+H|\le n^{1+\nu}
 \quad\Longrightarrow\quad
 \int_0^1\left|\sum_{x\in X} e(\theta f(x))\right|^8d\theta
                 \le n^{6-\nu}.                               \tag{4}
\]
This is a *fixed* power saving, conditional on the displayed physical
projection condition. To justify (4), if it failed for \(\nu\downarrow0\)
on a sequence \(n\to\infty\), pass to \(M=n^{C+o(1)}\). By
[the true-moment host extraction, §3](original-short-bohr-rank-and-single-log-eighth-saving.md#3-back-to-the-full-unrestricted-scalar-moment),
\(T_4\ll_f n^2\log^2(3M)\) and \(T_8\ge n^{6-o(1)}\) give
\(\rho=t_{32}/t_8\ge n^{-o(1)}\) there (\(t_j=T_j/n^j\)), and an
integer host of size at most \(n^{2+o(1)}\), doubling \(n^{o(1)}\),
containing a translate or reflection of \(f(X')\) with
\(|X'|=n^{1-o(1)}\). Plünnecke gives \(|k f(X')|\le n^{2+o(1)}\)
for every fixed \(k\). Hypothesis (1) is inherited by \(X'\) with
\(n\) replaced by \(|X'|\). Apply (2), for example with \(\epsilon=1/2\),
to contradict this. The same contradiction excludes any such large
low-projection shell inside an all-fixed-fold small-growth set.

For a nonuniform example, take \(M=n^2,\ Q=M^2,\ f=x^3\) and
\(x_i=\lfloor(M^3+i M^3/n)^{1/3}\rfloor,\ 0\le i<n\). The bins
are \(M+in+O(1)\) and spacings of the roots are \(\asymp M/n\).
We obtain \(n^{5-\epsilon}\) distinct integer scores in a bounded fold
of these \(n\) roots, and (4). At the fifth-power calibration
\(X=[n,2n)\cap\mathbb Z,\ M=n,\ f=x^3\), condition (1) also holds;
all fixed folds occupy \(O_\ell(n^3)\) scores and \(T_8\ge n^5/28\)
by Cauchy. Thus (2) is sharp at the exponent level and does not rule out
true fifth-scale examples.

## 2. Two scale profiles

Write \(N_r(D)\) for the minimum number of real intervals of length
\(r\) covering \(D\). On a subsequence define
\[
 \begin{split}
 R(t)&=\lim\log_n N_{M n^{-t}}(H) \qquad (0\le t\le C),\\
 S_\ell(w)&=\lim\log_n N_{n^w}(\ell Y-\ell Y)
                                         \qquad (0\le w\le3C),\\
 S(w)&=\sup_{\ell\ge1} S_\ell(w).
 \end{split}                                                  \tag{5}
\]
There is always such a subsequence: diagonalize on rational arguments and
fixed positive orders and use \(N_s\le(1+r/s)N_r\) for \(0<s\le r\).
All profiles are 1-Lipschitz, also \(S\); \(R\) increases weakly, \(S\)
decreases weakly. Constant and \(n^{o(1)}\) factors in radii do not
affect the limits. In particular
\[
                 R(0)=0,\quad R(C)=1,\quad S(2C)\ge1.             \tag{6}
\]
The last inequality follows by fixing a translate of \(Y\) in \(Y-Y\):
intervals of length \(Q\) contain only boundedly many scores. Under the
extra spacing assumption, \(R(t)=\min(t,1)\) since a window of length
\(W=M n^{-t}\) contains \(O(1+W n^{1+o(1)}/M)\) bins.

By (1), all fixed signed folds of \(H\) have size at most \(n^{1+o(1)}\)
by the Plünnecke–Ruzsa inequality. At scale \(W=M n^{-t}\) each such
fold has at most \(n^{1-R(t)+o(1)}\) elements in *any* interval of length
\(O( W)\). Indeed translate those elements by a maximal sufficiently
separated subset of \(H\), of size \(n^{R(t)+o(1)}\), to get disjoint
copies inside another fixed signed fold. A densest length-\(W\) interval
of \(H\) achieves \(m=n^{1-R(t)+o(1)}\) by covering. Consequently any
\(m n^{-o(1)}\) selected labels there have difference set of size at most
\(m n^{o(1)}\). We use only actual labels, choosing one actual integer
root for each label once and for all.

## 3. A nonzero jet at every power of three

For \(0<t<C\), excluding \(C/t\in\mathbb Z\), put \(k=\lfloor C/t\rfloor\)
and let \(j=3^s\) be the least power of three exceeding \(k\). Then
\[
 k+1\le j\le 3k,\qquad
 C/3^s<t<C/3^{s-1},\qquad w=3C-jt\in(0,2C).
\]
Write \(P_k(z)=\sum_{r=0}^k {1/3\choose r}z^r\). We need
\[
                   [z^j]P_k(z)^3\ne0.                          \tag{7}
\]
To see this, multiply by \(3^j j!\). The result is the integer
\[
 \sum_{\substack{u+v+l=j\\0\le u,v,l\le k}}
       {j\choose u,v,l} A_u A_v A_l,\qquad
       A_i=\prod_{r=0}^{i-1}(1-3r)\equiv1\pmod3 .
\]
By the factorial valuation formula the multinomial has 3-adic order
\((s_3(u)+s_3(v)+s_3(l)-1)/2\), with \(s_3\) ternary digit sum. Order
zero is impossible since each index is less than \(j\). At order one
the three ternary units must all be at \(q=j/3\), since no larger unit
is allowed and three must sum to \(j\). Besides the central term
\((q,q,q)\), present since \(k\ge q\), the only possibilities are all
six permutations of \((0,q,2q)\) or none of them. These six equal terms
sum to zero modulo nine. The central term has order exactly one; all
others have order at least two. This proves (7).

## 4. Turning label cubes into small actual score sums

Take the densest window above and select its largest colour class of
roots modulo a sufficiently large **constant** \(D\) depending on \(k\)
and the fixed data. Call the remaining labels \(B\). On a true Boolean
cube
\[
          h(z)=h_0+\sum_{i=1}^j d_i z_i\in B,\qquad
          z\in\{0,1\}^j,
\]
the chosen root \(x(z)\) obeys
\[
 x(z)+\beta=g_0 P_k\left(\sum_i d_i z_i/h_0\right)+O(1),\quad
 \beta=b/(3a),\quad g_0=(Q h_0/a)^{1/3}\asymp M .                \tag{8}
\]
Use the real cube root. Indeed \(f(x)=a(x+\beta)^3+c'(x+\beta)+d'\);
the bin error \(<Q\) costs \(O(1)\) in the inverse, \(|h_0|\asymp M\),
\(|d_i|\le W\), and the omitted Taylor terms cost
\(O(M n^{-(k+1)t})=o(1)\). All bounds are uniform in the cube.

Every \((k+1)\)-face alternating difference of \(x\) is a multiple of
\(D\) and, by (8), bounded by \(2^{k+1}\) times the uniform inverse error.
Choose \(D\) larger. Those differences are exactly zero, so the unique
multilinear Boolean expansion of \(x+\beta\) has degree at most \(k\).
For \(|I|=r\le k\), its coefficient equals
\[
 g_0 {1/3\choose r}r!\prod_{i\in I}(d_i/h_0)
           +O_k(M n^{-(r+1)t}+1).                              \tag{9}
\]
This uses inclusion–exclusion at the origin and \(z_i^2=z_i\):
terms of Taylor degree \(>r\) with support \(I\) contribute the first
error. All constants may depend on the fixed cubic and shell.

Let \(\Delta^j\) be the full alternating difference, with sign \(+\)
at the all-one vertex. In the cubic product of the true lift only terms
covering all \(j\) coordinates survive. Total degree \(>j\) loses
\(n^{-t}\) by (9); at degree \(j\) the three supports form a partition.
The additive \(O(1)\) errors in (9) cost at most a relative
\(n^{-(C-kt)+o(1)}\) **on the nominal scale**, irrespective of whether
an individual increment is small. The linear and constant terms vanish.
Thus with \(\rho=\frac12\min(t,C-kt)>0\),
\[
 \Delta^j f(x)=
  a\,g_0^3\, j!\,[z^j]P_k(z)^3\ h_0^{-j}\prod_{i=1}^j d_i
                  +O_{f,k}(M^3 n^{-jt-\rho}).                 \tag{10}
\]
This is a signed sum in \(2^{j-1}Y-2^{j-1}Y\), not the error of a
surrogate Taylor score. It is essential to force the degree drop on
true lifts *before* cubing. Small errors on unconstrained labels could
otherwise contribute individual terms of size \(M^2\).

## 5. Entropy transport and integration

For almost every such \(t\),
\[
                         -S'(3C-jt)\ \ge\ R'(t).                \tag{11}
\]
We may assume that both derivatives exist and \(R'(t)>0\), as the
remaining zero-slope case is automatic. Fix \(0<\eta<1/4\) and then
a sufficiently small fixed \(\delta>0\) with
\(j\delta<\rho/2,\ j\delta<w,\ t+j\delta<C\). The choice is after
\(t,j\), not uniform over all orders.

The number of ordered integer \(j\)-cubes in \(B\), repetitions allowed,
is at least \(m^{j+1}n^{-o(1)}\). Indeed with \(D'=|B-B|\), the counts for
any \(V\subseteq B\) satisfy
\[
 C_1(V)=|V|^2,\qquad C_{r+1}(V)=\sum_{h\in B-B} C_r(V\cap(V-h)),\qquad
 C_r(V)\ge|V|^{2^r}/(D')^{2^r-r-1}.
\]
Use induction and Jensen since \(\sum_h|V\cap(V-h)|=|V|^2\).
Here \(|B|\gg m,\ D'\le m n^{o(1)}\). Delete cubes where any of the
first \(j-1\) increments has absolute value \(<W n^{-\eta\delta}\).
By the local cap in §2 this costs at most
\[
       O_j(m^j n^{1-R(t+\eta\delta)+o(1)})
                     =o(m^{j+1}n^{-o(1)})
\]
in the sense of a fixed power saving relative to \(m^{j+1}\):
choose the base and the other single-step vertices, then the small one.
Here \(R(t+\eta\delta)>R(t)\) for all sufficiently small \(\delta\).

There are at most \(m^j\) choices for the base and first \(j-1\)
single-step vertices. Fix one choice with at least \(m n^{-o(1)}\)
distinct last increments. At last-increment separation
\(W n^{-j(1-\eta)\delta}\), the same local cap gives a separated list
of size at least
\[
             n^{R(t+j(1-\eta)\delta)-R(t)-o(1)}.
\]
By (7) and (10) the leading terms of the actual outputs are separated
by \(\gg M^3 n^{-jt-j\delta+\eta\delta}\), which dominates both the
error and \(n^{w-j\delta}\). All outputs lie in an interval of size
\(O(M^3n^{-jt})=n^{w+o(1)}\). Translate the output list by elements
of any fixed \(\ell Y-\ell Y\) separated by a sufficiently large
constant times \(M^3n^{-jt}\). The resulting separated points are in
the order \(\ell+2^{j-1}\) signed fold. Taking limits first and then
the supremum over fixed \(\ell\), we obtain
\[
 S(w-j\delta)-S(w)\ \ge\ R(t+j(1-\eta)\delta)-R(t).
\]
Divide by \(j\delta\), send \(\delta\) and then \(\eta\) to zero.
This proves (11).

Each interval \((C/3^s,C/3^{s-1})\) maps onto all of \((0,2C)\) with
absolute slope \(3^s\). Since Lipschitz functions are absolutely continuous,
\[
 1=\int_0^C R'(t)\,dt
 \le \sum_{s\ge1}3^{-s}\int_0^{2C} -S'(w)\,dw
 =\tfrac12(S(0)-S(2C)).
\]
By (6), \(S(0)\ge3\). In the spacing case choose one fixed \(s\) so
large that \(C/3^{s-1}<1\). Then \(R'=1\) on that interval, and (11)
forces \(S(0)-S(2C)\ge2C\).

Finally, along the subsequence, \(\sup_\ell\lim\log_n|\ell Y|=S(0)\),
diagonalizing on the positive-fold sizes too. One direction is inclusion
after translating; for the other,
\(|\ell Y-\ell Y|\le |2\ell Y|^2/|\ell Y|\) by Ruzsa's triangle
inequality. The positive-fold exponents are nondecreasing and bounded,
so taking \(\ell\to\infty\) in these *limiting exponents* gives equality.
The exponent of the cardinality agrees with the unit-cover exponent for
integer scores. If no fixed order sufficed in (2) or (3), choose
counterexamples of increasing orders and increasing sizes, with all the
asymptotic hypotheses to within \(o(1)\) in the exponents. Monotonicity
would bound every fixed positive order on a diagonal subsequence below
the required supremum by at least \(\epsilon\), a contradiction.

## 6. Checks and boundary

[Exact regression](../experiments/original_inverse_cubic_window.py) checks
the factorial numerator through cutoff 242, actual common-colour cubes
for \(k=1,\ldots,8\) with all \(2^j\) integral lifts and the true score
differences, a fifth-power interval and the rounded inverse example.
These are finite controls, not the asymptotic argument. The cube count
and ternary nonvanishing step also received a separate derivation.

**Next falsifiable test.** In a nearly-sixth-power obstruction with
\(M\asymp n^2\), the opposite case \(|rH|\ge n^{2-o(1)}\) for a fixed
\(r\) leaves only \(n^{o(1)}\) true differences of each fixed order in
a window of length \(O(M^2)\), by separated translations into the same
small-growth score host. This yields exact short lifts after colouring
away these differences. It does not imply (1): even as a model for
additive structure a dense high alphabet can have no-carry digits.
Test whether such a lift can nevertheless support a true cubic score at
every selected root. Intermediate sizes of the high alphabet are a
separate unresolved range. No supply theorem for early secant menus
or signed upper bound at the winning shift is claimed.
