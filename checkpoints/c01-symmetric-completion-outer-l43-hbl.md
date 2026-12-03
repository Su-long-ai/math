# C01 checkpoint — symmetric three-edge completion gives an outer-record \(\ell^{4/3}\) HBL bound

**Status: PROVED weighted four-word improvement. Scalar eighth remains OPEN.**

The physical two-port joint-holonomy theorem is stronger than a one-sided
closing-edge cap.

For a genuine common-boundary four-edge word, fixing any three decorated
edges leaves only \(M^{o(1)}\) possibilities for the fourth edge, with the
same statement in every edge position by cyclic/reversal symmetry.

The previous scalar ledger used this only once.  It fixed three edges and
bounded the last outer-record mass by a pointwise cap.  That gives
\[
M^{o(1)}J_t^2A_t^3.
\]

This checkpoint uses the completion theorem **symmetrically in all four outer
positions**.  A sharp entropy/HBL lemma for four-variable relations with
bounded three-coordinate fibres gives
\[
\boxed{
\mathcal W_{\rm hol}
\ll
M^{o(1)}
J_t^2
\left(\sum_q m_q^{4/3}\right)^3
\le
M^{o(1)}A_t^2J_t^3,
}
\]
where
\[
m_q=\frac1{N_{g(q)}},
\qquad
A_t=\sum_qm_q,
\qquad
J_t=\sum_qm_q^2.
\]

Thus one full \(A_t\) factor in the old upper is replaced by \(J_t\).
On a dyadic row block \(m_q\asymp G^{-1}\), this is exactly an additional
factor \(G^{-1}\).

No new character, projector, or orthogonal code sum is introduced.

---

## 1. A four-variable bounded-completion HBL lemma

Let
\[
\mathcal R\subset X_1\times X_2\times X_3\times X_4
\]
be a finite relation such that for every \(i\), after fixing the other three
coordinates, there are at most \(D\) possible values of \(x_i\).

Then for arbitrary nonnegative functions
\[
f_i:X_i\to[0,\infty),
\]
\[
\boxed{
\sum_{x\in\mathcal R}
\prod_{i=1}^4 f_i(x_i)
\le
D
\prod_{i=1}^4
\left(
\sum_{x_i\in X_i} f_i(x_i)^{4/3}
\right)^{3/4}.
}
\tag{1}
\]

The exponent \(4/3\) is the correct one: for a Latin-cube relation with
\(|X_i|=N\) and unit weights, both sides have size \(N^3\).

### Entropy proof

Assume the left side \(Z\) is nonzero and put the probability measure
\[
\mu(x)
=
Z^{-1}1_{\mathcal R}(x)\prod_i f_i(x_i).
\]

Let \(H\) be the entropy of the full tuple, \(H_i\) the entropy of coordinate
\(i\), and \(H_{-i}\) the entropy of the other three coordinates.

The fibre hypothesis gives
\[
H(X_i\mid X_{-i})\le\log D,
\]
hence
\[
H
\le
H_{-i}+\log D
\le
\sum_{j\ne i}H_j+\log D.
\]
Sum this over \(i=1,2,3,4\):
\[
4H
\le
3\sum_i H_i+4\log D.
\]
Therefore
\[
\boxed{
H\le\frac34\sum_iH_i+\log D.
}
\tag{2}
\]

By the definition of \(\mu\),
\[
\log Z
=
H+\sum_i\mathbb E_\mu\log f_i(X_i).
\tag{3}
\]

For every marginal \(X_i\), the Gibbs variational inequality gives
\[
H_i
+\frac43\mathbb E_\mu\log f_i(X_i)
\le
\log\sum_{x_i}f_i(x_i)^{4/3}.
\tag{4}
\]

Multiply (4) by \(3/4\), sum \(i\), and insert (2) into (3).  This proves
(1).

The proof is completely discrete and does not require linear structure.

---

## 2. Fix the two physical center records

Work at one genuine fixed nonzero exact level \(t\).

A two-port common-boundary word has center records
\[
r,\qquad \bar r
\]
and four outer records
\[
s,\ u,\ \bar s,\ \bar u.
\]

Its exact unnormalised reciprocal-row weight is
\[
\boxed{
m_r^2m_{\bar r}^2
m_sm_um_{\bar s}m_{\bar u}.
}
\tag{5}
\]

Fix \(r,\bar r\).

Let
\[
\mathcal R_{r,\bar r}
\]
be the relation of outer quadruples
\[
(s,u,\bar s,\bar u)
\]
which form a genuine retained common-boundary two-port word and satisfy the
two actual spectral selectors:

- the prescribed additive B04 word-voltage value;
- the prescribed physical one-character B09 holonomy value.

For the zero-voltage/holonomy-one trace these are
\[
H_\zeta=0,\qquad H_\nu=1.
\]

The same argument works for any prescribed joint value on the live carrier.

---

## 3. CP33 gives bounded completion in every outer position

Fix any three of
\[
s,u,\bar s,\bar u.
\]

Together with the already-fixed centers \(r,\bar r\), those three outer
records fix the corresponding three decorated crossed transitions up to the
standing finite/subpower role and provenance multiplicity.

The coordinate-correct two-port closing theorem then gives only
\[
M^{o(1)}
\]
possibilities for the fourth decorated transition and its original outer
record.

By cyclic/reversal symmetry the same statement holds no matter which one of
the four outer positions is missing.

Hence \(\mathcal R_{r,\bar r}\) satisfies the hypothesis of (1) with
\[
\boxed{D=M^{o(1)}.}
\tag{6}
\]

This is precisely the information that was not used in the earlier
one-sided closing-edge summation.

---

## 4. Apply the \(\ell^{4/3}\) lemma to the four outer masses

For each outer position use
\[
f(q)=m_q.
\]

All port, boundary, endpoint-disjoint, code, and provenance restrictions
only delete allowed records, so every positional \(4/3\)-norm is bounded by
the full fixed-level quantity
\[
L_{4/3}
:=
\sum_qm_q^{4/3}.
\tag{7}
\]

Equation (1) gives, for fixed \(r,\bar r\),
\[
\boxed{
\sum_{(s,u,\bar s,\bar u)\in\mathcal R_{r,\bar r}}
m_sm_um_{\bar s}m_{\bar u}
\le
M^{o(1)}L_{4/3}^3.
}
\tag{8}
\]

Now restore the repeated-center factor from (5) and sum the centers:
\[
\begin{aligned}
\mathcal W_{\rm hol}
&\le
M^{o(1)}
L_{4/3}^3
\sum_{r,\bar r}m_r^2m_{\bar r}^2\\
&\le
\boxed{
M^{o(1)}J_t^2L_{4/3}^3.
}
\end{aligned}
\tag{9}
\]

No center independence is assumed.  Replacing the restricted center sum by
the complete product \(J_t^2\) is only a positive majorisation.

---

## 5. Interpolate the outer \(4/3\)-mass

For nonnegative \(m_q\),
\[
\sum_qm_q^{4/3}
\le
\left(\sum_qm_q\right)^{2/3}
\left(\sum_qm_q^2\right)^{1/3}
=
A_t^{2/3}J_t^{1/3}.
\tag{10}
\]

Cubing,
\[
\boxed{
L_{4/3}^3\le A_t^2J_t.
}
\tag{11}
\]

Insert (11) into (9):
\[
\boxed{
\mathcal W_{\rm hol}
\ll
M^{o(1)}
A_t^2J_t^3.
}
\tag{12}
\]

This is the new weighted joint-holonomy upper.

Restoring the common scalar vertex normalization multiplies the four-word
weight by the same \(n^{-16}\) factor as in the existing two-port ledger:
\[
\boxed{
\mathcal W_{\rm hol,sc}
\ll
M^{o(1)}
n^{-16}A_t^2J_t^3.
}
\tag{13}
\]

---

## 6. Comparison with the previous scalar upper

The previous repeated-center ledger gives
\[
\mathcal W_{\rm hol}
\ll
M^{o(1)}J_t^2A_t^3.
\tag{14}
\]

The ratio of the new upper to the old one is
\[
\boxed{
\frac{A_t^2J_t^3}{J_t^2A_t^3}
=
\frac{J_t}{A_t}
\le1,
}
\tag{15}
\]
since \(m_q\le1\).

Thus the improvement is always monotone and is strict whenever the record
mass is not concentrated on unit-weight rows.

On a dyadic row block
\[
N_{g(q)}\asymp G,
\qquad m_q\asymp G^{-1},
\]
one has
\[
\frac{J}{A}\asymp G^{-1}.
\]
Hence
\[
\boxed{
\text{new bound}
=
G^{-1}\times
\text{old bound}
}
\tag{16}
\]
up to subpower factors.

This is exactly the missing use of the fourth symmetric completion
direction.

---

## 7. Updated signed-lower comparison

The existing character-preserving lower has the form
\[
\mathbb E_\chi\|M_\chi\|_{HS}^2
\gg
\frac{\Gamma^2}{n^2}
\tag{17}
\]
in unnormalised reciprocal-row units.

Combining (12) and (17) yields
\[
\boxed{
\Gamma^2
\ll
M^{o(1)}
n^2A_t^2J_t^3,
}
\tag{18}
\]
or
\[
\boxed{
\Gamma
\ll
M^{o(1)}
n\,A_tJ_t^{3/2}.
}
\tag{19}
\]

This replaces the old
\[
\Gamma
\ll
M^{o(1)}
n\,J_tA_t^{3/2}.
\]

Equivalently, in the notation where
\[
\Gamma
=
\frac{\mathbb E_\chi|\mathcal S_\chi|^2}{D_0n^2}
-
M^{o(1)}D_t,
\]
the same bookkeeping gives
\[
\boxed{
\mathbb E_\chi|\mathcal S_\chi|^2
\ll
M^{o(1)}n^2
\left(
D_t+nA_tJ_t^{3/2}
\right).
}
\tag{20}
\]

No claim is made here that (20) alone closes the hard level.  It is a
strictly stronger correctly-typed upper and should replace the older
\(nJ_tA_t^{3/2}\) error term wherever the symmetric CP33 closing theorem is
available.

---

## 8. Scope on the CRT heavy-strip reservoir

On a dyadic root-private CRT book of size \(K\) with
\[
m_q\asymp G^{-1},
\]
the deterministic bridge supplies
\[
\Theta_{\mathcal B}^{\rm wt}
\gg
K^4G^{-8}.
\]

The present theorem gives for one prescribed genuine joint spectral cell
only the corresponding symmetric-completion upper; on the homogeneous book
the gain over the one-sided cap is exactly \(G^{-1}\).

It does **not** by itself convert the full positive \(K^4\) reservoir into a
large prescribed \((H,\nu)\) cell.  The positive-to-signed placement remains
a separate issue.

Thus this checkpoint improves the weighted upper side without smuggling in
spectral concentration.

---

## 9. Successor

There are now two sharply separated remaining tasks.

1. **Signed placement on the heavy CRT strip.**  Use the genuine joint
   \((\gamma,\chi,\xi_H)\) Parseval lower already proved on the pair atoms,
   and compare its pair-\(\ell^2\) mass \(Q\) directly with the new
   \(A^2J^3\) two-port upper on the same dyadic strip.

2. **Super-square-root effective support.**  If the pair-\(\ell^2\) lower is
   too small relative to the positive scalar mass, exploit the resulting
   large effective leaf support rather than another fixed-label fibre.

No additional local closing theorem is needed.

No global STATUS.md or HANDOFF.md edit is made.
