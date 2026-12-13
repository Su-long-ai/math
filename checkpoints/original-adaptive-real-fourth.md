# A maximal fourth moment on true roots: real retuning plus an arbitrary joint residue mask

**Proved.** This is a raw-frequency obstruction in the critical low-fold
model. A version with an explicit raw-energy cost, below, does not need
the model. There is no claim here that a Fourier-cheap reading is
supplied, or that the full scalar eighth moment is closed.

## 1. The maximal inequality

Let \(f(x)=a x^3+b x^2+c x+e\) be fixed integral, \(a\ne0\).
Let \(X\subset[-M,M]\cap\mathbb Z,\ |X|=n\), and put
\(m_h=\#\{x\in X:x+h\in X\}\). For integers \(R,D\ge1\) with
\((R,D)=1\), put \(Q=RD\). For **fixed** complex weights \(|w_x|\le1\)
and each \(\alpha\bmod R\), set
\[
 A_\alpha=\sup_{\theta\in\mathbb T,\ \|\psi\|_\infty\le1}
 \left|\sum_{x\in X}w_x e_R(\alpha f(x)) e(\theta x)\psi(x\bmod D)\right|,
 \qquad e(t)=\exp(2\pi it),\quad e_R(z)=e(z/R).
\]
Both choices in the supremum can depend on \(\alpha\). The mask can
read the **entire joint block** modulo \(D\), not just a product of
one-variable factors. The real frequency is common across that block.

Factor \(R=R_g B\) with \(R_g\) the product of the primes dividing
\(R\) exactly once and not dividing \(6a\). For arbitrary \(X\),
\[
 \boxed{\ \sum_{\alpha\bmod R} A_\alpha^4
 \ll \log^4(2M)\left[
 RQ^2 n^2+3^{\omega(R_g)} B Q^2(1+M/Q)
                 \sum_{0<|l|\le 2M/Q}m_{Ql}^2\right].\ }                       \tag{1}
\]
The first term is just the cost of a flat background. If the sum on
the left is restricted to \(A_\alpha>C\sqrt{Q n}\log(2M)\), for a
sufficiently large absolute \(C\), the first term can be dropped.

In the [critical model](original-critical-all-grids-and-raw-square-lifting.md)
\(M=n^{2+o(1)}\), \(|j f(X)|\le L n^2\) for all fixed sumfolds \(j\),
write \(L=n^{o(1)}\) for changing subpower factors. For \(Q\le n\)
and \(B\le L\), (1) gives
\[
                 \sum_\alpha A_\alpha^4\le L(n^4+RQ^2 n^2).                  \tag{2}
\]
In particular this is \(\le Ln^4\) if \(R^3D^2\le Ln^2\). In the
range above the flat threshold the count at level \(\tau n\) is at
most \(L\tau^{-4}\), regardless of \(R^3 D^2\). Even with **no**
condition on \(B\), if \(Q\le n^{1-\eta}\), \(\eta>0\) fixed,
only \(L\) values of \(\alpha\) can have \(A_\alpha\ge n/L\).
The modulus \(D\) is never required squarefree.

### The real-frequency step

Put \(J=\lceil 8M/Q\rceil+1,\ N=JQ\), taking \(M\ge1\) integral.
It suffices to use the \(N\)-grid of real frequencies at a cost
\(C_0\log(2M)\) on amplitude. Indeed, interpolate a trigonometric
polynomial of degree at most \(M\) from that grid by the Dirichlet
kernel of order \(M\); the discrete average of its absolute value
on every translated grid is \(O(\log(2M))\) by the bound
\(\min(2M+1,1/(2\|t\|))\), since \(N>2M\). This works separately
for every chosen mask. Write each grid index as \(j+Jr\),
\(0\le j<J,\ r\bmod Q\), and set
\[
 U_j(t)=\sum_{x\equiv t\bmod Q}w_x e(jx/N),\quad
 H_j=\sum_{t\bmod Q}|U_j(t)|^2,\quad \nu=\sum_{x\in X}|w_x|^2\le n .
\]
The nonzero integer displacements \(Ql\) give distinct nonzero
frequencies \(l\bmod J\), so
\[
 \sum_{j<J}|H_j-\nu|^2=
 J\sum_{0<|l|\le2M/Q}
 \left|\sum_{x,x+Ql\in X}w_{x+Ql}\overline{w_x}\right|^2
 \le J\sum_{0<|l|\le2M/Q}m_{Ql}^2.                                           \tag{3}
\]
At any such grid index the modulus of the masked sum is at most
\(\sqrt{QH_j}\) by Cauchy. Thus the choices \(H_j\le2n\) cost only
\(4RQ^2 n^2\) in the fourth moment *before* interpolation; in
particular there is no factor \(J\) here.

### The residue step

For each \(j\) identify \(t=(u,v)\bmod (R,D)\) by CRT. The factor
\(e_Q(rt)\) splits as \(e_R(\lambda u)e_D(\mu v)\) and the second
factor is absorbed into the arbitrary mask. Thus the maximum at
fixed \(j,\alpha,\lambda\), over masks, is
\[
 \sum_{v\bmod D}\left|\sum_{u\bmod R}U_j(u,v)
                             e_R(\alpha f(u)+\lambda u)\right|.              \tag{4}
\]
For any complex \(z\) we have
\[
 \mathbb E_{\alpha,\lambda\bmod R}
 \left|\sum_{u\bmod R}z_u e_R(\alpha f(u)+\lambda u)\right|^4
 \le 3^{\omega(R_g)} B\left(\sum_u|z_u|^2\right)^2 .                          \tag{5}
\]
For a good prime, fix the pair sum \(s\) by orthogonality. The
polynomial \(f(u)+f(s-u)\) has degree two with leading coefficient
\(3as+2b\) except at a single \(s\). On the ordinary fibres Cauchy
costs at most two; the one exceptional sum contributes at most
\((\sum|z_u|^2)^2\) by Cauchy on \(\sum z_u z_{s-u}\). On the factor
\(B\), fixing the pair sum alone gives the trivial cost \(B\).
Tensor the bounds by CRT: apply the first fourth moment with the
other outputs fixed, then Minkowski
\(\|\|v\|_{\ell^2}\|_{L^4}\le\|\|v\|_{L^4}\|_{\ell^2}\)
and apply the next bound. CRT units just permute frequencies.

By (5), Minkowski over \(v\), and Cauchy
\(\sum_v\|U_j(\cdot,v)\|_2\le\sqrt{D H_j}\), the sum of fourth
powers of (4) over both \(\alpha,\lambda\) is at most
\(3^{\omega(R_g)}B Q^2 H_j^2\). This also pays the maximum in
\(\lambda\). Sum over \(H_j>2n\), using \(H_j^2\le4(H_j-\nu)^2\)
and (3), to get (1). The [all-grid estimate, (2)](original-critical-all-grids-and-raw-square-lifting.md)
pays \(\sum m_{Ql}^2\le L n^2/Q\) for \(Q\le n\) and hence (2).

For example, without *any* low-fold assumption, for \(M\) polynomial
in \(n\) and almost all integers \(Q\asymp U\le M\) of polynomial
size the second term in (1) is at most
\(L B M(E_{\rm raw}-n^2)\), where \(E_{\rm raw}=\sum_h m_h^2\).
Indeed a given nonzero difference contributes to at most
\(L\) moduli by the divisor bound, then use Markov. This conclusion
is simultaneous in the coprime factorizations of those \(Q\), and
does not apply to an arbitrarily sparse bank of \(Q\)'s.

## 2. All orders at near-maximal amplitude

Continue in the critical model with \(Q\le n^{1-\eta}\).
A grid witness for \(A_\alpha\ge n/L\) must have
\(H_j\ge n^2/(LQ)>2n\), so (3) and the all-grid bound allow only
\(L\) choices of \(j\). Also
\[
                 H_j\le\sum_{x\equiv y\bmod Q}1\le Ln^2/Q.
\]
At a fixed such \(j\), the chosen \(\lambda=\lambda(\alpha)\)
defines the unit vector
\(g_\alpha(u)=R^{-1/2}e_R(-\alpha f(u)-\lambda u)\).
By (4) and Cauchy a witness forces
\[
       \sum_v|\langle U_j(\cdot,v),g_\alpha\rangle|^2
                            \ge n^2/(LQ).                                   \tag{6}
\]
For distinct \(\alpha,\alpha'\), let \(s\) be the additive order of
their difference modulo \(R\). The scalar product is zero unless
\(R/s\) divides the linear coefficient difference: first average
over shifts by \(s\). Otherwise it reduces to a complete cubic sum
modulo \(s\) with leading coefficient \(a\) times a unit. Differencing
twice and applying Cauchy gives
\[
 |\langle g_\alpha,g_{\alpha'}\rangle|^4
 \le \Pr_{h,k\bmod s}(s\mid 6a h k)
 \le |6a|\,\tau(s)/s ,
\]
by summing the possible gcd's of \(h\) with \(s\). If \(n^\xi\)
distinct \(\alpha\)'s work at fixed \(j\), for fixed \(\xi>0\),
greedily select \(\lfloor n^{\xi/32}\rfloor\) whose differences all
have order \(>n^{\xi/4}\); there are at most \(O(n^{\xi/2})\)
elements of smaller or equal order. The Gram row sums in absolute
value are then at most two. Bessel's inequality with this bound,
summed over \(v\), contradicts (6) and \(H_j\le Ln^2/Q\).
This proves the assertion also for large prime powers.

## 3. Additional polynomial retuning

For an individual \(\alpha\) allow also a factor
\(e_R(C_\alpha(x))\) with arbitrary coefficients modulo \(R\),
of degree at most a fixed \(d\), **except** that the coefficient
of \(x^3\) must be zero. Write \(A_\alpha^{(d)}\) for the resulting
supremum. For \(Q\le n^{1-\eta}\), the near-maximal conclusion of
§2 holds without change for each fixed \(d\).

In fact for the new Gram estimate let \(s\) again be the additive
order of the difference of the \(\alpha\)'s. The rational coefficient
of \(x^3\) in the differenced polynomial phase has order at least
\(s/|a|\). More generally the complete mean of a rational
polynomial of degree at most \(d\), over a period divisible by
all coefficient denominators, with cubic coefficient of order
\(s_0\), is \(O_d(s_0^{-c_d})\) for some \(c_d>0\).
For degree three use §2. For degree \(j>3\) with leading coefficient
of order \(t\), \(j-1\) differencings give the \(2^{j-1}\)-st power
bounded by
\(\Pr(t\mid j! h_1\cdots h_{j-1})\ll_j t^{-1+o(1)}\):
distribute the prime powers of \(t/(t,j!)\) among the \(j-1\)
variables in divisor-many ways and use the union bound. This
suffices for \(t\ge s_0^{c_{j-1}/2}\). Otherwise expand the leading
phase into its at most \(t\) ordinary characters, each of
coefficient at most one, and apply induction to the remaining
polynomials, whose cubic coefficients are unchanged. In §2 take
a sufficiently small positive exponent in the greedy selection
in place of \(\xi/32\). No real polynomial coefficient of degree
two or higher is included here.

For \(B\le L,\ Q\le n,\ d\ge2\), one can retain a quantitative
bound with \(s=\max(3,d)\) (Newton observation from the algebra
cross-check):
\[
             \sum_\alpha (A_\alpha^{(d)})^{2s}
                           \le L(n^{2s}+R Q^s n^s).                          \tag{7}
\]
Indeed the prime-wise analogue of (5) averages over \(s\)
frequencies for \(f(u)\) and \(u^j,\ 1\le j\le s,\ j\ne3\).
Their \(s\) sums determine the first \(s\) power sums on each
\(s\)-tuple, hence the unordered tuple by Newton's identities in
good characteristics \(>s\). Cauchy costs at most \(s!\).
On \(B\) enlarged by the bounded product of remaining primes
\(\le s\), use the trivial factor \(B^{s-1}\) after fixing the
first power sum, and tensor exactly as before. At fixed large
\(H_j\) the cost is thus \(\le L Q^s H_j^s\); use
\(\max H_j\le Ln^2/Q\) and the same second-moment sum (3).
The indices \(H_j\le2n\) cost the second term of (7) after taking
maxima.

## 4. The complementary raw reading must be expensive

Let \(X'\subset X,\ |X'|\ge n/L\), and suppose on \(X'\) that
\[
          f(x)=c+h(x\bmod D)+g(x) \pmod R .                                \tag{8}
\]
This includes literal integer equalities reduced at *any* suitable
external modulus. Suppose for each \(\alpha\) under consideration
\[
 \frac1{|X'|}\sum_{x\in X'}
 \left|e_R(\alpha g(x))-\sum_\ell c_{\alpha,\ell} e(\theta_{\alpha,\ell}x)\right|
 \le \tfrac12,\qquad W_\alpha=\sum_\ell|c_{\alpha,\ell}|.
\]
Choose \(w=1_{X'}\), absorb the \(h\) term by the mask and pair with
the conjugate approximation. Then \(W_\alpha A_\alpha\ge |X'|/2\).
Under the sharp conditions of (2) this gives
\[
                  \sum_{\alpha} W_\alpha^{-4}\le L.                         \tag{9}
\]
For instance at most \(L R^{1-4\xi}\) characters can have an
approximation of cost \(\le R^{1/4-\xi}\), for any fixed
\(0<\xi<1/4\). No lattice restriction on the real frequencies is
needed. Even for arbitrary \(R\) with \(Q\le n^{1-\eta}\) the
subpower-cost alternatives occur for only \(L\) characters.

Allowing approximants built from phases
\(e(\theta x)e_R(C(x))\) with \(C\) as in §3 still gives the
subpower-cost exclusion. For quadratic \(C\), (7) gives the
analogue of (9) with exponent six if \(R^4D^3\le Ln^3\).

Here are two actual settings for (8).

* In a full simple [digital stencil](original-adjacent-moduli-and-common-field-stencils.md)
  with \(k\ge3\) taps, take \(P\asymp M^{1/k}\) and
  \(q_i=P-\lambda_i\) at \(k\) distinct **nonzero** bounded
  negative taps (the [polynomial projection](original-polynomially-sampled-physical-projection.md)
  also allows fixed taps). Fix the carries on one large true subset
  as in that construction. The first score digit is \(f(x)\bmod P\).
  Each local score label \(D_{f(x)}(\lambda_i)\bmod P\) is a function
  of \(x\bmod q_i\) there: its integer evaluation is \(O_f(P)\),
  is congruent to \(f(x)\bmod q_i\) modulo \(q_i\), and the quotient
  on division by \(q_i\) takes boundedly many values so may be fixed
  simultaneously. Thus (8) holds with \(R=P\), any selected group
  of \(d\) taps as the mask, \(D=\prod_{\rm selected}q_i\), and
  \(g\) the sum of the remaining scalar readings. Whenever
  \(2d+3\le k\), (9) applies, since \(P^{2d+3}\le Ln^2\).
  In particular at \(k=3\) the simultaneous complement of all
  three taps cannot be cheaply read by real linear phases for many
  characters. The same argument works for tap sizes \(L\), with
  a subpower number of quotient colours and \((D,P)=1\).

* A physical integer version needs no digits. Suppose the \(q_i\)
  are pairwise coprime, \(m=\prod q_i=n^{2+o(1)}\), with fixed
  number of factors, and \(|2S\bmod m|\ge n^2/L\), \(S=f(X)\).
  These hypotheses hold, for example, by the neighbouring-moduli
  construction. For \(Y=2S\), \(K_i=(Y-Y)\cap(m/q_i)\mathbb Z\)
  projects to at least \(q_i/L\) residues modulo \(q_i\):
  take a largest fibre of \(Y\bmod m\) over the other axes,
  differenced against a point. Use at most \(L\) translates to
  cover all residues modulo \(q_i\) (random translates and a union
  bound), lifting the translating residues to integers zero on
  the other axes. Hence select an integer section \(H_i(t)\)
  from those translates of \(K_i\), with \(H_i(t)\equiv t\bmod q_i\)
  and zero on the other axes. The residual
  \(y-\sum_i H_i(y\bmod q_i)\) for \(y\in S\) is in \(m\mathbb Z\)
  and in at most \(L\) translates of fixed signed folds of \(S\).
  Each translate contains at most \(L\) such multiples: add
  representatives of \(Y\bmod m\) injectively and use low-fold
  growth. Fixing the residual on a large true \(X'\) gives the
  **integer** version of (8) with the selected terms
  \(H_i(f(x)\bmod q_i)\) as \(h\) and the remainder as \(g\).
  For every selected product \(D\le n^{1-\eta}\) we can use an
  external prime \(R\asymp(n/D)^{2/3},\ R\nmid D\); this gives the
  typical cost \((n/D)^{1/6-o(1)}\) in the sense of (9).

**Boundary.** The obstruction concerns the remaining character
as a function of the **raw integer** \(x\), not the score \(f(x)\).
A small defect set for a section on score residues does not imply
small raw Wiener cost: even a linear phase in a score residue
produces a cubic phase in \(x\). Nor is one allowed to replace the
common \(X'\) by an unrelated weight for each \(\alpha\). A next
test is to force or rule out low-cost simultaneous approximants via
two different physical decompositions of the same score on one
input. The proof does not yet provide such approximants.

The [finite regression](../experiments/original_adaptive_real_fourth.py)
checks actual fifth-scale calibrations, the displacement identity,
the joint mask and frequency maximum on a finite grid, composite
extension and complete Gram estimates. Finite checks are not used
as asymptotic input.
