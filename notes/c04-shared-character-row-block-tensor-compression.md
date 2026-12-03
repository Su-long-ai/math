# C04 checkpoint 28 — shared-character tensor typing is valid, but the true scalar normalization leaves a row-count obstruction

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED structural tensor/row-block theorem + CORRECTED normalization audit. Scalar eighth remains OPEN.

> **Correction to the first version of this checkpoint.**
>
> The original writeup placed the full positive covariance atom weight on
> **each** crossed chord leg before tensoring. That proves a valid theorem for
> a more strongly downweighted operator, but it is not the operator that
> scalarizes \(W_p(t)^2\).
>
> The correct scalar operator uses the **square root** of the record-pair
> atom weight. After this correction, the row-block tensor construction is
> still legitimate and introduces **no extra row-copy loss**, but its global
> averaged operator norm is only \(O(n^{o(1)})\), not
> \(n^{-4+o(1)}\).
>
> Thus checkpoint 28 closes a typing/replication question, not the final
> saving. The remaining saving is now localized to the **combined
> shared-character holonomy on the exact-\(t\) record subspaces**.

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

The shared character is not itself an obstruction: a fixed row-pair block is a compression of a tensor product of the two crossed chord-phase operators, and Cauchy in the **same** character index is legitimate.

What fails is the stronger normalization claim from the first version.

---

## 1. Original record weights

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
\mathcal R_g=\{c:g(c)=g\},
\qquad
N_g=|\mathcal R_g|.
\]

At one exact nonzero level \(t\), define the original record set
\[
\mathcal E_g(t)
=
\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}.
\tag{1}
\]

The genuine positive conditional atom attached to
\[
q=(c,c')\in\mathcal E_g(t)
\]
is
\[
\boxed{
b(q)=\frac1{n^2N_g}.
}
\tag{2}
\]

Hence
\[
\boxed{
W_p(t)
=
\sum_q b(q)
=
\frac1{n^2}
\sum_g\frac{C_g(t)}{N_g}.
}
\tag{3}
\]

For two record vertices
\[
q\in\mathcal E_g(t),
\qquad
d_{\rm rec}\in\mathcal E_h(t),
\]
the positive covariance atom is
\[
\boxed{
b(q)b(d_{\rm rec})
=
\frac1{n^4N_gN_h}.
}
\tag{4}
\]

This is the normalization that must be matched exactly.

---

## 2. Two crossed B09 legs and reversal

Write
\[
q=(c,c'),
\qquad
d_{\rm rec}=(d,d').
\]

The two crossed transitions are
\[
\boxed{
R_+=(c,d),
\qquad
R_-=(d',c').
}
\tag{5}
\]

On the clean nonzero-phase chart define
\[
\theta(c,d)=\frac{\lambda(c,d)}{\mu(c,d)}.
\tag{6}
\]

For
\[
c=(x,y),\qquad d=(z,w),
\]
with original rows \(g,h\), direct algebra gives
\[
\boxed{
\mu(d,c)=\mu(c,d),
}
\tag{7}
\]
\[
\boxed{
\lambda(d,c)
=
-\frac gh\,\lambda(c,d),
}
\tag{8}
\]
and therefore
\[
\boxed{
\theta(d,c)
=
-\frac gh\,\theta(c,d).
}
\tag{9}
\]

Thus reversing one crossed transition changes the quotient phase only by a
source/target row-diagonal unitary gauge. Singular values are unchanged.

---

## 3. The correct square-root scalar operator

Suppose the centered-residue/Mellin phase on one record pair is
\[
\Phi_\chi(q,d_{\rm rec}),
\qquad
|\Phi_\chi|=1
\]
on the generic chart.

The scalar atom sum
\[
\sum_{q,d_{\rm rec}}
b(q)b(d_{\rm rec})\Phi_\chi(q,d_{\rm rec})
\tag{10}
\]
is represented by the weighted record operator
\[
\boxed{
\mathcal A_\chi(q,d_{\rm rec})
=
\sqrt{b(q)b(d_{\rm rec})}\,
\Phi_\chi(q,d_{\rm rec})
}
\tag{11}
\]
tested against the vector
\[
x(q)=\sqrt{b(q)}.
\]

Indeed,
\[
\langle x,\mathcal A_\chi x\rangle
=
\sum_{q,d_{\rm rec}}
b(q)b(d_{\rm rec})\Phi_\chi(q,d_{\rm rec}).
\tag{12}
\]

Also
\[
\boxed{
\|x\|_2^2=W_p(t).
}
\tag{13}
\]

For a row pair \((g,h)\), the record-level entry size in (11) is
\[
\boxed{
\sqrt{b(q)b(d_{\rm rec})}
=
\frac1{n^2\sqrt{N_gN_h}}.
}
\tag{14}
\]

This is where the first version of checkpoint 28 over-normalized.

---

## 4. Correct tensor splitting across the two crossed chord legs

To realize (14) as a tensor product of two crossed chord matrices, each
single chord leg must carry the **fourth root** of the row-pair atom:
\[
\boxed{
\alpha_{g,h}
=
\frac1{n\,(N_gN_h)^{1/4}}.
}
\tag{15}
\]

Indeed
\[
\alpha_{g,h}^2
=
\frac1{n^2\sqrt{N_gN_h}},
\]
which is exactly (14).

Define
\[
M_{\chi;g,h}(c,d)
=
\alpha_{g,h}\,
\chi(\theta(c,d)),
\tag{16}
\]
and define the negative-leg matrix \(L_{\chi;g,h}\) analogously after
transposing the physical orientation. By (9), the actual negative crossed
phase differs only by diagonal character units.

The exact record spaces
\[
\ell^2(\mathcal E_g(t))
\subset
\ell^2(\mathcal R_g)\otimes\ell^2(\mathcal R_g)
\tag{17}
\]
are coordinate subspaces. Let \(P_{g,t}\) denote the corresponding
orthogonal projection.

Then the genuine square-root weighted record operator is, up to the fixed
B09/A02 tensor-coordinate permutations and bounded orthogonal code
multiplicity,
\[
\boxed{
\mathcal A_{\chi;g,h,t}
=
P_{g,t}
\left(
M_{\chi;g,h}
\otimes
L_{\chi;g,h}
\right)
P_{h,t}.
}
\tag{18}
\]

Therefore
\[
\boxed{
\|\mathcal A_{\chi;g,h,t}\|_{\rm op}
\le
n^{o(1)}
\|M_{\chi;g,h}\|_{\rm op}
\|L_{\chi;g,h}\|_{\rm op}.
}
\tag{19}
\]

This structural factorization from the first version survives unchanged.

---

## 5. Fixed-row one-character fourth trace at the correct amplitude

Checkpoint 25 gives the row-size-sensitive holonomy count
\[
\boxed{
\#\mathcal R_{g,h}^{\rm hol}
\le
24N_g^2N_h+N_gN_h^2.
}
\tag{20}
\]

Since
\[
\alpha_{g,h}^4
=
\frac1{n^4N_gN_h},
\]
multiplicative-character orthogonality gives
\[
\begin{aligned}
\frac1{p-1}
\sum_\chi
\|M_{\chi;g,h}\|_{S_4}^4
&\le
\frac{
24N_g^2N_h+N_gN_h^2
}{
n^4N_gN_h
}
\\
&\le
\boxed{
25n^{-4}(N_g+N_h).
}
\end{aligned}
\tag{21}
\]

The same estimate holds for \(L_{\chi;g,h}\).

The two legs carry the **same** physical character. Cauchy in that same
index is legitimate:
\[
\begin{aligned}
\frac1{p-1}
\sum_\chi
\|\mathcal A_{\chi;g,h,t}\|_{\rm op}^2
&\le
n^{o(1)}
\left(
\frac1{p-1}
\sum_\chi
\|M_{\chi;g,h}\|_{\rm op}^4
\right)^{1/2}
\\
&\qquad\times
\left(
\frac1{p-1}
\sum_\chi
\|L_{\chi;g,h}\|_{\rm op}^4
\right)^{1/2}
\\
&\le
\boxed{
25n^{-4+o(1)}(N_g+N_h).
}
\end{aligned}
\tag{22}
\]

No independent second character is introduced.

---

## 6. Row blocks do not replicate, but they also do not yet save a power

Let
\[
R_p=\#\{g:N_g>0\}.
\]

The total record operator is a row-block matrix
\[
\mathcal A_{\chi,t}
=
\big(
\mathcal A_{\chi;g,h,t}
\big)_{g,h}.
\]

For every Hilbert block matrix,
\[
\boxed{
\|\mathcal A_{\chi,t}\|_{\rm op}^2
\le
\sum_{g,h}
\|\mathcal A_{\chi;g,h,t}\|_{\rm op}^2.
}
\tag{23}
\]

Therefore (22) gives
\[
\begin{aligned}
\frac1{p-1}
\sum_\chi
\|\mathcal A_{\chi,t}\|_{\rm op}^2
&\le
25n^{-4+o(1)}
\sum_{g,h}(N_g+N_h)
\\
&=
50n^{-4+o(1)}
R_p\sum_gN_g.
\end{aligned}
\tag{24}
\]

Since
\[
\sum_gN_g\le n^{2+o(1)},
\qquad
R_p\le n^{2+o(1)},
\]
we obtain only
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|\mathcal A_{\chi,t}\|_{\rm op}^2
\ll
n^{o(1)}.
}
\tag{25}
\]

This is the correct global consequence of the current fixed-row
single-character theorem.

It is still useful:

> the original row blocks aggregate with **no power loss**.

But it is not yet the missing \(n^{-1}\)-scale saving needed for the final
row covariance.

The first version's \(n^{-4+o(1)}\) conclusion came from assigning
\[
n^{-2}(N_gN_h)^{-1/2}
\]
to **each** chord leg. Tensoring then inserted the full covariance atom
weight twice. That stronger downweighted operator is real, but it is not
the scalar operator (11).

---

## 7. Why the corrected estimate is not yet a scalar closure

Using (13) and (25),
\[
\left|
\langle x,\mathcal A_{\chi,t}x\rangle
\right|
\le
\|\mathcal A_{\chi,t}\|_{\rm op}
W_p(t).
\tag{26}
\]

At the present \(O(1)\) operator scale this gives no improvement over the
positive estimate.

So the remaining factor is not a normalization bookkeeping issue. It is a
real geometric/analytic saving.

The row target remains
\[
\boxed{
\sum_{p,t}W_p(t)^2
\ll
n^{1+o(1)}.
}
\tag{27}
\]

Per prime this is the familiar
\[
n^{-1+o(1)}
\]
variance scale.

---

## 8. The exact place where another saving can enter

The estimate (22) deliberately ignored the exact-\(t\) record restrictions
when applying the chord-level \(S_4\) theorem. It only used
\[
P_{g,t},P_{h,t}
\]
as norm-decreasing coordinate projections **after** the tensor product.

That is now the unique obvious place where a full power can still be
recovered.

For nonzero \(t\),
\[
\boxed{
C_g(t)=|\mathcal E_g(t)|
\le
D N_g,
\qquad
D=M^{o(1)}.
}
\tag{28}
\]

Thus an exact-\(t\) record space is only linear, not quadratic, in its row
population.

The current chord \(S_4\) count used
\[
N_g^2N_h+N_gN_h^2.
\]

A successful **record-level shared-character holonomy theorem** should use
the exact record constraints on both tensor coordinates before the fourth
trace and replace this quadratic row-pair count by a scale controlled by
\[
C_g(t),\qquad C_h(t).
\]

The most valuable concrete target is:

> for fixed nonzero \(t\), count the surviving \(C_4\)'s of the **record
> phase**
> \[
> \Phi(q,d_{\rm rec})
> =
> \theta(c,d)\,
> \theta(d',c')^{\pm1},
> \]
> with
> \[
> q=(c,c')\in\mathcal E_g(t),
> \qquad
> d_{\rm rec}=(d,d')\in\mathcal E_h(t),
> \]
> under the one actual character.
>
> Exploit both exact carry equations before discarding either tensor
> coordinate.

If that count gains one factor comparable to the active row scale, then
(25) drops to the required variance scale.

This is strictly narrower than the original C04 codegree problem.

---

## 9. Shared-root and zero-phase lanes

The tensor typing above concerns the cleaned generic crossed-transition
support.

- zero B09 phase / denominator lanes are already two-sided Schur-paid in
  C01/C03;
- shared-root sectors are already paid by A05 at the target normalized
  scale.

Endpoint-disjointness is not treated as an arbitrary Schur mask. The
generic tensor operator is compared to the full clean tensor compression,
and the already-paid overlap pieces are separated.

---

## 10. Corrected verdict

**PROVED**

- opposite crossed transitions form a legitimate tensor compression on the
  original exact-\(t\) record spaces;
- reversal changes the quotient phase only by row-diagonal gauge;
- the same physical character on both legs is handled by Cauchy, without a
  fictitious second character;
- row blocks square-sum with no vertex-to-row replication factor.

**WITHDRAWN FROM THE FIRST VERSION**

- the claim that the true scalar square-root weighted operator has averaged
  norm squared \(n^{-4+o(1)}\).

That number applies only to an over-normalized operator carrying the full
record-pair atom on each tensor leg.

**LIVE SUCCESSOR**

Use the exact carry restrictions inside the shared-character record-level
fourth trace, rather than only after the chord tensor norm is taken.

No global STATUS.md or HANDOFF.md edit is made.
