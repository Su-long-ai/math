# B09/A02 reverse-mixed placement audit at the current first-prime scale

**Status: PROVED scale no-go. The reverse mixed B09 theorem is type-correct but not quantitatively strong enough at \(p=n^{2+o(1)}\).**

The repository already proves a genuine transverse mixed estimate for the
literal B09 kernel.  For separated physical targets \(t_i\), the completed
two-dimensional source correlation is
\[
\sum_{s\in \mathbf F_p^2}
e_p(W_i(s)-W_j(s))
\chi(\theta_i(s)/\theta_j(s))
=
O_k(p)
\qquad(i\ne j),
\]
while a live column has squared norm \(p^2+O(p)\).

This is a true additive--Mellin theorem on the actual B09 rational
functions; no denominator is frozen and no surrogate phase is used.

The question here is only whether this theorem, by row/column compression,
supplies the missing \(p^{-1}\) factor in the current C08 two-port
same-frequency problem.

It does not.

## 1. Gram bound

Let \(A\) be the completed mixed matrix with source rows \(s\in\mathbf F_p^2\)
and a separated target set \(T\):
\[
A(s,t)=e_p(W_t(s))\chi(\theta_t(s)).
\]
The completed correlation theorem gives
\[
(A^*A)_{t,t}=p^2+O(p),
\qquad
(A^*A)_{t,t'}=O_k(p)\quad(t\ne t').
\]
Hence Schur/Gershgorin gives
\[
\boxed{
\|A\|_{2\to2}^2
\ll_k
p^2+p|T|.
}
\]
In particular, for \(|T|\le Cp\),
\[
\boxed{\|A\|_{2\to2}\ll_k p.}
\]

Any physical row/column restriction is a compression, so it has no larger
operator norm.

## 2. Current sparse first-prime scale

The active C08 first-prime regime is
\[
p=n^{2+o(1)}.
\]
A full physical chord dictionary naturally contains up to
\[
n^{2+o(1)}=p^{1+o(1)}
\]
raw pairs.  Thus a genuine port shore can already have size
\[
N,M=p^{1+o(1)}.
\]

For an \(N\times M\) matrix of unit-modulus entries the phase-blind bound is
\[
\|A_{\rm phys}\|_{2\to2}
\le \sqrt{NM}
=
p^{1+o(1)}.
\]
The completed reverse-mixed theorem gives only
\[
\|A_{\rm phys}\|_{2\to2}
\ll p,
\]
which is the **same exponent**.

Therefore
\[
\boxed{
p=n^{2+o(1)},\quad N,M\asymp p
\Longrightarrow
\text{completed }O(p)\text{ mixed correlation gives no polynomial
operator saving.}
}
\]

This is exactly consistent with the original support note, which advertises
a fixed-power saving in the denser \(p\asymp n\) regime.

## 3. Why this cannot supply C08's missing factor

The current nontrivial same-frequency target requires one extra
\[
p^{-1}
\]
in the *squared collision energy*:
\[
\mathcal E_{\rm nt}
\ll
M^{o(1)}p^{-1}B_t^2J_t^6.
\]

A port operator norm improvement of \(p^{-1/2}\) would be enough after
squaring.  But at \(N,M\asymp p\) the reverse-mixed bound is only
\[
\|A\|/\sqrt{NM}=p^{o(1)},
\]
not \(p^{-1/2}\).

So this theorem cannot be inserted as the missing C08 decay merely by
compression.

## 4. What remains useful from the reverse-mixed theorem

The result is still valuable in two situations:

1. a physical structural branch shrinks one shore to \(o(p)\) while retaining
   enough scalar mass, so \(p^2+p|T|\) beats the corresponding phase-blind
   norm;
2. a genuinely multi-edge composition uses the \(O(p)\) completed
   correlation more than once before scalar synthesis, rather than as one
   isolated port bound.

Neither mechanism is currently available for the near-uniform C08 branch.

Thus the live successor remains the same-frequency two-port problem, not
another single-port completion theorem.
