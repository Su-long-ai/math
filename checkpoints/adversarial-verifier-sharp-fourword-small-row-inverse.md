# Adversarial verifier — deterministic small-row inverse for the sharp \(J_t^3A_t^2\) four-word bound

**Status:** exact positive inverse / successor to the symmetric weighted four-word theorem. No new spectral gain is claimed.

On one exact nonzero level write, exactly as in main,
\[
m_q=N_{g(q)}^{-1},
\qquad
A=A_t=\sum_qm_q,
\qquad
J=J_t=\sum_qm_q^2.
\]

Put
\[
\boxed{\theta:=J/A.}
\tag{1}
\]

Then \(\theta\) is literally the \(m_q\)-weighted mean reciprocal original-row population.

The symmetric CP33 theorem gives the sharp outer four-word factor
\[
A^2J=A^3\theta
\]
and the signed scalar term
\[
nJ^{3/2}A
=
n\theta^{3/2}A^{5/2}.
\tag{2}
\]

Its Latin-cube extremizer shows that no further polynomial gain follows from
three-edge completion in all four positions alone.

The remaining information in (2) is therefore the physical row statistic
\(\theta\).

## 1. Exact threshold inverse

Let
\[
\mathcal S
=
\left\{
q:
N_{g(q)}
\le
\frac{2A}{J}
=
\frac2\theta
\right\}.
\tag{3}
\]

On the complement,
\[
m_q<\theta/2.
\]
Therefore
\[
\sum_{q\notin\mathcal S}m_q^2
<
\frac\theta2
\sum_{q\notin\mathcal S}m_q
\le
\frac\theta2A
=
\frac J2.
\]

Hence
\[
\boxed{
\sum_{q\in\mathcal S}m_q^2
\ge
\frac J2.
}
\tag{4}
\]

Since \(m_q\le1\),
\[
\sum_{q\in\mathcal S}m_q
\ge
\sum_{q\in\mathcal S}m_q^2
\ge
\frac J2
=
\boxed{\frac\theta2A.}
\tag{5}
\]

Thus a large value of \(J/A\) has a literal physical meaning:

> at least a \(\theta/2\) fraction of the original row-normalized record mass
> lies in rows of population at most \(2/\theta\).

No crossed-row degree or auxiliary graph quantity appears.

## 2. Dyadic form

There are only \(O(\log n)\) dyadic row-population classes.

From (5), one class with
\[
N_g\asymp G,
\qquad
G\le 2/\theta
\tag{6}
\]
carries row-normalized mass
\[
\boxed{
A_G
\ge
\frac{\theta A}{O(\log n)}.
}
\tag{7}
\]

Equivalently, if
\[
\theta\ge n^{-\alpha},
\]
then one original-row block with
\[
G\ll n^\alpha
\]
carries
\[
A_G\ge n^{-\alpha-o(1)}A.
\tag{8}
\]

This is exactly the row scale on which a hard residual with insufficient
\(J/A\)-saving must concentrate.

## 3. Complementary diffuse-row regime

Conversely, if every row carrying a chosen positive-mass subfamily satisfies
\[
N_g\ge R,
\]
then
\[
m_q\le R^{-1}
\]
on that subfamily and therefore
\[
\boxed{
J\le A/R.
}
\tag{9}
\]

The sharp four-word term improves by
\[
\left(\frac JA\right)^{1/2}
\le
R^{-1/2}
\tag{10}
\]
relative to the preceding \(J^2A^3\)-type estimate.

So the new theorem gives a clean dichotomy without any extra character:

- **diffuse original rows:** a genuine \(R^{-1/2}\) gain is already present;
- **insufficient gain:** a polynomial fraction of true row-normalized mass
  is forced onto rows of size \(O(A/J)\).

## 4. What this does not prove

The inverse (3)--(8) does not by itself close the scalar eighth.

Small original score rows may still be numerous, and CP33's Latin-cube model
shows that bounded three-edge completion alone can remain sharp after such a
localization.

The point is to identify the only legal next source of improvement:

\[
\boxed{
\text{geometry of the small original rows}
}
\]
rather than another symmetrization of the same four-word completion theorem.

Useful inputs there can include fixed-row-pair all-score energy,
center-state rank, exact carry interaction, or a row-pair codegree theorem,
but they must keep the original \(N_g\) provenance.

## 5. Verifier verdict

**SURVIVES**

- the symmetric \(J^3A^2\) four-word theorem;
- its Latin-cube sharpness within the three-edge-completion framework;
- the deterministic small-row inverse above.

**FALSE SUCCESSOR**

- expect another polynomial factor from closing the fourth edge in more
  orientations or another dyadic geometric mean.

**LIVE SUCCESSOR**

Use the forced small-row block when \(\theta=J/A\) is too large; otherwise
take the existing \(R^{-1/2}\) diffuse-row gain.

No scalar-eighth closure is claimed.
