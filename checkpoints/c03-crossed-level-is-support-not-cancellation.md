# C03 checkpoint 26 — synchronized crossed levels are support labels, not cancellation coordinates

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED no-go / exact distinction between local fibre control and global orthogonality. Scalar eighth remains OPEN.

Checkpoint 25 proves a useful positive fact:

- the synchronized-book levels \(m_s,m_u\) determine the full multi-level B04 triangle level vector;
- fixing the closing book level removes C04 checkpoint 17's local \(4n\) completion factor and leaves only \(M^{o(1)}\) closings.

The next audit asks whether the exact crossed levels can then be treated as orthogonal/direct-sum coordinates globally.

They cannot.

On the physical chord graph,
\[
\boxed{
m(c,d)=\omega(c)-\omega(d)
}
\]
is itself a vertex-potential difference.

Thus additive Fourier phases in \(m\) are diagonal gauges, exactly as \(z=\Delta\Tau\) was in checkpoint 24.

The exact levels remain extremely useful support labels, but the global cancellation must still come from the genuinely non-coboundary multi-level voltage.

## 1. Book level is a chord-score coboundary

For a physical ordered chord \(c\), define the vertex potential
\[
F(c)=\omega(c)=P(x)-P(y).
\]

For a book edge \(c\to d\),
\[
\boxed{
m(c,d)=F(c)-F(d).
}
\tag{1}
\]

Let \(A(c,d)\) be any complex physical edge amplitude and introduce an additive Fourier phase
\[
A_\alpha(c,d)
=
A(c,d)e(\alpha m(c,d)).
\]

Put
\[
D_\alpha(c,c)=e(\alpha F(c)).
\]

Then
\[
\boxed{
A_\alpha
=
D_\alpha A D_{-\alpha}
}
\tag{2}
\]
up to the chosen source/target sign convention.

Therefore
\[
\boxed{
\|A_\alpha\|_{2\to2}
=
\|A\|_{2\to2}
}
\tag{3}
\]
and, for every Schatten norm,
\[
\boxed{
\|A_\alpha\|_{S_s}
=
\|A\|_{S_s}.
}
\tag{4}
\]

So exact crossed-level Fourierization cannot by itself supply a norm saving.

## 2. The multi-level triangle relation is exactly telescoping

Take the checkpoint-25 triangle
\[
c_1=c,\qquad c_2=d,\qquad c_3=e.
\]

Let
\[
m_s=F(c)-F(d),
\qquad
m_u=F(c)-F(e).
\]

The role-switched B04 levels are
\[
(t_{12},t_{23},t_{31})
=
(-m_s,\ m_s-m_u,\ m_u).
\tag{5}
\]

Hence
\[
\boxed{
t_{12}+t_{23}+t_{31}=0.
}
\tag{6}
\]

This zero sum is not the non-coboundary invariant. It is merely the telescoping identity for the vertex potential \(F=\omega\).

Therefore abundance of many exact switched levels is a support-spread statement, not by itself a cancellation theorem.

## 3. Why B09's exact \((\delta,K)\) retention does not contradict this

For one B09 crossed transition,
\[
m=\delta+pK
\]
with centered residue \(\delta\) and exact quotient lift \(K\).

B09 checkpoint 12 correctly refines a **linear atom sum** by deterministic labels such as
\[
(\delta,K,S,\text{A02 code},\text{graph colour})
\]
and resums those slices without a factor equal to the number of slices.

That theorem remains valid.

But the present multi-level problem occurs after a further nonlinear operation:

- common-source wedge formation;
- tensor realignment / coalescence;
- triangle or fourth-trace expansion.

At that stage, atoms from different \(m\)-slices can form one physical cycle.

Keeping \(m\) as a label on each edge does not make such mixed-\(m\) cycles disappear from the original scalar expression.

Equivalently:

\[
\boxed{
\text{lossless linear slice resummation}
\not\Rightarrow
\text{orthogonal nonlinear cycle decomposition}.
}
\tag{7}
\]

This is the same distinction exposed earlier for \((z,\eta)\) colours.

## 4. Triangle holonomy of the level phase is identically trivial

For any physical chord triangle \(c_1,c_2,c_3\),
\[
m_{12}+m_{23}+m_{31}
=
[F(c_1)-F(c_2)]
+[F(c_2)-F(c_3)]
+[F(c_3)-F(c_1)]
=
0.
\tag{8}
\]

Therefore an additive character of the exact level has triangle holonomy
\[
\boxed{
e(\alpha m_{12})
e(\alpha m_{23})
e(\alpha m_{31})
=1
}
\tag{9}
\]
identically.

No triangle is killed by averaging this character.

Likewise the corresponding rectangle holonomy is always trivial.

Thus the exact-level colour can never replace C04's genuine B04 voltage.

## 5. The genuine non-coboundary coordinate remains the B04 voltage

C04 checkpoint 16 defines
\[
\Phi(c_i,c_j)
=
\frac{(W_i-W_j)(X_i-X_j)}
{J_i-J_j}
\]
and triangle holonomy
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi_{12}+\Phi_{23}+\Phi_{31}.
\]

It proves
\[
\boxed{
\mathcal H
=
\frac{
\Delta_{XJ}\Delta_{JW}
}{
(J_1-J_2)(J_2-J_3)(J_3-J_1)
}
}
\tag{10}
\]
and hence \(\mathcal H\) is generically nonzero.

So the correct division of labour is now exact:

### Exact book levels \(m\)

Use them to:

- define physical slices;
- obtain binary cubic score fibres;
- reduce fixed-prefix fixed-voltage completion from \(4n\) to \(M^{o(1)}\);
- keep the two synchronized books aligned.

### Multi-level voltage \(\mathcal H\)

Use it to:

- distinguish genuine cycles;
- create nontrivial holonomy;
- supply the only currently proved non-coboundary cancellation/spread coordinate.

## 6. Local completion theorem remains fully useful

Checkpoint 26 does **not** weaken checkpoint 25.

The statement
\[
(c,d),\ \mathcal H,\ m_u
\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ choices of }e
\tag{11}
\]
is still a strong physical fibre theorem.

It says that once a non-coboundary voltage value is fixed, the already-retained support label \(m_u\) makes the closing edge divisor-thin.

What fails is only the inference
\[
\text{many }m_u\text{ slices}
\quad\Longrightarrow\quad
\text{orthogonal global sum}.
\]

The scalar expression remains coherent across those slices.

## 7. Correct global quantity after checkpoints 25–26

For a fixed ordered prefix \((c,d)\), let
\[
N_{c,d}(H,m)
\]
count physical closing chords \(e\) with
\[
\mathcal H(c,d,e)=H
\]
and closing exact level
\[
m=F(c)-F(e).
\]

Then checkpoint 25 gives
\[
\boxed{
N_{c,d}(H,m)\le M^{o(1)}.
}
\tag{12}
\]

The remaining aggregate is not the pointwise fibre but a norm such as
\[
\sum_{H}
\left|
\sum_m
\text{weighted amplitude}_{c,d}(H,m)
\right|^2
\tag{13}
\]
or the corresponding fourth-trace object.

The sum over \(m\) occurs **inside** the square in the scalar problem.

This is now the exact aggregation gap.

## 8. Highest-value successor

The local multiplicity problem is solved as far as the current exact labels permit.

The next theorem must exploit \(\mathcal H\) before the coherent \(m\)-sum is collapsed.

Two possible formulations are now clean.

### A. Voltage-energy theorem

Prove a row-normalized bound for
\[
\sum_H
\left|
\sum_{\substack{\text{triangles}\\\mathcal H=H}}
w_{\triangle}
\right|^2
\]
while retaining the exact \(m\)-labels inside the coefficient.

The pointwise fibre (12) is then available for every summand.

### B. Joint voltage/level incidence

Prove an averaged codegree theorem for the map
\[
e\longmapsto(\mathcal H(c,d,e),m(c,e))
\]
over varying prefixes.

The fixed-prefix fibres are already subpower, so any fixed-power excess must come from reuse across many prefixes; that is the correct next place for A02/B03 full labels.

Do not seek another additive Fourier transform in the exact crossed level.

## 9. Verdict

**PROVED:** synchronized exact crossed levels are vertex-potential differences and hence pure additive gauges.

**PROVED:** their retention removes the local closing multiplicity but does not yield global orthogonality.

**CONSEQUENCE:** the only live cancellation coordinate in this branch is the genuine non-coboundary multi-level voltage (or an equivalent paired B09/cofactor invariant).

**NEXT:** bound the weighted aggregate of the joint \((\mathcal H,m)\) code across varying prefixes.
