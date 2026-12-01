# A01 checkpoint — exact \((G,p,k)\) lifted-root normal form

**CLAIM — PROVED reduction; main theorem OPEN.**

Write
\[
P(x)=\rho_x+pL_x,\qquad 0\le\rho_x<p.
\]
For a chord \(c=(x,y)\), with standard score residue \(G(c)\), there is
\(\epsilon(c)\in\{-1,0\}\) such that
\[
\rho_x-\rho_y=G(c)+p\epsilon(c),
\]
and its exact quotient lift is
\[
k(c)=L_x-L_y+\epsilon(c).
\]

If two same-row chords form the exact carry
\[
t=pK,
\]
then with \(\eta=\epsilon(c_1)-\epsilon(c_2)\in\{-1,0,1\}\),
\[
\boxed{
(\rho_x,L_x)+(\rho_w,L_w)-(\rho_y,L_y)-(\rho_z,L_z)
=
(p\eta,K-\eta).
}
\]

On the latest bad cell there are
\[
n^{1+\delta/2-o(1)}
\]
active rows.  Choosing one record per row and pigeonholing \(\eta\), a
subfamily of the same exponent has **distinct horizontal difference colors**
but one common exact shifted-parallelogram vector in the \(n\)-point lifted
root set.

Also,
\[
\boxed{
W_p(pK)
=
n^{-2}
\sum_G N_G^{-1}
\sum_k m_G(k)m_G(k-K).
}
\]

**IMPACT.** This is the exact arithmetic object invisible to pure
finite-field trace functions and to Elekes--Szabó after elimination.  The
missing theorem must retain the quotient lift and the common root
provenance.

**NEXT.** Audit/apply determinant or finite-valuation-ring incidence directly
to the lifted graph \(\mathcal V_p\), using the superlinear number of
distinct horizontal colors.  If no current theorem has the needed sparse
Cartesian-product strength, record that mismatch and return to a
problem-specific lifted-row argument.

**FILES.**
- \`notes/a01-lifted-root-carry-normal-form.md\`
