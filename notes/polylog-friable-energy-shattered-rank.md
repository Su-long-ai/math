# Weighted shattering forces robust affine rank three on genuine word frames

2026-12-16 UTC. **A necessary condition on a failure of the
energy estimate, not a contradiction.** All coordinates below
are the literal integers in an additive word. No unproved supply
of repeated large frames is used.

## 1. Three coordinates give a large bank of genuinely shattered frames

Use the [private primitive reduction](polylog-friable-energy-primitive-envelope.md#2-main-new-reduction-proved).
At a macroscopic height \(T\), \(L=\log T\), the cutoff is
\(y=O(L^{3/2})\). The family \(\mathcal F\) of \(R\) distinct words
has the form
\[
 W=(x_1,x_2,x_3,x_4),\qquad x_1+x_2=x_3+x_4,\qquad
 0<x_i\le T,\quad x_i=c_i a_i ,
\]
with fixed \(c_i\), variable squarefree \(a_i\) on four disjoint
prime palettes, every variable prime coprime to all the \(c_i\).
If the target fails, the exponent \(\log_T R\) can be taken as
close as desired to \(3/4\) from below (or larger). Work with
\(R\ge T^{2/3+\xi}\) for some fixed \(\xi>0\).

Fix **any** three coordinates, say \(1,2,3\). Associate to a
word the subset of primes dividing \(a_1a_2a_3\); this is
injective, since the colors recover the three factors and the
equation recovers the fourth coordinate. Say a frame \(P\)
is shattered if every subset of \(P\) occurs as the intersection
with one of these actual prime sets. Put
\(q_i=\prod_{p\in P,\ {\rm color}(p)=i}p,\ q_4=1\),
\(Q=q_1q_2q_3\).

At least \(R\) frames are shattered. For completeness, split
a set family at the last coordinate into traces \(A,B\) with
this bit absent or present. Every frame shattered in \(A\cup B\)
works without the bit, and each frame shattered in \(A\cap B\)
works also with the bit. Induction gives at least
\(|A\cup B|+|A\cap B|=|A|+|B|\) such frames.
Since \(Q\) determines its frame and
\(\Psi(Z,y)\le Z^{1/3}T^{o(1)}\), there are at least
\((1-o(1))R\) distinct shattered frames with
\[
                 Q\ge R^3 T^{-o(1)}.                           \tag{1}
\]
Here the loss in the exponent can tend to zero sufficiently
slowly to dominate the uniform Rankin loss. In particular for
\(R\ge T^{3/4-\epsilon}\) this gives
\(Q\ge T^{9/4-3\epsilon-o(1)}\), **not** necessarily \(Q>T^{9/4}\).
The all-present witness shows \(q_i\le T\), and the two
largest \(q_i\)'s have product at least \(Q^{2/3}\).

Choose one all-present witness \(W_0\) and for each \(p\in P\)
one witness \(W_p\) omitting only \(p\) among \(P\). We may
choose them arbitrarily. Each \(W_0\) serves at most
\(\tau(x_1x_2x_3)=T^{o(1)}\) frames; each \(W_p\) serves at
most \(y\tau(x_1x_2x_3)=T^{o(1)}\) choices of the frame and
omitted prime. These witnesses are actual roots, not formal
copies of the prime marks.

## 2. A short saturated-index argument, also for differences

For **any** subset \(P'\subset P\), set
\(D_p=W_p-W_0\) and let \(r\) be the rational rank of the
\(D_p,\ p\in P'\). Then \(r\le3\), and
\[
             \prod_{p\in P'}p\ \ll\ y^r T^r.                 \tag{2}
\]
Indeed choose \(r\) independent such differences, indexed
by \(p_1,\ldots,p_r\). Write \(\Lambda\) for the saturation
of their integer span in \(\mathbb Z^4\), and \(d\) for
the index of their integer span in \(\Lambda\). For every
\(p\in P'\setminus\{p_1,\ldots,p_r\}\) of color \(i\),
all the chosen differences have \(i\)-coordinate zero
modulo \(p\), whereas \(D_p\in\Lambda\) has that coordinate
nonzero modulo \(p\). Thus reduction of that coordinate
modulo \(p\) descends to a **surjective** homomorphism of
the finite index quotient onto \(\mathbb Z/p\); hence
\(p\mid d\). Any nonzero \(r\)-rowed minor of the chosen
basis is divisible by \(d\) (express the basis in an
integral basis of \(\Lambda\)). Its size is at most
\(r!T^r\). Restoring the at most \(r\) omitted primes proves
(2). This argument does not assume the other differences
span a prescribed plane modulo \(p\).

The same argument works when all single omissions in \(P'\)
are taken on **any fixed face** of the shattered cube:
hold every mark in \(P\setminus P'\) at any on/off status,
take a base with every mark of \(P'\) present, then omit
each one in turn. In particular, whenever
\(\prod_{p\in P'}p>2y^2 T^2\), **three actual differences
are independent on every such face**. The all-present and
single-omission words therefore span the entire balanced
hyperplane, even affinely. This is stronger than the
existence of three independent position vectors.

Take the full frame in (1). Removing the at most three
pivot primes from it gives a common actual divisor frame
\(q'_i\mid x_i\) for **four affinely independent words**,
with product \(\ge Q/y^3\). Any resulting frame comes from
at most \((1+y)^3\) original frames. There are therefore
\(R T^{-o(1)}\) distinct such common frames. In the three
marked coordinates their genuine cofactor heights satisfy
\[
             \prod_{i=1}^3(T/q'_i)\le T^{3+o(1)}/R^3 .
\]
This exponent is \(3/4+O(\epsilon)+o(1)\) at
\(R\ge T^{3/4-\epsilon}\). The unmarked fourth cofactor
is only bounded by \(T\); it must still be smooth.

## 3. Simultaneous modular rank on most of the logarithmic mass

Use three independent pivot differences as above. Dropping
coordinate four identifies the integral balanced hyperplane
with \(\mathbb Z^3\). Let \(B\) be the resulting \(3\times3\)
matrix of pivot rows; \(0<|\det B|\le 6T^3\). For \(p\) not
one of the pivot primes, its marked column vanishes modulo
\(p\). The rank \(r_p\) of \(B\bmod p\) is 0, 1 or 2. If
\(I,J,K\) are the products of these three types of prime, then
\[
  I^3J^2K\mid\det B,\qquad IJK\ge Q/y^3,\qquad
  I^2J\le6y^3T^3/Q,\qquad
  K\ge \frac{Q^2 I}{6y^6T^3}.                                \tag{3}
\]
Indeed the determinant has valuation at least \(3-r_p\)
by row reduction, or the integer Smith form. The last
inequality follows by writing \(IJ=(I^2J)/I\).
Thus even a **single fixed pivot triple** spans the full
marked hyperplane modulo primes of product
\(K\ge T^{3/2-6\epsilon-o(1)}\) at the stated near-target
scale. At each such prime \(p\), some two pivots together
with \(D_p\) have determinant prime to \(p\). This is a
simultaneous statement, not three separately chosen
frames.

For instance, on these primes one can encode all the
on/off patterns in one integer linear form of the
differences. For a difference \(D=W-W_0\), write
\(C_{ab}(D)=\det(B_a,B_b,D)\), using the same projection
as before. Take
\(C=C_{12}+tC_{13}+t^2C_{23}\). For each \(p\mid K\) the
three linear forms reduce modulo \(p\) to multiples of the
marked coordinate, not all zero. Avoid at most two
residues of \(t\bmod p\) to keep the combination nonzero.
Primes \(p\le 2\omega(K)+2\) may be discarded at total
logarithmic cost \(O(\omega(K)+1)=o(L)\), by Chebyshev
and the distinct-prime bound. Each remaining prime excludes
at most two integers in \([0,2\omega(K)]\), so one \(t\)
works simultaneously. Then for every actual witness
\[
             p\mid C(W-W_0)\quad\Longleftrightarrow\quad
             p\mid W_i\qquad (p\ {\rm retained,\ color}\ i).
\]
The size is \(T^{3+o(1)}\), and **this scalar is not known
to be smooth**. The three literal marked coordinates also
encode their own bits without any such linear combination.

## 4. What would still be needed

The same shattering bound applied within one fixed primitive
positive sum row of \(M\) books gives a first-coordinate
frame of weight \(M^3 T^{-o(1)}\), or a two-coordinate
frame if both colors are used. Single omissions then give
actual pairs with a common marked gcd product at least
\(M^3 T^{-o(1)}\), and each endpoint is reused subpower
often. This is a supply of roughly \(M\), **not \(M^2\)**,
comparisons. The difference between the two matters in
any estimate of the energy.

Neither (2) nor (3) gives a numerical contradiction. Even
for the whole frame (2) allows \(Q\ll y^3T^3\). In fact,
without the smooth completion condition, take any three
coprime squarefree \(q_i=o(T)\) with prime factors at most
\(y\). For every prescribed pattern, choose \(x_i\) in
\([.72T,.78T]\) by Chinese remaindering to residues 0 or 1
at the primes of \(q_i\), independently in each coordinate.
Then \(x_4=x_1+x_2-x_3\) is still in the dyad \((T/2,T]\).
Thus bare divisibility bits and the literal ordered equality
can realize total frame weights arbitrarily close to \(T^3\)
in the exponent. The missing estimate has to use the actual
friability of the complete roots or some other additional
structure. In particular the four different three-color
projections of one family cannot simply be united into a
single shattered frame.

[Finite check](../experiments/polylog_friable_shattered_rank.py):
the true smooth sample tests frame projection, all masks,
face rank and lattice-index divisibility. A separate exact
CRT family exercises the high-rank branch and the non-smooth
guard; the latter is not a sample of the full friable problem.
