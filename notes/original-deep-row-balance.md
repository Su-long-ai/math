# Balanced stocks on the second true jet, and the exact seven-step cost

**Proved for the minimal-joint branch with full raw growth.**
No small-fold hypothesis on the score is required. The exponent
loss on moving planes can be made arbitrarily small by choosing
a suitable fixed mesh. At the terminal \(6/7\) endpoint the
zero exponent is exact up to subpower factors, for a fixed mesh.

[A second, common-kernel proof](original-unequal-jet-kernels.md)
removes the mesh restriction for the **size** at every
\(0<\beta<1\), including \(6/7\) on a single prime.
The moving-plane assertion below is separate.

## 1. The statements

Let \(X\) be \(n\) distinct integers of height \(n^{2+o(1)}\)
or less. Put \(V(x)=(x,x^2,x^3)\), \(D_t(Y)=tV(Y)-tV(Y)\)
for any root set \(Y\). Assume
\[
      |D_t(X)|\le n^{6+o(1)}\quad (t\text{ fixed}),\qquad
      |s_0 X|\ge n^{2-o(1)}\quad(s_0\text{ fixed}).                   \tag{1}
\]
At a squarefree product \(Q\) of independently chosen dyadic
primes with a fixed list of positive exponents, take a typical
row \(X_r=\{x\in X:x=r\bmod Q\}\), meaning the row of a
uniform original root. Discard repeated primes. The **deep**
stock in original coordinates is
\[
       A_{Q,r}(t)=\{z/Q^2:z\in D_t(X_r)\cap Q^2\mathbb Z^3\}.
\]
In this row the divisibility is equivalent to \(Q^2\mid z_1\)
by expansion about \(r\).

For every \(0<\beta<6/7\), choose any fixed list of exponents
summing to \(\beta\), of mesh at most \(\eta\), with
\(100\eta<6-7\beta\). Then \(Q=n^{\beta+o(1)}\),
\(|X_r|=n^{1-\beta+o(1)}\), and with probability tending to one,
putting \(a=6-7\beta\), for every fixed \(t\ge6\)
\[
 \begin{split}
          |A_{Q,r}(t)| &= n^{a+o(1)},\\
  \max_{\Pi\text{ affine plane}} |A_{Q,r}(t)\cap\Pi|
                       &\le n^{2a/3+10\eta+o(1)},\\
  \max_{\ell\text{ affine line}} |A_{Q,r}(t)\cap\ell|
                       &\le n^{a/3+8\eta+o(1)}.                      \tag{2}
 \end{split}
\]
The uppers hold at every fixed order. The planes and lines may
depend on **all** the primes and the final row. It suffices
to consider rational subspaces, since the points are integral.
The same assertions hold at every prefix with its own \(\beta\).
At \(\beta=4/5,\ m=n^{1/5}\), this gives the requested
[plane bound](../checkpoints/original-mixed-row-transversality.md#3-simultaneous-true-changes-of-coordinates-in-the-deeper-kernel)
\(m^{4/3+\epsilon}\) for any prescribed \(\epsilon>0\)
on sufficiently fine fixed meshes. It does not give the same
claim for a single prime of exponent \(4/5\).

There is also a fixed list with \(\beta=6/7\) for which
\[
                         |A_{Q,r}(t)|\le n^{o(1)}                    \tag{3}
\]
at every fixed order. This is a stronger conclusion than
approximating a zero exponent by fixed losses on different lists.

## 2. Typicality and power kernels

As in [the ordinary row argument](original-sparse-line-pruning.md#2-uniform-bookkeeping-and-two-kernel-bounds),
a nonzero root difference of polynomial height has boundedly
many prime divisors on any fixed positive power scale.
Conditioned on a parent row of size \(m=n^{1-\beta+o(1)}\)
and choosing the next \(p\asymp n^\theta\) independently
with \(\theta<1-\beta\), one has for typical \(p\)
\(\sum_s m_s^2\le n^{o(1)}m^2/p\) for the child sizes.
A fixed power-small proportion of child labels has negligible
root probability by Cauchy. Typical child size is
\(n^{1-\beta-\theta+o(1)}\), also using that small rows
cost at most \(p\) times the cutoff. The selected root is
uniform given its parent label. Thus one can condition on
the entire parent set without taking a union over parents.
All bounds with \(o(1)\) in an exponent are first for every
fixed positive slack with vanishing exceptional probability.
Only finitely many steps occur; one can take a slow diagonal
over the orders and slack afterwards.

At a given parent write \(A_t=A_{Q,r}(t)\). These sets
contain zero, are symmetric and nested, and
\(A_t+A_s\subset A_{t+s}\).
Carry upper exponents \(a,b,c\) for the whole stock,
its largest plane stock and largest line stock through zero,
respectively. Affine estimates follow at doubled order.
For a typical next prime, the \(p^h\) kernel, \(h=2,3\),
has upper exponent
\[
                    \max(0,c-h\theta,b-2h\theta,a-3h\theta).         \tag{4}
\]
For a plane selected **before** the prime, its corresponding
kernel satisfies (4) without the \(a\) term. For a preselected
line leave just the first two terms.

Indeed apply the [three-dimensional](original-three-prime-powers.md)
or [lower-dimensional](original-planar-prime-powers.md)
power profile. For a fixed subspace first use the nested stocks
intersected with it, projected onto a subset of coordinates
injective there. Full divisibility implies divisibility in those
coordinates. For any fixed small \(\kappa>0\) find an order
\(v\ge t\) on a bounded dyadic list where the order-\(2v\)
stock has size at most \(n^\kappa\) times the order-\(v\)
stock, by telescoping the polynomial height bound.
The ratio of the latter size to the number of cosets of any
\(j\)-space hit is no larger than the order-\(2v\) stock on
that space, by subtraction inside a largest coset. Add one
representative per residue at order \(v\) to the order-\(t\)
kernel. These sums are distinct at order \(2v\). The fixed-loss
profile gives (4), choosing \(\kappa\) small depending on the
desired loss and \(\theta\). This proof uses only the finitely
many needed orders for each fixed slack. The plane or line used
at all dyadic orders is the **same** preselected one.

At the root the initial exponents are \(6,4,2\).
For the planes add representatives of the values of their
normal polynomial, using (1) for a raw normal and the
[uniform two-letter bound](../checkpoints/original-three-prime-powers.md)
otherwise. For all lines see the
[initial line argument](original-sparse-line-pruning.md#4-the-movable-line-issue):
the raw range suffices off the raw-zero plane; in that plane
use the critical-height projection lower in each direction
and the plane bound.

## 3. Passing to one more actual residue row

Write the child label modulo \(p\) as \(s\). Every deep
child vector maps injectively to \(z\in A_t\) by multiplication
by \(p^2\). By expansion of \((x-s)^3\), and \(p\nmid Q\),
\[
        z_3-3s z_2+3s^2z_1=0\bmod p^3,\qquad p^2\mid z.              \tag{5}
\]
A given such vector is available on at most two labels after
dividing the congruence by \(p^2\), unless \(p^3\mid z\).
In the latter case charge it on all \(p\) labels. Thus the
uniform-label average is bounded by **twice the \(p^2\) kernel
divided by \(p\)** plus the \(p^3\) kernel, both on the parent.
Use (4), Markov and the squared-size bound. The resulting
admissible upper exponent for the whole child stock is
\[
             a'=\max(0,a-7\theta,b-5\theta,c-3\theta).               \tag{6}
\]
For one preselected plane drop the \(a-7\theta\) term.
For a preselected line drop also the \(b-5\theta\) term.

Here is why the selection works for *moving* subspaces.
Two different linear planes cannot both meet \(A_t\) in more
than \(n^{(a+c)/2+\xi}\) points, for fixed \(\xi>0\) at a
sufficiently good parent. Their sets of points add into
\(A_{2t}\); any sum has at most \(n^{c+o(1)}\) representations
by subtraction on the intersection line. Two distinct linear
lines cannot both have more than \(n^{b/2+\xi}\) points,
since their sum is injective inside a plane at doubled order.
Therefore select one largest **linear** plane and one largest
linear line at this order, before the prime. Every child
linear stock is either small already or inherited from the
corresponding selected subspace. For affine stocks subtract a
base and use the statement for linear stocks at twice the order;
one does not claim uniqueness of a rich affine translate.
This gives the updates
\[
 \begin{split}
             b'&=\max(0,(a+c)/2,b-5\theta,c-3\theta),\\
             c'&=\max(0,b/2,c-3\theta).                              \tag{7}
 \end{split}
\]
In (6),(7) the inputs are upper bounds, not necessarily sharp.

For \(a>100\eta,\ \theta\le\eta\),
\(b\le 2a/3+10\eta,\ c\le a/3+8\eta\), formula (6)
gives \(a'=a-7\theta\). The two bounds in (7) are at most
\(2a'/3+10\eta,\ a'/3+8\eta\): for the two moving terms use
\(4\eta+14\theta/3\le10\eta\) and
\(5\eta+7\theta/3\le8\eta\). The other terms obey the same
inequalities directly. This proves all the uppers in (2).
For the lower, [weighted Vinogradov, Theorem 1.1](https://arxiv.org/pdf/1708.01220)
gives \(n^{6(1-\beta)-o(1)}\) distinct six-sum triples on
the actual row, by Cauchy. The first three monomials have
nonzero Wronskian and the height is polynomial in row size.
Their raw sums have one residue modulo \(Q\), hence at most
\(Q\) residues modulo \(Q^2\). Subtract a base in the largest
part. The resulting elements give at least \(n^{6-7\beta-o(1)}\)
distinct points of the deep stock at order six.

## 4. A larger last jump

Take \(J\) sufficiently large but fixed,
\(\eta=(6/7)/(J+40)\), then \(J\) steps of exponent
\(\eta\) followed by one of exponent \(d=40\eta\).
Right before the last jump \(a=7d=280\eta\), so the entire
prefix satisfies (2). In particular \(b\le 14d/3+10\eta
\le5d\) and \(c\le 7d/3+8\eta\le3d\).
Now (6) gives **zero**, proving (3).
This uses the cost of the singular \(p^3\) kernel as well:
the full-stock term there is \(a-9d<0\).
The jump can also satisfy \(3d<1/7+d\) if the ordinary-row
argument is wanted simultaneously.

[Consequences and scope](../checkpoints/original-deep-row-balance.md)
· [finite checks](../experiments/original_deep_row_balance.py)