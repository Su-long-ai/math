# Adversarial verifier — exact four-root resultant certificate for the local necklace transition label

**Audited branch:** latest local full-moment necklace label through
\`research/main-general-induced-necklace-code-budget\`.

**Status:** independently verified.  The fixed-source/fixed-local-label
\(M^{o(1)}\) completion theorem has no hidden private exceptional branch.

---

## 1. Generic signed four-root moment problem

Let the two positive roots be
\[
a,d
\]
and the two negative roots be
\[
b,c.
\]

Fix the first three signed power moments
\[
m_k
=
a^k+d^k-b^k-c^k,
\qquad
k=1,2,3.
\tag{1}
\]

Let
\[
q_+(X)=(X-a)(X-d),
\qquad
q_-(X)=(X-b)(X-c).
\]

Their resultant is
\[
R
=
\operatorname{Res}(q_+,q_-)
=
(a-b)(a-c)(d-b)(d-c).
\tag{2}
\]

A direct Newton/resultant calculation gives the exact identity
\[
\boxed{
12R
=
m_1^4-4m_1m_3+3m_2^2.
}
\tag{3}
\]

The regression
\[
\texttt{experiments/adversarial\_verifier\_four\_root\_resultant.py}
\]
reconstructs the two quadratic polynomials from the three moment defects and
verifies (3) symbolically.

---

## 2. Private roots make the resultant automatically nonzero

On one local necklace transition, the four roots appearing in the unknown

- next complementary witness chord; and
- true shore chord

are pairwise distinct by the six-distinct-root private rule.

Hence none of the four cross gaps in (2) vanishes, so
\[
\boxed{R\ne0.}
\tag{4}
\]

Thus the local label can never fall on the resultant-zero branch while the
physical transition remains private.

There is no exceptional local-label hypersurface to retain.

---

## 3. Fixed nonzero resultant gives only subpower relative shapes

For integer roots of polynomial height, (2) expresses one fixed nonzero
integer \(R\) as a product of four integer cross gaps.

The number of ordered divisor patterns is
\[
M^{o(1)}.
\tag{5}
\]

Once the four cross gaps are fixed, all four roots are determined up to one
common integer translation.

So it remains only to show that the already-fixed moments determine that
translation.

---

## 4. The common translation is always fixed on the private branch

Under
\[
(a,b,c,d)\mapsto(a+T,b+T,c+T,d+T),
\]
the signed moments transform as
\[
m_1\mapsto m_1,
\]
\[
m_2\mapsto m_2+2Tm_1,
\]
\[
m_3\mapsto m_3+3Tm_2+3T^2m_1.
\tag{6}
\]

### If \(m_1\ne0\)

The fixed value of \(m_2\) determines \(T\) uniquely.

### If \(m_1=0\)

Equation (3) becomes
\[
12R=3m_2^2.
\]

Since \(R\ne0\),
\[
m_2\ne0.
\]

Then the fixed value of \(m_3\) determines \(T\) uniquely from
\[
m_3\mapsto m_3+3Tm_2.
\]

Thus every divisor pattern has only \(O(1)\) translations.

Combining with (5),
\[
\boxed{
\#\{\text{integer four-root lifts with fixed }m_1,m_2,m_3\}
=
M^{o(1)}
}
\tag{7}
\]
on the private lane.

---

## 5. Insert the actual local necklace label

For the latest local label
\[
\lambda_j=(\alpha_j,\beta_j),
\]
once the source witness chord \(e_j\) is fixed, the unknown next witness
\(e_{j+1}\) and shore chord \(g_j\) have signed moment defects
\[
m_1=J_j+\alpha_j,
\]
\[
m_2=Q_j+\beta_j,
\]
\[
m_3=C_j-\kappa\alpha_j.
\tag{8}
\]

Therefore (3)--(7) apply literally.

So
\[
\boxed{
(e_j,\lambda_j)
\Longrightarrow
M^{o(1)}
\text{ possible }(e_{j+1},g_j).
}
\tag{9}
\]

No genericity assumption on \((\alpha_j,\beta_j)\) is needed beyond the
actual private-root condition.

---

## 6. Consequence for the fixed-word theorem

Choose the initial actual witness chord \(e_0\) in at most
\[
n^2
\]
ways.

For a prescribed complete local-label word
\[
(\lambda_0,\ldots,\lambda_{2\ell-1}),
\]
apply (9) successively around the cycle.

The final closure is only an additional test.

Hence the latest branch conclusion
\[
\boxed{
\text{fixed complete local-label word}
\Longrightarrow
M^{o(1)}n^2
\text{ private codes}
}
\tag{10}
\]
is normalization- and exception-safe.

**Verifier verdict:** the new local-label word is a genuine survivor.  The
remaining problem is broad zero-sum word support / multi-turn structure, not
a hidden local fibre.
