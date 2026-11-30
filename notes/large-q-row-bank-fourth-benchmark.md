# Fourth-energy benchmark for actual all-depth-one row banks

This audits the \(L^2/L^4\) interpolation alternative to the
[off-native phase transfer](large-q-hexagon-off-native-grid-transfer.md).
An affine-record comparison gives a real (but insufficient) weighted
saving. A genuine dilation example reaches the critical fourth scale
even outside a large classical rational mask. The needed fourth mean
for arbitrary sparse inputs remains unproved.

Use the same \(M\asymp n^2,\ P=n^a,\ Q=n^b\) with \(b=1/2+\beta\).
For each actual \(p,q,i,j\) denote by \(G_{p,q,i,j}\) one independent
role bank, of raw mass at most \(W=M^{O(\eta)}n^2/(P^2Q)\).
Set \(\mathcal E_s=\sum_{p,q,i,j}\int|G_{p,q,i,j}|^s\),
summing a fixed number of role types if needed.

## Exact exponent target and comparison to an affine record

By the binary divisor bound, \(\mathcal E_2\ll M^\eta P n^2\).
Each such bank participates in \(O(P)\) cyclic \(p\)-row patterns.
Using the three-factor arithmetic–geometric mean, followed by
\(\|G\|_3^3\le\|G\|_2\|G\|_4^2\) and Cauchy over all actual
labels, the full absolute mixed upper is
\[
                 O(M^\eta nP^{3/2}\mathcal E_4^{1/2}).
\]
At forced scale \(n^{4+\delta}/(P Q^2)\), the fourth
target sufficient for a power saving is therefore
\[
                    \mathcal E_4
              \ll n^{6+2\delta-\xi}/(P^5Q^4).          \tag{1}
\]
This amounts to a per-bank average of
\(n^{6+2\delta-\xi}/(P^8Q^5)\), about \(n^{7/2}\)
in the small-parameter window.

At genuinely independent auxiliary primes \(r\asymp R\),
average finite-sample alias contributions to \(\mathcal E_4\)
are at most \(M^\eta\sum W^4/R\), by the true nonzero
Fourier defect divisor count. This is
\(O(M^\eta n^8/(P^5Q^3R))\). Thus finite transport
at \(R\ge n^{2+b-2\delta+\xi'}\) with a fixed strict
margin accommodates (1)'s scale for these aliases.
It does not prove the zero-frequency part (1).

In the [affine-closed record argument](extremal-affine-long-primitive-reduction.md),
one does obtain the following true fourth-energy improvement,
even for arbitrary independent marked bank deletions:
\[
            \mathcal E_4\ll
                  M^\eta T P^{-2}(PQ)^{-\epsilon_0},
                  \tag{2}
\]
up to a fixed factor in the choice of the record exponent
\(\epsilon_0>0\). Indeed enlarge by positive orthogonality
for the **even** fourth moment, before applying norms.
Write \(m_{i,r}\) for the actual populations of the
\(p\)-row \(i\) and \(q\)-row \(r\). The individual root
cell has true affine pitch \(pq\), giving the smaller
comparison height \(O(M/(PQ))\). Its root eighth moment
is bounded by
\(M^\eta (T/n^5)(PQ)^{-\epsilon_0}m_{i,r}^5\).
Minkowski then bounds the bank's fourth power by that
common coefficient times
\[
 \left(\sum_r(m_{i,r}m_{j,r})^{5/8}\right)^4
   \le \left(\sum_r\sqrt{m_{i,r}m_{j,r}}\right)^3
         \sum_r m_{i,r}m_{j,r}
   \ll M^\eta (n/P)^3 W_{i,j}^{\rm enl}.
\]
The first inequality is Hölder and \(W_{i,j}^{\rm enl}\)
is the full pair mass of the enlargement. Its total
over all labels and row pairs is \(O(M^\eta P n^2)\):
each true nonzero ordinary difference has boundedly
many \(q\)-labels in the band, and the equal-root
contribution \(O(nP Q)\) is smaller. This proves (2).
For \(T\asymp n^{5+\delta}\) the ratio of (2) to the
threshold (1), before a power margin, is
\(n^{-1-\delta}P^3Q^4(PQ)^{-\epsilon_0}\);
it still loses near a full factor \(n\) at small excess.
This is a residual cross-cell fourth-energy obstacle,
not an auxiliary sampling or p-adic alias loss.

## A genuine classical-minor fourth-scale lower

For pure cubes take \(A=d[1,n]\) with \(d\asymp n\) a
prime distinct from the labelled primes. Use two fixed
disjoint well-separated parameter slabs of length
\(\asymp n\) at heights \(\asymp n\). In any fixed actual
\(p\)-row pair, keep the directed long bank between the
slabs with noncritical \(q\)-row and actual \(q\)-match.
All nonzero ordinary gaps have exact depth one because
\(0<|x/d-y/d|<n<q^2\) and \(q\nmid d\).
If \(PQ\ll n\) with a power margin, each available
\(p q\) cell inside each slab has population
\(\asymp n/(p q)\), hence \(W\asymp n^2/(p^2q)\).

Every true score in this bank is a multiple of
\(m=d^3q\). At each \(\alpha=j/m\) all phases are 1.
On disjoint intervals of radius
\(w=c/(d^3n^3)\asymp M^{-3}\) around these centers,
\(|G(\alpha)|\gg W\) for an absolute small \(c>0\).
Consequently their fourth integral is
\[
                  \gg W^4 m w
                         \asymp n^5/(p^8q^3).           \tag{3}
\]

Most of these genuine intervals remain outside the whole
classical rational mask of denominator \(L_0\le n^{3-\rho}\),
even with arbitrary translations per denominator.
Indeed for a grid of denominator \(\ell\), the \(m\ell\)
differences of the two sets of centers run over a grid
of spacing \(1/\operatorname{lcm}(m,\ell)\), each with
multiplicity \((m,\ell)\). Thus the fraction of peak
centers within its arc radius plus \(w\) is at most
\[
       O\!\left(\ell\left(w+\frac{L_0}{\ell M^3}\right)
                                          +\frac{(m,\ell)}m\right),
\]
uniformly in the relative translation. Summing
\(\ell\le L_0\) bounds the lost fraction by
\(O(L_0^2/M^3+L_0\tau(m)/m)=o(1)\).
A fixed number of the native \(p q^k\) masks at the
previously removable widths also loses \(o(1)\):
the first term is now \(O(pq^k(w+\lambda_k))\),
and the gcd term is \(q/m\) since \(d\) is distinct
from \(p,q\). Thus (3) holds on the actual minor
complement, not just on an auxiliary rational grid.

Summing (3) over all true label pairs and row pairs
gives \(\gg n^5/(P^5Q^2)\) up to logs.
This reaches the exponent in (1) as
\(a,\beta,\delta\) approach zero; more precisely the
ratio to the zero-margin threshold is \(Q^2/n^{1+2\delta}
=n^{2\beta-2\delta}\) up to logs. It does **not**
contradict an upper with the required fixed excess
allowance when \(\beta\ll\delta\), nor an upper after
a stronger structural reduction on the root set. The example is a scaled
short progression, so in particular it is not a counterexample after the
full affine-record height minimization.
It rules out a uniform additional power below the
critical fourth benchmark on arbitrary light,
actual long banks merely by excluding rational masks.
