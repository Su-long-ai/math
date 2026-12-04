# Literal B09 + voltage reversal is an adjoint: exact cross-Gram normal form for closed words

**Branch:** \`research/main-b09-voltage-adjoint-cross-gram-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact operator identity. The unrestricted scalar eighth remains OPEN.

This note addresses the last structural question left by the weighted
overlapping-cycle / pair-cycle synthesis:

> do the two alternating literal-B09 + graph-voltage transfers admit a
> common adjoint/Gram typing with the **same** physical character and
> additive projector, or is the orientation change itself another
> non-isometric obstruction?

On the clean B09 chart the answer is exact.

After the already-legal source-score diagonal gauge, the literal B09 kernel
is antisymmetric. The graph-voltage coordinate has an equally exact
reversal law. Together they imply that reversing one physical transition
turns the \((\chi,\xi)\)-decorated transfer into the Hilbert adjoint of the
forward transfer, up to one scalar unit phase which is independent of the
physical states.

Thus an alternating closed-word trace is a genuine **cross-Gram trace**
\[
   \operatorname{tr}(A_{\chi,\xi}B_{\chi,\xi}^*)^k
\]
(up to a harmless scalar and the already-typed diagonal score/carry
unitaries), with only one shared \((\chi,\xi)\) mode.

This does **not** by itself give the missing scalar power: the known
all-target theorem is an \(S_2\)/Hilbert-energy theorem, while a \(2k\)-word
cross-Gram trace naturally asks for a shared-mode \(S_{2k}\) or a legal
covariance/all-\(\delta\) insertion. The point is that the remaining gate is
no longer B09 orientation, conjugation, or existence of a common Gram
dilation.

---

## 1. Clean physical chord notation

Work over one good odd prime \(p\), on the standard live B09 chart.

For an oriented chord
\[
 c=(x,y)
\]
put
\[
 j_c=x-y,\qquad
 Q_c=x^2+xy+y^2+\kappa,
\qquad
 d(c)=j_cQ_c.
\]

All displayed denominators and phases are assumed nonzero; the standard
zero-gap / zero-phase / denominator lanes retain their existing separate
payments.

The repository's antisymmetric renormalization is
\[
 \boxed{
 \varphi(c,d):=d(c)\,\theta(c,d)
 }
 \tag{1}
\]
and satisfies exactly
\[
 \boxed{
 \varphi(d,c)=-\varphi(c,d).
 }
 \tag{2}
\]

Equivalently,
\[
 \varphi(c,d)
 =
 \frac{j_cQ_d-j_dQ_c}{\mu(c,d)},
\]
with \(\mu(c,d)=\mu(d,c)\).

No approximation or finite-field lifting is involved.

---

## 2. Exact reversal of the graph-voltage coordinate

For a transition \(c\to d\) let
\[
 \alpha(c,d)=\frac{j_c}{j_d}
\]
and use the actual B04/B09 voltage coordinate
\[
 \boxed{
 v(c,d)
 =
 \frac1{\alpha(c,d)-1}.
 }
 \tag{3}
\]

On reversal,
\[
 \alpha(d,c)=\alpha(c,d)^{-1}.
\]

Hence
\[
\begin{aligned}
 v(d,c)
 &=
 \frac1{\alpha^{-1}-1}\\
 &=
 \frac{\alpha}{1-\alpha}\\
 &=
 -1-\frac1{\alpha-1}.
\end{aligned}
\]

Therefore
\[
 \boxed{
 v(d,c)=-1-v(c,d).
 }
 \tag{4}
\]

The constant \(-1\) is independent of both physical chord states. This is
the additive analogue of the antisymmetry (2).

---

## 3. One shared \((\chi,\xi)\) transfer

Let
\[
 \chi\in\widehat{\mathbf F_p^\times},
 \qquad
 \xi\in\mathbf F_p.
\]

Because \(-1\) has order two,
\[
 \chi(-1)\in\{+1,-1\}
\]
for every multiplicative character, so
\[
 \overline{\chi(-1)}=\chi(-1)=\chi(-1)^{-1}.
 \tag{5}
\]

Let \(\mathcal E\) be any physical transition set whose support relation is
closed under reversal. Give a physical state \(c\) a nonnegative atom
\(b_c\). Define
\[
 \boxed{
 T_{\chi,\xi}(c,d)
 =
 {\bf1}_{\mathcal E}(c,d)
 \sqrt{b_cb_d}\,
 \chi(\varphi(c,d))\,
 e_p\!\bigl(\xi v(c,d)\bigr).
 }
 \tag{6}
\]

The same calculation works with operator-valued contraction coefficients
which are sent to their adjoints under reversal; the scalar form is enough
to expose the identity.

---

## 4. Exact adjoint identity

Compute
\[
\begin{aligned}
 T_{\chi,\xi}^*(c,d)
 &=
 \overline{T_{\chi,\xi}(d,c)}\\
 &=
 {\bf1}_{\mathcal E}(c,d)
 \sqrt{b_cb_d}\,
 \overline{\chi(\varphi(d,c))}
 e_p\!\bigl(-\xi v(d,c)\bigr).
\end{aligned}
\]

By (2),
\[
 \overline{\chi(\varphi(d,c))}
 =
 \overline{\chi(-1)}\,
 \overline{\chi(\varphi(c,d))}
 =
 \chi(-1)\,
 \bar\chi(\varphi(c,d)).
 \tag{7}
\]

By (4),
\[
 e_p\!\bigl(-\xi v(d,c)\bigr)
 =
 e_p(\xi)\,
 e_p\!\bigl(\xi v(c,d)\bigr).
 \tag{8}
\]

Thus
\[
 \boxed{
 T_{\chi,\xi}^*
 =
 \chi(-1)e_p(\xi)\,
 T_{\bar\chi,\xi}.
 }
 \tag{9}
\]

Equivalently,
\[
 \boxed{
 T_{\bar\chi,\xi}
 =
 \chi(-1)e_p(-\xi)\,
 T_{\chi,\xi}^*.
 }
 \tag{10}
\]

The scalar
\[
 \chi(-1)e_p(-\xi)
\]
depends only on the shared Fourier/Mellin mode, not on a root, row, edge,
cycle, or outer record.

This is the exact common-adjoint relation that the closed-word trace needs.

---

## 5. Literal \(\theta\) rather than \(\varphi\) differs only by a diagonal unitary

The physical transform is usually written with the literal quotient
\(\theta\). From (1),
\[
 \chi(\varphi(c,d))
 =
 \chi(d(c))\,\chi(\theta(c,d)).
\]

Define the source-score diagonal unitary
\[
 (D_\chi f)(c)=\chi(d(c))f(c).
 \tag{11}
\]

Then
\[
 \boxed{
 T^{\varphi}_{\chi,\xi}
 =
 D_\chi T^{\theta}_{\chi,\xi}.
 }
 \tag{12}
\]

Therefore the literal-\(\theta\) transfer inherits (9)--(10) after
conjugation by diagonal score unitaries.

This is exactly the kind of physical diagonal gauge already allowed by the
two-transition Hilbert-placement and all-\(\delta\) stability theorems. It
does not change any operator norm, row atom, outer record, or projector
normalization.

Exact-carry and nondistinguished opposite B09 phases likewise remain the
already-proved Hilbert diagonal unitaries. They may be retained around the
identity below.

---

## 6. Left and right incidence transfers

On an alternating physical edge word there are two symmetric support
relations:

- a right-root move;
- a left-root move.

Let
\[
 T_{R,\chi,\xi},\qquad
 T_{L,\chi,\xi}
\]
denote (6) restricted to those two support relations. Each relation is
symmetric under reversal, so (10) holds separately:
\[
 T_{R,\bar\chi,\xi}
 =
 \chi(-1)e_p(-\xi)T_{R,\chi,\xi}^*,
 \tag{13}
\]
\[
 T_{L,\bar\chi,\xi}
 =
 \chi(-1)e_p(-\xi)T_{L,\chi,\xi}^*.
 \tag{14}
\]

No independent second character or second additive frequency has appeared.

---

## 7. Alternating closed word is a cross-Gram trace

Consider the natural alternating orientation in which one shore carries
\(\chi\) and the reverse shore carries \(\bar\chi\), with the same physical
voltage frequency \(\xi\). Its \(2k\)-edge trace is
\[
 \mathcal T_k(\chi,\xi)
 =
 \operatorname{tr}
 \bigl(
   T_{R,\chi,\xi}
   T_{L,\bar\chi,\xi}
 \bigr)^k.
 \tag{15}
\]

Insert (14):
\[
 \boxed{
 \mathcal T_k(\chi,\xi)
 =
 \bigl[\chi(-1)e_p(-\xi)\bigr]^k
 \operatorname{tr}
 \bigl(
   T_{R,\chi,\xi}
   T_{L,\chi,\xi}^*
 \bigr)^k.
 }
 \tag{16}
\]

Thus, up to one unit scalar,
\[
 \boxed{
 \text{literal alternating B09+voltage closed word}
 =
 \text{cross-Gram trace } \operatorname{tr}(AB^*)^k
 }
 \tag{17}
\]
with
\[
 A=T_{R,\chi,\xi},
 \qquad
 B=T_{L,\chi,\xi}.
\]

The full physical edge atom appears exactly once per edge in the trace
expansion, exactly as in the existing weighted overlapping-cycle trace.
There is no cycle basis, edge-disjoint packing, or prefix copy map.

---

## 8. Noncommutative Hölder gives the exact shared-mode upper interface

For arbitrary finite matrices \(A,B\), noncommutative Hölder gives
\[
 \boxed{
 \left|
 \operatorname{tr}(AB^*)^k
 \right|
 \le
 \|A\|_{S_{2k}}^k
 \|B\|_{S_{2k}}^k.
 }
 \tag{18}
\]

Indeed the trace contains \(2k\) factors
\[
 A,B^*,A,B^*,\ldots,A,B^*
\]
and \(2k\cdot(1/(2k))=1\).

Consequently
\[
 \boxed{
 |\mathcal T_k(\chi,\xi)|
 \le
 \|T_{R,\chi,\xi}\|_{S_{2k}}^k
 \|T_{L,\chi,\xi}\|_{S_{2k}}^k.
 }
 \tag{19}
\]

Now average over the **same** physical mode set \(\mathcal M\). Cauchy in
the common mode index gives
\[
\boxed{
 \frac1{|\mathcal M|}
 \sum_{m\in\mathcal M}
 |\mathcal T_k(m)|
 \le
 \left(
  \frac1{|\mathcal M|}
  \sum_m\|T_{R,m}\|_{S_{2k}}^{2k}
 \right)^{1/2}
 \left(
  \frac1{|\mathcal M|}
  \sum_m\|T_{L,m}\|_{S_{2k}}^{2k}
 \right)^{1/2}.
}
\tag{20}
\]

Equation (20) is important for normalization:

> the shared \((\chi,\xi)\) projector is averaged **once**, not once per
> shore.

Thus a future same-mode Schatten theorem may be inserted without the
forbidden multiplication of two independent \(p^{-1}\) projectors.

---

## 9. The \(k=2\) form is a positive covariance norm after one Cauchy step

For \(k=2\),
\[
 \left|
 \operatorname{tr}(AB^*)^2
 \right|
 \le
 \|AB^*\|_{HS}^2
 =
 \operatorname{tr}(A^*AB^*B).
 \tag{21}
\]

The right side is positive.

Hence the fourth closed-word problem may be retyped as the positive
covariance quantity
\[
 \boxed{
 \operatorname{tr}
 \left(
  T_{R,\chi,\xi}^*T_{R,\chi,\xi}
  T_{L,\chi,\xi}^*T_{L,\chi,\xi}
 \right).
 }
 \tag{22}
\]

This is the natural place to compare with the existing covariance-state
all-\(\delta\) operator.

However (22) is **not automatically** supported on the all-\(\delta\)
relation. The spectral tensor audit already proves that raw shared-root
tensor adjacency lacks the additional pair-score / potential-product
conditions of the genuine full-frequency Gram.

Therefore no \(n^{-1}\) all-\(\delta\) factor is claimed from (22) alone.

---

## 10. What this closes

The following potential obstruction is removed:

> “the two alternating B09/voltage transfers use incompatible orientation
> conventions, so there may be no common adjoint or Gram representation.”

False. Equations (9)--(17) give the exact common-adjoint/cross-Gram
representation.

Likewise, no second Mellin character or opposite additive frequency is
needed. Reversal keeps the same \(\xi\); its affine shift contributes only
the global scalar \(e_p(\xi)\).

This remains true with the original reciprocal-row weights because the
adjoint calculation preserves the symmetric atom
\(\sqrt{b_cb_d}\).

---

## 11. Exact remaining P0 theorem

The long signed branch may now be stated one step more sharply.

The open task is **not** to build a common Gram dilation for the alternating
literal B09 word. It already exists in the cross-Gram sense (16).

A sufficient successor is either:

1. **shared-mode Schatten:** prove, on the genuine weighted physical carrier,
   an averaged bound
   \[
   \frac1{p(p-1)}
   \sum_{\xi,\chi}
   \|T_{S,\chi,\xi}\|_{S_{2k}}^{2k}
   \le
   M^{o(1)}\,\mathfrak U_S
   \]
   strong enough that (20) beats the scalar lower; or

2. **covariance insertion:** for \(k=2\) (or its higher-order analogue),
   perform the missing genuine full-frequency \((\gamma,r,s)\) Gramization
   on (22) before absolute values, and identify the resulting kernel as a
   contraction/compression of the already-proved root-injective
   all-\(\delta\) block.

The second route is exactly the existing state-space P0, but now without any
remaining orientation/conjugation ambiguity.

A theorem using two independently normalized copies of the shared
\((\chi,\xi)\) mode is still invalid.

**Main scalar eighth remains OPEN.**
