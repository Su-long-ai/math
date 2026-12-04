# No-go: canonical secant Haar collapses the CP35 lower back to diagonal scale

Date: 2026-12-04.

This note checks the exact interface between the new canonical secant-Haar
operator upper and the current CP35 character-preserving signed lower.

The conclusion is negative but sharp:

> the canonical secant Haar may be retained as an **upper-side** physical
> phase, but averaging it inside the CP35 source destroys precisely the
> cross-neighbour coherence that CP35 needs.  Its averaged source energy is
> only of the same order as the already-subtracted same-code diagonal.

Thus the remaining scalar bridge cannot be obtained by simply adjoining the
new rational Haar character to the existing CP35 lower.

All statements below are on the same genuine endpoint-disjoint same-\(t\)
record atoms \((r,s)\), with the original reciprocal-row weights.

## 1. Same physical atom and exact secant

In CP35, \(r\) and \(s\) are two genuine original four-root records at one
exact nonzero scalar level \(t\).

For each record use the true moment coordinates

\[
 d=a+v-b-u,\qquad
 Q=a^2+v^2-b^2-u^2,\qquad
 \rho=Q/d.
\]

On the genuine nonvertical secant branch define

\[
 \sigma(r,s)
   ={\rho(r)-\rho(s)\over d(r)-d(s)}.
\]

The unconditional multi-prime supplier and the global color extraction from
\`support-canonical-secant-polynomial-rational-haar.md\` may be imposed on
this same atom population after their lawful positive extraction.  On the
retained corpus put

\[
 \mathcal S_\Lambda(\sigma)
   =\prod_{j=1}^J(\sigma+\lambda_j)\in\mathbb Q^\times.                 \tag{1}
\]

The standard vertical/exact-point diagonals remain in their existing paid
classes.

## 2. Haar equality of two atoms with one center forces exact secant equality

Choose the fixed finite Haar order \(m\) larger than twice the maximum bank
valuation, and take \(J\) at least the exact CRT threshold \(J_0\).

Let \(\eta\) range over the rational \(m\)-power Haar characters used in the
canonical theorem.

Fix one physical center record \(r\).  If two neighbours \(s,s'\) survive
the second Haar moment,

\[
 \mathbb E_\eta
 \eta(\mathcal S_\Lambda(\sigma(r,s)))
 \overline{
 \eta(\mathcal S_\Lambda(\sigma(r,s')))
 }
 \ne0,                                                                  \tag{2}
\]

then the two canonical rational values have the same class modulo rational
\(m\)-th powers.

On the globally colored corpus the bank-prime valuations are bounded by
\(V_*<m/2\), so equality modulo \(m\) is equality of the signed bank
valuations.  Every genuine selected prime \(q_j(r,s)\) therefore occurs on
the second atom in the same colored shifted factor.

For the \(J_0\) selected distinct primes,

\[
 \sigma(r,s)\equiv-\lambda_j
                \equiv\sigma(r,s')
   \pmod{q_j(r,s)}.
\]

Their product crosses the characteristic-zero height.  Hence

\[
 \boxed{
    (2)\Longrightarrow
    \sigma(r,s)=\sigma(r,s').
 }                                                                      \tag{3}
\]

Given the complete first row \(r\) and one exact nonvertical secant,
the true affine \((d,\rho)\)-line receiver leaves only

\[
                              L=M^{o(1)}
\]

physical neighbours.  Therefore every Haar collision bucket at fixed \(r\)
has size at most \(L\).

This is exactly the high-entropy property which made the operator upper
strong.

## 3. Insert the extra Haar into the CP35 leaf vector

Let \(\chi\) be the existing **physical B09 Mellin character**.  Let

\[
 v_\chi(r,s)\in\mathsf H,\qquad
 \|v_\chi(r,s)\|\le1,
\]

be the arbitrary Hilbert coefficient allowed by
\`spectral-hilbert-valued-signed-lower-amplification.md\`.
It may retain all genuine full-frequency, outer-record, carry and B09
coordinates.

Adjoin the independent canonical secant Haar phase:

\[
 L_{\chi,\eta}(r)
 =
 \sum_{s\cap r=\varnothing}
 { \eta(\mathcal S_\Lambda(\sigma(r,s)))\,
   v_\chi(r,s)
  \over N_{h(s)}}.                                                       \tag{4}
\]

For fixed \(\chi,r\), Haar orthogonality and (3) give

\[
 \mathbb E_\eta
 \|L_{\chi,\eta}(r)\|_{\mathsf H}^2
 =
 \sum_{\tau}
 \left\|
   \sum_{\substack{s:\sigma(r,s)=\tau}}
      {v_\chi(r,s)\over N_{h(s)}}
 \right\|^2.                                                            \tag{5}
\]

Each exact-secant bucket has at most \(L\) terms.  Vector Cauchy yields

\[
 \mathbb E_\eta
 \|L_{\chi,\eta}(r)\|^2
 \le
 L
 \sum_{s\cap r=\varnothing}{1\over N_{h(s)}^2}
 \le
 L\,L_+(r),                                                             \tag{6}
\]

where

\[
 L_+(r)=\sum_{s\cap r=\varnothing}{1\over N_{h(s)}}.
\]

The estimate is uniform in the physical character \(\chi\) and in the
Hilbert dimension.

## 4. The entire first CP35 amplified energy is only diagonal scale

Recall the CP35 first amplified quantity

\[
 \mathcal P_{\chi,\eta}
 =
 \sum_g{1\over N_g^2}
 \sum_{r\in\mathcal R_g(t)}
 \|L_{\chi,\eta}(r)\|^2.                                                \tag{7}
\]

Sum (6):

\[
 \mathbb E_{\chi,\eta}
 \mathcal P_{\chi,\eta}
 \le
 L
 \sum_g{1\over N_g^2}
 \sum_{r\in\mathcal R_g(t)}
 L_+(r).
\]

Using \(N_g\ge1\) and the same CP35 bookkeeping,

\[
 \boxed{
 \mathbb E_{\chi,\eta}
 \mathcal P_{\chi,\eta}
 \le
 L\,S_+.
 }                                                                      \tag{8}
\]

This is exactly the order of the CP35 same-code diagonal term

\[
                         \mathcal D_\chi\le K S_+,
 \qquad K=M^{o(1)}.                                                      \tag{9}
\]

Thus the extra Haar has projected the leaf energy onto a
subpower-width diagonal partition before the useful cross-code lower is
formed.

## 5. The signed source itself cannot recover a power above that scale

Define, exactly as CP35,

\[
 \mathcal T_{\chi,\eta}
 =
 \sum_g\sum_{r\in\mathcal R_g(t)}
 {L_{\chi,\eta}(r)\over N_g}.                                           \tag{10}
\]

There are at most \(Dn^2\) physical center records.  Hilbert Cauchy gives

\[
 \|\mathcal T_{\chi,\eta}\|^2
 \le
 Dn^2\,\mathcal P_{\chi,\eta}.
\]

Averaging and using (8),

\[
 \boxed{
 \mathbb E_{\chi,\eta}
 \|\mathcal T_{\chi,\eta}\|^2
 \le
 L\,D n^2 S_+.
 }                                                                      \tag{11}
\]

Hence the normalized source term which enters the CP35 survival parameter
obeys

\[
 { \mathbb E_{\chi,\eta}\|\mathcal T_{\chi,\eta}\|^2
  \over Dn^2}
 \le
 L S_+.                                                                \tag{12}
\]

But CP35 must subtract a same-code diagonal of size \(K S_+\), with
\(K=M^{o(1)}\).  Therefore averaging the canonical secant Haar at source
level cannot force a **fixed-power** positive cross-code remainder.

The constants/subpower factors in (12) are not claimed to compare in a
sign-definite way with the particular \(K\) in (9); the point is the
exponent: both are the same diagonal scale.  The original hard lower needs
a power separation.

## 6. Why “diagonal unitary in a Hilbert space” does not evade this

The Hilbert-valued CP35 theorem permits arbitrary norm-one coefficients
\(v_\chi(r,s)\) and diagonal unitary dependence on the *existing physical
character/frequency coordinates*.

That statement preserves the **analytic amplification once a large
vector-valued source has been supplied**.

It does not say that multiplying each different physical neighbour by an
independent edge-dependent phase preserves

\[
 \left\|
   \sum_{r,s}{v_\chi(r,s)\over N_gN_h}
 \right\|.
\]

The canonical secant character is exactly such an edge-dependent phase.
Equation (5) shows what its average does: it orthogonalizes the neighbour
sum into exact-secant buckets.

Putting each secant bucket in a separate Hilbert coordinate would make the
same loss explicit rather than remove it: the norm becomes the sum of the
bucket energies, which is (8).

So the issue is not Hilbert dimension.  It is **coherence**.

## 7. Precise relation to the two mechanisms

The two branches now have opposite uses for the same broad secant code.

- **Entropy/operator upper:** broad exact-secants are excellent; the Haar
  character turns their low collision multiplicity into near-square-root
  operator norm.
- **CP35 positive-to-signed lower:** useful mass lives in interference
  between many neighbour/code classes; projecting to a fine secant class
  removes that interference and returns to diagonal scale.

Therefore one must not combine the two by multiplying their savings as if
they were independent.

## 8. Remaining legal exits

The canonical secant-Haar upper can still close the scalar problem if one
proves a source statement which is not destroyed by secant
orthogonalization.  Examples are:

1. a positive scalar decomposition whose principal piece is routed
   separately and whose **centered covariance is already a norm on the
   canonical secant-Haar Hilbert space**;
2. a multi-record/tensor-square source in which the same secant Haar appears
   on both sides before positive collapse, so the relevant quantity is a
   collision energy rather than a coherent first moment;
3. an exact intertwiner showing the canonical secant-Haar phase is a
   contractive decoration of an already-large physical signed block,
   without averaging it at the CP35 leaf stage;
4. an arithmetic theorem paying the entropy-flat/principal source branch
   directly.

What is ruled out is the simplest attempted splice

\[
 \text{positive scalar}
 \to
 \text{CP35 leaf sum}
 \xrightarrow{\text{insert independent secant Haar}}
 \text{large signed lower}.
\]

The unrestricted scalar eighth remains OPEN.
