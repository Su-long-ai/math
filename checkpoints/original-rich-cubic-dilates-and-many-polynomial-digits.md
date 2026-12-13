# Many polynomial digits: cubic-rich directions force sharp score growth

**Proved, not the unrestricted scalar eighth moment.** We can now allow
a fixed number of arbitrary simultaneous polynomial residue digits,
including several of the same highest degree, and a fixed number of
parameters. The leading image may be thin in its linear span. A new
receiver does **not** choose a common physical modulus or require a
progression inside that image. It consumes genuinely dense lists of
integer multiples in many different cubic directions.

## 1. A short-relation receiver

Write \(N\to\infty\) and use only polynomial-height integers, with
fixed exponents. Let \(B\subset\mathbb Z\) satisfy
\[
                 |kB-kB|\le N^{b+o(1)}
                \quad \text{for each fixed positive integer } k.       \tag{1}
\]
Let \(g\) be any fixed integral cubic. For every \(w\) in a set \(W\)
of distinct integers, suppose we have a possibly different set
\(A_w\subset[-R,R]\cap\mathbb Z\), where \(R=N^{\gamma+o(1)}\),
\(\gamma>0\) fixed, and
\[
         |A_w|\ge R N^{-o(1)},\qquad s_w+g(w) A_w\subset B.             \tag{2}
\]
Here \(g(w)A_w\) is scalar dilation; the small losses are uniform.
Then
\[
                    \boxed{|W|\le N^{b/3+o(1)}.}                       \tag{3}
\]

First shorten the lists. For any fixed \(0<\tau<\gamma\), divide
\([-R,R]\) into intervals of length \(S=\lfloor N^\tau\rfloor\).
In a best interval for each \(w\), subtract one of its present labels.
We now have \(g(w)A'_w\subset B-B\), with
\(A'_w\subset[-S,S]\), \(|A'_w|\ge N^{\tau-o(1)}\).
Ignore the at most three zeros of \(g\).

Take a maximal list \(g(w_i)\), \(1\le i\le h\), with no nonzero
integer relation of coefficient height \(\le 2S\).
For any **fixed** \(k\le h\), the sum over the first \(k\) of
\(a_i g(w_i)\), \(a_i\in A'_{w_i}\), is injective in the choices.
It lies in \(kB-kB\). Thus \(h\le\lfloor b/\tau\rfloor\) eventually:
otherwise take the fixed next integer in this argument. In particular
\(h\) is bounded and \((4S+1)^h\le N^{b+o(1)}\).
Maximality, and independence of the chosen list at this very height,
give for every remaining \(w\), and trivially for each chosen one,
\[
          j g(w)=\sum_i e_i g(w_i),\qquad
           1\le j\le 2S,\qquad |e_i|\le 2S .                         \tag{4}
\]
We do not eliminate relations successively at unchanged height.

Fix \(j\) and use the full-rank sublattice of \(\mathbb Z^h\)
defined by \(j\mid\sum e_i g(w_i)\). On it the reading
\(\pi(e)=\sum_i e_i g(w_i)/j\) is integral. The symmetric box
\([-2S,2S]^h\) has at most \(N^{b+o(1)}\) such readings, even counting
addresses. The [sharp cubic occupancy theorem, §1 (2)](original-all-sublog-rank-and-fixed-near-unit-width.md)
applies to the fixed cubic \(g\), with fixed rank and height bound
\(M=N^{O(1)}\), so there are at most \(N^{b/3+o(1)}\) different \(w\)
for this \(j\), uniformly in all strides and in \(j\).
Sum over the at most \(2S\) denominators and then let the **fixed**
\(\tau\) tend to zero. This proves (3), including when the original
lists have unrelated translations. No assertion about sumsets of
growing order is used.

## 2. The input class and scalar conclusions

Let \(p\) tend to infinity through primes, \(N=p^m\), with
\(m,r,d\ge1\) fixed. Use canonical representatives \([z]_p\in[0,p)\),
and write \(\langle z\rangle_p\) for the centered ones. For
\(u\in\mathbb F_p^m\) consider genuine integers
\[
        x(u)=c_*+\sum_{i=1}^r c_i[P_i(u)]_p,\qquad
             P_i\in\mathbb F_p[U_1,\ldots,U_m],\quad\deg P_i\le d.     \tag{5}
\]
The integer coefficients \(c_*,c_i\) may vary with \(p\) with
polynomial height, and all field coefficients are arbitrary.
Write \(H_i\) for the homogeneous degree \(d\) part, possibly zero.
The relevant exponent is the size of the **actual integer top image**
\[
 \left|\left\{\sum_i c_i[H_i(u)]_p:u\in\mathbb F_p^m\right\}\right|
                  =N^{\sigma+o(1)}.                                  \tag{6}
\]
One may pass to subsequences. Replacing the representatives in (6)
by centered ones changes the cardinality by at most a fixed factor.

Let \(U\) be **any** set of \(N^{1-o(1)}\) indices, and
\(Y=\{f(x(u)):u\in U\}\), for a fixed integral cubic \(f\) with
leading coefficient \(a_f\ne0\). We prove
\[
 \left.
 \begin{array}{c}
   |kY-kY|\le N^{b+o(1)}\quad\text{for every fixed }k
 \end{array}
 \right\}
                  \quad\Longrightarrow\quad b\ge 3\sigma.              \tag{7}
\]
Equivalently, for each \(\epsilon>0\), some fixed signed fold has
size at least \(N^{3\sigma-\epsilon}\) eventually (by diagonalization,
after translating to nest the folds). In particular if \(Y\) lies in
one translate or reflection of a set of subpower doubling and size
\(N^{b+o(1)}\), then \(b\ge3\sigma\) by Plünnecke–Ruzsa.

For example, (6) has \(\sigma=1\) for **every** one-parameter standard
digit chart with some actual top term: take distinct places
\(c_i=p^{e_i}\) with fixed nonnegative integer \(e_i\), and at least
one \(H_i\ne0\). The top digits determine \(u^d\), hence leave at most
\(d\) choices. Gaps between places, several simultaneous top digits,
and arbitrary lower terms are harmless. This includes the
[one-highest-digit rotation](original-rotated-modular-digit-mixed-power-supplier.md)
at the exponent level (there also with a nonzero low-place digit and a
physical multiple of \(p\) at a lower degree). For general \(m\), the
same \(\sigma=1\) follows for those distinct places whenever the joint
homogeneous map has a nonzero \(m\)-by-\(m\) Jacobian minor over the
field. In particular the full degree-\(d\) Veronese list works, even
when its image is thin in its span.

To check this last sufficient condition, discard \(O_{m,d}(p^{m-1})\)
indices where the chosen polynomial minor vanishes, by the elementary
polynomial zero bound. For fixed output of these \(m\) coordinates,
there are at most \((d+1)^m\) remaining inputs. Indeed perturb the
\(m\) equations \(F_i=0\) by adding \(T U_i^{d+1}\) to the \(i\)-th.
Each nonsingular solution lifts to a distinct solution in
\(\mathbb F_p[[T]]^m\) by solving the same invertible linear system
for each next coefficient. Over \(\mathbb F_p((T))\), the quotient by
the perturbed equations is spanned by monomials with each exponent
\(\le d\), by reduction in total degree, and its dimension bounds the
number of distinct rational solutions by evaluation (or the Chinese
remainder theorem). This proves the claim. For arbitrary weights it is
(6), not merely a formal Jacobian count, that matters.

**Scalar application.** For any reference set of \(N^{1-o(1)}\)
indices with distinct actual roots, let \(F\) be its scalar exponential
sum. At amplitude \(|F|\ge N^{1-o(1)}\), every measurable set of such
angles has measure at most \(N^{-3\sigma+o(1)}\) by the
[true high-set host extraction, §4](original-curved-chart-power-defect-supplier.md).
That extraction gives a single low-doubling host of size at most the
inverse measure times \(N^{o(1)}\) containing a translate of the scores
of some \(N^{1-o(1)}\) actual indices. Only polynomially large measures
need be considered. Thus when \(\sigma=1\) the whole indicated band
contributes at most \(N^{5+o(1)}\) to \(T_8\). When \(\sigma>2/3\)
there is a fixed power saving \(T_8\le N^{6-\nu}\) for some \(\nu>0\)
at fixed parameters and a fixed margin in \(\sigma\). Indeed if
\(T_8\ge N^{6-o(1)}\), then \(T_4\le N^{2+o(1)}\) by the
[true binary-score bound](original-short-bohr-rank-and-single-log-eighth-saving.md);
after removing amplitudes below \(N^{1-o(1)}\) with the loss tending
to zero sufficiently slowly, there must be a high set of measure at
least \(N^{-2-o(1)}\), a contradiction. The claims about high sets
also hold for arbitrary fixed complex weights of modulus at most one:
at each even moment the true equality expansion dominates its weighted
version, so the unweighted moment lower bounds used by the extraction
are unchanged. None of this covers arbitrary intermediate amplitudes.

## 3. Actual small top directions without any image equidistribution

We need a real approximation fact. For fixed \(d,r\), some
\(c=c(d,r)>0\) works for every sufficiently large \(T\) and every
real vector \(\alpha\) of length \(r\):
\[
      1\le t\le T,\qquad
             \max_i\|t^d\alpha_i\|_{\mathbb R/\mathbb Z}\le T^{-c}
                 \quad\text{for some integer }t.                      \tag{8}
\]
Here is a short proof so that no degree-uniform or shrinking-target
equidistribution assumption is needed.

For one coordinate \(d=1\) is Dirichlet approximation. Take \(d\ge2\),
\(k=d-1\) and \(c>0\) sufficiently small in terms of \(d\).
If (8) fails, the Fejér kernel of order \(J=\lceil T^{4c}\rceil\)
at each \(n^d\alpha\), \(1\le n\le T\), is
\(O(T^{2c}/J)=o(1)\). Its constant coefficient is one, and all
coefficients have modulus at most one. Thus for some
\(1\le l\le J\), the normalized sum
\(S=T^{-1}\sum_{1\le n\le T} e(l\alpha n^d)\) has
\(|S|\gg T^{-4c}\). Taking \(T\) integer suffices, reducing the
ultimate exponent if needed. On iterating ordinary differencing,
\[
 |S|^{2^k}\ll_d T^{-k}\sum_{|h_i|<T}
    \min\{1,(T\|\beta h_1\cdots h_k\|)^{-1}\},\qquad \beta=d!l\alpha.
\]
Indeed each squaring groups by one difference; Cauchy in previous
differences contributes only constants with this normalization. The
surviving \(n\)'s form intervals and the last polynomial is linear
with the indicated slope. The zero-product terms cost \(O_d(1/T)\);
all other absolute products up to \(T^k\) have multiplicity
\(T^{o(1)}\) by the fixed divisor bound.

Choose a reduced \(a/q\) by Dirichlet with
\(q\le T^{k+1/2}\), \(|\beta-a/q|\ll 1/(qT^{k+1/2})\).
For \(n\le T^k\), replacing \(\beta n\) by \(an/q\) incurs
\(O(T^{-1/2}/q)\), so in each consecutive \(q\)-block the displayed
minimum sums to \(O(1+(q/T)\log(2q))\), also on a partial block.
Consequently
\[
          |S|^{2^k}\ll T^{o(1)}(q^{-1}+T^{-1/2}).
\]
Thus \(q\le T^{4c\,2^k+o(1)}\). Now \(t=d!lq\) satisfies
\(t\le T^{4c(1+2^k)+o(1)}\) and
\(\|t^d\alpha\|\ll t^{d-1}T^{-k-1/2}\), contradicting the assumed
failure for small enough \(c\). To add a coordinate, first apply the
previous-dimensional result up to \(T^{1/2}\), with exponent \(c'\le1\),
giving \(s\). Then treat \(s^d\alpha_r\) up to \(T^{c'/(4d)}\).
The additional multiplier to the \(d\)-th power costs at most
\(T^{c'/4}\) on the first coordinates. This proves (8).

Fix a small constant \(\delta>0\). For each distinct integer in (6)
choose one \(u\), and apply (8) up to \(T=N^\delta\) with
\(\alpha_i=[H_i(u)]_p/p\). For \(v=tu\) the actual integers
\(b_i=\langle H_i(v)\rangle_p\) satisfy
\[
 |b_i|\le pN^{-\eta},\qquad
 b_i=t^d[H_i(u)]_p-p e_i,\qquad |e_i|\le T^d+1,                       \tag{9}
\]
with some fixed \(0<\eta<\min(c\delta,1/m)\).
The vector \(v\) can be formed in the field because we are obtaining
a **direction**, not relabeling all the actual input indices by
different transformations. Freeze \(t\) and all the real carries
\(e_i\) by pigeonhole. The new leading reading
\[
                L(v)=\sum_i c_i b_i
                    =t^d\sum_i c_i[H_i(u)]_p-p\sum_i c_i e_i
\]
is injective in the old integer reading within this class. Therefore
there are at least
\[
                 N^{\sigma-(1+dr)\delta-o(1)}                         \tag{10}
\]
different small-direction readings. When proving (7) by contradiction
we have \(\sigma>b/3\); take \(\delta\) small and delete the possible
zero reading. No assumption on the distribution of the top image
inside a box, or on the vanishing of field carries, was made.

## 4. Each such direction supplies its own dense dilates

Fix one of the directions \(v\ne0\) above. Partition
\(\mathbb F_p^m\) into affine lines in this direction, with genuine
parameters \(z=0,\ldots,p-1\) on each line. Split their parameters
into blocks of length \(H=\lfloor N^{\eta/d}\rfloor\), padding tails.
Total slot capacity is \(O(N)\). On one block at least \(H N^{-o(1)}\)
indices are in the prescribed \(U\), regardless of how these indices
were selected. Writing the field input there as \(u_0+zv\) with local
integer \(0\le z<H\), the integer lift \(Q_i(z)\) of \(P_i(u_0+zv)\)
can be chosen with degree-\(d\) coefficient exactly \(b_i\), other
coefficients arbitrary lifts. Thus
\[
 x(u_0+zv)=c_*+\sum_i c_i Q_i(z)-p\sum_i c_i
                    \lfloor Q_i(z)/p\rfloor .
\]
Each quotient floor differs from a real polynomial of degree below
\(d\) by at most two, since \(|b_i|H^d\le p\).
Color the occupied indices by the residues of all these floors
modulo a fixed integer \(D>2^{d+1}\); a single color still has density
\(N^{-o(1)}\) in the block.

Set \(k=3d\). Regard that color as a set in
\(\mathbb Z/(4H+1)\). It has at least
\(H^{k+1} N^{-o(1)}\) additive \(k\)-cubes, by the usual repeated
Cauchy inequality \(\|1_E\|_{U^k}\ge |E|/(4H+1)\).
The first coordinates of all vertices are ordinary integers in
\([0,H)\), so all parallel edges lift to the same signed increment
in \((-H,H)\). Cubes with any zero increment cost \(O_k(H^k)\).
On each \(d\)-face the mixed difference of each quotient floor
vanishes: it is divisible by \(D\) and at most \(2^{d+1}\) in
absolute value by the approximation. In the multilinear Boolean
expansion of these floors there are therefore no terms of degree
\(\ge d\).

On every remaining cube with real integer increments \(h_i\),
the degree-\(d\) part of the actual \(x\) comes solely from
\(L(v) z^d\). In the notation of the
[one-chart true lift](original-curved-chart-power-defect-supplier.md),
the mixed differences are exactly
\[
       \Delta^{3d}x=\Delta^{3d}x^2=0,\qquad
       \Delta^{3d}f(x)=a_f (3d)!\,L(v)^3 \prod_{i=1}^{3d} h_i.         \tag{11}
\]
Only terms using all \(3d\) different Boolean variables survive;
this accounts for the factorial even with repeated increment values.
For each nonzero product there are at most \(N^{o(1)}\) ordered
signed factor lists and \(H\) starting points. Thus the products in
(11) give at least \(H^{3d}N^{-o(1)}\) distinct integers of absolute
value at most \(R=H^{3d}=N^{3\eta+o(1)}\). All corresponding right
sides belong to the **same** \(B=2^{3d-1}Y-2^{3d-1}Y\), which has
(1) under the hypothesis of (7).

Apply (3) with \(g(t)=a_f(3d)!\,t^3\), comparing with (10).
We obtain \(\sigma-(1+dr)\delta\le b/3\) for every sufficiently
small fixed \(\delta>0\). This proves (7).

## 5. Controls and boundary

The [exact regression](../experiments/original_many_digit_leading_stencils.py)
checks genuine one- and two-parameter integer score cubes, nonzero
signed products, the short-basis injection with actual denominator
classes, and physical top reads with carries. In particular
\((2+p)[z]_p-[2z]_p\) has \(p\) distinct integer readings whereas
\(2[z]_p-[2z]_p\) has just two, although both field combinations
are zero. The finite recurrence control checks every accepted carry
group, not the asymptotic existence statement in (8).

At the ordinary fifth-scale calibration \(x(j)=[j]_p,\ j\ne0\),
\(f(x)=x^3,\ n=p-1\), every fixed signed fold lies in an interval
of size \(O_k(n^3)\), and Cauchy gives \(T_8\ge n^5/4\). Both are
compatible with \(\sigma=1\); this is not a forced excess example.

For an arbitrary sparse set there is no proof that its digits have
bounded degree and a sufficiently large actual top image, or that
many cubic directions give the lists (2) by some other mechanism.
This result supplies a sharp receiver and a concrete new family of
suppliers. It does not turn sparse root injection into (6), nor
exclude the full middle-amplitude obstruction.
