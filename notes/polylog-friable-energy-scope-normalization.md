# A two-sided incidence operator bound for actual close clumps

16 December 2026 UTC. **Conditional structure of a hypothetical large
smooth row.** This strengthens the uniform sign estimate in the
[regular sampling lemma](polylog-friable-energy-regular-marker-sampling.md#1-more-economical-regular-sampling).
It controls the operator with each prime scope normalized by the
size of its *smaller* side, not only the more common unnormalized
covariance. The bound is simultaneous in the test vector and
allows powers of \(\log h\) just above \(1/2\) for the sample size.
It is not an integral lifting statement.

## 1. Statement

Suppose \(x_i+y_i=h,\ x_i,y_i\asymp h,\ (x_i,y_i)=1\) with
\(h^\lambda\) or more distinct books for fixed \(\lambda>0\).
Use the private setup: \(x_i=c_x a_i,\ y_i=c_y b_i\) with
squarefree \(a_i,b_i\) on disjoint prime palettes up to
\(Y\ll L^{3/2},\ L=\log h\). Put \(w_p=\log p\),
\(a_{ip}={\bf1}_{p\mid a_i b_i}\), and let \(v_i\) be the
probability vector with mass \(w_pa_{ip}/(2L)\) at each variable
prime, the remaining mass at a dummy atom. The only incidence
bounds used are
\[
        \sum_p w_p a_{ip}\le2L,\qquad
        S=\sum_p w_p\ll L^{3/2}
\]
by the elementary Chebyshev bound.

For every fixed \(\alpha>1/2\) we may choose two disjoint clumps
of the same size \(m=(1-o(1))\lfloor L^\alpha\rfloor\), with
distinct books, gap positive and width-to-gap ratio at most
\(h^{-\rho}\), \(\rho\asymp_\lambda(\log L)^{-3}\). The empirical
means of \(v\) differ by \(o(1)\) in \(\ell^1\). In **each**
clump separately, let \(J_p=\{i:a_{ip}=1\}\), \(n_p=|J_p|\),
\(P=I-{\bf1}{\bf1}^{\mathsf T}/m\). For some \(\xi>0\)
depending on \(\alpha\), we have
\[
 \boxed{\displaystyle
 \left\|\sum_{0<n_p<m}
  \frac{w_p}{\min(n_p,m-n_p)}
       (P{\bf1}_{J_p})(P{\bf1}_{J_p})^{\mathsf T}
                  \right\|_{\rm op}\ll L^{1-\xi}.}           \tag{1}
\]
Any subset of the primes can be kept. For example, on mean-zero
real vectors \(u\), the quadratic form
\(\sum_p w_p(\sum_{i\in J_p}u_i)^2/\min(n_p,m-n_p)\)
is \(o(\rho L)\|u\|_2^2\) with constant scopes omitted.
Uniform sign-statistic variance follows directly: subtract the
dummy sign from each tested sign, divide the centered sum by
\(2L\), and use Cauchy and
\(\sum_p w_p\min(n_p,m-n_p)\le 2Lm\) in (1). More explicitly,
if \(b_p\) have modulus at most two then
\[
 \left\|\sum_p w_p b_p P{\bf1}_{J_p}\right\|_2^2
 \le \left\|\text{operator in (1)}\right\|_{\rm op}
                 \sum_p w_p |b_p|^2\min(n_p,m-n_p).
\]
Thus the variance is \(O(L^{-\xi})\), sufficient for the
[height obstruction](polylog-friable-energy-adelic-bracket-height.md).
No claim of a single common eigenbasis is implicit.

## 2. The information cost of spectral normalization

Use a fixed channel \(I\mapsto Z\) where \(I\) is the book.
With probability \(1/2\), draw an atom from \(v_I\). With the
other \(1/2\), draw \(p\) independently with law \(w_p/S\) and
reveal the pair \((p,a_{Ip})\). The two alphabets are disjoint.
If \(S=0\) the conclusion about scopes is empty and a dummy
channel suffices. There are polynomially many atoms in \(L\).

Write \(K_i\) for the channel law on book \(i\). For a law
\(\mu\) on the finite books, put \(\nu=\sum_i\mu_i K_i\),
\(\epsilon=L^{-3/4}\), and
\[
                      F(\mu)=H(\mu)-\epsilon^{-1}H(\nu),
\]
where \(H\) is Shannon entropy in nats. At any parent law, take
a finite probability decomposition \(\mu=\sum_j\theta_j\mu_j\)
maximizing \(\sum_j\theta_j F(\mu_j)\). Such a decomposition
exists: the convex hull of the compact graph in finite dimensions
is compact and every point has a finite decomposition. Generate
the refinement label \(J\) with conditional probabilities
\(\theta_j\mu_j(i)/\mu(i)\) on the positive support, independently
of \(Z\) given \(I\). The trivial decomposition shows that
\[
                     I(I;J)\le\epsilon^{-1}I(Z;J)              \tag{2}
\]
at this parent, where \(I(\cdot;\cdot)\) denotes mutual information.

Every positive-weight posterior \(\mu_j\) has squared maximal
correlation at most \(\epsilon\) for this channel. Indeed, write
\(\mu'\) for that posterior. Perturb its positive masses to
\(\mu'_i(1+t f_i)\) with \(\mathbb E_{\mu'} f=0\).
If the second derivative of \(F\) were positive at zero,
a symmetric two-way split would improve the decomposition.
The second derivative is
\[
                -\mathbb E f^2+\epsilon^{-1}
                              \mathbb E(\mathbb E[f\mid Z])^2.
\]
Zero-probability output atoms do not change under this perturbation.
Dualizing the conditional expectation by Cauchy gives
\[
        \operatorname{Var}_{\mu'}(\mathbb E[g(Z)\mid I])
                       \le\epsilon\operatorname{Var}(g(Z)).  \tag{3}
\]
In particular, (3) holds for arbitrary real tests of the bit
observations, not only bounded signs.

## 3. Keeping two separated intervals and close means

Start with a uniform power-of-two substock \(2^a\) of distinct
books in increasing \(x_i\) order, \(a\asymp_\lambda L\).
Reveal their **rank bits** in \(N=\lceil(\log L)^3\rceil\)
consecutive stages of lengths \(B\asymp_\lambda L/N\)
differing by at most one. After revealing each block, use the
refinement of Section 2 on the actual posterior. Generate \(Z\)
only as a test channel, independent of the entire history given
the book.

The total conditional information about the book from all
refinements, with earlier observations always conditioned on,
is at most \(\epsilon^{-1}H(Z)=O(L^{3/4}\log L)\) by (2)
and the chain rule. At every stage the expected relative entropy
of its posterior against the uniform law on its complete rank
prefix is bounded by this same quantity. In fact it is the
conditional information from the refinement history given the
prefix. In the chain rule for that history, additionally
conditioning each term on the later rank bits cannot increase
it: those bits are functions of the book, so the reduction
is exactly the conditional information between the later bits
and that refinement label.

Choose a stage in the first half with conditional information
about \(Z\) from parent to fully refined child
\(O(\log L/N)=o(1)\); such a stage exists by the chain rule.
Pinsker and the first half of the channel imply that the child
mean of \(v\) is \(o(1)\)-close to the parent mean in \(\ell^1\)
except on mass \(o(1)\), taking a sufficiently slowly vanishing
threshold. Also the parent and child relative entropies just
discussed are at most \(L^{7/8}=o(B)\) off mass
\(O(L^{-1/8}\log L)\), by Markov. Thus some good parent has
\(1-o(1)\) of its mass on good children. The conditional entropy
of the next rank block there is at least \(B\log 2-o(B)\)
by the parent relative entropy bound and data processing.
There must be \(\exp(B\log 2-o(B))\) distinct next prefixes
carrying good children: condition on the good-child event,
pay at most \(\log 2\) for the event and at most \(B\log 2\)
times the exceptional mass for its complement.

Take one good child per such prefix. Their physical intervals
are disjoint and ordered. Each complete prefix still has
\(M\ge h^{c_\lambda}\) books; the entropy bound on its posterior
in particular rules out a singleton support. Bucket the positive
physical widths into \(O(L)\) dyads and take the extreme two
children in the largest bucket. The gap contains all intervening
widths, so the claimed width-to-gap bound follows, and the means
are close to their common parent's. Each selected law satisfies
(3). Moreover its mass on individual books of probability
greater than \(M^{-1/2}\) totals \(O(L^{-1/8})\): that heavy
set has at most \(M^{1/2}\) elements, hence uniform mass at most
\(M^{-1/2}\); applying the relative entropy bound to this
binary event costs at most an additional \(\log 2\).

## 4. Empirical control before deletions

In either posterior use the doubled bank \(j=(p,b)\) for
\(b=0,1\), with scope bit \(a_{ij}={\bf1}_{a_{ip}=b}\),
weight \(w_j=w_p\) and frequency \(f_j=\mathbb E a_{Ij}\).
Choose \(0<\gamma<\alpha-1/2\), put
\(\tau=L^{-1/2-\gamma}\), and sample
\(m_0=\lfloor L^\alpha\rfloor\) independently.
The expected per-slot mass of rare scopes \(f_j<\tau\)
is at most \(2S\tau\ll L^{1-\gamma}\), so the total is at
most \(m_0\epsilon_r L\) with probability tending to one,
where \(\epsilon_r=L^{-\gamma/2}\).

For the frequent scopes define the random vector
\[
             z_i(j)=\sqrt{w_j/f_j}\,(a_{ij}-f_j).
\]
Use in (3) the bit-channel test
\(g(j)=\theta_j\sqrt{2S/(w_j f_j)}\) on frequent outputs
and zero otherwise. Its second moment is \(\|\theta\|_2^2\),
and its conditional expectation minus its mean equals
\(\langle\theta,z_i\rangle/\sqrt{2S}\). Consequently
\[
           \mathbb E z_i z_i^{\mathsf T}\preceq 2S\epsilon I,
              \qquad \|z_i\|_2^2\ll L/\tau .
\]
For the second inequality the positive-bit scopes in a row
have total incident weight at most \(2L\). The negative-bit
scopes with \(f_j<1/2\) correspond to positive frequencies
above \(1/2\) with total weight at most \(4L\). All remaining
large frequencies, and the centered nonincidences, cost \(O(S)\).

Let \(Z_0\) be the sampled matrix with rows \(z_i\).
A matrix exponential bound, proved below, gives with high probability
\[
        \|m_0^{-1}Z_0^{\mathsf T}Z_0\|_{\rm op}
             \ll S\epsilon+L\log L/(m_0\tau).
\]
Also every frequent empirical count \(n_j\) is at least
\(m_0 f_j/2\) with high probability by scalar Chernoff and a
polynomial union bound. Hence with \(P_0\) the mean-zero
projection, the operator
\[
 B_f=\sum_{j\ {\rm frequent}}\frac{w_j}{n_j}
       (P_0{\bf1}_{J_j})(P_0{\bf1}_{J_j})^{\mathsf T}
             \preceq (2/m_0)P_0 Z_0Z_0^{\mathsf T}P_0
\]
has norm at most \(\epsilon_b L\), where
\(\epsilon_b\ll L^{-1/4}+\log L/(m_0\tau)=L^{-\Omega(1)}\).

For completeness the matrix bound only needs the following
elementary trace argument. If \(0\preceq X\preceq I\) and
\(H\) is symmetric, \(g(t)=\operatorname{tr}\exp(H+tX)\)
satisfies \(g''(t)\le g'(t)\). Indeed \(g'=\operatorname{tr}
X\exp(H+tX)\); in an eigenbasis at \(t\), \(g''\) sums
\(|X_{ij}|^2\int_0^1 e^{s\lambda_i+(1-s)\lambda_j}ds\).
These derivative identities follow by differentiating the
exponential series. Convexity bounds this by
\(\operatorname{tr}X^2\exp(H+tX)\le g'\).
Thus \(g(1)\le g(0)+(e-1)g'(0)\). For independent summands
\(X_i=z_i z_i^{\mathsf T}/R\), \(R=C L/\tau\), condition on
the preceding sum and iterate. In dimension \(n\) this gives
\[
 \mathbb E\operatorname{tr}\exp(\sum X_i)
      \le n\exp((e-1)m_0\,2S\epsilon/R).
\]
The exponential of the top eigenvalue is bounded by this trace
before expectation; Markov with \(O(\log L)\) extra exponent
gives the assertion.

The empirical \(v\)-mean is within \(o(1)\) in \(\ell^1\)
with high probability: sum the coordinate standard errors,
using Cauchy on the prime coordinates and
\(\sum_p v_i(p)^2\ll\log L/L\), and treat the dummy separately.
This costs \(O(L^{1/4}/\sqrt{m_0})\) in expectation.
The fraction of heavy draws is polynomially small with high
probability by Section 3 and Markov. Light repetitions have
probability at most \(m_0^2 M^{-1/2}\). Select simultaneous
good realizations for both clumps.

## 5. Peeling both banks without destroying the operator

Delete heavy draws and match the deletion counts by arbitrary
deletions on the opposite side. Write \(k_0=o(m_0)\) for
the common initial loss, polynomially small as a fraction.
Call all rare scopes dead; also declare a frequent scope dead
when at least half its **original** incidences are removed.
At any stage with \(k\le m_0/4\) deletions on a side, the
deletion indicator \(r\) satisfies
\[
 r^{\mathsf T}B_f r=\sum_{j\ {\rm frequent}}\frac{w_j}{n_j}
          (|R_{\rm del}\cap J_j|-kn_j/m_0)^2
       \ge \tfrac1{16}\sum_{j\ {\rm dead,\ frequent}} w_j n_j.
\]
Thus the total original incident weight in newly dead scopes
is at most \(16\epsilon_b Lk\) on that side.

While some kept row has dead-scope mass \(>\eta L\), remove
it and an arbitrary kept row from the other side. Take
\(\eta=L^{-\Omega(1)}\) tending to zero sufficiently slowly
that \(\eta\ge64\epsilon_b\) and \(\epsilon_r/\eta=o(1)\).
Dead scopes are monotone, so at common loss \(k\)
\[
           (k-k_0)\eta L\le2m_0\epsilon_r L+32\epsilon_b L k.
\]
This precludes ever reaching \(\lfloor m_0/4\rfloor\) and
gives \(k=o(m_0)\). On the final clump, the contribution of
dead scopes with nonempty support, normalized by their *new*
sizes, has norm at most \(\eta L\): on a mean-zero vector
use Cauchy inside each scope and then the per-row dead-mass
bound. The live scopes cost at most \(2\epsilon_b L\) by
extending a mean-zero kept vector by zero to the original
sample and using the retained half of each live scope.
Since the doubled bank contains both a scope and its complement,
selecting the smaller member for each nonconstant prime gives
(1) by positivity. The means change by \(o(1)\), and widths
and separation can only improve.

## 6. Consequence on every harmonic level up to \(m/20\)

Here is an operator consequence for the subset spaces behind the
bracket construction. It needs both the normalization in (1)
and its uniformity in the choice of vector. Use one clump of
size \(m\), and the Euclidean space with orthonormal basis \(e_S\)
indexed by all subsets of that clump. Write
\[
 D_i e_S={\bf1}_{i\in S} e_{S\setminus\{i\}},\qquad
 N_i e_S={\bf1}_{i\in S} e_S,\qquad
 D_J=\sum_{i\in J} D_i,\qquad N_J=\sum_{i\in J}N_i .
\]
Let \(\mathcal H_r\) be the kernel of \(D_{[m]}\) on level \(r\).
For each bipartition \(J,J^c\) there is an orthogonal decomposition
of \(\mathcal H_r\) according to the initial levels \(e,e'\)
of the two local chains described below. Define \(S_J\) to act
by the nonnegative scalar \(s=r-e-e'\) on each such summand.
Interchanging the two sides has no effect. Then, simultaneously
for integers \(0\le r\le m/20\),
\[
  0\preceq\sum_p w_p S_{J_p}\preceq C r\|B\|_{\rm op} I
                   \ll r L^{1-\xi} I,                       \tag{4}
\]
where \(B\) is the operator in (1), and empty and full scopes
contribute zero. The summands need not commute.

To verify the decomposition, on the subset space of \(n\) sites
put \(D=\sum D_i,\ U=D^{\mathsf T}\). On level \(l\),
\(DU-UD=(n-2l)I\) by cancellation of cross terms.
Every unit vector \(v\in\ker D\) on level \(e\le n/2\)
generates an orthonormal chain by normalizing
\(v,Uv,\ldots,U^{M}v\), \(M=n-2e\).
Indeed
\(D U^j v=j(M-j+1)U^{j-1}v\), so on the normalized chain
\(D\) steps down with coefficients \(\sqrt{j(M-j+1)}\);
the next raise beyond \(M\) is zero. Orthonormal initial
bases give orthogonal chains by adjunction. They span by
induction since each level splits as \(\ker D\) plus the image
of \(U\) from the preceding level. No new chain starts above
the middle, by the commutator and nonnegativity of \(\|Uv\|^2\).

Now take \(n=|J|\le m/2\) by using the smaller side.
Pair chains of lengths \(M+1,N+1\) with \(M=n-2e\),
\(N=m-n-2e'\). On total level \(r=e+e'+s\) each tensor
product of chains contributes either zero or a single line
to \(\mathcal H_r\). The line occurs exactly for
\(0\le s\le\min(M,N)\): a unit harmonic vector on it has
coefficients \(c_j\) at the two levels \(e+j,e'+s-j\), with
\[
 c_{j+1}\sqrt{(j+1)(M-j)}
      =-c_j\sqrt{(s-j)(N-s+j+1)}\quad (0\le j<s).
\]
If \(s>M\) or \(s>N\), the unpaired endpoint in the
lowering equation forces a zero coefficient and the recurrence
forces all the rest to vanish. With \(j\) distributed by
\(|c_j|^2\), summing the squared recurrence gives
\[
 \|D_J\psi\|^2=\mathbb E[j(M-j+1)]
     =\mathbb E[(s-j)(N-s+j+1)],\qquad
 \mathbb E j=\frac{s(N-s+1)}{M+N-2s+2}.
\]
The fraction multiplying \(s\) is at least \(1/3\) for
\(1\le r\le m/20\): the numerator is at least \(m/2-2r+1\)
and the denominator is \(m-2r+2\). If \(M-s+1\ge n/8\),
then \(\|D_J\psi\|^2\ge ns/24\). Otherwise
\(e\ge7n/16-s/2\), whence
\[
  \langle \psi,N_J\psi\rangle=e+\mathbb E j
            \ge 7n/16-s/6\ge 13n/48.
\]
Since \(nr/m\le n/20\), the squared norm of
\((N_J-nr/m)\psi\) is at least \(n^2/25\ge ns/25\).
The two operators map different chain products into orthogonal
chain products, so on all of \(\mathcal H_r\), \(n>0\),
\[
 \langle \psi,S_J\psi\rangle\le
       \frac{25}{n}\big(\|D_J\psi\|^2+
                         \|(N_J-nr/m)\psi\|^2\big).
\]
For \(r=0\) this holds directly. Apply (1) coordinatewise to
the two vector-valued lists \(D_i\psi\) and
\((N_i-r/m)\psi\). Both lists sum to zero; their squared norms
sum respectively to \(r\|\psi\|^2\) and
\(r(1-r/m)\|\psi\|^2\). This proves (4).

The estimate is a simultaneous real quadratic-form inequality.
It does not identify a rational basis with the indicated local
depths, control reductions of an arbitrary rational subspace
modulo each prime, or produce a short integral coordinate lift.

[Exact replay](../experiments/polylog_friable_scope_normalization.py)
checks the covariance, two-sided scope projection and deterministic
peeling identities, and harmonic-chain inequalities. It does not verify the entropy or asymptotic
concentration arguments.
