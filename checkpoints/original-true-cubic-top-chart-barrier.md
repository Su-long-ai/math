# A true cubic top-chart countermodel with raw all-grid control

**Status: proved model exclusion, not a near-sixth example.** A true cubic, its
actual real top digit, an exact native low-digit decomposition on those roots,
all raw difference-grid bounds, and small additive defect of the one top
factor do not supply an affine short-walk compression. The same top
decomposition holds up to a subpower palette on every fixed fold of the true
scores. The model explicitly fails the genuine low-fold cardinality premise:
in fact its three-fold score set has order \(n^{3-o(1)}\), not \(n^{2+o(1)}\).
This delineates uses of that premise; neither the unrestricted eighth moment
nor the genuine near-sixth top-factor problem is settled here.

## 1. One actual root per real top cell

Let \(P\to\infty\) run through primes \(P\equiv2\bmod3\), fix the cubic
\(f(x)=x^3\), and take
\[
 U=\lfloor P\exp(-(\log P)^{3/4})\rfloor,\quad
 \Omega=\lfloor P^6/U\rfloor,\quad
 B=\lfloor\exp(\sqrt{\log P})\rfloor,\quad
 d=\lceil\log_B U\rceil.
\]
All the score cells \(\lfloor x^3/\Omega\rfloor=u+2U,\ 0\le u<U\),
are on the same true positive shell \(x\asymp P^2\). Each preimage has
real length \(\asymp P^2/U\gg P\), and therefore contains a full integral
block \(P b_u+[0,P-1]\), with \(b_u\) fixed before any random choice. Adjacent
block starts are separated by \(\gg P^2/U\), by the mean-value theorem (and
the error \(<P\) in using the first eligible start).

Use standard length-\(d\) base-\(B\) digits \(v(u)\) and choose independent
uniform \(w_i\in\mathbb F_P\). Put
\[
 \Phi(u)=w\cdot v(u)\pmod P,\qquad
 x_u=P b_u+a_u,\quad 0\le a_u<P,\ a_u^3=\Phi(u)\pmod P.
\]
The cube root is unique because \(P\equiv2\bmod3\). For \(X=\{x_u\}\),
\(n=U=P^{1-o(1)}\), \(M\asymp P^2=n^{2+o(1)}\), and
\[
 f(x_u)\bmod P=\Phi(\lfloor f(x_u)/\Omega\rfloor-2U).
\]
This is a genuine one-layer root chart; a complementary modulus can be
included with its finite factor identically zero. It does not claim any
native \(P^j\) digit with \(j>1\).

On the cyclic top domain \(\mathbb Z/U\mathbb Z\), the additive defect of
\(\Phi\) belongs to a set \(E\) of size \(\exp(O(d))=P^{o(1)}\). To see this,
base-\(B\) addition has carries in \(\{0,1\}\), and subtraction of the one
fixed number \(U\), if required, has borrows in \(\{0,1\}\). The digit
difference is a sum of a fixed wrap vector and bounded integer combinations
of the adjacent carry vectors \(B e_i-e_{i+1}\); its image under \(w\) has
at most \(C^d\) possibilities. One can append the leading zero slot to
account for the terminal carry, including if \(U=B^d\). Fixed-order sums
of these defects and shifts by a bounded integer still have \(P^{o(1)}\)
values. Thus for every fixed \(k\) the **real** integer score
\(s=\sum_{i=1}^k f(x_{u_i})\) satisfies
\[
 s\bmod P\ \in\
 \Phi\big(\lfloor s/\Omega\rfloor-2kU\bmod U\big)+E_k,\qquad |E_k|=P^{o(1)}.
\]
The real top carry is in \(\{0,\ldots,k-1\}\). Taking a modal palette value
makes this exact on a \(P^{-o(1)}\) fraction of the actual ordered words.
The same proof treats fixed signed folds. This is a decomposition of true
labels, not a bound on the number of true scores.

## 2. All actual raw grids, with one public choice of the weights

For \(h\ne0\) let \(m(h)=\#\{(u,v):x_v-x_u=h\}\).
If \(P\mid h\), a collision requires \(\Phi(u)=\Phi(v)\).
There are at most \((2B-1)^d\le P\exp(-(\log P)^{3/4}+O(\sqrt{\log P}))=o(P)\)
possible nonzero digit differences. Each is orthogonal to random \(w\) with
probability \(1/P\), so with probability \(1-o(1)\) all native root residues
are distinct, and \(m(h)=0\) for \(P\mid h\ne0\).

For a fixed \(h\) with \(P\nmid h\), translate each prechosen block by \(h\);
it meets at most a constant number of other blocks. Thus the deterministic
candidate graph has \(O(U)\) oriented edges and bounded in- and out-degree.
An ordered candidate sequence is called innovative when each new edge has at
least one endpoint digit vector outside the linear span of all earlier
endpoint vectors. Condition on their previously revealed inner products with
\(w\).

* If both new values are jointly free, the congruence
  \(a_v=a_u+h\bmod P\) holds with probability \(1/P\).
* If just one value is free and the other fixed, the same bound holds.
* If both depend on one free value, write
  \(a_v^3=c a_u^3+b\) with \(a_u^3\) uniform. The requested congruence makes
  \((a_u+h)^3-ca_u^3-b=0\). The quadratic coefficient \(3h\) is nonzero;
  there are at most three choices of the uniform \(a_u\).

Consequently a fixed innovative \(s\)-edge sequence is carried with
probability at most \((3/P)^s\), even though the actual difference, stronger
than the congruence, was tested on the same original roots. There are at most
\((CU)^s\) candidate sequences, so the expectation of carried innovative
sequences is at most \(C_1^s\).

An \(r\)-dimensional affine subspace over \(\mathbb F_P\) meets the digit box
in at most \(B^r\) points: project injectively onto \(r\) suitable coordinates.
If \(m(h)\ge P^\eta\), after \(j\) steps in the greedy ordering the earlier
span contains at most \(B^{2j}\) possible endpoints, and at most \(CB^{2j}\)
of the edges are no longer innovative. With
\(s=\lfloor\eta\log P/(8\log B)\rfloor\) there are at least
\((P^\eta/2)^s\) ordered carried innovative sequences. Markov and a union
bound through the \(O(P^2)\) true \(h\)'s prove
\(\sup_{h\ne0}m(h)\le P^\eta\) with probability \(1-o(1)\), even for
\(\eta=(\log P)^{-1/5}\). In particular, for **every** (also adaptively
selected) positive integral grid step \(D\) and integer \(K\ge1\),
\[
 \sum_{0<|j|\le K}m(Dj)^2 \le 2K P^{o(1)},\qquad
 E_{\rm raw}(X)=\sum_hm(h)^2\le n^{2+o(1)} .
\]
No random ordinate is independently reselected for different grids.

## 3. No fixed-power affine short-walk compression

Fix \(0<\theta<1\) and take \(V=\lfloor P^\theta\rfloor\). With probability
\(1-o(1)\), uniformly over every interval \(I=\{b,\ldots,b+V-1\}\subset[0,U)\),
real slope \(c\), real intercept \(c_0\), and \(y\bmod P\), one has
\[
 \#\{u=b+j\in I:\ \Phi(u)-\lfloor c j+c_0\rfloor=y\bmod P\}
 \le P^{o(1)}.                                                 \tag{1}
\]
For the union bound one may restrict \(c\in[0,P)\), \(c_0\in[0,1)\):
discarding their integral periods only changes \(y\) or a multiple of \(P\).
The rounded labels on \(0\le j<V\) are constant within each face of the
arrangement of \(O(PV^2)\) lines \(cj+c_0=m\), including the boundary faces.
There are \(O(P^2V^4)\) distinct label words. For a fixed word and \(s+1\)
indices of the interval whose digit differences from the first have rank
\(s\), equality of their entire corrected labels has probability \(P^{-s}\);
the common label removes the need to union bound over \(y\). With at most
\(U\) intervals and \(V^{s+1}\) choices of the indices, the bad probability
is \(O(P^{3+(s+5)\theta-s})\). Choose any fixed \(s\) making this exponent
negative. Each surviving fibre has digit vectors in an affine
\((s-1)\)-plane, and hence has size at most \(B^{s-1}=P^{o(1)}\).
For each fixed \(\theta\) this holds simultaneously with §2. One can
diagonalize over any fixed countable family or infer shorter lengths by
monotonicity on enclosing intervals.

In particular the short difference palette against *every affine slope*
has \(\ge V/P^{o(1)}\) values. For every **fixed** \(I,c,c_0\), orthogonality
also gives
\[
 \frac1P\sum_{\alpha\bmod P}
 \left|\frac1V\sum_{j=0}^{V-1}
 e_P\big(\alpha[\Phi(b+j)-\lfloor c j+c_0\rfloor]\big)\right|^2
 \le P^{o(1)}/V .
\]
This last expectation is not a maximal estimate allowing the slope to
vary with \(\alpha\). Nor does (1) exclude a multiband theorem that
specifically uses the genuine small-cardinality hypothesis.

## 4. The model genuinely fails low fold

Its true cubic sixth moment is at most \(P^{3+o(1)}\) with high probability.
For a six-word of actual block indices whose vectors have rank \(\le3\),
choose the at most three basis indices and express every remaining vector
in their span. There are only \(O(U^3 B^{18})=P^{3+o(1)}\) ordered words,
and for each fixed choice of \(w\) at most one actual root per block.
For rank \(\ge4\), count **all exact integer solutions** in the enclosing
interval \([1,CP^2]\) first. The classical [Hua bounds](https://www.math.purdue.edu/~twooley/2023ant/2023antnotes.pdf) for the cubic fourth
and eighth moments and Cauchy bound that raw sixth moment by
\(O_\epsilon((P^2)^{7/2+\epsilon})\); lower endpoint and dyadic shell only
restrict the count. Any fixed actual six-word satisfying the equation
uses prechosen blocks, and its joint realization imposes its full rank many
independent linear constraints on \(w\), hence probability at most \(P^{-4}\).
The expected rank-\(\ge4\) contribution is \(P^{3+o(1)}\), and Markov loses
only another subpower factor. All events in §§2–4 therefore simultaneously
hold for some choice of one \(w\). Actual score orthogonality and Cauchy
then give
\[
 |3f(X)|\ge |X|^6/T_6(X)\ge |X|^{3-o(1)}.
\]
The construction is compatible with a near-sixth proof requiring true
\(|k f(X)|\le n^{2+o(1)}\) for each fixed \(k\); it specifically prevents
dropping even the \(k=3\) condition in an attempt to force small top
correction palettes.

**Finite regression:** experiments/original_true_cubic_top_chart_barrier.py
checks the actual root blocks; native cube roots; fixed-order exact
floor carries; injectivity and raw gap/grid ledgers; exact score sixth
moments; and rounded-affine fibre enumeration in small windows with the
chosen fixed intercept. These finite results are not the probabilistic
estimate or the main eighth-moment claim.
