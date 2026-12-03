# Adversarial verifier — all-cross-row joint Bessel is only a mode-average; coefficient placement alone does not control the physical voltage mode

**Audited branch:** \`research/five-root-multiprime-raw-supplier\`, theorem
\`five-root-all-cross-row-joint-bessel.md\`.

**Status:** the Hilbert-valued mean-square theorem is correct.  Its stated
"remaining coefficient placement" condition is not sufficient for scalar
closure.  One additionally needs a **physical normalized average / projector
over the additive voltage frequency \(\xi\)**, or an equivalent orthogonal
synthesis identity.  A coefficient family may be completely independent of
\((\xi,\chi)\) and still have every individual voltage mode larger than the
target by a factor \(n\).

This is exactly the historical C08 voltage-projector obstruction in the new
all-cross-row normalization.

---

## 1. What the new theorem actually proves

For physical state spaces \(\mathcal X,\mathcal Y\), weights
\[
0<\omega_x,\omega_y\le n^{-2},
\]
and joint labels
\[
\lambda(x,y)=(\zeta(x,y),\nu(x,y))
\in
\mathbf F_p\times\mathbf F_p^\times,
\]
the branch proves
\[
\boxed{
{1\over p(p-1)}
\sum_{\xi,\chi}
\|\mathcal A_{\xi,\chi}f\|_2^2
\le
M^{o(1)}n^{-2}\|f\|_2^2.
}
\tag{1}
\]

The proof uses only

1. a subpower rooted fibre at fixed \((x,\zeta,\nu)\);
2. the absolute reverse weighted load;
3. orthogonality in the actual joint label.

Equation (1) is a valid average square-function estimate.

It does **not** imply
\[
\|\mathcal A_{\xi_0,\chi_0}\|_{2\to2}
\ll n^{-1+o(1)}
\tag{2}
\]
for a prescribed physical mode.

Nor does it imply that an unprojected positive scalar coefficient is bounded
by the left side of (1).

---

## 2. Exact sharp model

Take
\[
p=n^2
\]
for simplicity and let
\[
\mathcal X=\mathcal Y=\mathbf F_p.
\]

Give every state the weight
\[
\boxed{\omega_x=\omega_y=p^{-1}=n^{-2}.}
\tag{3}
\]

Use the complete bipartite relation
\[
E=\mathcal X\times\mathcal Y
\]
and define
\[
\zeta(x,y)=y-x,
\qquad
\nu(x,y)=1.
\tag{4}
\]

For every fixed input \(x\) and joint label
\[
(z,1),
\]
there is exactly one output
\[
y=x+z.
\]

Hence the rooted joint-label fibre is
\[
\boxed{1.}
\tag{5}
\]

For every fixed output \(y\), the reverse weighted load is
\[
\sum_x\omega_x
=
p\cdot p^{-1}
=
\boxed{1.}
\tag{6}
\]

Thus the model satisfies the new Bessel theorem's two decisive hypotheses
with better constants than the physical statement.

---

## 3. Every voltage mode has operator norm one

Take scalar coefficients
\[
u_{xy}=1
\]
and no auxiliary Hilbert decoration.

Since every multiplicative character satisfies
\[
\chi(1)=1,
\]
the operator is independent of \(\chi\):
\[
(\mathcal A_{\xi,\chi}f)(x)
=
{1\over p}
\sum_y
e_p(\xi(y-x))f(y).
\tag{7}
\]

Write
\[
u_\xi(x)=e_p(-\xi x),
\qquad
v_\xi(y)=e_p(\xi y).
\]

Then
\[
\mathcal A_{\xi,\chi}
=
{1\over p}u_\xi v_\xi^\ast.
\tag{8}
\]

Both vectors have Euclidean norm \(\sqrt p\), so
\[
\boxed{
\|\mathcal A_{\xi,\chi}\|_{2\to2}=1
}
\tag{9}
\]
for **every** \((\xi,\chi)\).

The desired physical scale would be
\[
n^{-1}=p^{-1/2}.
\]

Thus an individual mode can exceed the target by the full factor
\[
\boxed n.
\]

The coefficients in (7) are completely frequency-independent before the
transform.  So this is not a coefficient-order pathology.

---

## 4. The normalized mean-square is nevertheless exactly target-scale

The normalized Fourier vectors
\[
p^{-1/2}v_\xi
\]
form an orthonormal basis.

For any \(f\),
\[
\|\mathcal A_{\xi,\chi}f\|_2^2
=
\left|
\left\langle
p^{-1/2}v_\xi,f
\right\rangle
\right|^2.
\]

Therefore
\[
{1\over p}\sum_\xi
\|\mathcal A_{\xi,\chi}f\|_2^2
=
{1\over p}\|f\|_2^2.
\tag{10}
\]

Averaging also over the \(p-1\) identical character copies gives
\[
\boxed{
{1\over p(p-1)}
\sum_{\xi,\chi}
\|\mathcal A_{\xi,\chi}f\|_2^2
=
p^{-1}\|f\|_2^2
=
n^{-2}\|f\|_2^2.
}
\tag{11}
\]

So the all-cross-row theorem is **sharp** on this model while every fixed
mode has norm \(1\).

There is no contradiction: the \(n^{-2}\) is an average over \(p=n^2\)
orthogonal voltage modes.

---

## 5. Exact implication for the padded branch

To use (1) for the original scalar one needs more than

> the physical coefficients are chosen before \((\xi,\chi)\).

One needs an identity or contraction of the form
\[
\boxed{
\mathcal Q_{\rm physical}
\lesssim
{1\over p(p-1)}
\sum_{\xi,\chi}
\|\mathcal A_{\xi,\chi}f\|_2^2
}
\tag{12}
\]
with the same original row normalization and no compensating factor \(p\).

Equivalently, the scalar expansion must contain a real additive-voltage
projector / orthogonal synthesis before positivity:
\[
1_{\{\mathcal V=0\}}
=
{1\over p}\sum_\xi e_p(\xi\mathcal V),
\tag{13}
\]
or an exact substitute whose mode energies diagonalize.

Without (12), (1) is only a transform theorem on an auxiliary frequency
family.

---

## 6. The old endpoint-disjoint counterexample still fixes the burden of proof

The historical verifier checkpoint
\[
\texttt{c08-voltage-projector-normalization-gap.md}
\]
already gives a fully generic endpoint-disjoint A01/A04 atom for which the
two crossed B04 voltages are neither equal nor opposite and neither natural
two-edge all-unity voltage vanishes.

Thus the original A01/A04 covariance does not automatically supply (13).

The newer padded-composite restrictions

- \(pq\mid t\);
- broad exact score shift \(\tau\);
- fixed carry;
- endpoint-disjointness;
- A02/B03 decorations

are support restrictions.  Deleting edges preserves the Bessel theorem, but
a support restriction does not create a missing Fourier projector.

Therefore the padded route must exhibit a **new physical voltage closure
identity** if it wants to use the \(\xi\)-average as a scalar saving.

---

## 7. Multiplicative character and additive voltage have different status

The B09 multiplicative character is a genuine physical expansion index in
the signed operator.

The additive voltage frequency is the historically delicate axis.

So the correct audit should not bundle them into one phrase
"existing joint transform".

The theorem
\[
\text{joint-label fibre}
\Longrightarrow
\text{joint mean-square bound}
\]
is valid.

The scalar placement question splits:

1. **\(\chi\):** verify that this is exactly the one physical B09 character
   and is not already consumed elsewhere;
2. **\(\xi\):** prove an actual normalized voltage projector/synthesis
   identity on the padded carrier.

The second point is currently stronger than mere coefficient independence.

---

## 8. Strongest corrected successor

There are three legal routes.

### A. Prove a real padded voltage projector

Derive from the same physical padded atom a relation
\[
\mathcal V(x,y,\ldots)=0
\]
whose Fourier inversion is exactly the \(\xi\) in (7), before any Cauchy or
positive collapse.

Then (1) becomes directly relevant.

### B. Prove a pointwise/fixed-mode operator theorem

Show
\[
\sup_{\xi,\chi}
\|\mathcal A_{\xi,\chi}\|_{2\to2}
\ll
M^{o(1)}n^{-1}.
\tag{14}
\]

The model above proves that (14) requires additional arithmetic structure
beyond the current fibre/load hypotheses.

### C. Use the \(\xi\)-average only inside a genuine closed multi-edge word

If a later physical cycle supplies one voltage closure equation, insert the
joint Bessel before breaking that cycle into separate edge norms.

This is compatible with the signed shared-frequency audit.

---

## 9. Verifier verdict

**PROVED / SURVIVES**

- the all-cross-row joint-label fibre;
- the normalized \((\xi,\chi)\) mean-square estimate;
- arbitrary physical support thinning;
- original atom weights in that transform theorem.

**FALSE SUFFICIENT CONDITION**

\[
\boxed{
\text{coefficients independent of }(\xi,\chi)
\Longrightarrow
\text{mean-square Bessel closes the physical scalar}.
}
\]

The rank-one Fourier model (3)--(11) refutes it by a factor \(n\).

**LIVE FIVE-ROOT / PADDED P0**

Supply a genuine additive-voltage projector/synthesis identity on the padded
physical carrier, or prove a stronger fixed-mode arithmetic bound.  Do not
count the normalized \(\xi\)-average as a scalar saving merely because the
coefficients were placed before the transform.

The unrestricted scalar theorem remains OPEN.
