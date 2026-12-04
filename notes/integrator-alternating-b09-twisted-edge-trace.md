# Main integrator — exact phase-twisted edge-state trace for the alternating one-chain B09 invariant

**Status: PROVED exact trace representation.**  The alternating one-chain B09 Fourier sum on the complete overlapping weighted closed-walk family is a literal trace of two phase-decorated edge-state transfers.  This places the positive Schatten source and the signed closed-word quantity on the same physical edge-state Hilbert space.  The unrestricted scalar eighth remains OPEN at the norm comparison with the root-injective all-\(\delta\) physical block.

Use a weighted physical bipartite graph
\[
G=(L,R,E)
\]
with edge weights
\[
b_e>0.
\]

For the scalar application,
\[
b_e=\frac1{n^2N_{g(e)}}.
\]

For one physical edge state \(e\), write
\[
\ell(e)\in L,\qquad r(e)\in R.
\]

Let
\[
\bar\varphi(e,f)\in\mathbf F_p^\times
\]
be the clean antisymmetric B09 kernel whenever the adjacent physical pair
\((e,f)\) lies on the retained B09 chart.

All forbidden/zero-denominator pairs are simply deleted from the kernels below.

---

## 1. Untwisted positive transfers

Recall the positive edge-state kernels
\[
P_R(e,f)
=
\mathbf1_{r(e)=r(f)}
\sqrt{b_eb_f},
\tag{1}
\]
\[
P_L(e,f)
=
\mathbf1_{\ell(e)=\ell(f)}
\sqrt{b_eb_f}.
\tag{2}
\]

Then
\[
\operatorname{tr}(P_RP_L)^k
\]
is the complete overlapping weighted alternating \(2k\)-walk moment.

---

## 2. Character-twisted right and left transfers

Fix one physical multiplicative character
\[
\chi\in\widehat{\mathbf F_p^\times}.
\]

Define
\[
\boxed{
R_\chi(e,f)
=
\mathbf1_{r(e)=r(f)}
\sqrt{b_eb_f}\,
\chi(\bar\varphi(e,f)),
}
\tag{3}
\]
and
\[
\boxed{
L_\chi(e,f)
=
\mathbf1_{\ell(e)=\ell(f)}
\sqrt{b_eb_f}\,
\chi(\bar\varphi(e,f))^{-1}.
}
\tag{4}
\]

The inverse exponent on the left transfer is the alternating sign in the
one-chain invariant.

If the physical orientation convention reverses one adjacent pair, use
\[
\bar\varphi(f,e)=-\bar\varphi(e,f).
\]
The resulting factor \(\chi(-1)\) depends only on the fixed parity/orientation
convention and is a harmless global unit scalar.  We therefore fix the
orientation in (3)--(4) once and for all.

---

## 3. Exact trace expansion

Expand
\[
\operatorname{tr}(R_\chi L_\chi)^k.
\]

A term is an ordered cyclic edge word
\[
C=(e_0,\ldots,e_{2k-1})
\]
with
\[
r(e_{2j})=r(e_{2j+1}),
\qquad
\ell(e_{2j+1})=\ell(e_{2j+2}).
\]

Its scalar weight from the square-root factors is exactly
\[
B_C
=
\prod_{j=0}^{2k-1}b_{e_j}.
\tag{5}
\]

Its character factor is
\[
\prod_{j=0}^{k-1}
\chi(\bar\varphi(e_{2j},e_{2j+1}))
\chi(\bar\varphi(e_{2j+1},e_{2j+2}))^{-1}.
\]

Therefore
\[
\boxed{
\operatorname{tr}(R_\chi L_\chi)^k
=
\sum_{C}
B_C\,
\chi\!\left(
\prod_{j=0}^{2k-1}
\bar\varphi(e_j,e_{j+1})^{(-1)^j}
\right).
}
\tag{6}
\]

With A2's one-chain invariant
\[
\mathfrak h(C)
=
\prod_{j=0}^{2k-1}
\bar\varphi(e_j,e_{j+1})^{(-1)^j},
\]
equation (6) is
\[
\boxed{
S(\chi)
:=
\sum_C B_C\,\chi(\mathfrak h(C))
=
\operatorname{tr}(R_\chi L_\chi)^k.
}
\tag{7}
\]

This is an exact identity on the complete overlapping walk family.

---

## 4. Trivial character recovers the positive Schatten moment

For
\[
\chi=\mathbf1,
\]
the phase factors disappear:
\[
R_{\mathbf1}=P_R,\qquad
L_{\mathbf1}=P_L.
\]

Hence
\[
\boxed{
S(\mathbf1)
=
\operatorname{tr}(P_RP_L)^k
=
\operatorname{tr}Q^k
}
\tag{8}
\]
with
\[
Q=P_L^{1/2}P_RP_L^{1/2}\ge0.
\]

Thus the positive source and all nonprincipal one-chain B09 Fourier
coefficients are the same trace family, with only the physical transfer
phases changed.

---

## 5. Exact global-principal pairing in trace form

For two retained weighted chain families \(L,R\), define the corresponding
twisted traces
\[
S_L(\chi),\qquad S_R(\chi)
\]
by (7), with their own physical weighted edge transfers.

A2's alternating-holonomy factorization gives the exact inverse-class
principal pairing
\[
\mathcal P
=
\frac1{p-1}
\sum_{\chi}
S_L(\chi)S_R(\chi).
\tag{9}
\]

Therefore
\[
\boxed{
\mathcal P
-
\frac{S_L(\mathbf1)S_R(\mathbf1)}{p-1}
=
\frac1{p-1}
\sum_{\chi\ne1}
\operatorname{tr}(R_{\chi,L}L_{\chi,L})^k
\operatorname{tr}(R_{\chi,R}L_{\chi,R})^k.
}
\tag{10}
\]

The trivial term is exactly the expected \(p^{-1}\) baseline of the two
positive Schatten moments.

No graph-sparsity inference is used to create the nonprincipal quantity.

---

## 6. Relation to the closed-word Hilbert placement theorem

The trace identity (7) uses the antisymmetric kernel
\[
\bar\varphi(c,d)=d(c)\theta(c,d).
\]

A2 proves
\[
\chi(\mathfrak h(C))
=
\left(
\prod_j
\chi(\theta(e_j,e_{j+1}))^{(-1)^j}
\right)
\left(
\prod_j
\chi(d(e_j))^{(-1)^j}
\right).
\]

The second factor is a diagonal score gauge.

Hence replacing the \(\bar\varphi\)-twist in (3)--(4) by the literal
\(\theta\)-twist changes the trace only by diagonal unitary conjugations /
fixed edge gauges.

This is exactly the Hilbert-unitary placement already proved for the closed
word.

---

## 7. Why this is the right form for the final signed comparison

The positive and signed objects now both live on the physical edge-state
space:

\[
\text{positive source}
=
\operatorname{tr}(P_RP_L)^k,
\]
\[
\text{one-character signed source}
=
\operatorname{tr}(R_\chi L_\chi)^k.
\]

There is no chain-copy map in (7).

There is no fixed-word decomposition.

There is no edge-disjoint thinning.

The full original reciprocal-row product is inside the transfer kernels.

Thus the remaining analytic question is no longer one of representation.

It is:

> compare the phase-twisted transfer
> \[
> R_\chi L_\chi
> \]
> with the already-proved root-injective full-frequency/all-\(\delta\)
> physical operator, or find a common Gram dilation in which the latter is
> the only non-isometric closure block.

---

## 8. What cannot be inferred for free

The kernels \(R_\chi,L_\chi\) are not positive and need not be unitary
conjugates of \(P_R,P_L\).

The pair-dependent B09 phase is precisely the nonlinear content.

Therefore one cannot simply replace
\[
R_\chi L_\chi
\]
by
\[
P_RP_L
\]
inside the trace, nor can one bound every nonprincipal trace by a formal
\(p^{-1}\) using character orthogonality alone.

Likewise the all-\(\delta\) Schur factor and the closed-word B09
square-function factor must not be multiplied as independent savings until
their shared physical transfer is identified.

---

## 9. Exact successor

A sufficient final trace theorem is now sharply typed.

Construct a factorization, compression or dilation of the form
\[
\boxed{
R_\chi L_\chi
=
A_\chi^*\,K_\chi\,A_\chi
}
\tag{11}
\]
or a bounded finite sum of such terms, where

- \(A_\chi\) is contractive on the original weighted edge-state space;
- \(K_\chi\) is a genuine subkernel / Hilbert decoration of the
  root-injective full-frequency all-\(\delta\) physical block;
- uniformly,
  \[
  \|K_\chi\|_{2\to2}\ll M^{o(1)}n^{-1}.
  \]

Then Schatten Hölder / trace monotonicity would give the missing one-power
contraction against the positive \(Q^k\) source without any additional
normalization loss.

If (11) fails, the failure itself is the exact two-port B09 geometric
obstruction which must be attacked.

**Main scalar eighth remains OPEN.**
