# Centered dilation Gram and the three ranks of the ordinary score lattice

16 December 2026 UTC. **Proved for a single score stock.**
This improves the [shifted-shell estimate](polylog-friable-energy-shifted-shells.md#2-an-energy-bound-for-the-score-shore)
relative to the **bare**, not a weighted, energy envelope.
It does not close that envelope or the signed trace.

Fix \(y=(\log X)^{3/2}\). All lengths and integer heights below
are at most \(X^{O(1)}\). Write \(\lesssim\) to absorb
\(X^{o(1)}\) factors (in particular divisor bounds and the
truncated Euler product at \(1/3\)). The smooth integers up to
\(V\) number \(\lesssim V^{1/3}\). Take any nonempty set
\(\mathcal D\) of positive smooth integers in \([D,yD]\), put
\(N=|\mathcal D|,\ W=E^+(\mathcal D)\), and define
\[
 F(\theta)=\sum_{d\in\mathcal D}e(d\theta),\qquad
 G_R(\theta)=\sum_{1\le q\le R}F(q\theta),\qquad
 M_R=\int_0^1|G_R|^4,\qquad e(t)=\exp(2\pi it).
\]
Thus \(G_R\) keeps all integer multipliers, with **true**
factorization multiplicities. For integers \(U\ge1\) we obtain
\[
 \boxed{\displaystyle M_U\lesssim
   D^{1/3}U^3+D^{8/9}W^{1/3}U+D^{4/9}W^{2/3}U^2.}             \tag{1}
\]
One may take the minimum with \(U^3W\). The terms in (1)
arise respectively from ranks three, one and two. Short
vectors with zero coordinates need separate treatment.

## 1. Center *before* squaring the Gram

Allow a finite, possibly sparse set of positive multipliers
\(q\le X^{O(1)}\) with complex weights \(w_q\). Let
\[
 G=\sum_q w_q F(q\theta),\quad A=\sum_q|w_q|,\quad
 B=\sum_q|w_q|^2,\quad S=\sum_q |w_q||F(q\theta)|^2,\quad
 M=\int |G|^4,
\]
and let \(r(t)=\#\{d-d'=t:d,d'\in\mathcal D\}\).
Here and below integrals are over the unit circle. Parseval
and the literal divisor bound give
\[
 \int(S-AN)^2
  =\sum_{n\ne0}\left(\sum_{q\mid n}|w_q|r(n/q)\right)^2
  \lesssim B(W-N^2),\qquad
 \int |G|^2\lesssim BN.                                       \tag{2}
\]
Indeed Cauchy at each **nonzero** frequency costs only
\(\tau(|n|)\); each \(q\) sees the entire nonzero difference
square exactly once in the resulting sum. For \(G\) itself
all product frequencies \(dq\) are positive.

Now \(|G|^2\le AS\), whence
\[
 M\le A^2 N\int|G|^2+
           A\int |G|^2(S-AN)
    \lesssim A^2BN^2+AB^{1/2}M^{1/2}(W-N^2)^{1/2}.
\]
Since \(W\ge N^2\), this proves
\[
     M\lesssim \|w\|_1^2\|w\|_2^2 W,\qquad M_R\lesssim R^3W . \tag{3}
\]
In particular, the smooth multiplier set up to \(R\) costs
only \(R\) in place of \(R^3\), though that still falls short
of \(R^\beta\) at the desired exponent \(\beta<3/4\).
Using \(R^2\int S^2\) immediately with ordinary unit weights
would instead leave \(R^4N^2\). The improvement costs no
signed main term: only the constant Fourier coefficient of
the **quadratic Gram** was extracted. This section works for
arbitrary positive integer \(\mathcal D\) of polynomial height.

**Non-Cartesian variant.** With unit weights, let each of \(m\)
distinct multipliers have its own actual positive integer stock
\(\mathcal D_q\), of size \(N_q\) and energy \(W_q\). In (2)
the right sides become \(\sum_q(W_q-N_q^2)\) and
\(\sum_q N_q\); the center is \(\sum_q N_q\).
Thus the fourth moment costs
\[
         \lesssim m(\sum_q N_q)^2 + m^2\sum_q W_q
                \lesssim m^2\sum_q W_q .
\]
For instance if \(q\asymp R\), the \(d\)'s are smooth and
\(qd\) is in an interval of length \(H\), then
\(N_q\lesssim(1+H/R)^{1/3}\), by marking a smooth divisor
of size comparable up to \(y\) to \(1+H/R\) (count smaller
\(d\)'s separately). Hence \(W_q\lesssim1+H/R\) without
any energy envelope. Summing many arbitrary cuts need not
preserve this saving.

## 2. Count actual coefficient lattices

Write each solution in \(M_U\) as
\(\mathbf d\cdot\mathbf v=0\), where
\(\mathbf d\in\mathcal D^4\) and
\(\mathbf v=(q_1,q_2,-q_3,-q_4)\), \(1\le q_i\le U\).
For this fixed \(\mathbf d\), use the lattice
\[
       \Lambda=\{\mathbf v\in\mathbb Z^4:
                                      \mathbf d\cdot\mathbf v=0\}
\]
in its Euclidean three-space. Classify it by the dimension
\(j\) spanned by all its vectors of Euclidean norm \(\le2U\),
not only by vectors with the above sign pattern. Rank zero
makes no contribution. Write \(\lambda_i\) for the successive
Euclidean minima. In ranks one and two take a primitive shortest
vector \(\mathbf v_0\), and localize
\(\lambda_1\asymp R\); in rank two also put
\(\lambda_1\lambda_2\asymp J\). All dyadic sums cost subpowers.

We use two fixed-dimensional facts. In the span of the short
vectors the determinant of the saturated lattice is comparable
to the product of its first \(j\) minima by Minkowski's second
theorem. Its points in the ball of radius \(2U\) number
\(O(U^j/(\lambda_1\cdots\lambda_j))\): \(j\) independent vectors
of length at most \(2U\) have a fundamental parallelepiped
of diameter \(O(U)\), and summing the volume bound over
the cosets of their sublattice proves the assertion. In rank
three, \(\det\Lambda=\|\mathbf d\|_2/g\), \(g=\gcd_i d_i\):
adjoining a vector with dot product 1 against the primitive
normal gives a basis of \(\mathbb Z^4\).

**Rank three.** Each \(\mathbf d\) contributes \(O(U^3g/D)\).
The \(d_i/g\) are smooth of size at most \(yD/g\), so this
rank gives
\[
  \lesssim \frac{U^3}{D}
   \sum_{\substack{g\le yD\\g\ {\rm smooth}}}g(D/g)^{4/3}
  \lesssim D^{1/3}U^3,                                        \tag{4}
\]
using the Euler product on \(g^{-1/3}\).

**Full support for the shortest vector.** In either of the
remaining ranks, the number of possible \(\mathbf d\)'s at
scale \(R\) is at most
\[
                       \lesssim \min(D^{4/3},R^3W).           \tag{5}
\]
Indeed the trivial count is \(N^4\); for the other, count
all shortest-vector candidates, allowing any sign pattern
and positive absolute entries up to \(\lceil 2R\rceil\)
with a fixed dyadic convention \(R\le\lambda_1<2R\).
Each signed relation count is bounded by the fourth moment
by Hölder, so (3) applies. Rank one must have full support
because a true \(\mathbf v\) is a multiple of the shortest
vector. Multiply (5) by \(O(U/R)\) and use
\(\min(A,B)\le A^{2/3}B^{1/3}\) to obtain
\(D^{8/9}W^{1/3}U\). In rank two multiply by \(O(U^2/J)\);
\(R^2\ll J\), and
\(\min(A,B)\le A^{1/3}B^{2/3}\) gives
\(D^{4/9}W^{2/3}U^2\).

**Support three.** This can now occur only in rank two.
The fourth \(d_i\) is free, while a ternary relation
is counted by at most \(\int|G_{\lceil 2R\rceil}|^3\)
per sign choice. Equations (2)–(3) and the product
second moment give a total at most
\[
       \lesssim \frac{U^2}J N (RN)^{1/2}(R^3 W)^{1/2}
       \lesssim U^2 N^{3/2} W^{1/2}
       \lesssim U^2 D^{4/9} W^{2/3}.
\]
The last step uses \(N\le W\) and \(N\lesssim D^{1/3}\).

**Support two.** Relabel the two coordinates \(i,j\).
Then \(d_i=bt,\ d_j=at\) with \((a,b)=1\), \(a,b\)
smooth, \(\max(a,b)\asymp R\), and \(t\) smooth of
size \(\lesssim D/R\). There are \(\lesssim R^{2/3}\)
choices of \(a,b\). In the actual relation merge the two
terms into \(tw\), where \(w=\pm bq_i\pm aq_j\).
For fixed \(a,b,w\), the elementary two-variable linear
equation gives \(O(1+U/R)=O(U/R)\) representations since
\(R\le 2U\). If \(w=0\), the two products coincide and
so do the other two, costing \(\lesssim N^2U^2\) in all
by the divisor bound; this is covered by the rank-two
term of (1), since \(W\ge N^2\).

For \(0<|w|\ll UR\), enlarge \(t,w\) to the full indicated
ranges (retaining smoothness of \(t\)). Their product
polynomial \(H\) has
\(\int |H|^2\lesssim (D/R)^{1/3}UR\), again by the
divisor bound. The other two factors are \(G_U\) or their
conjugates. Hence this whole contribution, per choice of
coordinate pair and dyadic \(R\), is
\[
 \lesssim R^{2/3}\frac UR \left((D/R)^{1/3}UR\right)^{1/2} M_U^{1/2}
           =D^{1/6}U^{3/2}M_U^{1/2}.
\]
This is absorbed into (1) by solving the quadratic inequality
for \(M_U^{1/2}\). A shortest relation of support one is
impossible. This proves (1) including all degenerate supports.

## 3. Implications for genuine scores

Take \(T=X^{\Omega(1)}\), \(D=T^\nu\), \(U=\lfloor T/D\rfloor\),
and let \(S_t\) denote all positive smooth integers up to \(t\).
Set
\[
 \beta=.7498,\qquad K=\max\left(1,\ \sup_{1\le t\le yT}
                                      E^+(S_t)t^{-\beta}\right).
\]
No bound \(K=X^{o(1)}\) is assumed. With \(\mathcal D\) the
full band, every \(m\le T\) whose smooth part \(m_B\ge D\)
has a genuine score word by greedy multiplication. Thus for
\(B_D=\{1\le m\le T:m_B\ge D\}\) we obtain from (1)
\[
 E^+(B_D)\lesssim
 T^{3-8\nu/3}
 +K^{1/3}T^{1+( \beta/3-1/9 )\nu}
 +K^{2/3}T^{2-(14/9-2\beta/3)\nu}.                            \tag{6}
\]
This remains true with arbitrary subpower multiplicities on
the actual positive scores. On \(.75\le\nu\le.754\), the
last term dominates. Its exponent
\(c_\nu=2-(14/9-2\beta/3)\nu\) decreases from
\(1.208233\ldots\) to \(1.204010\ldots\).
For true difference counts \(r_S,r_B\) on \(S_T,B_D\),
\[
 \sum_\Delta r_S(\Delta)r_B(\Delta)
     \lesssim K^{5/6}T^{(\beta+c_\nu)/2}
     \le K^{5/6} T^{.9791}.                                   \tag{7}
\]
For example the shifts with \(r_B(\Delta)\ge T^{1/3-\epsilon}\)
have cardinality \(\lesssim K^{2/3}T^{c_\nu-2/3+2\epsilon}\);
their \(r_S\) mass is
\(\lesssim K^{5/6}T^{(\beta+c_\nu-2/3)/2+\epsilon}\).
At \(\nu=.754\) the latter exponent is below \(.6436+\epsilon\).

This controls an entire difference correlation and not just
the number of available shifts. But a bound for the original
signed score pairing does **not** follow: applying Cauchy to
the unweighted common-root count still incurs the additional
root factor, and the score energy estimate does not force a
high-multiplicity difference on a desired sparse family.
In particular (6) is a relative estimate, not a bound on
\(K\). At \(\nu=1\) the auxiliary bound (3) simply returns
the smaller-stock energy at the endpoint.

[Finite replay](../experiments/polylog_friable_centered_score_lattice.py)
checks the centered Fourier identities, the actual lattice
classification and exact exponent comparisons.
