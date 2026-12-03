# C03 checkpoint 56 — fixed-center-row one-port spectral map absorbs all outer rows with fibre at most two

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED cross-row one-port placement theorem / refinement of checkpoint 55. Scalar eighth remains OPEN only at the same-frequency two-port convolution across the two outer-row families.

C03 checkpoint 55 gave a sharp abstract warning: if one treats every fixed original row triple
\[
(g,h,k)
\]
as an independent block and then synthesizes the outer row pair \((h,k)\) by Cauchy, the number of row pairs can exactly cancel C02's local same-frequency \(p^{-2}\) Sidon gain.

That warning remains valid as an abstract tensor obstruction.

However the physical C02 kernel contains more structure than an arbitrary collection of row blocks. For one fixed center row \(g\), the outer row label itself enters the genuine voltage phase through the nonzero row difference
\[
u=g-h.
\]

This makes the **single-port** cross-row placement exactly finite-to-one.

The result is:

> after fixing the center row \(g\), all outer rows \(h\) may be summed inside the same physical \((\xi,\chi)\) transform with only a constant Parseval fibre loss. No factor equal to the number of outer rows is needed on one port.

Thus the remaining cross-row problem is genuinely a **two-port same-frequency convolution problem**, not two independent row-synthesis problems.

## 1. Physical one-port variables

Use C02 checkpoints 33--36 and the same-frequency two-port theorem.

On the cleaned p-unit chart, the canonical B04 ratio coordinate is
\[
c=\frac1{\alpha-1}
\in
\mathbf F_p\setminus\{0,-1,-1/2\}.
\tag{1}
\]

The physical one-character phase is
\[
\boxed{
\Lambda(c)
=
\alpha-\alpha^{-1}
=
\frac{2c+1}{c(c+1)}.
}
\tag{2}
\]

Fix one original center row
\[
g.
\]

For an outer row
\[
h\ne g,
\]
the genuine B04 voltage coefficient on that port is, up to the finite traversal sign convention,
\[
\boxed{
(g-h)c.
}
\tag{3}
\]

This is exactly the meaning of the nonzero scalar \(u\) in C02's universal same-frequency theorem:
\[
u=g-h.
\]

A reversed orientation changes only the sign of \(u\) and/or replaces
\[
\Lambda(c)
\]
by its inverse in the character. The fibre statement below is unchanged.

## 2. The full outer-row one-port map

For one character orientation
\[
\varepsilon\in\{\pm1\},
\]
define
\[
\boxed{
\Psi_g(h,c)
=
\left(
(g-h)c,\,
\Lambda(c)^\varepsilon
\right)
\in
\mathbf F_p\times\mathbf F_p^\times.
}
\tag{4}
\]

The live domain has
\[
h\ne g,
\qquad
c\ne0,-1,-1/2.
\]

### Lemma — fibre at most two

Fix
\[
(S,P)
\in
\mathbf F_p\times\mathbf F_p^\times.
\]

The second coordinate requires
\[
\Lambda(c)^\varepsilon=P.
\]

Since
\[
\Lambda(c)=\frac{2c+1}{c(c+1)}
\]
has degree two,
\[
\boxed{
\#\{c:\Lambda(c)^\varepsilon=P\}\le2.
}
\tag{5}
\]

For each allowed \(c\), the first coordinate gives
\[
(g-h)c=S.
\]

Because \(c\ne0\),
\[
\boxed{
h=g-S/c
}
\tag{6}
\]
is unique.

Therefore
\[
\boxed{
\#\Psi_g^{-1}(S,P)\le2.
}
\tag{7}
\]

This is uniform in \(g,S,P\).

## 3. Exact weighted one-port Parseval

Let
\[
a(h,c)\in\mathbf C
\]
be arbitrary coefficients supported on physically admissible outer-row/ratio states.

Define the actual one-port spectral transform
\[
\boxed{
F_g(\xi,\chi)
=
\sum_{h,c}
a(h,c)\,
e_p\!\left(\xi(g-h)c\right)
\chi\!\left(\Lambda(c)^\varepsilon\right).
}
\tag{8}
\]

Orthogonality in the same physical additive frequency and multiplicative character gives
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
|F_g(\xi,\chi)|^2
=
\sum_{S,P}
\left|
\sum_{\Psi_g(h,c)=(S,P)}
a(h,c)
\right|^2.
\tag{9}
\]

Using (7),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|F_g(\xi,\chi)|^2
\le
2
\sum_{h,c}|a(h,c)|^2.
}
\tag{10}
\]

No support-size factor and no outer-row count appears.

This is valid for arbitrary complex physical coefficients.

## 4. Row normalization is compatible

Suppose the coefficient \(a(h,c)\) is obtained by collapsing actual physical transitions from center row \(g\) to outer row \(h\), retaining their true reciprocal-row factors.

The fixed physical \((g,h,c)\) ratio/gap fibre costs only \(M^{o(1)}\) on the cleaned large-prime chart, exactly as in C02's gap-correlation reduction.

Therefore
\[
\sum_{h,c}|a(h,c)|^2
\le
M^{o(1)}
\sum_{\text{physical one-port atoms}}
|\text{original coefficient}|^2.
\tag{11}
\]

Thus (10) is a normalization-safe Hilbert placement of **all outer rows on one port**.

It does not declare \(h\) an orthogonal external label. The row is absorbed into the true spectral coordinate
\[
S=(g-h)c.
\]

## 5. This corrects the interpretation of checkpoint 55

Checkpoint 55 used the worst abstract synthesis count
\[
\#\{h\}\sim n^2/H
\]
on one outer side and similarly on the other.

Equation (10) proves that this worst-case factor is **not present separately on either physical port**.

The row count can only reappear through correlations between the two ports when they are multiplied at the same
\[
(\xi,\chi).
\]

So the exact live object is no longer
\[
\text{arbitrary coherent sum over }(h,k).
\]

It is the convolution of two one-port measures on the joint spectral group
\[
\mathbf G_a\times\mathbf G_m.
\]

## 6. The two-port map and the remaining fibre

For fixed center row \(g\), the two physical outer rows are
\[
h,\qquad k,
\]
with ratio coordinates
\[
c,\qquad d.
\]

The same-frequency two-port joint label is
\[
\boxed{
\Psi_g^{(2)}(h,c;k,d)
=
\left(
(g-h)c+(g-k)d,\,
\Lambda(c)^{\varepsilon_1}
\Lambda(d)^{\varepsilon_2}
\right).
}
\tag{12}
\]

For fixed outer rows \(h,k\), C02's universal theorem proves a weighted Sidon fibre constant at most five.

But after \(h,k\) are allowed to vary, (12) has four scalar inputs and only two label coordinates.

The one-port theorem (7) shows that this is best regarded as the group product
\[
\boxed{
\Psi_g^{(2)}
=
\Psi_g(h,c)\,
\Psi_g(k,d)
}
\tag{13}
\]
in
\[
\mathbf G_a\times\mathbf G_m.
\]

Thus the remaining issue is exactly the additive/multiplicative energy of the two **already finite-to-one one-port spectral measures**.

## 7. Sharp abstract obstruction at the two-port stage

Constant one-port fibres do not imply constant two-port fibres.

Let
\[
A,B\subset
\mathbf G_a\times\mathbf G_m
\]
be two sets of size \(m\), and suppose each is parametrized injectively by one-port states.

If
\[
B=A^{-1}
\]
along a structured progression/coset-like subset, then the product convolution
\[
1_A*1_B
\]
can have large energy even though both parametrizations are injective.

This is the same group-convolution obstruction identified in C03 checkpoints 53--55, now with the row-placement typing corrected.

Therefore no further one-port fibre theorem can solve the scalar problem.

## 8. Correct next target

For each center row \(g\), let
\[
\mu_{g,1},\mu_{g,2}
\]
be the two one-port pushforward measures under (4).

Equation (10) gives
\[
\|\mu_{g,i}\|_2^2
\le
2
\|\text{physical port coefficient}\|_2^2.
\tag{14}
\]

The same-frequency two-port spectral family is the group convolution
\[
\boxed{
\nu_g
=
\mu_{g,1}*\mu_{g,2}.
}
\tag{15}
\]

The exact next theorem is a weighted convolution-energy bound
\[
\boxed{
\sum_g
\|\mu_{g,1}*\mu_{g,2}\|_2^2
\ll
M^{o(1)}
\times
\text{the target row-normalized input mass},
}
\tag{16}
\]
or a stronger Hilbert-valued version before the final center-row synthesis.

C02's fixed-row-triple Sidon theorem controls the convolution after the outer rows are frozen. Checkpoint 56 shows that the correct remaining aggregation is the full one-port image measure, not a raw sum of row blocks.

## 9. Candidate arithmetic input

A01 supplies exactly the kind of extra structure which can improve (16):

- mutual-Sidon derivative-potential differences between distinct original rows;
- pair-gap collision bounds;
- endpoint quadratic-chirp frames;
- exact row populations.

A future proof should use these to rule out high multiplicative/additive energy of the one-port image measures
\[
\mu_{g,i}
\]
rather than trying to prove another local \((h,c)\) fibre theorem.

## 10. Verdict

**PROVED:** for fixed center row \(g\), the complete outer-row one-port map
\[
(h,c)\mapsto((g-h)c,\Lambda(c))
\]
has fibre at most two.

**PROVED:** all outer rows on one port can be placed inside the actual
\[
(\xi,\chi)
\]
Hilbert transform with constant loss.

**REFINED FRONTIER:** the only remaining row coherence is the same-frequency convolution energy of the two one-port pushforward measures.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
