# A bounded-order true vertical fibre at critical height, via return-conditioned blocks

**Proved here.** This concerns relative collision probabilities of actual
tuples, not a convex proxy or an artificial progression of possible totals.
At critical height the fixed-order gain below can be made larger than
any prescribed constant multiple of the usual logarithmic-decoupling
saving **in the exponent**. A positive power follows at every fixed
positive logarithmic power of the order. The unrestricted scalar
eighth-moment target is **open**.

## 1. Result

Let \(n\) tend to infinity, \(L=\log n,\ E=L/\log L\), with natural
logarithms. Let \(X\) be a random integer supported on \([-M,M]\)
with atom probabilities at most \(1/n\), where \(M\le n^C\), \(C\ge 2\)
fixed. The basic case is the uniform law on any \(n\) genuine roots.
Use two independent ordered words of length \(t\), all letters iid
with this law, and denote by \(\Delta_j\) the difference of their
\(j\)-th power sums. Fix \(0<\eta<3\), \(A\ge0\), and \(1\le W\le
n^{3-\eta}\). Assume
\[
 \sup_I\Pr(X\in I)\le e^{AE}/n
       \qquad (I\text{ any interval of length } W^{1/3}).
\]
For \(W=1\) this is automatic with e.g. \(A=1\), as it also is for
\(W^{1/3}\)-separated roots. For \(t_0\le t\le L\), uniformly,
\[
 \boxed{\quad
 \Pr(|\Delta_3|\le W \mid \Delta_1=\Delta_2=0)
 \ \le\ \exp\!\big[3\log^+(M/n^2)+C_1 E-c E\log t\big].\quad}       \tag{1}
\]
The positive constants \(t_0,C_1,c\) may depend on \(C,\eta,A\)
but not on \(n,t,M,W\) or the law. For any cubic \(f(x)=a x^3+
b x^2+c'x+d\) the corresponding score difference on these rows is
exactly \(a\Delta_3\). No origin or positivity of the raw interval
is needed.

* If \(M\le n^2\exp(B E)\), \(B\) fixed, then for **every** fixed
  \(P>0\) there is a **fixed** \(t=t(B,P,C,\eta,A)\) for which the
  left side is at most \(\exp(-P E)\) for all sufficiently large \(n\).
  This includes all arbitrary sets in \([-n^2,n^2]\) at \(W=1\).
* If \(M\le n^{2+o(1)}\), then for \(t=\lfloor(\log n)^\alpha\rfloor\),
  any fixed \(0<\alpha\le1\), the left side is at most \(n^{-c'\alpha}\)
  with \(c'>0\) independent of \(\alpha\). This persists for
  \(M\le n^{2+c''\alpha}\) with a sufficiently small positive \(c''\).
  A local mass upper bound \(n^{-1+o(1)}\) instead of \(e^{AE}/n\)
  also suffices in these power-saving conclusions.

To see the actual positive rows, give each first-two-sum pair \(u\)
weight proportional to the square of its probability, and let
\(p_u\) be the conditional law of the third sum. The left side of
(1) is the weighted mean of the probabilities that two independent
draws from \(p_u\) differ by at most \(W\). If that mean is at most
\(1/H\), one genuine row has at least \(H/2\) pairwise
\(W\)-separated (strictly more than \(W\) apart) third sums.
Indeed partition the line into half-open bins of length \(W\), use
Cauchy on their masses and retain a common parity. More generally
on all but \(H^{-1/2}\) of these **squared-weight rows**, any
row-dependent list of \(J\) intervals of length \(W\) captures at
most \(\sqrt{J}\,H^{-1/4}\) of the conditional mass, by Markov and
Cauchy after disjointizing the list. The actual roots are not resampled
from the list. Subtracting a fixed word of a successful row gives true
integer defects. Compare the earlier
[logarithmic-order theorem](../notes/original-logarithmic-fold-vertical-cubic-expansion.md),
which gives the larger gain \(n^{3-\epsilon}\) for exact readings
at order \(C_\epsilon\log n\), for arbitrary polynomial heights.

## 2. A relative growth dichotomy

Use the integral three-vector
\[
 V(x)=(x,x^2,\lfloor x^3/W\rfloor),\qquad
 \pi(u,v,w)=(u,v).
\]
Let \(q_s\) be the probability law of the sum of \(s\) independent
steps \(V(X)-V(X')\), with \(X'\) independent; set
\[
 a_s=q_s(0),\qquad b_s=(\pi_*q_s)(0).
\]
These are genuine return probabilities. Their characteristic
functions are nonnegative, so they are their respective largest
atoms, decrease with \(s\), and are log convex in \(s\) by Hölder
on the torus. Also \(a_s\le b_s\) and \(a_s\) is at least the
reciprocal of the size of the support of the positive \(s\)-fold
sum by Cauchy. For \(s\le 2L\) this gives
\(\log(1/a_s)=O_C(L)\).

We prove the following dichotomy. For any \(1\le k\le t/64\),
\(t\le L\), either
\[
 \boxed{\quad a_t/b_t\le n^{-c_0}\quad\text{or}\quad
              \log(a_k/a_t)\ge c_0 E\log(t/k).\quad}                    \tag{2}
\]
Here \(c_0>0\) depends just on \(C,\eta\); the local mass
hypothesis is **not** needed for (2). The important comparison is
to \(b_t\), not \(b_s\) at some earlier successful scale.

Suppose both alternatives fail and put
\[
 D=\log(a_k/a_t),\quad B=\log(b_t/a_t),\quad
 h=1+\log L+D/\log(t/k).
\]
Thus \(D,B\le c_0 L\), \(h\le 1+\log L+c_0 E\). We take \(c_0\)
sufficiently small at the end. The constants in the ensuing \(O\)'s
are independent of \(k,t,c_0\). Log convexity gives
\[
 \log(a_k/a_{2t})\le 3D,\qquad
 \log(a_{2t-2s}/a_{2t})\ll Ds/t\quad(2s\le t).
                                                                    \tag{3}
\]
For instance the successive losses of \(\log a_j\) after \(t\)
are at most \(D/(t-k)\).

### 2.1. Small doubling at an earlier scale, with mass on the same return

Condition \(2t\) steps on total zero, writing \(\Pr_*\) for this
bridge law. Any \(j\)-step block sum has law
\[
 w_j(v)=q_j(v)q_{2t-j}(-v)/a_{2t}.
\]
In particular
\(\Pr_*(q_j(v)<\epsilon a_{2t})\le\epsilon\) for \(0<\epsilon<1\);
the same is true for the complementary factor. Thus
\[
 \log(1/a_k)\le H_j:=\mathbb E_*[-\log q_j(v)]
                  \le \log(1/a_{2t})+1\qquad(k\le j\le 2t-k),           \tag{4}
\]
by integrating the tail. This is a cross entropy, not an assertion
of independence under conditioning.

Take dyadic sizes \(s=2^i k\) up to \(\sqrt{kt}\). There are
\(\gg\log(t/k)\) of them, \(s\le t/8\). By telescoping (4), one has
\(H_{2s}-H_s\ll h\). Fix this size. Write \(X_1,X_2\) for two
disjoint \(s\)-step sums with realized values \(x,y\). Their joint
bridge law is at most \(R q_s(x)q_s(y)\) with
\(R=a_{2t-2s}/a_{2t}\le\exp(O(h))\), using (3) and
\(s/t\le\sqrt{k/t}\). Under the independent product law
\[
 \Pr(q_{2s}(x+y)>T q_s(x))\le 1/T,
\]
since on that event one may replace \(q_s(x)\) by \(q_{2s}(x+y)/T\)
and sum first over \(x\). Hence the negative part of
\(\log(q_s(x)/q_{2s}(x+y))\) has bridge mean at most
\(1+\log R\). Its signed mean is \(H_{2s}-H_s\), so its mean
absolute value is \(O(h)\). The same holds for \(y\).

By Markov and the preceding tails, on a set of bridge probability
at least \(1/2\) both \(q_s(x),q_s(y)\) are within \(\exp(O(h))\)
of \(q_{2s}(x+y)\), and
\[
 q_{2s}(x+y),\ q_{2t-s}(-x),\ q_{2t-s}(-y)\ge a_{2t}/32.
\]
Choose a dyadic band \([q,2q)\) for \(q_{2s}(x+y)\) retaining at
least \(\exp(-O(h))\) bridge probability; there are \(O_C(L)\)
bands. Let \(U\) be the union of both endpoint sets of the retained
pairs. Then
\[
 |U|\le e^{O(h)}/q,\qquad
 \#\{\text{retained pairs}\}\ge e^{-O(h)}/q^2,\qquad
 \#\{\text{their sums}\}\le1/q.
\]
The middle bound uses the joint comparison by \(R\). By Cauchy
the additive energy of \(U\) is \(\ge e^{-O(h)}/q^3\), and its
size is also \(\ge e^{-O(h)}/q\). Polynomial
[Balog–Szemerédi–Gowers, e.g. Reiher–Schoen Theorem 1.2](https://arxiv.org/abs/2308.10245)
and the sum–difference inequalities give \(B_0\subset U\) with
\[
 |B_0|\ge e^{-O(h)}/q,\qquad
 |B_0+B_0|+|B_0-B_0|\le e^{O(h)}|B_0|,\qquad
 w_s(B_0)\ge e^{-O(h)}.                                              \tag{5}
\]
The last inequality holds because every retained endpoint has
\(q_{2t-s}(-x)\ge a_{2t}/32\) and \(q_s(x)\ge e^{-O(h)}q\).

### 2.2. Bring back the final lower law without paying one loss per block

Now let \(Z\) be the sum of a further disjoint \(t\) steps, with
value \(z\). By the bridge tail for \(t+s\) and (5), for some
\(\epsilon\ge e^{-O(h)}\) the event
\[
       x\in B_0,\qquad x+z\in G:=\{g:q_{t+s}(g)\ge\epsilon a_{2t}\}
\]
has bridge probability at least \(\epsilon\) (take half the last
mass in (5)). The joint law of \(X_1,Z\) is at most
\(e^{3D}q_s(x)q_t(z)\), since the remaining \(t-s\) steps are at
least \(k\). Hence the product probability is \(\ge e^{-O(h+D)}\).
Averaging in \(z\) and using the upper \(q_s(x)\le q e^{O(h)}\)
and the size bound in (5) and above it, there is a set \(Z_0\) of
\(q_t\)-mass \(\ge e^{-O(h+D)}\) each of whose elements has
\(\ge e^{-O(h+D)}|B_0|\) neighbors \(x\in B_0\) with \(z+x\in G\).
Consequently
\[
 |\pi Z_0|\ge e^{-O(h+D)}/b_t,\qquad
 |Z_0+B_0|\le e^{O(h+D)}/a_t.                                       \tag{6}
\]
For the second bound choose one representation of each \(z+x_0\)
and map each of its neighbors \(x\) to
\((z+x,x_0-x)\in G\times(B_0-B_0)\). These pairs are distinct and
recover \(z+x_0\). Use \(|G|\le1/(\epsilon a_{2t})\), (3) and (5).
This step avoids a loss raised to \(t/s\); it is why the growing
orders in (1) are allowed.

### 2.3. Count only the vertical slab of the host

Apply the [separated-rank cover, §1](original-short-bohr-rank-and-single-log-eighth-saving.md)
to \(B_0\). It supplies a symmetric convex progression \(P\)
of rank \(r=O(h)\), and \(S\subset B_0\) with
\[
 S-S\subset P,\qquad |P|/|S|\le \exp(O(h\log(2h))).
\]
This uses the subset in (7) there, not just existence of a cover.
The proof applies unchanged in \(\mathbb Z^3\): take the dual
three-torus in §1.2, and in §1.3 evaluate at three sufficiently
small independent axis frequencies to recover all three integer
coordinates on the lattice. A vector of sufficiently small sup norm
then has all three coordinates zero and is integer valued everywhere,
so the same discreteness and rank arguments apply.
Write \(P=\lambda(\Lambda\cap\mathcal C)\) with \(\lambda\) integral
on the lattice. Also \(|2P|\le5^r |P|\) by grouping lattice points
of \(2\mathcal C\) modulo \(5\Lambda\): subtract a representative
and divide by five.

Packing disjoint \(z+S\) with \(z\in Z_0\) covers \(Z_0\) by
at most \(|Z_0+B_0|/|S|\) translates of \(P\). Therefore
\[
 D_P:=|\{v:(0,0,v)\in P\}|
 \le |Z_0+P|/|\pi Z_0|
 \le \exp\big(B+O(D+h\log(2h))\big).                                 \tag{7}
\]
Indeed one representative of each distinct lower label in \(Z_0\)
gives disjoint translates of the vertical slice, and the packing
bounds the numerator by \(|Z_0+B_0||2P|/|S|\).
There is no assumption that a lattice point of the full vertical
slice is a genuine tuple difference.

Similarly \(B_0\) is covered by \(|B_0+B_0|/|S|\) translates of
\(P\). Its unconditioned \(q_s\)-mass is at least \(e^{-O(h)}\)
by its endpoint probabilities. Fixing all but one positive root of
the actual signed \(2s\)-tuple therefore gives a set of at least
\(n\exp(-O(h\log(2h)))\) distinct roots whose \(V(x)\)'s are in
one translate of \(P\), by the atom cap.

For these roots use one additional integer lattice coordinate with
the **true** value \(x^3\). Explicitly, for a progression translate
\(c+P\), choose \(z_x\in\Lambda\cap\mathcal C\) with
\(V(x)=c+\lambda(z_x)\). In \(\Lambda\times\mathbb Z\) the points
\((z_x,x^3)\) lie in a translate, in the last coordinate by \(Wc_3\),
of the symmetric body
\[
       z\in\mathcal C,\qquad |w-W\lambda_3(z)|\le W .
\]
The three readings on differences are \(\lambda_1,\lambda_2,w\).
The number of integer third readings on its exact vertical slice is
at most \((2W+1)D_P\), also when \(W\) is not integral. Since
\(r+1=O(1+c_0 E+\log L)=o(L)\), the
[exact-vertical occupancy theorem, (2)](original-vertical-convex-occupancy-projected-cubic-spectrum.md)
implies
\[
 n\exp(-O(h\log(2h)))\le ((2W+1)D_P)^{1/3} n^{o(1)} .
\]
Here \(\log M\asymp_C L\) by the atom bound and polynomial height.
As \(W\le n^{3-\eta}\), (7) contradicts this inequality for
\(c_0\) sufficiently small in terms of \(C,\eta\). This proves (2).

## 3. Quantitative start, including coarse third readings

We use [Schippa, arXiv:2302.10884v3, Theorem 1.7,
equation (7)](https://arxiv.org/html/2302.10884v3#S1.SS2):
for the **real three-dimensional moment curve**, the
\(\ell^2 L^{12}\) decoupling constant at scale \(\delta\) is
\(\le\exp(C'\log(\delta^{-1})/\log\log(\delta^{-1}))\) for
sufficiently small \(\delta\). This is not a polylog estimate.
Here it gives
\[
                       a_6\le n^{-6}\exp(O_{C,A,\eta}(E)).              \tag{8}
\]

For clarity, a coarse collision counted in \(a_6\) forces
\(\Delta_1=\Delta_2=0,\ |\Delta_3|\le6W\). Put
\(u_x=(x+2M)/(4M)\) and \(\gamma(u)=(u,u^2/2,u^3/6)\).
Take a nonzero Schwartz function \(\psi\) on \(\mathbb R^3\) with
smooth, even, nonnegative compactly supported Fourier transform,
positive near zero. Set \(T=c_* M^3/W\) with \(c_*>0\) a small
fixed constant. Expand the integral of the twelfth power of the
absolute value of
\[
                  \psi(y/T)\sum_x\Pr(X=x)e(\gamma(u_x)\cdot y).
\]
All terms have nonnegative kernel by Fourier convolution. On the
collisions just displayed the vector difference of the two
six-sums of \(\gamma\) is zero in its first two entries and
\(O(W/M^3)\) in its last, by the lower equalities. Therefore the
integral is \(\gg a_6\|\psi(\cdot/T)\|_{12}^{12}\) by continuity
and the choice of \(c_*\).

Take dyadic \(\delta\asymp K W^{1/3}/M\) with \(K\) a sufficiently
large fixed constant. All the bumps in frequency space have radius
\(O(W/(c_*M^3))\); they fit in their associated anisotropic boxes
of widths comparable to \(\delta,\delta^2,\delta^3\) by Taylor's
formula, since the curve frames and their inverses are bounded.
Also \(\delta\ll n^{-\eta/3}\) by the atom cap, and
\(\log(1/\delta)=O_C(L)\). Any one such box meets only bumps with
\(u_x\) in an interval of length \(O(\delta)\). Its \(L^{12}\)
piece is bounded by a constant times their total mass times
\(\|\psi(\cdot/T)\|_{12}\) by the triangle inequality (if using
sharp affine-box projections, these have uniformly bounded
\(L^{12}\) norm by the one-dimensional interval multiplier bound
and a change of variables). Each bump meets \(O(1)\) boxes.
The sum of squares of these masses is \(O(e^{AE}/n)\) by the
local mass assumption and bounded overlap. Applying the cited
decoupling estimate and raising to power twelve proves (8).
With the \(n^{-1+o(1)}\) local cap replace the right side by
\(n^{-6+o(1)}\).

Finally \(b_t\gg 1/(t^2 M^3)\) by Cauchy on the true positive
lower rows. A third-sum difference of modulus at most \(W\)
implies the integer difference of the two sums of the floored
values has modulus at most \(t+1\). Each of these signed vector
atoms has probability at most \(a_t\). Thus the desired probability
is at most \((2t+3)a_t/b_t\). Apply (2) with \(k=6\), using
(8) in the second alternative and \(\log t\le\log L\) in the first,
to obtain (1). In the local \(n^{-1+o(1)}\) variant there is an
additional \(o(L)\) in the exponent, harmless for fixed \(\alpha\).

## 4. Limits and a next check

The [finite ledger](../experiments/original_return_bridge_pte.py)
checks the actual bridge and independent-product distinctions,
small-block likelihood tails and cross-scale packing, including a
nonuniform law, nonintegral width, a strict small-order obstruction
and a genuine fifth-scale scalar control. It does not test asymptotic
constants.

Two losses are still significant. First a set of size \(n^{1-o(1)}\)
thinned from a height-\(n^2\) example need not satisfy the **fixed**
order height hypothesis in its new cardinality. Second the original
near-sixth model at critical height can require true residue rows of
size \(m\asymp n^{1/3}\) but height of order \(m^4\). Equation (1)
does not pay the extra height there. No conclusion that all low-fold
models are excluded, or that the scalar eighth moment is solved, is
drawn. A falsifiable next step is to find a fixed initial order \(k\)
with \(\log(a_k/b_t)\ll \log m/\log\log m\) on such rows for all
sufficiently large fixed \(t\), or exploit the failure as a separate
source of structure. Even the resulting fixed-order gain would still
have to be compared with the size of the actual modular kernel.
