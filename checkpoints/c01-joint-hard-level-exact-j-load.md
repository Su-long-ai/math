# C01 checkpoint — joint hard-level localization includes the exact two-port row load J_t

**Status: PROVED strengthening of the C08/C03 fixed-level inverse. Scalar eighth remains OPEN.**

C03's exact two-port Hilbert--Schmidt factorization does not fundamentally
depend on the coarse harmonic quantity
\[
H_p(t)=\sum_{g:C_g(t)>0}\frac1{N_g}.
\]
Its exact diagonal row load is
\[
\boxed{
J_t
=
\sum_g\frac{C_g(t)}{N_g^2}.
}
\tag{1}
\]

The previous C03 checkpoint only used
\[
J_t\le M^{o(1)}H_p(t)
\]
after applying A01's pointwise fixed-translation bound.

This checkpoint inserts \(J_t\) directly into C08's same-level localization.

The key global budget is exact:
\[
\boxed{
\sum_t J_t\le n^{2+o(1)}.
}
\tag{2}
\]

Consequently the same exact level \(t_*\) selected from a scalar power
failure may be required simultaneously to satisfy
\[
\boxed{
\begin{aligned}
D_{t_*}&\ge n^{1+\delta-o(1)}A_{t_*},\\
D_{t_*}&\ge n^{\delta-o(1)}B_{t_*},\\
D_{t_*}&\ge n^{1+\delta-o(1)}J_{t_*}.
\end{aligned}
}
\tag{3}
\]

In particular,
\[
\boxed{
J_{t_*}
\le
n^{-1-\delta+o(1)}D_{t_*}.
}
\tag{4}
\]

This removes the harmonic-row relaxation from the exact C03 two-port
upper bound on the hard carrier.

---

## 1. Definitions

Fix one good first prime \(p\).

For every exact nonzero translation \(t\), put
\[
A_t
=
\sum_g\frac{C_g(t)}{N_g}.
\tag{5}
\]

Let \(D_t\) be the endpoint-disjoint different-row covariance mass with
the original reciprocal row weights, as in C08:
\[
D_t
=
\sum_{g\ne h}
Q_t(g,h).
\]

Let
\[
A_x(t)
=
\sum_{R:\,x\in V(R)}
\frac1{N_{g(R)}},
\qquad
B_t
=
\sum_xA_x(t)^2.
\tag{6}
\]

Finally retain C03's exact two-port diagonal load
\[
J_t
=
\sum_g
\frac{C_g(t)}{N_g^2}.
\tag{7}
\]

Existing global budgets are
\[
\sum_tA_t\le n^2,
\tag{8}
\]
and
\[
\sum_tB_t\ll M^{o(1)}n^3.
\tag{9}
\]

---

## 2. Exact global budget for J_t

For one original score row \(g\), the exact-level counts satisfy
\[
\sum_t C_g(t)=N_g^2
\tag{10}
\]
when all ordered record differences are included.

Restricting to \(t\ne0\) only decreases the sum.

Therefore
\[
\begin{aligned}
\sum_{t\ne0}J_t
&=
\sum_g
\frac1{N_g^2}
\sum_{t\ne0}C_g(t)\\
&\le
\sum_{g:N_g>0}1.
\end{aligned}
\tag{11}
\]

The score rows partition the physical directed chord family, whose total
size is at most \(n^{2+o(1)}\).  Hence
\[
\boxed{
\sum_{t\ne0}J_t
\le
n^{2+o(1)}.
}
\tag{12}
\]

No fixed-translation divisor theorem is used in (12).

---

## 3. One denominator now controls four hard-level features

Assume the endpoint-disjoint residual has a fixed power excess
\[
\sum_{t\ne0}D_t
\ge
n^{3+\delta-o(1)}.
\tag{13}
\]

Define
\[
\boxed{
\mathcal D_t
=
nA_t+B_t+nJ_t.
}
\tag{14}
\]

By (8), (9), and (12),
\[
\sum_t\mathcal D_t
\ll
M^{o(1)}n^3.
\tag{15}
\]

Therefore some exact nonzero \(t_*\) satisfies
\[
\boxed{
\frac{D_{t_*}}
{nA_{t_*}+B_{t_*}+nJ_{t_*}}
\ge
n^{\delta-o(1)}.
}
\tag{16}
\]

Each denominator term is positive, so separately
\[
D_{t_*}
\ge
n^{1+\delta-o(1)}A_{t_*},
\tag{17}
\]
\[
D_{t_*}
\ge
n^{\delta-o(1)}B_{t_*},
\tag{18}
\]
and
\[
\boxed{
D_{t_*}
\ge
n^{1+\delta-o(1)}J_{t_*}.
}
\tag{19}
\]

This proves (3)--(4).

---

## 4. The earlier hard-level conclusions survive

C08 already has
\[
D_t\le A_t^2.
\tag{20}
\]

Combining (17) and (20),
\[
A_{t_*}
\ge
n^{1+\delta-o(1)}.
\tag{21}
\]

Then
\[
D_{t_*}
\ge
n^{2+2\delta-o(1)}.
\tag{22}
\]

Equation (18) gives the same shared-root-light statement as before:
\[
B_{t_*}
\le
n^{-\delta+o(1)}D_{t_*}.
\tag{23}
\]

The C06 matching-cover inequality
\[
A_t^2\le4\nu_tB_t
\]
still yields
\[
\nu_{t_*}\ge n^{\delta-o(1)}.
\tag{24}
\]

Thus the strengthened selector retains every feature of C08 checkpoint 13
and adds the exact \(J_{t_*}\) bound.

---

## 5. Direct consequence for the C03 two-port upper bound

C03's exact two-port factorization gives
\[
\boxed{
\Theta_{\rm two\mbox{-}port}(t)
\ll
M^{o(1)}B_t^2J_t^2.
}
\tag{25}
\]

On the jointly selected level, (18)--(19) give
\[
B_{t_*}
\le
D_{t_*}n^{-\delta+o(1)},
\]
\[
J_{t_*}
\le
D_{t_*}n^{-1-\delta+o(1)}.
\]

Therefore
\[
\boxed{
\Theta_{\rm two\mbox{-}port}(t_*)
\ll
D_{t_*}^4
n^{-2-4\delta+o(1)}.
}
\tag{26}
\]

The positive common-boundary amplification lower bound is
\[
\Theta_{\rm two\mbox{-}port}(t_*)
\gg
D_{t_*}^4 n^{-6-o(1)}.
\tag{27}
\]

Equations (26)--(27) do not yet contradict for small \(\delta\); their
ratio leaves
\[
n^{4-4\delta+o(1)}.
\]

The point is structural: the remaining gap can no longer be blamed on
replacing \(J_t\) by the much coarser harmonic load \(H_p(t)\).

---

## 6. Exact frontier after this refinement

On the canonical hard level \(t_*\) we now simultaneously know
\[
\boxed{
\begin{aligned}
A_{t_*}&\ge n^{1+\delta-o(1)},\\
D_{t_*}&\ge n^{2+2\delta-o(1)},\\
B_{t_*}&\le D_{t_*}n^{-\delta+o(1)},\\
J_{t_*}&\le D_{t_*}n^{-1-\delta+o(1)},\\
\nu_{t_*}&\ge n^{\delta-o(1)}.
\end{aligned}
}
\tag{28}
\]

So the remaining carrier gap is genuinely a multi-edge / signed coherence
problem.  It is not an artefact of the harmonic-row relaxation.

The highest-value successors are now:

1. use the exact-\(t\) signed row-block operator before the positive
   two-port square, where the amplitudes remain
   \[
   a_g(t)=C_g(t)/N_g;
   \]
2. or use the same-level A05/B03 rainbow-cycle carrier and a genuine
   non-coboundary B04/cofactor invariant.

No global STATUS.md or HANDOFF.md edit is made.
