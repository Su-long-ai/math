# No-go: the secant Haar becomes a pure gauge on the tensor-square covariance state space

Date: 2026-12-04.

This note checks the other natural attempted splice between the
multi-prime entropy theorem and the spectral tensor-square covariance
transfer.

The obstruction is a **state-space type change**.

- In the multi-prime operator theorem, two same-level physical records
  \(E,F\) are the two **vertices of a matrix edge**, and the exact secant
  \(s(E,F)\) is a genuinely nonseparable edge label.
- In the spectral tensor-square theorem, the ordered pair
  \((E,F)\) itself is one **covariance state**.

Therefore the same rational-Haar factor which gives strong edge
cancellation before tensorization becomes a diagonal vertex gauge after
tensorization.  It cancels identically on every closed covariance trace.

No scalar gain can be obtained by inserting it there as an extra unitary.

## 1. Pre-tensor secant kernel

On one exact nonzero level let the physical row set be \(\mathcal E_t\).
For two genuine rows define the exact projective moment secant

\[
 s(E,F)
 =
 {\rho(E)-\rho(F)\over d(E)-d(F)}.
\]

After the global color extraction, the canonical entropy theorem uses

\[
 \psi_\eta(E,F)
 =
 \eta\!\left(
    \mathcal S_\Lambda(s(E,F))
 \right),
 \qquad
 \mathcal S_\Lambda(X)
 =
 \prod_{j=1}^J(X+\lambda_j),                                            \tag{1}
\]

for one finite-order rational-prime Haar character \(\eta\).

As a matrix on \(\ell^2(\mathcal E_t)\),

\[
 K_\eta(E,F)
 =
 a_{EF}\psi_\eta(E,F).
\]

Here \(\psi_\eta(E,F)\) is an **edge phase**.  It is not known to factor as
\(u(E)\overline{u(F)}\), and the multi-prime collision theorem proves the
near-square-root operator bound

\[
 \|K_\eta\|_{2\to2}
 \le
 L_\epsilon A U^{1/2+\epsilon}                                         \tag{2}
\]

for a suitable \(\eta\).

This is the useful setting.

## 2. Tensor-square covariance states

The spectral tensor-square theorem uses the pair space

\[
 \mathsf H_{\rm cov}
 =
 \ell^2(\mathcal E_t)
 \otimes
 \overline{\ell^2(\mathcal E_t)}.
\]

Its physical basis states are

\[
                         \mathbf s=(E,F).                               \tag{3}
\]

The native scalar atom is exactly the product weight

\[
                         \omega_{\mathbf s}=b_Eb_F.
\]

Thus the same exact secant from (1) is now a function of **one basis
state**:

\[
                         s_{\mathbf s}:=s(E,F).                          \tag{4}
\]

Define

\[
 U_\eta\delta_{\mathbf s}
 =
 \psi_\eta(E,F)\delta_{\mathbf s}.                                      \tag{5}
\]

Because \(|\psi_\eta|=1\),

\[
                         U_\eta
 \quad\text{is a diagonal unitary on }\mathsf H_{\rm cov}.              \tag{6}
\]

This is not an edge-signing operator on the covariance graph.

## 3. Closed covariance traces cancel the secant gauge exactly

Let \(\mathbb K\) be any covariance-state transition kernel, including the
native tensor B09 transfer, the full-frequency Gramized kernel, or the
all-\(\delta\) physical relation.

Decorating it by the state phase in the only type-correct conjugation gives

\[
                         \mathbb K_\eta
 =
 U_\eta^*\mathbb K U_\eta.                                              \tag{7}
\]

Hence

\[
                         \|\mathbb K_\eta\|
 =
 \|\mathbb K\|                                                          \tag{8}
\]

and, for every integer \(k\),

\[
 \operatorname{Tr}(\mathbb K_\eta^k)
 =
 \operatorname{Tr}(\mathbb K^k).                                       \tag{9}
\]

At the path level, for a closed covariance walk

\[
 \mathbf s_0\to\mathbf s_1\to\cdots\to
 \mathbf s_{m-1}\to\mathbf s_0,
\]

the inserted phase is

\[
 \prod_{i=0}^{m-1}
 \overline{\psi_\eta(\mathbf s_i)}
 \psi_\eta(\mathbf s_{i+1})
 =1.                                                                    \tag{10}
\]

Thus the canonical secant Haar carries **zero covariance-cycle holonomy**
when used merely as a state decoration.

This conclusion is independent of how broad the secant distribution is.

## 4. Why multiplying each covariance transition by the source-state phase is not the old theorem

One might instead try the non-conjugated transition decoration

\[
 \widetilde{\mathbb K}_\eta(\mathbf s,\mathbf s')
 =
 \psi_\eta(\mathbf s)\,
 \mathbb K(\mathbf s,\mathbf s').                                      \tag{11}
\]

This does not reproduce the pre-tensor operator \(K_\eta(E,F)\).

The near-square-root theorem controls a matrix whose row/column indices are
the **individual records** \(E,F\), with \((E,F)\) as one matrix edge.
Equation (11) is a different operator whose row index is already the pair
\((E,F)\).  Its even-moment expansion asks for collisions among sequences
of covariance states, not among the original secant-edge codewords.

No theorem on this branch bounds (11) by (2), and treating them as the same
matrix would be a tensor-realignment error of exactly the kind already
warned against in the C03/C04 audits.

## 5. Exact interaction with the tensor-square B09 source

The spectral tensor-square object is

\[
 T_\chi\otimes\overline{T_\chi}
\]

on covariance states \((E,F)\).  Its native transition phase is a quotient
of B09 factors on two actual transitions:

\[
 \chi\!\left(
   {\bar\varphi(E,E')\over\bar\varphi(F,F')}
 \right).
\]

That phase depends on the **covariance transition**

\[
                         (E,F)\to(E',F'),
\]

so it can have nontrivial closed-word holonomy.

By contrast

\[
 \eta(\mathcal S_\Lambda(s(E,F)))
\]

depends only on the covariance source state.  Equation (10) proves that it
cannot replace or supplement the native transition holonomy by a second
independent spectral saving.

## 6. Consequence for the proposed tensor-square exit

The earlier CP35 no-go showed that averaging the secant Haar **before**
tensorization orthogonalizes the leaf sum back to diagonal scale.

This note shows that inserting the same Haar **after** tensorization is too
late: it has become a vertex gauge and is trace-invisible.

Therefore the simple two placements are both ruled out:

\[
\boxed{
\begin{array}{rcl}
\text{before covariance lift}
&:&
\text{kills the needed CP35 coherence},\\[1mm]
\text{after covariance lift}
&:&
\text{becomes a pure state gauge}.
\end{array}}
                                                                            \tag{12}
\]

The useful entropy upper lives strictly at the intermediate
record-to-record operator level.

## 7. What a valid bridge must change

A future intertwiner must turn the secant code into a function of a
**covariance transition**, not merely a covariance state.

For example, a lawful candidate would have to involve a four-record
cross-ratio such as

\[
 \mathfrak R(E,F;E',F')
 =
 {
 \mathcal S_\Lambda(s(E,E'))
 \mathcal S_\Lambda(s(F,F'))
 \over
 \mathcal S_\Lambda(s(E,F'))
 \mathcal S_\Lambda(s(F,E'))
 },
                                                                            \tag{13}
\]

or another exact transition/cell invariant with nontrivial cycle holonomy.

Equation (13) is only a structural candidate here; no bounded-fibre,
positive-lower, or operator theorem is claimed for it.

The key requirement is that the new observable genuinely depends on both
ends of the covariance transition so that it cannot be removed by
conjugation.

## 8. Updated frontier

The multi-prime entropy theorem itself remains valid and strong at the
record-pair operator level.

The spectral source is now separated into three layers:

1. **record-pair edge level:** canonical secant Haar has near-square-root
   operator norm;
2. **CP35 coherent leaf level:** averaging that Haar is too destructive;
3. **tensor covariance level:** the same pair label is only a diagonal
   gauge.

Thus the remaining bridge is a **four-record transition invariant /
intertwiner**, not another one-pair entropy estimate.

The unrestricted scalar eighth remains OPEN.
