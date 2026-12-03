# C04 checkpoint 28 — shared-character opposite-transition tensor compression closes the row-block replication norm

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED operator theorem on the cleaned generic opposite-B09 covariance carrier. Scalar eighth remains OPEN only at the final scalar coefficient/input-mass ledger.

This checkpoint combines three facts already proved in the repository:

1. **C04 checkpoint 25:** for one fixed ordered pair of nonzero original score rows \((g,h)\), the physical one-character B09 quotient phase has absolute rooted holonomy fibre at most \(24\);
2. **A03/C03:** the two switching legs use the **same** multiplicative character \(\chi\), not independent characters;
3. **B09 tensor bridge:** one eight-root covariance atom is a tensor pair of opposite crossed transitions
   \[
   R_+=(c,d),\qquad R_-=(d',c'),
   \]
   with exact zero-sum lift, rank-one physical coefficient, and unchanged original
   \[
   \frac1{N_gN_h}
   \]
   row normalization.

The shared character is not an obstruction.

After splitting the original row factor symmetrically between the two crossed legs, each fixed row-pair block is a compression of a tensor product of two one-character chord matrices.  Cauchy in the **same** character index and the fixed-row \(S_4\) theorem give a square-summable block norm.

Globally,
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
\|\mathcal T_{\chi,t}\|_{\rm op}^2
\ll
n^{-4+o(1)}
}
\tag{1}
\]
in the normalized-root convention \(w_x=n^{-1/2}u_x\), on the cleaned generic sector at one good prime and one exact nonzero level \(t\).

Equivalently, before absorbing the explicit outer \(n^{-4}\), the same theorem says that the row-block tensor operator has only \(n^{o(1)}\) normalized cost.

The important structural point is:

> original-row matching does not require a vertex-to-row copy map.  
> It is an orthogonal **record-vertex restriction** inside the tensor product, and the row blocks are square-summable after the physical one-character \(S_4\) estimate.

No independent second character and no voltage projector is used.

---

## 1. Chord rows and the two crossed legs

Fix one retained prime
\[
p\equiv11\pmod{12}.
\]

For an ordered physical chord
\[
c=(x,y)
\]
put
\[
\omega(c)=P(x)-P(y),
\qquad
g(c)=\omega(c)\bmod p.
\]

Let
\[
\mathcal R_g
=
\{c:g(c)=g\},
\qquad
N_g=|\mathcal R_g|.
\]

An original four-root record at exact level \(t\) is
\[
q=(c,c'),
\qquad
g(c)=g(c')=g,
\qquad
\omega(c)-\omega(c')=t.
\]

Write the exact record set
\[
\mathcal E_g(t)
=
\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}.
\tag{2}
\]

A covariance atom between
\[
q=(c,c')\in\mathcal E_g(t),
\qquad
d=(d,d')\in\mathcal E_h(t)
\]
has the two B09 crossed transitions
\[
\boxed{
R_+=(c,d),
\qquad
R_-=(d',c').
}
\tag{3}
\]

The original row pair \((g,h)\) is therefore attached to the two **record vertices** \(q,d\), not to a copied edge slice.

---

## 2. One physical B09 quotient phase and reversal

On the clean nonzero-phase chart define
\[
\theta(c,d)
=
\frac{\lambda(c,d)}{\mu(c,d)}.
\tag{4}
\]

For
\[
c=(x,y),\qquad d=(z,w)
\]
write
\[
g=P(x)-P(y),
\qquad
h=P(z)-P(w)
\]
modulo \(p\).

The first B09 phase obeys
\[
\lambda(d,c)
=
-\frac gh\,\lambda(c,d).
\tag{5}
\]

The second phase is exactly symmetric:
\[
\boxed{
\mu(d,c)=\mu(c,d).
}
\tag{6}
\]

Indeed its numerator is
\[
N(c,d)
=
(z-x)Q(w,y)-(w-y)Q(z,x),
\]
and swapping \(c,d\) changes both numerator and denominator sign.

Hence
\[
\boxed{
\theta(d,c)
=
-\frac gh\,\theta(c,d).
}
\tag{7}
\]

For every multiplicative character,
\[
\chi(\theta(d,c))
=
\chi(-1)\chi(g)\overline{\chi(h)}
\chi(\theta(c,d)).
\tag{8}
\]

Thus reversal is only a source/target diagonal unitary gauge.  It does not change any singular value.

---

## 3. The normalized chord matrices

Use one normalization convention throughout:

\[
w_x=\frac{u_x}{\sqrt n}.
\]

Thus one four-root crossed coefficient has modulus at most
\[
n^{-2}
\]
before row normalization, and the product of the two crossed legs already contains the eight-root factor \(n^{-4}\).  There is no additional outer \(n^{-4}\) in this convention.

For one ordered row pair \((g,h)\), define the positive-leg matrix
\[
M_{\chi;g,h}:
\ell^2(\mathcal R_h)\to\ell^2(\mathcal R_g)
\]
by
\[
\boxed{
M_{\chi;g,h}(c,d)
=
A^+_{c,d}\,
\chi(\theta(c,d)),
}
\tag{9}
\]
with
\[
|A^+_{c,d}|
\le
\frac{n^{-2}}{\sqrt{N_gN_h}}.
\tag{10}
\]

The scalar factor
\[
(N_gN_h)^{-1/2}
\]
is exactly one symmetric half of the original covariance normalization.

Define the negative-leg matrix, after transposing its physical orientation so that it also maps \(h\)-row chords to \(g\)-row chords,
\[
L_{\chi;g,h}(c',d')
=
A^-_{c',d'}\,
\chi^{\sigma}(\theta(c',d')),
\qquad
\sigma\in\{+1,-1\},
\tag{11}
\]
where the sign depends only on the harmless convention used to place conjugations in the A03 factorization.

By (7), the actual \(d'\to c'\) B09 phase differs from (11) only by row-diagonal character units.

Therefore
\[
\|L_{\chi;g,h}\|
\]
is the correct singular norm of the negative crossed leg.

The same fixed-row holonomy theorem applies to both \(M\) and \(L\).

---

## 4. Fixed-row one-character fourth trace with exact row sizes

Checkpoint 25 was stated with the coarse \(O(n)\) row bound.  Keep the actual row populations.

For distinct source chords
\[
c_1\ne c_2\in\mathcal R_g
\]
and one fixed
\[
d_1\in\mathcal R_h,
\]
the one-character holonomy condition leaves at most
\[
24
\]
choices for
\[
d_2\in\mathcal R_h.
\]

Hence the off-diagonal surviving rectangles are at most
\[
24N_g(N_g-1)N_h.
\]

For
\[
c_1=c_2,
\]
the holonomy is automatic, giving at most
\[
N_gN_h^2
\]
rectangles.

Therefore
\[
\boxed{
\#\mathcal R_{g,h}^{\rm hol}
\le
24N_g^2N_h+N_gN_h^2.
}
\tag{12}
\]

With the atom cap (10), multiplicative-character orthogonality gives
\[
\begin{aligned}
\frac1{p-1}
\sum_\chi
\|M_{\chi;g,h}\|_{S_4}^4
&\le
\frac{n^{-8}}{N_g^2N_h^2}
\left(
24N_g^2N_h+N_gN_h^2
\right)
\\
&\le
\boxed{
25n^{-8}
\left(
\frac1{N_g}+\frac1{N_h}
\right).
}
\end{aligned}
\tag{13}
\]

The same estimate holds for
\[
L_{\chi;g,h}.
\tag{14}
\]

All exact-level, endpoint, A02-code, or clean-chart deletions inside one crossed leg only thin the physical matrix and are already allowed by the checkpoint-25 counting proof.

---

## 5. Exact record spaces are orthogonal tensor subspaces

Let
\[
\mathcal H_g=\ell^2(\mathcal R_g).
\]

The exact record space
\[
\ell^2(\mathcal E_g(t))
\]
is the coordinate subspace of
\[
\mathcal H_g\otimes\mathcal H_g
\]
spanned by basis tensors
\[
e_c\otimes e_{c'}
\]
satisfying (2).

Let
\[
P_{g,t}
\]
be its orthogonal coordinate projection.

For one row pair \((g,h)\), the full two-transition generic operator has the form
\[
\boxed{
\mathcal T_{\chi;g,h,t}
=
P_{g,t}
\left(
M_{\chi;g,h}
\otimes
L_{\chi;g,h}
\right)
P_{h,t},
}
\tag{15}
\]
up to:

- a fixed permutation of the two tensor coordinates;
- row-diagonal unitary gauges from (8);
- the exact sign permutation on the B09 quotient lift;
- finite orientation/A02-code coordinates carried orthogonally in the coefficient Hilbert space.

Every one of these operations has norm one or \(n^{o(1)}\) finite multiplicity.

Therefore
\[
\boxed{
\|\mathcal T_{\chi;g,h,t}\|_{\rm op}
\le
n^{o(1)}
\|M_{\chi;g,h}\|_{\rm op}
\|L_{\chi;g,h}\|_{\rm op}.
}
\tag{16}
\]

This is precisely the B09 tensor partial-monomial statement written in the original-row record Hilbert spaces.

The exact level \(t\) is a vertex restriction here.  It is not an endpoint copy map.

---

## 6. The shared character is handled by Cauchy, not duplicated

The two legs carry the same physical character \(\chi\).

From (16),
\[
\|\mathcal T_{\chi;g,h,t}\|_{\rm op}^2
\le
n^{o(1)}
\|M_{\chi;g,h}\|_{\rm op}^2
\|L_{\chi;g,h}\|_{\rm op}^2.
\]

Average over the **same** \(\chi\) and use Cauchy:
\[
\begin{aligned}
\frac1{p-1}
\sum_\chi
\|\mathcal T_{\chi;g,h,t}\|_{\rm op}^2
&\le
n^{o(1)}
\left(
\frac1{p-1}
\sum_\chi
\|M_{\chi;g,h}\|_{\rm op}^4
\right)^{1/2}
\\
&\qquad\qquad\times
\left(
\frac1{p-1}
\sum_\chi
\|L_{\chi;g,h}\|_{\rm op}^4
\right)^{1/2}.
\end{aligned}
\tag{17}
\]

Since
\[
\|X\|_{\rm op}\le\|X\|_{S_4},
\]
(13)--(14) imply
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|\mathcal T_{\chi;g,h,t}\|_{\rm op}^2
\le
25n^{-8+o(1)}
\left(
\frac1{N_g}+\frac1{N_h}
\right).
}
\tag{18}
\]

No independent character index appears anywhere.

---

## 7. Global row-block operator is square-summable

The total exact-level operator is the block matrix
\[
\mathcal T_{\chi,t}
=
\big(
\mathcal T_{\chi;g,h,t}
\big)_{g,h}.
\tag{19}
\]

For any Hilbert block matrix \(T=(T_{gh})\),
\[
\boxed{
\|T\|_{\rm op}^2
\le
\sum_{g,h}\|T_{gh}\|_{\rm op}^2.
}
\tag{20}
\]

Indeed, for \(x=(x_h)\),
\[
\begin{aligned}
\|Tx\|^2
&=
\sum_g
\left\|
\sum_hT_{gh}x_h
\right\|^2
\\
&\le
\sum_g
\left(\sum_h\|T_{gh}\|^2\right)
\left(\sum_h\|x_h\|^2\right)
\\
&=
\left(\sum_{g,h}\|T_{gh}\|^2\right)\|x\|^2.
\end{aligned}
\]

Average (20) in \(\chi\), then apply (18):
\[
\frac1{p-1}
\sum_\chi
\|\mathcal T_{\chi,t}\|_{\rm op}^2
\le
25n^{-8+o(1)}
\sum_{g,h}
\left(
\frac1{N_g}+\frac1{N_h}
\right).
\tag{21}
\]

Let
\[
R_p
=
\#\{g:N_g>0\}.
\]

Since
\[
N_g\ge1,
\qquad
\sum_gN_g\le n^{2+o(1)},
\]
we have
\[
R_p\le n^{2+o(1)}
\]
and
\[
\sum_g\frac1{N_g}\le R_p.
\]

Thus
\[
\sum_{g,h}
\left(
\frac1{N_g}+\frac1{N_h}
\right)
=
2R_p\sum_g\frac1{N_g}
\le
2R_p^2
\le
2n^{4+o(1)}.
\tag{22}
\]

Substituting into (21),
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|\mathcal T_{\chi,t}\|_{\rm op}^2
\ll
n^{-4+o(1)}.
}
\tag{23}
\]

This is (1).

---

## 8. Shared-root and zero-phase lanes

Equation (15) describes the cleaned generic crossed-transition support.

Two kinds of deletions require care.

### Zero B09 phase / denominator lanes

These are already two-sided Schur-paid in C01/C03.  They may be added back by triangle inequality at the target scale.

### Cross-leg shared physical roots

Endpoint-disjointness between the two original four-root records is not itself a product mask in the two crossed legs.

Do **not** claim that arbitrary cross-leg deletion preserves the tensor norm.

Instead use the existing A05 theorem: the shared-root sector of the original row-normalized covariance is already
\[
O(n^{-1+o(1)})
\]
after the scalar normalization.

Thus the endpoint-disjoint generic operator may be written as

\[
\text{full clean tensor-compression}
-
\text{shared-root pieces},
\]

and the already-paid shared-root operators are handled separately.

No unproved Schur-mask monotonicity is used.

---

## 9. Why this removes the row-replication obstruction

Earlier operator routes copied one endpoint into every incident row/phase slice and paid a forward degree.

Checkpoint 28 never does that.

- \(g\) is the row of the original record vertex \(q\);
- \(h\) is the row of the original record vertex \(d\);
- exact \(t\) defines the coordinate subspaces \(\mathcal E_g(t),\mathcal E_h(t)\);
- the two crossed B09 phases live inside the tensor block;
- the same physical character is averaged only once.

The global aggregation is the square sum (20), not triangle inequality over row slices.

Thus no factor equal to the number of active rows or the number of incident edge colors is introduced.

---

## 10. Relation to C05's current operator threshold

C05 checkpoint 02 asks for a legitimate row-weighted kernel factorization without an uncontrolled edge-copy map.

Checkpoint 28 provides a different but compatible realization:

\[
\boxed{
\text{row-normalized record space}
\hookrightarrow
\bigoplus_g(\mathcal H_g\otimes\mathcal H_g)
\xrightarrow{\ M_\chi\otimes L_\chi\ }
\bigoplus_g(\mathcal H_g\otimes\mathcal H_g)
}
\tag{24}
\]

with exact-level coordinate projections on both sides.

The row normalization has already been split symmetrically into the two chord matrices.

The phase cancellation is supplied by the **actual one-character** fixed-row \(S_4\) theorem, not by a hypothetical second Mellin variable and not by an auxiliary voltage coordinate.

---

## 11. What remains before a scalar closure claim

Checkpoint 28 is an operator theorem, not yet the final scalar ledger.

The remaining task is finite and exact:

1. identify the scalar A01/A03 coefficient vector that enters
   \(\mathcal T_{\chi,t}\) under the normalized-root convention;
2. compute its \(\ell^2\) mass across exact nonzero \(t\) and usable first primes;
3. use bounded first-prime divisor overlap for one nonzero exact \(t\);
4. verify that the \(n^{-4+o(1)}\) averaged operator bound in (23), together with those input norms, implies
   \[
   \sum_{p,t}W_p(t)^2\ll n^{1+o(1)}
   \]
   or identify the first remaining scalarization factor.

No further phase geometry, row-slice placement, or independent-character construction is needed for this route.

No global STATUS.md or HANDOFF.md edit is made.
