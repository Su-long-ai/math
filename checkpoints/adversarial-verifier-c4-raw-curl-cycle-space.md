# Adversarial verifier — the three \(K_4\) Hamiltonian raw curls are genuinely independent

**Audited main:** twelve-root four-record raw-curl atlas.  
**Status:** the cycle-space claim survives exactly over every odd characteristic. Fixing the three Hamiltonian curls determines the six-edge raw cochain modulo a vertex gradient, and there is no hidden linear dependence among the three switch coordinates.

Orient the six edges of \(K_4\) increasingly and write one raw edge cochain as
\[
J=(J_{01},J_{02},J_{03},J_{12},J_{13},J_{23})\in R^6.
\]

For the three perfect matchings, using the literal mixed-difference
orientations from the three \(2\times2\) atlases, the Hamiltonian curls are
\[
\begin{aligned}
C_0&=J_{02}-J_{03}-J_{12}+J_{13},\\
C_1&=J_{01}-J_{03}+J_{12}+J_{23},\\
C_2&=J_{01}-J_{02}+J_{13}-J_{23}.
\end{aligned}
\tag{1}
\]

Thus the three row vectors in the ordered edge basis
\[
(01,02,03,12,13,23)
\]
are
\[
\begin{aligned}
c_0&=(0,1,-1,-1,1,0),\\
c_1&=(1,0,-1,1,0,1),\\
c_2&=(1,-1,0,0,1,-1).
\end{aligned}
\tag{2}
\]

## 1. Rank three over every odd characteristic

The minor in columns
\[
(01,02,12)
\]
is
\[
\det
\begin{pmatrix}
0&1&-1\\
1&0&1\\
1&-1&0
\end{pmatrix}
=2.
\tag{3}
\]

Therefore
\[
\boxed{\operatorname{rank}\{c_0,c_1,c_2\}=3}
\]
over \(\mathbf Q\) and over every field of odd characteristic.

All current native / first-prime regimes use odd primes, so there is no
characteristic obstruction.

The three switch curls are genuinely three independent coordinates.

## 2. Their common kernel is exactly the vertex-gradient space

For a vertex potential
\[
\phi=(\phi_0,\phi_1,\phi_2,\phi_3)
\]
define the oriented edge gradient
\[
(\nabla\phi)_{ij}=\phi_j-\phi_i.
\tag{4}
\]

Every Hamiltonian cycle has zero circulation on a gradient, so
\[
c_r\cdot\nabla\phi=0
\qquad(r=0,1,2).
\tag{5}
\]

Modulo adding a constant to \(\phi\), the gradient space has dimension three.

Since the curl map
\[
\mathcal C:R^6\to R^3,\qquad
J\mapsto(C_0,C_1,C_2)
\]
has rank three, its kernel also has dimension three.

Therefore
\[
\boxed{
\ker\mathcal C
=
\{\nabla\phi:\phi\in R^4\}.
}
\tag{6}
\]

Equivalently,
\[
\boxed{
(C_0,C_1,C_2)\text{ fixes }J
\text{ uniquely modulo a vertex gradient.}
}
\tag{7}
\]

The same argument applies verbatim to the quadratic raw edge cochain
\[
Q=(Q_{01},\ldots,Q_{23}).
\]

## 3. Exact reconstruction after a gauge choice

For example choose the vertex-gradient gauge
\[
J_{01}=J_{02}=J_{12}=0.
\tag{8}
\]

Because the minor (3) is invertible for odd characteristic, every cochain has
a unique gradient-equivalent representative in this gauge.

Then the remaining three edge coordinates are linear functions of
\[
(C_0,C_1,C_2)
\]
with denominator \(2\).

So no extra polynomial multiplicity is hidden in the phrase “modulo a
gradient”: once three legal vertex-potential coordinates are supplied or
fixed, the whole six-edge raw first-moment cochain is recovered linearly.

## 4. What this does not give

The vertex gradient is a real physical freedom, not a disposable gauge in
the original twelve-root problem.

For the raw first moments,
\[
J_{ij}=\xi_j^{ij}-\xi_i^{ij},
\]
the six edge pairs use twelve actual incidence roots. A formal transformation
\[
J_{ij}\mapsto J_{ij}+\phi_j-\phi_i
\]
need not come from shifting those twelve roots in a way compatible with:

- the fixed cubic score incidences;
- the six block translates;
- the three same-level four-record atlases;
- endpoint distinctness / hollowness.

Therefore the cycle-space statement is a compression theorem, not an
automatic count.

The next arithmetic question is exactly whether the remaining vertex
gradient can be recovered or sharply bounded from the shared-root
five-root adjacencies / score incidences.

## 5. Verifier verdict

**SURVIVES EXACTLY**

- three switch Hamiltonian ordinary curls are independent;
- three quadratic curls are independent;
- fixing the three curls fixes the corresponding six-edge cochain modulo one
  three-dimensional vertex-gradient freedom.

**NO-GO AVOIDED**

There is no hidden relation such as
\[
C_0+C_1+C_2=0
\]
over odd characteristic.

**LIVE \(C_4\) SUCCESSOR**

Use the actual twelve-root score incidences or adjacent-record five-root
geometry to control the remaining vertex-gradient freedom. This is the
strongest genuinely new information left after the Singer support-level
countermodels.

No scalar-eighth closure is claimed.
