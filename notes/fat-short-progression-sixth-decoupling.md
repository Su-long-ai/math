# Sharp sixth moment on genuinely fat short progressions

**An unconditional structured-input upper, not a covering theorem for the
unrestricted cubic residual.** A short generalized Dirichlet sequence
can decouple whole narrow frequency intervals, not just isolated root
phases. This gives the fifth-scale bound for a rank-two family with
power-many separated physical patches, with no factor for their count.

Throughout \(P\in\mathbb Z[X]\) is a fixed cubic. Work beyond a constant
depending on \(P\) on a positive dyadic tail \([X,2X]\), where
\(|P'|\asymp_P X^2\), \(|P''|\asymp_P X\). Changing the sign of \(P\)
if needed, take both derivatives positive. Root heights are \(O(M)\).

## 1. A frequency-interval consequence of the primary theorem

Let \(c_j=r+D j\) for \(0\le j<J\) be supplied centers in the tail,
\(D\ge1\), and put \(J^2D\le c_P X\) with a small fixed \(c_P\).
For \(J\le2\) the conclusions about a decomposition into \(J\) pieces
follow by the triangle inequality; the local interval assertion below
can use the same cutoff even if its scale is chosen using the formal
centers \(r,r+D,r+2D\). For \(J\ge3\) write
\[
 C_j=P(c_j),\quad
 D_1=C_1-C_0\asymp_P X^2D,\quad
 D_2=C_2-2C_1+C_0\asymp_P XD^2,
 \quad N=J^2.
\]
The rescaled centers \(a_j=C_j/(ND_1)\) are a short generalized
Dirichlet sequence with parameter \(\vartheta=ND_2/D_1\in(0,1]\):
the first gap is \(N^{-1}\), and all successive second differences
match \(\vartheta/N^2\) within the constants of Definition 3.1 in
[Fu–Guth–Maldague](https://arxiv.org/html/2104.00856v2#S8).
This uses the linear second differences of a cubic along the centers
and \(JD\ll X\). The logarithm in the theorem costs only \(M^{o(1)}\).

Apply their **Theorem 8.1**, not the point-frequency Corollary 8.2,
with \(p=6,q=2,L=L_1=1\). Both powers of \(N\) in its estimate are
zero. Undoing the frequency scaling gives
\[
 \left\|\sum_j g_j\right\|_{L^6(\mathbb R)}
 \ll_{P,\eta} M^\eta
       \left(\sum_j\|g_j\|_{L^6(\mathbb R)}^2\right)^{1/2}
                                                               \tag{1}
\]
whenever \(\operatorname{supp}\widehat g_j\) is within a sufficiently
small fixed multiple of \(D_2\) of \(C_j\). The same dilation of the
real phase variable occurs on both sides. No assumptions on the
coefficients or the shape of a function inside its interval are made.

Consider arbitrary trigonometric polynomials \(F_j\) of **integer**
frequencies in slightly smaller such intervals. Fix a Schwartz
\(\phi\) with compact Fourier support in a sufficiently small fixed
interval about zero and with \(|\phi|\gg1\) on \([-1,1]\); for example
take a suitably broad dilation of the inverse Fourier transform of
a smooth even nonnegative bump. For any interval \(I\) of length
\(s\ge D_2^{-1}\) and midpoint \(\alpha_0\), apply (1) to
\[
           g_j(\alpha)=\phi((\alpha-\alpha_0)/s)F_j(\alpha).
\]
The additional Fourier width \(O(s^{-1})\) fits in the remaining
margin, while the cutoff is bounded below on \(I\). Thus
\[
 \left\|\sum_j F_j\right\|_{L^6(I)}^2
 \ll_{P,\eta} M^\eta\sum_j
       \left(\int_{\mathbb R}|F_j(\alpha)|^6
             |\phi((\alpha-\alpha_0)/s)|^6d\alpha\right)^{1/3}.
                                                               \tag{2}
\]
In particular \(s=1\) gives the exact periodic \(\ell^2L^6\) transfer
\[
          \left\|\sum_j F_j\right\|_{L^6(\mathbb T)}^2
              \ll_{P,\eta}M^\eta\sum_j\|F_j\|_{L^6(\mathbb T)}^2 .
                                                               \tag{3}
\]
Indeed \(\sum_{m\in\mathbb Z}|\phi(\alpha+m-\alpha_0)|^6\) is uniformly
bounded, so the real-line term is at most a constant times the
one-period integral. Keeping the real cutoff before using periodicity
is essential: the original decoupling is not an unweighted global
estimate on the torus for arbitrary long frequency intervals.

## 2. Actual root patches, exact and approximate

If \(x\) lies within \(c'_P D^2/X\) of \(c_j\) for a small fixed
\(c'_P>0\), its frequency differs from \(C_j\) by at most a permitted
fraction of \(D_2\), by the mean value theorem. Let \(A_j\) be any
actual set of integer roots in this patch, and set
\(F_j(\alpha)=\sum_{x\in A_j}b_x e(\alpha P(x))\).
The patches are disjoint after taking \(c'_P\) sufficiently small
since \(D\ll X\). With integer singleton patches the assertion is
also meaningful when \(D^2/X<1\). Suppose each patch is itself a
subset of a short affine progression with index length \(L_j\) and
pitch \(d_j\ge1\), satisfying \(L_j^2d_j\ll_P X\) with the small
constant of the [short-progression sixth theorem](short-ap-sixth-and-adaptive-long-score-bands.md).
Set \(m_j=\sum_{x\in A_j}|b_x|^2\).
That theorem and (3) give
\[
            \int_{\mathbb T}\left|\sum_jF_j\right|^6
               \ll_{P,\eta} M^\eta\left(\sum_jm_j\right)^3 .
                                                               \tag{4}
\]
In particular this holds for arbitrary root occupancy in ordinary
patches of widths
\[
                O_P\big(\min\{D^2/X,\sqrt X\}\big)
\]
with the required constant; take \(d_j=1\). For unweighted sets
\(A=\bigcup A_j\), the supremum bound by \(n=|A|\) proves
\(T_8(A)\ll_{P,\eta} M^\eta n^5\). For example \(D\asymp X^{2/3}\)
and small multiples of \(J=X^{1/6}\), patch width \(X^{1/3}\)
permit \(\asymp\sqrt X\) actual roots spanning physical length
\(\asymp X^{5/6}\). The result does not require a subpower number of
short ordinary intervals or a single short progression containing
all the roots.

There is also a near-equality statement without a separate scale
approximation. Let \(\omega=\min(D_2,\min_j Xd_j^2)\). Use the
translated interval estimate of the short-progression theorem on
intervals of length \(s\) partitioning the real line in (2), and the
summable decay of \(\phi\). It gives
\[
 \int_I\left|\sum_j F_j(\alpha)\right|^6d\alpha
 \ll_{P,\eta}M^\eta\bigl(|I|+\omega^{-1}\bigr)
                       \left(\sum_jm_j\right)^3.              \tag{5}
\]
For \(s<D_2^{-1}\) enlarge \(I\) to that length; the bound remains
valid. With nonnegative weights the same positive
\(\operatorname{sinc}^2\) transform as for one short progression
converts (5) into a uniform shifted count of signed six-root score
sums within any fixed multiple of \(\omega\), at scale
\(M^\eta(\sum_jm_j)^3\). In (5), local moments on the actual patches
remain weighted; no coefficient deletion was treated as monotonicity
for an odd norm.

The exact transfer (3) can be iterated at a fixed depth if each
nonterminal patch is itself one family of disjoint child patches
obeying the spacing and cap hypotheses of (1) in the same dyadic tail.
At each step restrict to the actual children and sum
their squared local norms. Use smaller intermediate exponents to
keep \(M^\eta\) after the finitely many steps. More generally the
outer centers need only obey the stated generalized Dirichlet
spacing and uniform positive curvature after rescaling, not be
exactly an affine progression in the root coordinate. For instance
\(c_j=r+Dj+E j^2\) with \(0\le E\ll_P D^2/X\) satisfies the same
comparison (the contribution of \(E\) to the second score difference
is \(O_P(XD^2)\), and has the correct sign); choosing the constants
small makes the Definition 3.1 factors valid. The
fifth-power conclusion concerns these supplied structures only.
A large global scalar eighth moment has not been shown to force a
cover by them.
